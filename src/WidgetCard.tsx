// "Put Bagha on your Home Screen" card. iPhone only. Shows after the first lesson, hides once the
// widget is on the Home Screen. If closed, it comes back once, at a 3-day streak.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Image, Platform, Pressable, Text, View } from 'react-native';
import { C, F } from './theme';
import { widgetAdded } from './widget';

const KEY = 'bagha.widgetCard';
type Seen = { closedAt?: number; closedStreak?: number };

export function WidgetCard({ streak, started }: { streak: number; started: boolean }) {
  const [state, setState] = useState<Seen | null>(null);
  const [added] = useState(() => Platform.OS !== 'ios' || widgetAdded());
  useEffect(() => {
    if (Platform.OS !== 'ios') return;
    AsyncStorage.getItem(KEY).then((v) => setState(v ? JSON.parse(v) : {})).catch(() => setState({}));
  }, []);
  if (Platform.OS !== 'ios' || !started || added || !state) return null;
  const closed = state.closedAt != null;
  if (closed && !(streak >= 3 && (state.closedStreak ?? 0) < 3)) return null;
  const close = () => {
    const v = { closedAt: Date.now(), closedStreak: streak };
    setState(v); AsyncStorage.setItem(KEY, JSON.stringify(v)).catch(() => {});
  };
  return (
    <Pressable accessibilityRole="button" accessibilityLabel="Put Bagha on your Home Screen. Show me how." onPress={() => router.push('/widget-guide')}
      style={({ pressed }) => ({ borderRadius: 22, backgroundColor: pressed ? '#2A2117' : '#3A2D1F', padding: 12, flexDirection: 'row', alignItems: 'center', gap: 12 })}>
      <Image source={require('../assets/img/widget/sad.jpg')} style={{ width: 64, height: 64, borderRadius: 16 }} accessibilityIgnoresInvertColors />
      <View style={{ flex: 1, gap: 2 }}>
        <Text style={{ fontFamily: F.head, fontSize: 18, lineHeight: 21, color: '#fff' }}>Put me on your Home Screen</Text>
        <Text style={{ fontFamily: F.bold, fontSize: 13, lineHeight: 17, color: '#FFD9A8' }}>{streak >= 3 ? `See your ${streak}-day streak every time you unlock` : 'I’ll remind you when it’s lesson time'}</Text>
        <Text style={{ fontFamily: F.black, fontSize: 13, color: C.yellow, marginTop: 4 }}>Show me how ›</Text>
      </View>
      <Pressable accessibilityRole="button" accessibilityLabel="Not now" onPress={close} hitSlop={12} style={{ alignSelf: 'flex-start', width: 28, height: 28, borderRadius: 14, backgroundColor: 'rgba(255,255,255,0.14)', alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ color: '#fff', fontFamily: F.black, fontSize: 14 }}>✕</Text>
      </Pressable>
    </Pressable>
  );
}
