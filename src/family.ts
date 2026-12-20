// Family save: keeps everyone's progress on the Bagha server, so the whole family shares one league
// and a new phone can pick up where the old one left off. Works offline; syncs when it can.
import { ASK_URL } from './ask';
import type { Learner } from './store';

const BASE = ASK_URL.replace(/\/$/, '');

async function post<T>(path: string, body: unknown): Promise<T | null> {
  if (!BASE) return null;
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), 15000);
  try {
    const r = await fetch(BASE + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: ctl.signal });
    const j = await r.json().catch(() => null);
    return r.ok && j && !j.error ? (j as T) : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

// Same rule as the server: for each learner keep the most recently changed copy.
export function mergeLearners(a: Learner[], b: Learner[]): Learner[] {
  const byId = new Map<string, Learner>();
  for (const p of [...a, ...b]) {
    const old = byId.get(p.id);
    if (!old || (p.upd || 0) > (old.upd || 0)) byId.set(p.id, p);
  }
  return [...byId.values()].sort((x, y) => x.startDay - y.startDay);
}

export const createFamily = (profiles: Learner[]) => post<{ fam: string; profiles: Learner[] }>('/family/new', { profiles });
export const syncFamily = (fam: string, profiles: Learner[]) => post<{ profiles: Learner[] }>(`/family/${fam}`, { profiles });
export const joinCode = (fam: string) => post<{ code: string; minutes: number }>(`/family/${fam}/code`, {});
export const joinFamily = (code: string) => post<{ fam: string; profiles: Learner[] }>('/join', { code });

// League points this week (Monday to Sunday): 10 for each lesson or bonus round, plus 5 per right answer.
export const weekStart = (today: number) => today - ((today + 3) % 7);
export const weekXp = (p: Learner, today: number) => {
  const from = weekStart(today);
  return p.scores.filter(s => s.d >= from && s.d <= today).reduce((n, s) => n + 10 + 5 * s.sc, 0);
};
