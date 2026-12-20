// Builds a lesson: hear and say each phrase, then a quiz; or a conversation for chat lessons.
import { router } from 'expo-router';
import { LESSONS, PH } from './content';
import { lessonNo } from './store';
import type { useApp, Step } from './state';

const shuffle = <T,>(a: T[]) => a.map(v => [Math.random(), v] as const).sort((x, y) => x[0] - y[0]).map(x => x[1]);

// Taster lesson at the end of onboarding: the first three phrases of the path, said aloud, then a quick quiz.
// It counts as lesson 1. `handed` means a child is holding the phone (children's path).
export function startTaster(app: ReturnType<typeof useApp>, handed: boolean) {
  const me = app.me; if (!me) return;
  const lesson = LESSONS[me.track][0], ids = lesson.ids.slice(0, 3);
  const pool = Object.keys(PH).filter(k => PH[k].track === me.track);
  const others = (id: string) => shuffle(pool.filter(k => k !== id && PH[k].en !== PH[id].en)).slice(0, 2);
  const steps: Step[] = [];
  ids.forEach(id => steps.push({ k: 'listen', id }, { k: 'say', id }));
  shuffle(ids).forEach(id => steps.push({ k: 'match', id, opts: shuffle([id, ...others(id)]) }));
  app.setSession({ lesson: { ...lesson, ids }, steps, practice: false, qs: ids.length, taster: true, handed });
  router.push('/lesson');
}

export function startLesson(app: ReturnType<typeof useApp>, idx?: number) {
  const me = app.me; if (!me) return;
  const practice = idx != null;
  const ls = LESSONS[me.track], n = practice ? idx! : lessonNo(me, app.today), lesson = ls[n % ls.length];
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
  app.setSession({ lesson, steps, practice, qs });
  router.push('/lesson');
}
