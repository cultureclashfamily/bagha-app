import { router, useFocusEffect } from 'expo-router';
import { useCallback, useEffect } from 'react';
import { paymentsOn, usePro, useProKnown } from './purchases';
import { registerPush } from './push';
import { useApp } from './state';

// Sits on the home screen. Two jobs:
// 1. Once someone has done their free first lesson (and seen the paywall), the app needs a free trial or a
//    plan: if they close the app at the paywall and come back, the home screen sends them straight back to
//    it. It waits until the store has said whether this phone has a plan, so trial and paid users are never
//    blocked, and it does nothing when payments are off (the browser test link) or the store can't be reached.
// 2. Once a day, lets the server know this phone can get a notification (only if notifications are already
//    allowed) and whether it has a trial or plan, for friendly Bagha nudges later. Shows nothing on screen.
export function TrialNudge() {
  const app = useApp();
  const { me, all, today } = app;
  const pro = usePro(), known = useProKnown();
  useFocusEffect(useCallback(() => {
    const triedIt = all.pwSeen || all.profiles.some(p => p.done.length > 0);
    if (!me || !known || pro || !paymentsOn() || !triedIt) return;
    router.push({ pathname: '/paywall', params: { gate: 'entry', from: 'week' } });
  }, [me, known, pro, all.pwSeen, all.profiles]));
  useEffect(() => {
    if (!me || !known) return;
    registerPush(pro, today, all.pushDay, d => app.updateMe(me, { pushDay: d }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [known, pro, today]);
  return null;
}
