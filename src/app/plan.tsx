import { router } from 'expo-router';
import { Image, Text, useWindowDimensions, View } from 'react-native';
import { ObTop } from '../components';
import { IMAGES, ImgName } from '../images';
import { startTaster } from '../lesson';
import { PCOL, WHY } from '../onboarding';
import { Tick } from '../obui';
import { useApp } from '../state';
import type { Gender } from '../store';
import { C, F } from '../theme';
import { Btn, Card, Pet, Screen, T, s } from '../ui';

// Bagha's plan: what they'll manage in 4 weeks, their reminder, and a sample family league.
export default function Plan() {
  const app = useApp();
  const { ob, me } = app;
  const short = useWindowDimensions().height < 760; // small phones: tighter so nothing scrolls
  if (!me) return null;
  const kids = me.track === 'kids', name = me.name;
  const adding = !!app.all.pwSeen; // the first learner has already been through sign-up and the paywall
  const outs = WHY[me.track].filter(([v]) => ob.why.includes(v)).slice(0, 2).map(w => w[2])
    .concat(['know over 50 everyday phrases', kids ? 'make Nani smile every time they speak' : 'greet the family like a natural', 'keep Bagha happy with a daily streak']).slice(0, 4);
  const league: [string, Gender, number, ImgName, string, boolean?][] = [
    ['Cousin Aisha', 'girl', 290, 'cheer', '12-day streak'],
    ['Little Yusuf', 'boy', 40, 'tears', 'Missed 2 days · Bagha’s crying'],
    [kids ? name : `${name} (you)`, me.gender || 'man', 0, 'waiting', 'Starting today', true],
  ];
  return (
    <Screen scroll={false} style={{ gap: short ? 6 : 9 }} footer={adding
      // Adding a family member: go to their home screen; their first lesson starts from there when they're with you.
      ? <Btn kind="yellow" title={`Go to ${name}’s lessons`} style={{ minHeight: 60 }} onPress={() => router.replace('/(tabs)')} />
      : <Btn kind="yellow" title="Learn with Bagha" style={{ minHeight: 60 }}
      onPress={() => (kids ? router.push('/handover') : startTaster(app, false))} />}>
      <ObTop step={7} />
      <View style={[s.row, { gap: 12 }]}>
        <Pet img="cheer" size={short ? 48 : 66} label="Bagha jumping for joy" />
        <View style={{ flex: 1 }}>
          <T kind="label">BAGHA’S PLAN FOR {name.toUpperCase()}</T>
          <T kind="h1" style={{ fontSize: short ? 22 : 26, lineHeight: short ? 26 : 30 }}>In 4 weeks, {kids ? `${name} will` : 'you’ll'}…</T>
        </View>
      </View>
      <Card style={{ gap: short ? 4 : 7, padding: short ? 10 : 14 }}>
        {outs.map(o => <View key={o} style={[s.row, { gap: 9 }]}><Tick on size={short ? 18 : 22} /><T kind="bold" style={{ flex: 1, fontSize: short ? 13 : 14, lineHeight: short ? 16 : 18 }}>{o}</T></View>)}
      </Card>
      <T kind="label">{kids ? `${name.toUpperCase()}’S REMINDER` : 'YOUR REMINDER'} · {(me.remind || '').toUpperCase()}</T>
      <View style={[s.row, { gap: 10, backgroundColor: 'rgba(255,255,255,.95)', borderRadius: 20, padding: short ? 9 : 12, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 10, shadowOffset: { width: 0, height: 3 }, elevation: 2 }]}>
        <View style={{ width: 40, height: 40, borderRadius: 10, backgroundColor: C.yellow, alignItems: 'center', justifyContent: 'center' }}>
          <Image resizeMode="contain" source={IMAGES.face} style={{ width: 34, height: 34 }} />
        </View>
        <View style={{ flex: 1, gap: 1 }}>
          <View style={s.between}><T kind="label">BAGHA</T><T kind="label">now</T></View>
          <Text style={{ fontFamily: F.black, fontSize: 15, color: C.ink }}>{name}, Bagha’s waiting for you!</Text>
          <Text style={{ fontFamily: F.body, fontSize: short ? 13 : 14, color: C.ink }}>Your {me.goal || '3'}-minute lesson is ready. Don’t upset Bagha!</Text>
        </View>
      </View>
      <Card style={{ gap: short ? 2 : 6, padding: short ? 8 : 12 }}>
        <View style={s.between}><T kind="label">YOUR FAMILY LEAGUE</T><T kind="mute" style={{ fontSize: 12 }}>Sample names</T></View>
        {league.map(([n, g, xp, img, sub, mine], i) => (
          <View key={n} style={[s.row, { gap: 9, padding: short ? 3 : 6, borderRadius: 14, backgroundColor: mine ? C.mint : 'transparent' }]}>
            <Text style={{ fontFamily: F.black, width: 14, color: C.mute }}>{i + 1}</Text>
            <View style={{ width: short ? 32 : 38, height: short ? 32 : 38, borderRadius: 19, backgroundColor: PCOL[g], alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
              <Image resizeMode="contain" source={IMAGES[img]} style={{ width: short ? 28 : 34, height: short ? 28 : 34 }} />
            </View>
            <View style={{ flex: 1 }}><T kind="bold" style={{ fontSize: 15 }}>{n}</T><T kind="mute" style={{ fontSize: 12 }}>{sub}</T></View>
            <T kind="bold" style={{ color: C.green }}>{xp} XP</T>
          </View>
        ))}
      </Card>
    </Screen>
  );
}
