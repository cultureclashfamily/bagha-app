import { router } from 'expo-router';
import { Alert, View } from 'react-native';
import { useApp } from '../../state';
import { cur, moodName } from '../../store';
import { Btn, Card, Screen, T, s } from '../../ui';

// Testing tools: jump days forward to see how Bagha reacts.
export default function Demo() {
  const { me, today, skipDays, resetAll } = useApp();
  if (!me) return null;
  const c = cur(me, today);
  return (
    <Screen>
      <T kind="h1" style={{ fontSize: 30 }}>Demo</T>
      <T kind="mute">You’re testing an early version of Bagha. Jump days forward to see how Bagha reacts if you keep going, or if you stop.</T>
      <Card style={{ gap: 4 }}>
        <T kind="label">{me.name.toUpperCase()}</T>
        <T kind="bold">Happiness {c.happy}% · {moodName(c.happy)}</T>
        <T kind="mute">Streak {c.streak} · lessons done {me.done.length} · days missed {c.missed}</T>
      </Card>
      <T kind="label">SKIP AHEAD</T>
      <View style={[s.row, { flexWrap: 'wrap' }]}>
        {[1, 2, 5].map(n => <Btn key={n} small kind="ghost" title={n === 1 ? 'Tomorrow' : `+${n} days`} onPress={() => { skipDays(n); router.navigate('/(tabs)'); }} />)}
      </View>
      <Btn kind="dark" title="Start again from Meet Bagha" style={{ marginTop: 20 }} onPress={() =>
        Alert.alert('Start again?', 'This removes every learner on this phone.', [{ text: 'Cancel', style: 'cancel' }, { text: 'Start again', style: 'destructive', onPress: () => { resetAll(); router.replace('/meet'); } }])} />
    </Screen>
  );
}
