// App-wide state: the learners on this phone, onboarding answers and the lesson in progress.
import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { AppState as RNAppState } from 'react-native';
import { updateOnResume } from './updates';
import { createFamily, mergeLearners, syncFamily } from './family';
import { syncWidget } from './widget';
import { AppState, Gender, Learner, Result, Track, load, newLearner, realDay, save } from './store';
import type { Lesson } from './content';
import { linkFamily } from './purchases';

export type Step =
  | { k: 'listen' | 'say'; id: string }
  | { k: 'match'; id: string; opts: string[] }
  | { k: 'chat'; who: 'them' | 'you'; id: string; opts?: string[] };
export type Session = { lesson: Lesson; steps: Step[]; practice: boolean; qs: number; taster?: boolean; handed?: boolean; ahead?: boolean };
export type Onboarding = {
  track: Track | null; gender: Gender | null; age: string; name: string;
  why: string[]; level: string; goal: string; remind: string; pid?: string;
};
export const emptyOb = (): Onboarding => ({ track: null, gender: null, age: '', name: '', why: [], level: '', goal: '', remind: '' });
export const MAX_LEARNERS = 6; // the main learner plus up to 5 family members

type Ctx = {
  ready: boolean; all: AppState; me: Learner | null; today: number;
  ob: Onboarding; setOb: (o: Onboarding) => void;
  addLearner: (o: Onboarding) => Learner; switchTo: (id: string) => void;
  updateMe: (l: Learner, extra?: Partial<AppState>) => void; skipDays: (n: number) => void; resetAll: () => void;
  joined: (fam: string, profiles: Learner[]) => void; syncNow: () => Promise<string | null>;
  session: Session | null; setSession: (s: Session | null) => void;
  result: (Result & { score: number; qs: number; title: string }) | null; setResult: (r: Ctx['result']) => void;
};
const AppCtx = createContext<Ctx | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [all, setAll] = useState<AppState>({ offset: 0, active: null, profiles: [] });
  const [ob, setOb] = useState<Onboarding>(emptyOb());
  const [session, setSession] = useState<Session | null>(null);
  const [result, setResult] = useState<Ctx['result']>(null);

  useEffect(() => { load().then(s => { setAll(s); setReady(true); }); }, []);
  // Keep the Home Screen widget's streak and Bagha's mood up to date.
  useEffect(() => { if (ready) syncWidget(all); }, [ready, all]);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { if (ready) syncWidget(all, true); }, [ready]); // refresh the widget every time the app opens
  const commit = useCallback((s: AppState) => { setAll(s); save(s); }, []);

  // Family save: push this phone's learners and pull everyone else's. Runs on open, when the app comes back,
  // and a moment after any change. Each learner keeps whichever copy changed last.
  // Share the family plan across every phone in the family.
  useEffect(() => { linkFamily(all.fam); }, [all.fam]);
  const allRef = useRef(all);
  useEffect(() => { allRef.current = all; }, [all]);
  const syncing = useRef(false);
  const syncNow = useCallback(async () => {
    const s = allRef.current;
    if (syncing.current || !s.profiles.length) return s.fam || null;
    syncing.current = true;
    try {
      const r = s.fam ? await syncFamily(s.fam, s.profiles) : await createFamily(s.profiles);
      if (!r) return s.fam || null;
      const fam = s.fam || (r as { fam?: string }).fam;
      const now = allRef.current; // keep anything that changed while we were waiting
      const profiles = mergeLearners(now.profiles, r.profiles);
      const next = { ...now, fam, profiles, active: profiles.some(p => p.id === now.active) ? now.active : profiles[0]?.id || null };
      allRef.current = next; setAll(next); save(next);
      return fam || null;
    } finally {
      syncing.current = false;
    }
  }, []);
  const profilesKey = all.profiles.map(p => p.id + ':' + (p.upd || 0)).join(',');
  useEffect(() => {
    if (!ready || !profilesKey) return;
    const t = setTimeout(syncNow, 1500);
    return () => clearTimeout(t);
  }, [ready, profilesKey, syncNow]);
  useEffect(() => {
    const sub = RNAppState.addEventListener('change', st => { if (st === 'active') { syncWidget(allRef.current, true); syncNow(); updateOnResume(); } });
    return () => sub.remove();
  }, [syncNow]);

  const today = realDay() + all.offset;
  const me = all.profiles.find(p => p.id === all.active) || all.profiles[0] || null;

  const value = useMemo<Ctx>(() => ({
    ready, all, me, today, ob, setOb, session, setSession, result, setResult,
    // Creates the learner at the end of the questions (or updates them if the user went back and changed an answer).
    addLearner: o => {
      const info = { name: o.name.trim(), age: o.age, track: o.track || 'kids', gender: o.gender || undefined, why: o.why, level: o.level, goal: o.goal, remind: o.remind };
      const old = o.pid ? all.profiles.find(p => p.id === o.pid) : undefined;
      const p: Learner = old ? { ...old, ...info, upd: Date.now() } : { ...newLearner(info.name, info.age, info.track, today), ...info, upd: Date.now() };
      commit({ ...all, active: p.id, profiles: old ? all.profiles.map(x => (x.id === p.id ? p : x)) : [...all.profiles, p] });
      return p;
    },
    switchTo: id => commit({ ...all, active: id }),
    updateMe: (l, extra) => commit({ ...all, ...extra, active: l.id, profiles: all.profiles.map(p => (p.id === l.id ? { ...l, upd: Date.now() } : p)) }),
    skipDays: n => commit({ ...all, offset: all.offset + n }),
    resetAll: () => commit({ offset: 0, active: null, profiles: [], pwSeen: false }),
    // This phone joined a family with a code: bring its own learners along.
    joined: (fam, profiles) => {
      const merged = mergeLearners(all.profiles, profiles);
      commit({ ...all, fam, pwSeen: true, profiles: merged, active: all.active || merged[0]?.id || null });
    },
    syncNow,
  }), [ready, all, me, today, ob, session, result, commit, syncNow]);

  return <AppCtx.Provider value={value}>{children}</AppCtx.Provider>;
}

export function useApp() {
  const v = useContext(AppCtx);
  if (!v) throw new Error('useApp must be used inside AppProvider');
  return v;
}
