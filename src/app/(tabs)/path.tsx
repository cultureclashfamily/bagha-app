import { router } from 'expo-router';
import { Image, Pressable, Text, View } from 'react-native';
import { LESSONS, UNITS } from '../../content';
import { IMAGES } from '../../images';
import { startLesson } from '../../lesson';
import { useApp } from '../../state';
import { cur } from '../../store';
import { C, F } from '../../theme';
import { Bar, Btn, Card, Screen, T, s } from '../../ui';

export default function Path() {
  const app = useApp();
  const { me, today } = app;
  if (!me) return null;
  const c = cur(me, today), ls = LESSONS[me.track], doneN = Math.min(me.lessons[me.track] || 0, ls.length);
  const pctAll = Math.round(doneN / ls.length * 100);
  let k = 0;
  return (
    <Screen>
      <Card style={[s.row, { gap: 14 }]}>
        <View style={{ width: 84, height: 84, borderRadius: 42, backgroundColor: C.mint, alignItems: 'center', justifyContent: 'center' }}><Image resizeMode="contain" source={IMAGES[doneN ? 'happy' : 'ready']} style={{ width: 74, height: 74 }} /></View>
        <View style={{ flex: 1, gap: 4 }}>
          <T kind="label">YOUR PATH</T><T kind="h2">{pctAll}% complete</T>
          <Bar pct={pctAll} h={8} />
          <T kind="mute" style={{ fontSize: 13 }}>{doneN} of {ls.length} done · one new lesson a day</T>
        </View>
      </Card>

      {UNITS[me.track].map((u, ui) => {
        const first = k, total = u.items.length, doneU = Math.max(0, Math.min(total, doneN - first)), open = first <= doneN;
        return (
          <Card key={ui} style={{ gap: 10, opacity: open ? 1 : 0.6, borderRadius: 24 }}>
            <View style={[s.between, { alignItems: 'flex-start' }]}>
              <View><T kind="label" style={{ color: doneU === total ? C.green : C.mute }}>UNIT {ui + 1}{doneU === total ? ' · COMPLETE' : ''}</T><T kind="h3">{u.t}</T></View>
              <T kind="bold" style={{ color: C.mute }}>{doneU}/{total}</T>
            </View>
            <Bar pct={doneU / total * 100} h={8} />
            {u.items.map(it => {
              const n = k++, chat = it.kind === 'chat';
              const st = n < doneN ? 'done' : n === doneN ? (c.doneToday ? 'wait' : 'now') : 'locked';
              const dot = st === 'done' ? '✓' : st === 'locked' ? '🔒' : st === 'wait' ? '⏰' : chat ? '💬' : String(n - first + 1);
              return (
                <View key={n} style={[s.row, { gap: 12, paddingVertical: 8 }, st === 'now' && { backgroundColor: '#FFF7DD', borderRadius: 16, marginHorizontal: -8, paddingHorizontal: 8 }]}>
                  <View style={{ width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center',
                    backgroundColor: st === 'done' ? C.green : st === 'now' ? C.yellow : st === 'wait' ? '#fff' : '#EDF1EE', borderWidth: st === 'wait' ? 3 : 0, borderColor: C.orange }}>
                    <Text style={{ fontFamily: F.head, fontSize: st === 'locked' ? 14 : 18, color: st === 'done' ? '#fff' : '#3B2314' }}>{dot}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <T kind="bold" style={st === 'locked' ? { color: C.mute } : undefined}>{it.t}</T>
                    <T kind="mute" style={{ fontSize: 13 }}>{chat ? `Conversation with ${it.who}` : `${it.ids.length} phrases`}</T>
                  </View>
                  {st === 'done' && <Pressable accessibilityRole="button" onPress={() => { startLesson(app, n); }} style={{ backgroundColor: '#EDF1EE', borderRadius: 999, paddingHorizontal: 14, paddingVertical: 8 }}><Text style={{ fontFamily: F.black, color: C.ink }}>Practise</Text></Pressable>}
                  {st === 'now' && <Btn small kind="yellow" title="Start" onPress={() => router.push('/intro')} />}
                  {st === 'wait' && <T kind="label" style={{ color: C.rust }}>TOMORROW</T>}
                </View>
              );
            })}
          </Card>
        );
      })}
      <Card style={[s.center, { backgroundColor: 'transparent', borderWidth: 2, borderColor: C.line, borderStyle: 'dashed' }]}>
        <T kind="bold">More units coming soon</T><T kind="mute" style={{ fontSize: 14 }}>Weddings, Eid, shopping, trips to Sylhet…</T>
      </Card>
    </Screen>
  );
}
