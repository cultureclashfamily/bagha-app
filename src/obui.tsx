// Building blocks for the onboarding screens.
import React from 'react';
import { Image, Pressable, Text, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { C, F } from './theme';
import { Btn, s } from './ui';

// Full-screen page with a big video of Bagha, a headline and buttons at the bottom. Never scrolls.
// Same look as the approved prototype: the page fades from deep green to warm yellow (or rainy blue
// on the "he cries" page), the video melts into it, and the words are white.
const LOOKS = {
  green: { img: require('../assets/img/bg-green.png'), stops: [[0, '#0A5F43'], [0.48, '#0E8A60'], [1, '#F7D36B']], em: C.yellow },
  rain: { img: require('../assets/img/bg-rain.png'), stops: [[0, '#22394A'], [0.5, '#3F5F75'], [1, '#C9D9E4']], em: '#A9DBFF' },
} as const;
const hex = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
// The colour of the page's fade at a point down the screen (0 = top, 1 = bottom).
function colourAt(stops: readonly (readonly [number, string])[], t: number) {
  for (let i = 1; i < stops.length; i++) {
    const [a, ca] = stops[i - 1], [b, cb] = stops[i];
    if (t <= b || i === stops.length - 1) {
      const u = Math.max(0, Math.min(1, (t - a) / (b - a))), x = hex(ca), y = hex(cb);
      return '#' + x.map((v, j) => Math.round(v + (y[j] - v) * u).toString(16).padStart(2, '0')).join('');
    }
  }
  return stops[0][1];
}

export function HeroPage({ look = 'green', hero, title, em, after = '', text, buttons }: {
  bg?: string; look?: keyof typeof LOOKS; hero: React.ReactNode; title: string; em?: string; after?: string; text: string;
  buttons: { title: string; onPress: () => void; ghost?: boolean }[];
}) {
  const { width, height } = useWindowDimensions();
  const L = LOOKS[look];
  // The video takes the height it needs (shrinking on short phones); any spare room goes around the words.
  const heroH = width * 1.05;
  const fade = colourAt(L.stops, Math.min(0.75, heroH / height));
  const sized = React.isValidElement<{ height?: number; fade?: string }>(hero) ? React.cloneElement(hero, { height: heroH, fade }) : hero;
  const shadow = { textShadowColor: 'rgba(0,0,0,0.25)', textShadowOffset: { width: 0, height: 2 }, textShadowRadius: 10 };
  return (
    <View style={{ flex: 1, backgroundColor: L.stops[0][1] }}>
      <Image source={L.img} resizeMode="stretch" style={{ position: 'absolute', top: 0, left: 0, width, height: '100%' }} />
      <SafeAreaView style={{ flex: 1 }} edges={['bottom', 'left', 'right']}>
        {sized}
        <View style={{ flexGrow: 1, flexShrink: 0, justifyContent: 'center', paddingHorizontal: 22, gap: 8, marginTop: -6 }}>
          <Text numberOfLines={2} adjustsFontSizeToFit minimumFontScale={0.7} style={{ fontFamily: F.head, fontSize: 40, lineHeight: 50, color: '#fff', textAlign: 'center', ...shadow }}>
            {title}{em ? <Text style={{ color: L.em }}> {em}</Text> : null}{after}
          </Text>
          <Text numberOfLines={3} adjustsFontSizeToFit minimumFontScale={0.8} style={{ fontFamily: F.bold, fontSize: 18, lineHeight: 25, textAlign: 'center', color: '#fff', opacity: 0.95, ...shadow, textShadowRadius: 6 }}>{text}</Text>
        </View>
        <View style={[s.footer, { backgroundColor: 'transparent', paddingTop: 16 }]}>
          {buttons.map(b => (
            <Btn key={b.title} kind={b.ghost ? 'ghost' : 'yellow'} title={b.title} onPress={b.onPress}
              style={b.ghost
                ? { minHeight: 60, backgroundColor: 'rgba(255,255,255,0.92)', borderColor: '#fff' }
                : { minHeight: 60, borderWidth: 3, borderColor: 'rgba(255,255,255,0.55)', shadowColor: '#C98A00', shadowOffset: { width: 0, height: 5 }, shadowOpacity: 1, shadowRadius: 0, elevation: 4 }} />
          ))}
        </View>
      </SafeAreaView>
    </View>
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
