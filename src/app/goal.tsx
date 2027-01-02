import { router } from 'expo-router';
import { View } from 'react-native';
import { ObTop } from '../components';
import { GOALS, REMIND, remindHour } from '../onboarding';
import { Chips, Opt } from '../obui';
import { scheduleDailyReminder } from '../reminders';
import { startTaster } from '../lesson';
import { useApp } from '../state';
import { Btn, Screen, T } from '../ui';

export default function Goal() {
  const app = useApp();
  const { ob, setOb, addLearner } = app;
  const kids = ob.track === 'kids';
  const go = () => {
    const p = addLearner(ob);
    setOb({ ...ob, pid: p.id });
    // Ask for notifications and set the daily reminder at the time they picked.
    scheduleDailyReminder(p.name, remindHour(ob.remind, p.track), 0, ob.goal);
    // Straight on: a family member added later goes to their home screen; a child is handed over; a grown-up starts lesson 1.
    if (app.all.pwSeen) router.replace('/(tabs)');
    else if (p.track === 'kids') router.push('/handover');
    else startTaster(app, false, p);
  };
  return (
    <Screen scroll={false} footer={<Btn kind="yellow" title="Continue" disabled={!ob.goal || !ob.remind} onPress={go} />}>
      <ObTop step={6} />
      <T kind="h1" style={{ fontSize: 30 }}>Pick a daily goal</T>
      <View style={{ gap: 10 }}>
        {GOALS.map(([v, t, sub]) => <Opt key={v} title={t} sub={sub} on={ob.goal === v} onPress={() => setOb({ ...ob, goal: v })} />)}
      </View>
      <T kind="label" style={{ marginTop: 6 }}>WHEN SHOULD BAGHA REMIND {kids ? ob.name.trim().toUpperCase() : 'YOU'}?</T>
      <Chips small items={REMIND[kids ? 'kids' : 'adults']} value={ob.remind} onPick={r => setOb({ ...ob, remind: r })} />
    </Screen>
  );
}
