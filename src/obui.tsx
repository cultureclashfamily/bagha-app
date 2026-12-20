// Building blocks for the onboarding screens.
import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { C, F } from './theme';
import { Btn, T, s } from './ui';

// Full-screen page with a big video of Bagha, a headline and buttons at the bottom. Never scrolls.
export function HeroPage({ bg, hero, title, em, after = '', text, buttons }: {
  bg: string; hero: React.ReactNode; title: string; em?: string; after?: string; text: string;
  buttons: { title: string; onPress: () => void; ghost?: boolean }[];
}) {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: bg }} edges={['bottom', 'left', 'right']}>
      {hero}
      <View style={{ paddingHorizontal: 22, gap: 8, marginTop: -6 }}>
        <Text style={{ fontFamily: F.head, fontSize: 38, lineHeight: 44, color: C.ink, textAlign: 'center' }}>
          {title}{em ? <Text style={{ color: C.green }}> {em}</Text> : null}{after}
        </Text>
        <T kind="bold" style={{ fontSize: 17, lineHeight: 24, textAlign: 'center', color: C.mute }}>{text}</T>
      </View>
      <View style={[s.footer, { backgroundColor: bg, paddingTop: 16 }]}>
        {buttons.map(b => <Btn key={b.title} kind={b.ghost ? 'ghost' : 'yellow'} title={b.title} onPress={b.onPress} style={{ minHeight: 60 }} />)}
      </View>
    </SafeAreaView>
  );
}

// Speech bubble over a video.
export const Say = ({ text }: { text: string }) => (
  <View style={{ position: 'absolute', top: 54, left: 18, backgroundColor: '#fff', borderRadius: 18, paddingHorizontal: 16, paddingVertical: 8, transform: [{ rotate: '-4deg' }] }}>
    <Text style={{ fontFamily: F.head, fontSize: 22, color: C.green }}>{text}</Text>
  </View>
);

// A tappable answer, with an optional tick box for multi-choice questions.
export function Opt({ title, sub, on, tick, onPress, small, tiny }: { title: string; sub?: string; on: boolean; tick?: boolean; onPress: () => void; small?: boolean; tiny?: boolean }) {
  return (
    <Pressable accessibilityRole="button" accessibilityState={{ selected: on }} onPress={onPress}
      style={{ flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: on ? C.mint : '#fff', borderWidth: 3, borderColor: on ? C.green : C.line,
        borderRadius: 18, paddingVertical: tiny ? 6 : small ? 10 : 14, paddingHorizontal: 14 }}>
      {tick && <Tick on={on} />}
      <View style={{ flex: 1, gap: 2 }}>
        <Text style={{ fontFamily: F.bold, fontSize: tiny ? 15 : small ? 16 : 18, color: on ? C.greenD : C.ink }}>{title}</Text>
        {sub ? <Text style={{ fontFamily: F.bold, fontSize: 13, color: C.mute }}>{sub}</Text> : null}
      </View>
    </Pressable>
  );
}

export const Tick = ({ on, size = 26 }: { on: boolean; size?: number }) => (
  <View style={{ width: size, height: size, borderRadius: 8, borderWidth: on ? 0 : 3, borderColor: C.line, backgroundColor: on ? C.green : '#fff', alignItems: 'center', justifyContent: 'center' }}>
    {on && <Text style={{ color: '#fff', fontFamily: F.black, fontSize: size * 0.6 }}>✓</Text>}
  </View>
);

// Small option chips in a 2-column grid (ages, reminder times).
export function Chips({ items, value, onPick, small }: { items: string[]; value: string; onPick: (v: string) => void; small?: boolean }) {
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
      {items.map(a => {
        const on = value === a;
        return (
          <Pressable key={a} accessibilityRole="button" accessibilityState={{ selected: on }} onPress={() => onPick(a)}
            style={{ width: '48%', minHeight: small ? 50 : 64, borderRadius: 18, borderWidth: 3, borderColor: on ? C.green : C.line, backgroundColor: on ? C.mint : '#fff', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 6 }}>
            <Text style={{ fontFamily: small ? F.bold : F.head, fontSize: small ? 14 : 24, color: on ? C.greenD : C.ink, textAlign: 'center' }}>{a}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}
