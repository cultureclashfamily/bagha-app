import { useEffect } from 'react';
import { usePro, useProKnown } from './purchases';
import { registerPush } from './push';
import { useApp } from './state';

// Sits on the home screen and, once a day, lets the server know this phone can get a notification
// (only if the person already allowed notifications for their daily reminder) and whether it has a
// trial or plan. That's what lets us send a friendly Bagha nudge to people who haven't started their
// free trial, or who stop coming back. Shows nothing on screen.
export function TrialNudge() {
  const app = useApp();
  const { me, all, today } = app;
  const pro = usePro(), known = useProKnown();
  useEffect(() => {
    if (!me || !known) return;
    registerPush(pro, today, all.pushDay, d => app.updateMe(me, { pushDay: d }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [known, pro, today]);
  return null;
}
