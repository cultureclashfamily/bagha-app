// Shared building blocks: screens with a fixed bottom bar, buttons, cards, Bagha's picture.
import React from 'react';
import { Image, Pressable, ScrollView, StyleProp, StyleSheet, Text, TextStyle, View, ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { C, F, LEARNER_COLORS } from './theme';
import { IMAGES, ImgName } from './images';
import type { Learner } from './store';

// A scrolling screen. Anything in `footer` stays fixed at the bottom; the content scrolls above it.
export function Screen({ children, footer, scroll = true, style }: { children: React.ReactNode; footer?: React.ReactNode; scroll?: boolean; style?: StyleProp<ViewStyle> }) {
  return (
    <SafeAreaView style={s.safe} edges={['top', 'left', 'right', ...(footer ? (['bottom'] as const) : [])]}>
      {scroll ? (
        <ScrollView contentContainerStyle={[s.content, style]} keyboardShouldPersistTaps="handled">{children}</ScrollView>
      ) : (
        <View style={[s.content, { flex: 1 }, style]}>{children}</View>
      )}
      {footer ? <View style={s.footer}>{footer}</View> : null}
    </SafeAreaView>
  );
}

type BtnKind = 'yellow' | 'green' | 'ghost' | 'dark';
export function Btn({ title, onPress, kind = 'green', disabled, style, small }: { title: string; onPress?: () => void; kind?: BtnKind; disabled?: boolean; style?: StyleProp<ViewStyle>; small?: boolean }) {
  const bg = { yellow: C.yellow, green: C.green, ghost: '#fff', dark: '#173B2E' }[kind];
  const fg = kind === 'yellow' ? '#3B2314' : kind === 'ghost' ? C.green : '#fff';
  return (
    <Pressable accessibilityRole="button" accessibilityState={{ disabled: !!disabled }} onPress={disabled ? undefined : onPress}
      style={({ pressed }) => [s.btn, small && s.btnSmall, { backgroundColor: bg, opacity: disabled ? 0.45 : pressed ? 0.85 : 1 },
        kind === 'ghost' && { borderWidth: 3, borderColor: C.green }, style]}>
      <Text style={[s.btnText, small && { fontSize: 16 }, { color: fg }]}>{title}</Text>
    </Pressable>
  );
}

export const T = ({ children, style, kind = 'body', numberOfLines }: { children: React.ReactNode; style?: StyleProp<TextStyle>; kind?: 'h1' | 'h2' | 'h3' | 'body' | 'bold' | 'mute' | 'label' | 'rom'; numberOfLines?: number }) => (
  <Text numberOfLines={numberOfLines} style={[s[kind], style]}>{children}</Text>
);

export const Card = ({ children, style }: { children: React.ReactNode; style?: StyleProp<ViewStyle> }) => <View style={[s.card, style]}>{children}</View>;

export const Pill = ({ title, bg = C.yellowSoft, color = '#5A3A10' }: { title: string; bg?: string; color?: string }) => (
  <View style={[s.pill, { backgroundColor: bg }]}><Text style={[s.pillText, { color }]}>{title}</Text></View>
);

export const Bar = ({ pct, color = C.green, h = 10 }: { pct: number; color?: string; h?: number }) => (
  <View style={[s.bar, { height: h }]}><View style={{ width: `${Math.max(0, Math.min(100, pct))}%`, height: '100%', backgroundColor: color, borderRadius: h }} /></View>
);

// Bagha always on a white circle, full face showing.
export const Pet = ({ img, size = 200, label }: { img: ImgName; size?: number; label?: string }) => (
  <View style={[s.pet, { width: size, height: size, borderRadius: size / 2 }]} accessible accessibilityRole="image" accessibilityLabel={label || 'Bagha the tiger cub'}>
    <Image source={IMAGES[img]} style={{ width: size * 0.84, height: size * 0.84 }} resizeMode="contain" />
  </View>
);

export const Avatar = ({ p, all, size = 36 }: { p: Learner; all: Learner[]; size?: number }) => (
  <View style={{ width: size, height: size, borderRadius: size / 2, alignItems: 'center', justifyContent: 'center', backgroundColor: LEARNER_COLORS[Math.max(0, all.indexOf(p)) % LEARNER_COLORS.length] }}>
    <Text style={{ color: '#fff', fontFamily: F.head, fontSize: size * 0.45, lineHeight: size * 0.6 }}>{(p.name || '?').trim().charAt(0).toUpperCase()}</Text>
  </View>
);

export const Bubble = ({ text }: { text: string }) => (
  <View style={{ alignItems: 'center' }}>
    <View style={s.bubble}><Text style={s.bubbleText}>{text}</Text></View>
    <View style={s.bubbleTail} />
  </View>
);

export const IconBtn = ({ label, onPress, glyph }: { label: string; onPress: () => void; glyph: string }) => (
  <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress} hitSlop={10} style={s.iconBtn}>
    <Text style={{ fontSize: 22, color: C.mute, fontFamily: F.bold }}>{glyph}</Text>
  </Pressable>
);

export const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  content: { padding: 18, gap: 12, flexGrow: 1 },
  footer: { paddingHorizontal: 18, paddingTop: 10, paddingBottom: 12, gap: 10, backgroundColor: C.bg },
  btn: { minHeight: 56, borderRadius: 18, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 18 },
  btnSmall: { minHeight: 42, borderRadius: 14, paddingHorizontal: 16 },
  btnText: { fontFamily: F.black, fontSize: 18 },
  h1: { fontFamily: F.head, fontSize: 34, lineHeight: 40, color: C.ink },
  h2: { fontFamily: F.head, fontSize: 26, lineHeight: 32, color: C.ink },
  h3: { fontFamily: F.headB, fontSize: 22, lineHeight: 28, color: C.ink },
  body: { fontFamily: F.body, fontSize: 16, lineHeight: 22, color: C.ink },
  bold: { fontFamily: F.black, fontSize: 16, lineHeight: 22, color: C.ink },
  mute: { fontFamily: F.body, fontSize: 15, lineHeight: 21, color: C.mute },
  label: { fontFamily: F.black, fontSize: 12, letterSpacing: 0.8, color: C.mute },
  rom: { fontFamily: F.head, fontSize: 30, lineHeight: 38, color: C.green, textAlign: 'center' },
  card: { backgroundColor: C.card, borderRadius: 20, padding: 16 },
  pill: { alignSelf: 'flex-start', borderRadius: 999, paddingHorizontal: 12, paddingVertical: 5 },
  pillText: { fontFamily: F.black, fontSize: 13 },
  bar: { backgroundColor: C.line, borderRadius: 999, overflow: 'hidden', width: '100%' },
  pet: { backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', alignSelf: 'center', overflow: 'hidden' },
  bubble: { backgroundColor: '#fff', borderRadius: 20, paddingHorizontal: 18, paddingVertical: 10 },
  bubbleText: { fontFamily: F.head, fontSize: 24, color: C.green },
  bubbleTail: { width: 0, height: 0, borderLeftWidth: 10, borderRightWidth: 10, borderTopWidth: 10, borderLeftColor: 'transparent', borderRightColor: 'transparent', borderTopColor: '#fff' },
  iconBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  between: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  center: { alignItems: 'center', gap: 8 },
});
