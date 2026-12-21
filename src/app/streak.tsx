import { router } from 'expo-router';
import { Text, View } from 'react-native';
import { useApp } from '../state';
import { cur } from '../store';
import { C, F } from '../theme';
import { Card, IconBtn, Pill, Screen, T, s } from '../ui';

const dayName = (d: number) => new Date(d * 864e5).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'short', timeZone: 'UTC' });

export default function Streak() {
  const { me, today } = useApp();
  if (!me) return null;
  const c = cur(me, today);
  const by: Record<number, typeof me.scores> = {};
  me.scores.forEach(x => { (by[x.d] = by[x.d] || []).push(x); });
  const days = Object.keys(by).map(Number).sort((a, b) => b - a).slice(0, 14);
  const main = (d: number) => by[d].find(x => !x.bonus) || by[d][0];
  const avg = days.length ? Math.round(days.reduce((n, d) => n + main(d).sc / main(d).of, 0) / days.length * 100) : 0;
  return (
    <Screen>
      <View style={s.row}><IconBtn label="Back" glyph="‹" onPress={() => router.back()} /><T kind="h1" style={{ fontSize: 30 }}>Streak & scores</T></View>
      <Card style={{ backgroundColor: C.rust }}>
        <Text style={{ fontFamily: F.head, fontSize: 48, color: '#fff' }}>{c.streak} day{c.streak === 1 ? '' : 's'}</Text>
        <T kind="bold" style={{ color: '#fff' }}>Your best: {me.best} day{me.best === 1 ? '' : 's'}</T>
      </Card>
      <Card style={{ gap: 8 }}>
        <T kind="label">LAST 4 WEEKS</T>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
          {Array.from({ length: 28 }, (_, k) => today - 27 + k).map(d => {
            const done = me.done.includes(d);
            return <View key={d} style={{ width: '12.4%', aspectRatio: 1, borderRadius: 10, alignItems: 'center', justifyContent: 'center', backgroundColor: done ? C.orange : d === today ? '#fff' : '#E4EAE4', borderWidth: d === today && !done ? 2 : 0, borderColor: C.orange }}>
              <Text style={{ fontFamily: F.black, fontSize: 12, color: done ? '#fff' : C.mute }}>{new Date(d * 864e5).getUTCDate()}</Text></View>;
          })}
        </View>
      </Card>
      <Card style={{ gap: 0 }}>
        <View style={s.between}><T kind="label">DAILY SCORES</T>{days.length > 0 && <Pill title={`Average ${avg}%`} bg={C.mint} color={C.greenD} />}</View>
        {days.length === 0 && <T kind="mute" style={{ paddingTop: 8 }}>Finish today’s lesson and your score will show here.</T>}
        {days.map(d => { const m = main(d), bon = by[d].filter(x => x !== m); return (
          <View key={d} style={[s.between, { paddingVertical: 10, borderTopWidth: 1, borderTopColor: C.line }]}>
            <View style={{ flex: 1 }}>
              <T kind="bold">{d === today ? 'Today' : d === today - 1 ? 'Yesterday' : dayName(d)}</T>
              <T kind="mute" style={{ fontSize: 13 }}>{m.t}{bon.length ? ' · bonus: ' + bon.map(x => `${x.sc}/${x.of}`).join(', ') : ''}</T>
            </View>
            <Text style={{ fontFamily: F.head, fontSize: 24, color: m.sc === m.of ? C.green : m.sc >= m.of / 2 ? C.rust : C.red }}>{m.sc}/{m.of}</Text>
          </View>); })}
      </Card>
      <Card><T kind="body"><T kind="bold">{me.shields} streak shield{me.shields === 1 ? '' : 's'} ready.</T> A shield saves your streak if you miss one day. You earn one every 7 days.</T></Card>
    </Screen>
  );
}
