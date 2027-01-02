// Learners, Bagha's happiness, streaks and scores, saved on the phone.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LESSONS, Lesson, PH } from './content';
import type { ImgName } from './images';

export type Track = 'kids' | 'adults';
export type Gender = 'man' | 'woman' | 'boy' | 'girl';
export type Score = { d: number; t: string; sc: number; of: number; bonus: boolean };
export type Learner = {
  id: string; name: string; age: string; track: Track;
  startDay: number; lastDone: number | null; streak: number; best: number;
  happy: number; shields: number; done: number[]; scores: Score[];
  lessons: Record<Track, number>; lastScore?: number; lastQs?: number;
  /** The day they last did tomorrow's lesson early: only one early lesson a day. */
  earlyDay?: number;
  // from onboarding
  gender?: Gender; why?: string[]; level?: string; goal?: string; remind?: string;
  upd?: number; // when this learner last changed (for syncing between phones)
};
export type Pending = { n: string; k: 'child' | 'adult' };
export type AppState = { offset: number; active: string | null; profiles: Learner[]; pwSeen?: boolean; asks?: { day: number; n: number }; fam?: string;
  /** Family members named on "Who else is learning?", set up after the trial starts. */
  pending?: Pending[];
  /** The last day the "start your free trial" pop-up was shown (once a day at most). */
  nudgeDay?: number;
  /** The last day this phone told the server it can get notifications. */
  pushDay?: number };

const KEY = 'bagha-v1';
export const realDay = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 864e5);

export async function load(): Promise<AppState> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (raw) {
      const v = JSON.parse(raw);
      if (v && Array.isArray(v.profiles)) return { offset: v.offset || 0, active: v.active || null, profiles: v.profiles, pwSeen: !!v.pwSeen, asks: v.asks, fam: v.fam, pending: v.pending, nudgeDay: v.nudgeDay, pushDay: v.pushDay };
    }
  } catch {}
  return { offset: 0, active: null, profiles: [] };
}
export async function save(s: AppState) {
  try { await AsyncStorage.setItem(KEY, JSON.stringify(s)); } catch {}
}

export function newLearner(name: string, age: string, track: Track, today: number): Learner {
  return {
    id: 'p' + Date.now().toString(36) + Math.floor(Math.random() * 1e4), name, age, track,
    startDay: today, lastDone: null, streak: 0, best: 0, happy: 70, shields: 1, done: [], scores: [],
    lessons: { kids: 0, adults: 0 },
  };
}

export type Cur = { t: number; gap: number | null; missed: number; happy: number; streak: number; doneToday: boolean };
export function cur(q: Learner, today: number): Cur {
  const base = q.lastDone != null ? q.lastDone : q.startDay - 1;
  const gap = today - base;
  const missed = Math.max(0, gap - 1);
  const happy = Math.max(5, Math.min(100, q.happy - 15 * missed));
  const streak = gap === 0 || gap === 1 || (gap === 2 && q.shields > 0) ? q.streak : 0;
  return { t: today, gap, missed, happy, streak: q.lastDone == null ? 0 : streak, doneToday: q.lastDone === today };
}

export const moodName = (h: number) => (h < 25 ? 'Very sad' : h < 45 ? 'Sad' : h < 70 ? 'Okay' : h < 90 ? 'Happy' : 'Overjoyed');
export const moodColor = (h: number) => (h < 25 ? '#8AA0B8' : h < 45 ? '#F28C28' : h < 70 ? '#FFC845' : '#2E8A62');

export type Pool = 'talk' | 'happy' | 'ready' | 'waiting' | 'cheer' | 'sad' | 'tears' | 'back' | 'sleepy';
const POOLS: Record<Pool, ImgName[]> = {
  talk: ['talk', 't_talk1', 't_talk2', 't_talk4', 't_talk5'],
  happy: ['happy', 'p_smile1', 'p_smile2', 'cute', 'ready'],
  ready: ['ready', 'cute', 'p_smile2'],
  waiting: ['waiting', 'w_wait2', 'p_smile1'],
  cheer: ['cheer', 'c_squint'],
  sad: ['sad'], tears: ['tears'], back: ['back'], sleepy: ['sleepy'],
};
// A different picture each time Bagha is shown.
export const pick = (pool: Pool, n = 0): ImgName => { const p = POOLS[pool]; return p[(Math.floor(Math.random() * 1000) + n) % p.length]; };

export function mood(c: Cur, q: Learner): { img: Pool; t: string; m: string } {
  const hr = new Date().getHours(), night = hr >= 21 || hr < 6;
  if (c.doneToday && night) return { img: 'sleepy', t: 'Shh, Bagha is asleep', m: 'Lesson done. He’ll be up for tomorrow’s.' };
  if (c.doneToday && c.happy >= 90) return { img: 'cheer', t: 'Bagha is over the moon!', m: 'You learned today. Look at him go!' };
  if (c.doneToday) return { img: 'happy', t: 'Bagha is happy', m: 'Lesson done! Let’s try a bonus round.' };
  if (c.missed >= 4 || c.happy < 25) return { img: 'tears', t: 'Bagha is sad', m: 'No lesson for ' + c.missed + ' days. A quick one will cheer him up.' };
  if (c.missed >= 2 || c.happy < 45) return { img: 'sad', t: 'Bagha misses you', m: 'He hasn’t seen you for ' + c.missed + ' days.' };
  if (q.lastDone == null && c.missed === 0) return { img: 'ready', t: 'Bagha is ready', m: 'Do your first lesson to make him happy.' };
  return { img: 'waiting', t: 'Bagha is waiting', m: 'Today’s lesson will make him smile.' };
}

// Today's lesson; once it's done, the bonus round replays it. `ahead` = tomorrow's lesson, started early.
export const lessonNo = (q: Learner, today: number, ahead = false) => Math.max(0, (q.lessons[q.track] || 0) - (!ahead && cur(q, today).doneToday ? 1 : 0));
export const nextLesson = (q: Learner, today: number, ahead = false): Lesson => { const ls = LESSONS[q.track]; return ls[lessonNo(q, today, ahead) % ls.length]; };

// In lessons, “…” becomes the learner's own name: “Amar nam Ibby”.
export const withName = (t: string, name: string) => (name ? t.replace(/\s*…/g, ' ' + name) : t);
export const sayOf = (id: string, name: string) => withName(PH[id].rom, name);
export const enOf = (id: string, name: string) => withName(PH[id].en, name);

export type Result = { wasSad: boolean; usedShield: boolean; before: number; after: number };
export function complete(q: Learner, today: number, title: string, score: number, qs: number, practice: boolean, ahead = false): { learner: Learner; result: Result } {
  const c = cur(q, today);
  const s: Learner = { ...q, done: [...q.done], scores: [...q.scores], lessons: { ...q.lessons } };
  if (practice) {
    s.scores.push({ d: today, t: title, sc: score, of: qs, bonus: true });
    return { learner: s, result: { wasSad: false, usedShield: false, before: c.happy, after: c.happy } };
  }
  const wasSad = !c.doneToday && (c.happy < 45 || c.missed >= 2);
  let usedShield = false;
  if (c.doneToday) {
    s.happy = Math.min(100, c.happy + 5);
    // Tomorrow's lesson done early: moves the path on; the streak still counts one lesson a day.
    if (ahead && q.earlyDay !== today) { s.lessons[s.track] = (s.lessons[s.track] || 0) + 1; s.earlyDay = today; }
  } else {
    let st: number;
    if (s.lastDone != null && c.gap === 1) st = s.streak + 1;
    else if (s.lastDone != null && c.gap === 2 && s.shields > 0) { s.shields--; usedShield = true; st = s.streak + 1; }
    else st = 1;
    s.streak = st; s.best = Math.max(s.best, st);
    if (st % 7 === 0) s.shields = Math.min(2, s.shields + 1);
    s.happy = Math.min(100, c.happy + (wasSad ? 15 : 12));
    s.lastDone = today; if (!s.done.includes(today)) s.done.push(today);
    s.lessons[s.track] = (s.lessons[s.track] || 0) + 1;
  }
  s.lastScore = score; s.lastQs = qs;
  s.scores.push({ d: today, t: title, sc: score, of: qs, bonus: c.doneToday && !(ahead && q.earlyDay !== today) });
  return { learner: s, result: { wasSad, usedShield, before: c.happy, after: cur(s, today).happy } };
}
