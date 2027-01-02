import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Image, Pressable, ScrollView, Text, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Hero } from '../Hero';
import { AGES, LEVELS } from '../onboarding';
import { emptyOb, useApp } from '../state';
import type { Gender } from '../store';
import { C, F } from '../theme';
import { Btn } from '../ui';

const BG = require('../../assets/img/bg-green-deep.png');

// After the trial starts: set up each family member named on "Who else is learning?" (one page each).
export default function Setup() {
  const app = useApp();
  const { all } = app;
  const { i: iParam } = useLocalSearchParams<{ i?: string }>();
  const i = Number(iParam || 0);
  const list = all.pending || [];
  const p = list[i];
  const { width, height } = useWindowDimensions();
  const [g, setG] = useState<Gender | null>(null);
  const [age, setAge] = useState('');
  const [lvl, setLvl] = useState('');
  const [err, setErr] = useState('');
  // Everyone's set up: back to the main learner's home.
  useEffect(() => {
    if (p) return;
    const main = all.profiles[0];
    if (main) app.updateMe(main, { pending: [] });
    router.replace(all.profiles.length > 1 ? '/first' : '/(tabs)');
  }, [p]);
  if (!p) return null;
  const kid = p.k === 'child', she = g === 'girl' || g === 'woman', he = g === 'boy' || g === 'man';
  const pr = she ? 'she' : he ? 'he' : 'they';
  const track = kid ? 'kids' : 'adults';
  const heroH = Math.max(150, Math.min(width * 0.5, height * 0.26, 260));
  const t = Math.min(0.75, heroH / height), u = Math.max(0, Math.min(1, t / 0.48));
  const mix = (a: number, b: number) => Math.round(a + (b - a) * u).toString(16).padStart(2, '0');
  const fade = '#' + mix(0x0a, 0x0e) + mix(0x5f, 0x8a) + mix(0x43, 0x60);
  const next = list[i + 1];
  const done = () => {
    if (!g || !age || !lvl) { setErr('Pick an answer for each question first'); return; }
    app.addLearner({ ...emptyOb(), track, gender: g, name: p.n, age, level: lvl, goal: '3' });
    router.replace({ pathname: '/setup', params: { i: String(i + 1) } });
  };
  const chip = (on: boolean) => ({ minHeight: 42, paddingHorizontal: 8, borderRadius: 14, justifyContent: 'center' as const, backgroundColor: on ? C.yellow : '#fff', borderWidth: 2, borderColor: on ? '#fff' : 'transparent' });
  const lab = { fontFamily: F.black, fontSize: 13, color: '#fff', letterSpacing: 0.5, marginTop: 10, marginBottom: 6 } as const;
  const Q = (s: string) => (pr === 'they' ? s.replace('IS PR', 'ARE THEY').replace('DOES PR', 'DO THEY') : s.replace('PR', pr.toUpperCase()));
  return (
    <View style={{ flex: 1, backgroundColor: '#0A5F43' }}>
      <Image source={BG} resizeMode="stretch" style={{ position: 'absolute', top: 0, left: 0, width, height: '100%' }} />
      <SafeAreaView style={{ flex: 1 }} edges={['bottom', 'left', 'right']}>
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} bounces={false}>
          <Hero key={i} clip="talking" label="Bagha waving hello" fade={fade} focus={0.3} style={{ maxHeight: width * 1.05 }} />
          <View style={{ paddingHorizontal: 20, marginTop: -10 }}>
            {list.length > 1 && <Text style={{ fontFamily: F.black, fontSize: 13, color: '#fff', opacity: 0.9, textAlign: 'center' }}>{i + 1} OF {list.length}</Text>}
            <Text style={{ fontFamily: F.head, fontSize: 30, lineHeight: 36, color: '#fff', textAlign: 'center', textShadowColor: 'rgba(0,0,0,0.25)', textShadowOffset: { width: 0, height: 2 }, textShadowRadius: 10 }}>
              Let’s set up <Text style={{ color: C.yellow }}>{p.n}</Text>
            </Text>
            <Text style={{ fontFamily: F.bold, fontSize: 15, color: '#fff', textAlign: 'center', opacity: 0.95 }}>
              {she ? 'Her' : he ? 'His' : 'Their'} Bagha can’t wait to meet {she ? 'her' : he ? 'him' : 'them'}!
            </Text>
            <Text style={lab}>{p.n.toUpperCase()} IS A…</Text>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              {(kid ? [['girl', 'Girl'], ['boy', 'Boy']] : [['woman', 'Woman'], ['man', 'Man']] as const).map(([v, tl]) => (
                <Pressable key={v} accessibilityRole="button" accessibilityState={{ selected: g === v }} onPress={() => { setG(v as Gender); setErr(''); }} style={[chip(g === v), { flex: 1, alignItems: 'center' }]}>
                  <Text style={{ fontFamily: F.black, fontSize: 15, color: C.ink }}>{tl}</Text>
                </Pressable>
              ))}
            </View>
            <Text style={lab}>{Q('HOW OLD IS PR?')}</Text>
            <View style={{ flexDirection: 'row', gap: 6 }}>
              {AGES[track].map(a => (
                <Pressable key={a} accessibilityRole="button" accessibilityState={{ selected: age === a }} onPress={() => { setAge(a); setErr(''); }} style={[chip(age === a), { flex: 1, paddingHorizontal: 0, alignItems: 'center' }]}>
                  <Text numberOfLines={1} adjustsFontSizeToFit style={{ fontFamily: F.black, fontSize: 14, color: C.ink }}>{a}</Text>
                </Pressable>
              ))}
            </View>
            <Text style={lab}>{Q('HOW MUCH SYLHETI DOES PR KNOW?')}</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 6 }}>
              {LEVELS[track].map(([v, l]) => (
                <Pressable key={v} accessibilityRole="button" accessibilityState={{ selected: lvl === v }} onPress={() => { setLvl(v); setErr(''); }} style={[chip(lvl === v), { minHeight: 52, width: '49%', paddingHorizontal: 10, alignItems: 'center' }]}>
                  <Text style={{ fontFamily: F.bold, fontSize: 14, lineHeight: 17, color: C.ink, textAlign: 'center' }}>{l}</Text>
                </Pressable>
              ))}
            </View>
            <Text accessibilityLiveRegion="polite" style={{ minHeight: 18, marginTop: 4, fontFamily: F.bold, fontSize: 13, color: '#FFE08A', textAlign: 'center' }}>{err}</Text>
          </View>
        </ScrollView>
        <View style={{ paddingHorizontal: 18, paddingBottom: 10, paddingTop: 6 }}>
          <Btn kind="yellow" title={next ? `Next: set up ${next.n}` : 'Done'} onPress={done} style={{ minHeight: 60, borderWidth: 3, borderColor: 'rgba(255,255,255,0.55)' }} />
        </View>
      </SafeAreaView>
    </View>
  );
}
