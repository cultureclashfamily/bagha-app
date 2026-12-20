import { router } from 'expo-router';
import { ObTop } from '../components';
import { AGES } from '../onboarding';
import { Chips } from '../obui';
import { useApp } from '../state';
import { Screen, T } from '../ui';

export default function Age() {
  const { ob, setOb } = useApp();
  const kids = ob.track === 'kids', name = ob.name.trim();
  return (
    <Screen scroll={false}>
      <ObTop step={3} />
      <T kind="h1" style={{ fontSize: 32 }}>{kids ? `How old is ${name}?` : `How old are you, ${name}?`}</T>
      <T kind="mute">{kids ? 'Bagha picks words and games to suit their age.' : 'So Bagha can pitch the lessons right.'}</T>
      <Chips items={AGES[kids ? 'kids' : 'adults']} value={ob.age} onPick={a => { setOb({ ...ob, age: a }); setTimeout(() => router.push('/why'), 200); }} />
    </Screen>
  );
}
