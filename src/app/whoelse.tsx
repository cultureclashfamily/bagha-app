import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Image, Pressable, ScrollView, Text, TextInput, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Hero } from '../Hero';
import { MAX_LEARNERS, useApp } from '../state';
import type { Pending } from '../store';
import { C, F, LEARNER_COLORS } from '../theme';
import { Btn } from '../ui';

const BG = require('../../assets/img/bg-green-deep.png');

// Straight after lesson 1, before the paywall: name who else will learn. They're set up properly after the trial starts.
export default function WhoElse() {
  const app = useApp();
  const { me, all } = app;
  const { gate } = useLocalSearchParams<{ gate?: string }>();
  const { width, height } = useWindowDimensions();
  const [people, setPeople] = useState<Pending[]>(all.pending || []);
  const [adding, setAdding] = useState<Pending['k'] | null>(null);
  const [name, setName] = useState('');
  if (!me) return null;
  const heroH = Math.min(width * 0.56, 300);
  const t = Math.min(0.75, heroH / height), u = Math.max(0, Math.min(1, t / 0.48));
  const mix = (a: number, b: number) => Math.round(a + (b - a) * u).toString(16).padStart(2, '0');
  const fade = '#' + mix(0x0a, 0x0e) + mix(0x5f, 0x8a) + mix(0x43, 0x60);
  const left = MAX_LEARNERS - 1 - people.length;
  const add = () => {
    const n = name.trim(); if (!n || !adding) return;
    setPeople([...people, { n: n.charAt(0).toUpperCase() + n.slice(1), k: adding }]); setName(''); setAdding(null);
  };
  const go = (list: Pending[]) => {
    app.updateMe(me, { pending: list });
    router.replace({ pathname: '/paywall', params: gate ? { gate } : {} });
  };
  const card = { backgroundColor: '#fff', borderRadius: 14, height: 40, paddingLeft: 8, paddingRight: 4, flexDirection: 'row' as const, alignItems: 'center' as const, gap: 7 };
  const row = (n: string, sub: string, i: number, rm?: () => void) => (
    <View key={i} style={card}>
      <View style={{ width: 28, height: 28, borderRadius: 14, backgroundColor: LEARNER_COLORS[i % LEARNER_COLORS.length], alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ fontFamily: F.black, color: '#fff', fontSize: 14 }}>{n[0]?.toUpperCase()}</Text>
      </View>
      <Text numberOfLines={1} style={{ flex: 1, fontFamily: F.bold, fontSize: 16, color: C.ink }}>{n} <Text style={{ fontFamily: F.body, fontSize: 14, color: C.mute }}>· {sub}</Text></Text>
      {rm ? <Pressable accessibilityRole="button" accessibilityLabel={`Remove ${n}`} onPress={rm} hitSlop={6} style={{ width: 32, height: 32, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ fontFamily: F.black, fontSize: 16, color: '#9AA8A1' }}>✕</Text></Pressable>
        : <Text style={{ fontFamily: F.black, fontSize: 17, color: C.green, paddingHorizontal: 8 }}>✓</Text>}
    </View>
  );
  return (
    <View style={{ flex: 1, backgroundColor: '#0A5F43' }}>
      <Image source={BG} resizeMode="stretch" style={{ position: 'absolute', top: 0, left: 0, width, height: '100%' }} />
      <SafeAreaView style={{ flex: 1 }} edges={['bottom', 'left', 'right']}>
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
          <Hero clip="amazing" label="Bagha jumping for joy" fade={fade} height={heroH} />
          <View style={{ paddingHorizontal: 20, marginTop: -14, gap: 4 }}>
            <Text style={{ fontFamily: F.head, fontSize: 32, lineHeight: 38, color: '#fff', textAlign: 'center', textShadowColor: 'rgba(0,0,0,0.25)', textShadowOffset: { width: 0, height: 2 }, textShadowRadius: 10 }}>
              Who else is <Text style={{ color: C.yellow }}>learning?</Text>
            </Text>
            <Text style={{ fontFamily: F.bold, fontSize: 16, color: '#fff', textAlign: 'center', opacity: 0.95 }}>You can add up to 6 users. Each gets their own pet Bagha to learn with.</Text>
          </View>
          <View style={{ paddingHorizontal: 18, gap: 8, marginTop: 14 }}>
            <View style={{ gap: 6 }}>
              {row(me.name, 'You', 0)}
              {people.map((p, i) => row(p.n, p.k === 'child' ? 'Child' : 'Grown-up', i + 1, () => setPeople(people.filter((_, j) => j !== i))))}
            </View>
            {adding && (
              <View style={{ backgroundColor: '#fff', borderWidth: 2.5, borderColor: C.yellow, borderRadius: 18, paddingVertical: 6, paddingLeft: 12, paddingRight: 6, flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <TextInput autoFocus value={name} onChangeText={setName} onSubmitEditing={add} maxLength={20} returnKeyType="done" autoCapitalize="words"
                  placeholder={adding === 'child' ? 'Child’s name' : 'Their name'} placeholderTextColor="#9AA8A1" accessibilityLabel="Name"
                  style={{ flex: 1, fontFamily: F.bold, fontSize: 17, color: C.ink, minHeight: 42 }} />
                <Pressable accessibilityRole="button" onPress={add} style={{ backgroundColor: C.green, borderRadius: 12, paddingHorizontal: 16, minHeight: 42, justifyContent: 'center' }}>
                  <Text style={{ fontFamily: F.black, fontSize: 15, color: '#fff' }}>Add</Text>
                </Pressable>
              </View>
            )}
            {left > 0 && !adding && (
              <View style={{ flexDirection: 'row', gap: 8 }}>
                {([['child', '+ Add a child'], ['adult', '+ Add a grown-up']] as const).map(([k, tl]) => (
                  <Pressable key={k} accessibilityRole="button" onPress={() => setAdding(k)}
                    style={{ flex: 1, minHeight: 52, borderRadius: 18, borderWidth: 2, borderStyle: 'dashed', borderColor: 'rgba(255,255,255,0.9)', backgroundColor: 'rgba(255,255,255,0.18)', alignItems: 'center', justifyContent: 'center' }}>
                    <Text style={{ fontFamily: F.black, fontSize: 15, color: '#fff' }}>{tl}</Text>
                  </Pressable>
                ))}
              </View>
            )}
            <Text style={{ fontFamily: F.bold, fontSize: 14, color: '#fff', opacity: 0.9, textAlign: 'center' }}>{left > 0 ? `Room for ${left} more` : 'That’s everyone: 6 of you'}</Text>
          </View>
          <View style={{ flexGrow: 1, minHeight: 16 }} />
          <View style={{ paddingHorizontal: 18, paddingBottom: 10, paddingTop: 8, gap: 10 }}>
            <Btn kind="yellow" title={people.length ? `Continue with ${people.length + 1} of us` : 'Continue'} onPress={() => go(people)}
              style={{ minHeight: 60, borderWidth: 3, borderColor: 'rgba(255,255,255,0.55)' }} />
            <Btn kind="ghost" title="Just me for now" onPress={() => go([])} style={{ minHeight: 56, backgroundColor: 'rgba(255,255,255,0.92)', borderColor: '#fff' }} />
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
