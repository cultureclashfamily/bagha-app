import { router } from 'expo-router';
import { Image, Pressable, View } from 'react-native';
import { IMAGES } from '../images';
import { isPro, paymentsOn } from '../purchases';
import { MAX_LEARNERS, emptyOb, useApp } from '../state';
import { cur, mood, moodColor } from '../store';
import { C } from '../theme';
import { Avatar, Bar, Btn, IconBtn, Screen, T, s } from '../ui';

export default function Learners() {
  const { all, me, today, switchTo, setOb } = useApp();
  return (
    <Screen footer={all.profiles.length < MAX_LEARNERS
      ? <Btn kind="ghost" title="+ Add a family member" onPress={() => {
          // Adding family members comes with the free trial or a plan.
          if (paymentsOn() && !isPro()) { router.push({ pathname: '/paywall', params: { gate: 'entry', from: 'family' } }); return; }
          setOb(emptyOb()); router.push('/who');
        }} />
      : <T kind="mute" style={{ textAlign: 'center' }}>That’s the most for one plan: you and 5 family members.</T>}>
      <View style={s.row}><IconBtn label="Back" glyph="‹" onPress={() => router.back()} /><T kind="h1" style={{ fontSize: 30 }}>Who’s learning?</T></View>
      <T kind="mute">Each learner has their own Bagha, streak and lessons.</T>
      <Btn kind="ghost" title="📱 Family phones" onPress={() => router.push('/family')} />
      {all.profiles.map(p => {
        const c = cur(p, today), m = mood(c, p);
        return (
          <Pressable key={p.id} accessibilityRole="button" onPress={() => { switchTo(p.id); router.replace('/(tabs)'); }}
            style={[s.row, { backgroundColor: '#fff', borderRadius: 20, padding: 12, borderWidth: 3, borderColor: p.id === me?.id ? C.green : '#fff' }]}>
            <Avatar p={p} all={all.profiles} size={46} />
            <View style={{ flex: 1, gap: 3 }}>
              <T kind="bold" style={{ fontSize: 18 }}>{p.name}</T>
              <T kind="mute" style={{ fontSize: 13 }}>{p.track === 'kids' ? 'Child' : 'Grown-up'}{p.age ? ` · ${p.age}` : ''} · {c.streak}-day streak</T>
              <Bar pct={c.happy} color={moodColor(c.happy)} h={6} />
            </View>
            <Image resizeMode="contain" source={IMAGES[m.img === 'talk' ? 'talk' : m.img]} style={{ width: 54, height: 54 }} accessibilityLabel={`${p.name}’s Bagha: ${m.t}`} />
          </Pressable>
        );
      })}
    </Screen>
  );
}
