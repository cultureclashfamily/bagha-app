// Ask Bagha: sends a question to the Ask Bagha server, which holds the Claude key.
// ASK_URL is filled in once the server is deployed (see server/README.md).
import type { Track } from './store';

export const ASK_URL: string = 'https://bagha-ask.cultureclashfamily.workers.dev';
export const FREE_ASKS_PER_DAY = 5;

export type AskStatus = 'checked' | 'app' | 'draft' | 'guess' | 'unknown';
export type AskAnswer = { intent: 'mean' | 'say' | 'other'; status: AskStatus; id: string | null; rom: string; en: string; note: string };
export type AskError = 'not_set_up' | 'offline' | 'busy';

// Report an answer that's wrong or not OK. Sent to the Bagha server so the family can check it.
export async function reportAnswer(q: string, a: AskAnswer, why: string): Promise<boolean> {
  if (!ASK_URL) return false;
  try {
    const r = await fetch(ASK_URL.replace(/\/$/, '') + '/report', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ q, why, rom: a.rom, en: a.en, note: a.note, status: a.status }),
    });
    return r.ok;
  } catch {
    return false;
  }
}

export async function ask(q: string, track: Track): Promise<AskAnswer | { error: AskError }> {
  if (!ASK_URL) return { error: 'not_set_up' };
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), 20000);
  try {
    const r = await fetch(ASK_URL.replace(/\/$/, '') + '/ask', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ q, track }), signal: ctl.signal,
    });
    const body = await r.json().catch(() => null);
    if (!r.ok || !body || body.error) return { error: body?.error === 'not_set_up' ? 'not_set_up' : 'busy' };
    return body as AskAnswer;
  } catch {
    return { error: 'offline' };
  } finally {
    clearTimeout(timer);
  }
}
