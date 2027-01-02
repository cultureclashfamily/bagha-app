// Builds a lesson: hear and say each phrase, then a quiz; or a conversation for chat lessons.
import { router } from 'expo-router';
import { LESSONS, PH } from './content';
import { lessonNo } from './store';
import type { useApp, Step } from './state';
import type { Learner } from './store';
import type { Lesson } from './content';
import { FREE_LESSONS, isPro, paymentsOn } from './purchases';

// Partner phrases follow the learner: men learn "My wife", women learn "This is my husband".
// Only swaps between phrases already in the lessons; everyone else sees the lessons unchanged.
const PARTNER: Record<string, Record<string, string>> = { man: { a89: 'a19' }, woman: { a19: 'a89' } };
export function forLearner(lesson: Lesson, me: Learner): Lesson {
  const swap = (me.gender && PARTNER[me.gender]) || {};
  if (!Object.keys(swap).some(k => lesson.ids.includes(k) || (lesson.lines || []).some(l => l[1] === k))) return lesson;
  const ids = [...new Set(lesson.ids.map(id => swap[id] || id))];
  return { ...lesson, ids, lines: lesson.lines?.map(([who, id]) => [who, swap[id] || id] as typeof lesson.lines[number]) };
}

const shuffle = <T,>(a: T[]) => a.map(v => [Math.random(), v] as const).sort((x, y) => x[0] - y[0]).map(x => x[1]);

// Taster lesson at the end of onboarding: the first three phrases of the path, said aloud, then a quick quiz.
// It counts as lesson 1. `handed` means a child is holding the phone (children's path).
export function startTaster(app: ReturnType<typeof useApp>, handed: boolean, who?: Learner) {
  const me = who || app.me; if (!me) return;
  const lesson = forLearner(LESSONS[me.track][0], me), ids = lesson.ids.slice(0, 3);
  const pool = Object.keys(PH).filter(k => PH[k].track === me.track);
  const others = (id: string) => shuffle(pool.filter(k => k !== id && PH[k].en !== PH[id].en)).slice(0, 2);
  const steps: Step[] = [];
  ids.forEach(id => steps.push({ k: 'listen', id }, { k: 'say', id }));
  shuffle(ids).forEach(id => steps.push({ k: 'match', id, opts: shuffle([id, ...others(id)]) }));
  app.setSession({ lesson: { ...lesson, ids }, steps, practice: false, qs: ids.length, taster: true, handed });
  router.push('/lesson');
}

export function startLesson(app: ReturnType<typeof useApp>, idx?: number, ahead = false) {
  const me = app.me; if (!me) return;
  const practice = idx != null;
  const ls = LESSONS[me.track], n = practice ? idx! : lessonNo(me, app.today, ahead), lesson = forLearner(ls[n % ls.length], me);
  // After the first lesson, new lessons need the free trial or a plan (practising old ones stays free).
  if (!practice && n >= FREE_LESSONS && paymentsOn() && !isPro()) { router.push({ pathname: '/paywall', params: { gate: 'entry', from: 'week' } }); return; }
  const pool = Object.keys(PH).filter(k => PH[k].track === me.track);
  const others = (id: string, key: 'en' | 'rom') => shuffle(pool.filter(k => k !== id && PH[k][key] !== PH[id][key])).slice(0, 2);
  const steps: Step[] = [];
  if (lesson.kind === 'chat') {
    (lesson.lines || []).forEach(([who, id]) => steps.push(who === 'them' ? { k: 'chat', who, id } : { k: 'chat', who, id, opts: shuffle([id, ...others(id, 'rom')]) }));
  } else {
    lesson.ids.forEach(id => steps.push({ k: 'listen', id }, { k: 'say', id }));
    shuffle(lesson.ids).forEach(id => steps.push({ k: 'match', id, opts: shuffle([id, ...others(id, 'en')]) }));
  }
  const qs = steps.filter(x => 'opts' in x && x.opts).length;
  app.setSession({ lesson, steps, practice, qs, ahead: !practice && ahead });
  router.push('/lesson');
}
