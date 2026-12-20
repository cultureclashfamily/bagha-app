import { router } from 'expo-router';
import { Text, View } from 'react-native';
import { forLearner, startLesson } from '../lesson';
import { useApp } from '../state';
import { cur, enOf, mood, nextLesson } from '../store';
import { BaghaVideo } from '../BaghaVideo';
import { C, F } from '../theme';
import { Avatar, Btn, Bubble, IconBtn, Pill, Screen, T, s } from '../ui';

// The lesson start page (also where the daily notification opens).
export default function Intro() {
  const app = useApp();
  const { me, all, today } = app;
  if (!me) return null;
  const c = cur(me, today), les = forLearner(nextLesson(me, today), me), sad = c.missed >= 2 || c.happy < 45;
  const chat = les.kind === 'chat';
  const ids = chat ? [...new Set((les.lines || []).filter(l => l[0] === 'you').map(l => l[1]))] : les.ids;
  return (
    <Screen footer={<Btn kind="yellow" title="Let’s go!" onPress={() => startLesson(app)} style={{ minHeight: 60 }} />}>
      <View style={s.between}>
        <IconBtn label="Close" glyph="✕" onPress={() => (router.canGoBack() ? router.back() : router.replace('/(tabs)'))} />
        <View style={s.row}><Avatar p={me} all={all.profiles} size={30} /><T kind="bold">{me.name}</T></View>
      </View>
      <View style={s.center}>
        <Bubble text={sad ? 'You came back!' : `Kita khobor, ${me.name}?`} />
        <BaghaVideo mood={mood(c, me).img} size={210} label={`Bagha: ${mood(c, me).t}`} />
        <View style={{ alignSelf: 'center' }}><Pill title={`+${c.doneToday ? 5 : sad ? 15 : 12}% happiness for Bagha`} /></View>
        <T kind="label" style={{ color: C.green }}>{c.doneToday ? 'BONUS ROUND' : `${chat ? 'CONVERSATION' : 'TODAY’S LESSON'} · DAY ${c.streak + 1}`}</T>
        <T kind="h1" style={{ textAlign: 'center' }}>{les.t}</T>
        <T kind="mute">{les.ids.length} phrases · about 3 minutes</T>
      </View>
      <View style={{ gap: 8 }}>
        <T kind="label">{chat ? `A REAL CHAT WITH ${(les.who || '').toUpperCase()} · YOU’LL SAY` : les.big ? 'BIG RECAP · MIXED FROM 3 UNITS' : les.recap ? 'RECAP · YOU’LL PRACTISE' : 'YOU’LL LEARN TO SAY'}</T>
        {ids.map((id, i) => (
          <View key={id} style={[s.row, { backgroundColor: '#fff', borderRadius: 16, padding: 12 }]}>
            <View style={{ width: 28, height: 28, borderRadius: 14, backgroundColor: C.mint, alignItems: 'center', justifyContent: 'center' }}><Text style={{ fontFamily: F.black, color: C.green, fontSize: 14 }}>{i + 1}</Text></View>
            <T kind="bold" style={{ flex: 1 }}>{enOf(id, me.name)}</T>
          </View>
        ))}
      </View>
    </Screen>
  );
}
