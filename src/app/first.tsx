import { router } from 'expo-router';
import { Image, Pressable, ScrollView, Text, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Hero } from '../Hero';
import { useApp } from '../state';
import { C, F, LEARNER_COLORS } from '../theme';

const BG = require('../../assets/img/bg-green-deep.png');

// After everyone is set up: pick who learns first. Tapping a name opens their Bagha.
// Switching person later is the usual top-right button on the home screen.
export default function First() {
  const app = useApp();
  const { all } = app;
  const { width, height } = useWindowDimensions();
  const heroH = Math.max(170, Math.min(width * 0.62, height * 0.34, 320));
  const t = Math.min(0.75, heroH / height), u = Math.max(0, Math.min(1, t / 0.48));
  const mix = (a: number, b: number) => Math.round(a + (b - a) * u).toString(16).padStart(2, '0');
  const fade = '#' + mix(0x0a, 0x0e) + mix(0x5f, 0x8a) + mix(0x43, 0x60);
  const pick = (id: string) => {
    const l = all.profiles.find(p => p.id === id);
    if (l) app.updateMe(l, { pending: [] });
    router.replace('/(tabs)');
  };
  return (
    <View style={{ flex: 1, backgroundColor: '#0A5F43' }}>
      <Image source={BG} resizeMode="stretch" style={{ position: 'absolute', top: 0, left: 0, width, height: '100%' }} />
      <SafeAreaView style={{ flex: 1 }} edges={['bottom', 'left', 'right']}>
        <ScrollView contentContainerStyle={{ flexGrow: 1, paddingBottom: 16 }} bounces={false}>
          <Hero clip="sitting" label="Bagha sitting, smiling and blinking" fade={fade} focus={0.45} style={{ maxHeight: width * 1.05 }} />
          <View style={{ paddingHorizontal: 20, marginTop: -14, gap: 4 }}>
            <Text style={{ fontFamily: F.head, fontSize: 32, lineHeight: 38, color: '#fff', textAlign: 'center', textShadowColor: 'rgba(0,0,0,0.25)', textShadowOffset: { width: 0, height: 2 }, textShadowRadius: 10 }}>
              Who’s going <Text style={{ color: C.yellow }}>first?</Text>
            </Text>
            <Text style={{ fontFamily: F.bold, fontSize: 16, color: '#fff', textAlign: 'center', opacity: 0.95 }}>Tap a name to start. You can switch person any time from the top right.</Text>
          </View>
          <View style={{ paddingHorizontal: 18, gap: 8, marginTop: 16 }}>
            {all.profiles.map((p, i) => (
              <Pressable key={p.id} accessibilityRole="button" accessibilityLabel={`Start as ${p.name}`} onPress={() => pick(p.id)}
                style={({ pressed }) => ({ backgroundColor: '#fff', borderRadius: 16, minHeight: 56, paddingLeft: 10, paddingRight: 14, flexDirection: 'row', alignItems: 'center', gap: 10, opacity: pressed ? 0.85 : 1 })}>
                <View style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: LEARNER_COLORS[i % LEARNER_COLORS.length], alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{ fontFamily: F.black, color: '#fff', fontSize: 16 }}>{p.name[0]?.toUpperCase()}</Text>
                </View>
                <Text numberOfLines={1} style={{ flex: 1, fontFamily: F.black, fontSize: 17, color: C.ink }}>
                  {p.name} <Text style={{ fontFamily: F.body, fontSize: 14, color: C.mute }}>· {p.track === 'kids' ? 'Child' : 'Grown-up'}</Text>
                </Text>
                <Text style={{ fontFamily: F.black, fontSize: 22, color: C.green }}>›</Text>
              </Pressable>
            ))}
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
