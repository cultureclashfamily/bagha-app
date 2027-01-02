import { router } from 'expo-router';
import { Image, Pressable, Text, View } from 'react-native';
import { IMAGES } from '../../images';
import { useApp } from '../../state';
import { cur, mood, moodColor, moodName, nextLesson, pick } from '../../store';
import { C, F } from '../../theme';
import { BaghaVideo } from '../../BaghaVideo';
import { Avatar, Bar, Btn, Card, Pill, Screen, T, s } from '../../ui';
import { WidgetCard } from '../../WidgetCard';
import { TrialNudge } from '../../TrialNudge';

const dayName = (d: number) => new Date(d * 864e5).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });
const dow = (d: number) => new Date(d * 864e5).toLocaleDateString('en-GB', { weekday: 'narrow', timeZone: 'UTC' });

export default function Home() {
  const { me, all, today } = useApp();
  if (!me) return null;
  const c = cur(me, today), m = mood(c, me), next = nextLesson(me, today);
  const sad = c.missed >= 2;

  // Today's score and the last 7 days
  const main = (d: number) => { const xs = me.scores.filter(x => x.d === d); return xs.find(x => !x.bonus) || xs[0]; };
  const t = main(today), bon = me.scores.filter(x => x.d === today && x !== t);
  const days = [...new Set(me.scores.map(x => x.d))].map(main);
  const avg = days.length ? Math.round(days.reduce((n, x) => n + x.sc / x.of, 0) / days.length * 100) : null;
  const scoreColor = (x?: { sc: number; of: number }) => (!x ? C.line : x.sc === x.of ? C.green : x.sc >= x.of / 2 ? C.orange : C.red);

  return (
    <Screen>
      <TrialNudge />
      <View style={s.between}>
        <Pressable onLongPress={() => router.push('/demo')} delayLongPress={1200} accessibilityHint="Tester tools"><T kind="h2">Hi {me.name}</T><T kind="mute" style={{ fontSize: 13 }}>{dayName(today)}{all.offset ? ' (test)' : ''}</T></Pressable>
        <Pressable accessibilityRole="button" accessibilityLabel="Switch learner" onPress={() => router.push('/learners')} style={[s.row, { backgroundColor: '#fff', borderRadius: 999, padding: 4, paddingRight: 12, gap: 0 }]}>
          {all.profiles.slice(0, 3).map((p, i) => <View key={p.id} style={{ marginLeft: i ? -10 : 0, borderWidth: 2, borderColor: '#fff', borderRadius: 20 }}><Avatar p={p} all={all.profiles} size={30} /></View>)}
          <Text style={{ fontFamily: F.black, marginLeft: 6, color: C.ink }}>Switch</Text>
        </Pressable>
      </View>

      <BaghaVideo mood={m.img} size={200} label={`Bagha: ${m.t}`} />
      <View style={s.center}><T kind="h2" style={{ textAlign: 'center' }}>{m.t}</T><T kind="mute" style={{ textAlign: 'center' }}>{m.m}</T></View>

      {c.doneToday ? (
        <>
          <View style={[s.row, { backgroundColor: C.yellow, borderRadius: 24, padding: 16 }]}>
            <View style={{ flex: 1, gap: 6 }}>
              <T kind="label" style={{ color: '#5A3A10' }}>BONUS ROUND</T>
              <T kind="h3" style={{ color: '#3B2314' }}>{me.lastScore != null && me.lastScore < (me.lastQs || 4) ? `Can you get ${me.lastQs || 4}\u00A0out\u00A0of\u00A0${me.lastQs || 4}?` : 'Keep the fun going!'}</T>
              <T kind="bold" style={{ fontSize: 14, color: '#3B2314' }}>{me.lastScore != null ? `Last time: ${me.lastScore} of ${me.lastQs || 4} right` : 'A quick replay of today’s words'}</T>
              <Pill title="+5% happiness for Bagha" bg={C.green} color="#fff" />
            </View>
            <View style={{ width: 104, height: 104, borderRadius: 52, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' }}><Image resizeMode="contain" source={IMAGES[pick('cheer', 7)]} style={{ width: 88, height: 88 }} /></View>
          </View>
          <Btn title="Play bonus round" onPress={() => router.push('/intro')} />
          {me.earlyDay !== today && <Btn kind="ghost" title="Start tomorrow’s lesson early" onPress={() => router.push({ pathname: '/intro', params: { ahead: '1' } })} />}
        </>
      ) : (
        <>
          <View style={[s.row, { backgroundColor: C.green, borderRadius: 24, padding: 16 }]}>
            <View style={{ flex: 1, gap: 6 }}>
              <T kind="label" style={{ color: '#CDEBDD' }}>{sad ? 'BAGHA NEEDS YOU' : `UNIT ${next.unit + 1} · ${next.kind === 'chat' ? 'CONVERSATION' : 'TODAY’S LESSON'}`}</T>
              <T kind="h3" style={{ color: '#fff' }}>{next.t}</T>
              <T kind="bold" style={{ fontSize: 14, color: '#E3F4EC' }}>{next.ids.length} phrases · 3 minutes</T>
              <Pill title={`+${sad ? 15 : 12}% happiness for Bagha`} bg={C.yellow} color="#3B2314" />
            </View>
            <View style={{ width: 104, height: 104, borderRadius: 52, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' }}><Image resizeMode="contain" source={IMAGES[pick('talk', 3)]} style={{ width: 88, height: 88 }} /></View>
          </View>
          <Btn kind="yellow" title={!(me.done || []).length ? 'Start first lesson' : sad ? 'Cheer him up' : 'Start lesson'} onPress={() => router.push('/intro')} />
        </>
      )}

      <WidgetCard streak={c.streak} started={me.lastDone != null} />

      <Pressable accessibilityRole="button" accessibilityLabel="Ask Bagha: what does it mean, how do I say it" onPress={() => router.push('/ask')}
        style={({ pressed }) => ({ borderRadius: 20, backgroundColor: pressed ? C.greenD : C.green, flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10, paddingHorizontal: 12 })}>
        <Image source={require('../../../assets/img/ask-card.jpg')} style={{ width: 46, height: 46, borderRadius: 23, borderWidth: 2, borderColor: C.yellow }} />
        <View style={{ flex: 1, gap: 1 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Text style={{ fontFamily: F.head, fontSize: 19, lineHeight: 22, color: '#fff' }}>Ask Bagha</Text>
            <View style={{ backgroundColor: C.yellow, borderRadius: 999, paddingHorizontal: 7, paddingVertical: 2 }}><Text style={{ fontFamily: F.black, fontSize: 10, letterSpacing: 1, color: '#3A2600' }}>NEW</Text></View>
          </View>
          <Text numberOfLines={1} style={{ fontFamily: F.bold, fontSize: 13, color: 'rgba(255,255,255,0.92)' }}>“What does <Text style={{ color: C.yellow, fontFamily: F.black }}>{me.track === 'kids' ? 'fani' : 'makhal'}</Text> mean?”</Text>
        </View>
        <View style={{ width: 38, height: 38, borderRadius: 19, backgroundColor: C.yellow, alignItems: 'center', justifyContent: 'center' }}><Text style={{ fontSize: 16 }}>🎤</Text></View>
      </Pressable>

      <Pressable accessibilityRole="button" onPress={() => router.push('/streak')}>
        <Card style={[s.row, { alignItems: 'stretch', gap: 14 }]}>
          <View style={{ flex: 1, gap: 2 }}>
            <T kind="label">TODAY’S SCORE</T>
            <Text style={{ fontFamily: F.head, fontSize: 40, lineHeight: 48, color: t ? (t.sc === t.of ? C.green : C.rust) : C.mute }}>{t ? `${t.sc}/${t.of}` : '–'}</Text>
            <T kind="mute" style={{ fontSize: 13 }}>{t ? (bon.length ? 'Bonus: ' + bon.map(x => `${x.sc}/${x.of}`).join(', ') : t.sc === t.of ? 'Full marks!' : 'Beat it in the bonus round') : 'Finish today’s lesson to score'}{avg != null ? ` · average ${avg}%` : ''}</T>
          </View>
          <View style={{ flexDirection: 'row', gap: 5, alignItems: 'flex-end' }} accessibilityLabel="Scores for the last 7 days">
            {[6, 5, 4, 3, 2, 1, 0].map(i => { const x = main(today - i); return (
              <View key={i} style={{ alignItems: 'center', gap: 4, height: 84, justifyContent: 'flex-end' }}>
                <View style={{ width: 14, borderRadius: 6, height: x ? Math.max(8, Math.round(x.sc / x.of * 64)) : 6, backgroundColor: scoreColor(x) }} />
                <Text style={{ fontSize: 11, color: C.mute, fontFamily: F.bold }}>{dow(today - i)}</Text>
              </View>); })}
          </View>
        </Card>
      </Pressable>

      <Card style={{ gap: 8 }}>
        <View style={s.between}><T kind="label">HAPPINESS</T><Text style={{ fontFamily: F.head, fontSize: 22, color: moodColor(c.happy) === C.yellow ? '#9A6B00' : moodColor(c.happy) }}>{c.happy}% · {moodName(c.happy)}</Text></View>
        <Bar pct={c.happy} color={moodColor(c.happy)} />
        <T kind="mute" style={{ fontSize: 12 }}>+12% for each day’s lesson · −15% for each day missed</T>
      </Card>

      <Pressable accessibilityRole="button" onPress={() => router.push('/streak')}>
        <Card style={{ gap: 10 }}>
          <View style={s.between}><T kind="bold">🔥 {c.streak}-day streak</T><T kind="mute" style={{ fontSize: 13 }}>Best {me.best}</T></View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            {[6, 5, 4, 3, 2, 1, 0].map(i => { const d = today - i, done = me.done.includes(d); return (
              <View key={i} style={{ alignItems: 'center', gap: 4 }}>
                <View style={{ width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center', backgroundColor: done ? C.orange : i === 0 ? '#fff' : '#E4EAE4', borderWidth: i === 0 && !done ? 3 : 0, borderColor: C.orange, borderStyle: 'dashed' }}>
                  <Text style={{ color: '#fff', fontFamily: F.black }}>{done ? '✓' : ''}</Text>
                </View>
                <Text style={{ fontSize: 11, color: C.mute, fontFamily: F.bold }}>{dow(d)}</Text>
              </View>); })}
          </View>
        </Card>
      </Pressable>
    </Screen>
  );
}
