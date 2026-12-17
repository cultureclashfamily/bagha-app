import { router } from 'expo-router';
import { Text, View } from 'react-native';
import { useApp } from '../state';
import { moodColor } from '../store';
import { BaghaVideo } from '../BaghaVideo';
import { C, F } from '../theme';
import { Bar, Btn, Card, Screen, T, s } from '../ui';

export default function Done() {
  const { result, me } = useApp();
  if (!result || !me) return null;
  const full = result.score === result.qs;
  return (
    <Screen footer={<Btn kind="yellow" title="Finish" onPress={() => router.replace('/(tabs)')} />}>
      <View style={[s.center, { paddingTop: 10 }]}>
        <BaghaVideo mood={result.wasSad ? 'back' : 'cheer'} size={220} label="Bagha celebrating" />
        <T kind="h1" style={{ textAlign: 'center' }}>{result.wasSad ? 'Bagha is smiling again!' : full ? 'Full marks!' : 'Lesson done!'}</T>
        <T kind="mute" style={{ textAlign: 'center' }}>{result.title}</T>
      </View>
      <Card style={[s.row, { justifyContent: 'space-around' }]}>
        <View style={s.center}>
          <Text style={{ fontFamily: F.head, fontSize: 40, color: full ? C.green : C.rust }}>{result.score}/{result.qs}</Text>
          <T kind="label">RIGHT ANSWERS</T>
        </View>
        <View style={s.center}>
          <Text style={{ fontFamily: F.head, fontSize: 40, color: C.green }}>+{Math.max(0, result.after - result.before)}%</Text>
          <T kind="label">HAPPINESS</T>
        </View>
      </Card>
      <Card style={{ gap: 8 }}>
        <View style={s.between}><T kind="label">BAGHA’S HAPPINESS</T><T kind="bold">{result.before}% → {result.after}%</T></View>
        <Bar pct={result.after} color={moodColor(result.after)} />
        {result.usedShield && <T kind="mute">A streak shield saved your streak.</T>}
      </Card>
      <T kind="mute" style={{ textAlign: 'center', fontSize: 13 }}>Score saved · see it on Bagha’s home screen</T>
    </Screen>
  );
}
