// App-wide state: the learners on this phone, onboarding answers and the lesson in progress.
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { AppState, Gender, Learner, Result, Track, load, newLearner, realDay, save } from './store';
import type { Lesson } from './content';

export type Step =
  | { k: 'listen' | 'say'; id: string }
  | { k: 'match'; id: string; opts: string[] }
  | { k: 'chat'; who: 'them' | 'you'; id: string; opts?: string[] };
export type Session = { lesson: Lesson; steps: Step[]; practice: boolean; qs: number; taster?: boolean; handed?: boolean };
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
  const commit = useCallback((s: AppState) => { setAll(s); save(s); }, []);

  const today = realDay() + all.offset;
  const me = all.profiles.find(p => p.id === all.active) || all.profiles[0] || null;

  const value = useMemo<Ctx>(() => ({
    ready, all, me, today, ob, setOb, session, setSession, result, setResult,
    // Creates the learner at the end of the questions (or updates them if the user went back and changed an answer).
    addLearner: o => {
      const info = { name: o.name.trim(), age: o.age, track: o.track || 'kids', gender: o.gender || undefined, why: o.why, level: o.level, goal: o.goal, remind: o.remind };
      const old = o.pid ? all.profiles.find(p => p.id === o.pid) : undefined;
      const p: Learner = old ? { ...old, ...info } : { ...newLearner(info.name, info.age, info.track, today), ...info };
      commit({ ...all, active: p.id, profiles: old ? all.profiles.map(x => (x.id === p.id ? p : x)) : [...all.profiles, p] });
      return p;
    },
    switchTo: id => commit({ ...all, active: id }),
    updateMe: (l, extra) => commit({ ...all, ...extra, active: l.id, profiles: all.profiles.map(p => (p.id === l.id ? l : p)) }),
    skipDays: n => commit({ ...all, offset: all.offset + n }),
    resetAll: () => commit({ offset: 0, active: null, profiles: [], pwSeen: false }),
  }), [ready, all, me, today, ob, session, result, commit]);

  return <AppCtx.Provider value={value}>{children}</AppCtx.Provider>;
}

export function useApp() {
  const v = useContext(AppCtx);
  if (!v) throw new Error('useApp must be used inside AppProvider');
  return v;
}
