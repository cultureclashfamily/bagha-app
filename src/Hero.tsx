// A big, full-width video of Bagha that fills the space it's given and fades into the page below.
import { useState } from 'react';
import { StyleProp, View, ViewStyle, useWindowDimensions } from 'react-native';
import { useVideoPlayer, VideoView } from 'expo-video';
import { CLIPS, ClipName, useWebAutoplay } from './BaghaVideo';
import { C } from './theme';

const STRIPS = 36;

// The deep-green page background (bg-green-deep.png) is a gradient down the whole screen:
// #0A5F43 at the top, #0E8A60 at 48%, #3FA876 at the bottom. This gives its colour at a point, so a
// Bagha video can fade into exactly the green behind it, with no visible edge.
export function deepGreenAt(f: number) {
  const stops: [number, number[]][] = [[0, [0x0a, 0x5f, 0x43]], [0.48, [0x0e, 0x8a, 0x60]], [1, [0x3f, 0xa8, 0x76]]];
  const x = Math.max(0, Math.min(1, f));
  const j = x <= 0.48 ? 0 : 1, [a, ca] = stops[j], [b, cb] = stops[j + 1], u = (x - a) / (b - a);
  return '#' + ca.map((c, k) => Math.round(c + (cb[k] - c) * u).toString(16).padStart(2, '0')).join('');
}

export function Hero({ clip, label, fade: fadeIn = C.bg, deepGreen, children, style, height, focus = 0 }: {
  clip: ClipName; label: string; fade?: string;
  /** On a deep-green page: fade into the exact green at the bottom of the video (works out the colour itself). */
  deepGreen?: boolean; children?: React.ReactNode; style?: StyleProp<ViewStyle>;
  /** A set height (it can still shrink on short phones) instead of filling all the free space. */
  height?: number;
  /** When the video is taller than the space, which part to show: 0 = top (default), 1 = bottom. */
  focus?: number;
}) {
  const player = useVideoPlayer(CLIPS[clip], p => {
    p.muted = true;
    p.loop = true;
    p.audioMixingMode = 'mixWithOthers';
    p.play();
  });
  useWebAutoplay(player);
  const [box, setBox] = useState({ w: 0, h: 0 });
  const screenH = useWindowDimensions().height;
  // The clips are square. Fit them to the screen width (zooming in at most 5%, so they stay sharp),
  // pinned to the top so Bagha's head never gets cut off. Any space left below is the page colour.
  const size = Math.min(Math.max(box.w, box.h), box.w * 1.05);
  const bottom = Math.min(size, box.h), fadeH = bottom * 0.45;
  const fade = deepGreen ? deepGreenAt(box.h / screenH) : fadeIn;
  return (
    <View style={[height ? { height, flexShrink: 1, minHeight: 120 } : { flex: 1, minHeight: 120 }, { overflow: 'hidden', backgroundColor: fade }, style]} accessible accessibilityRole="image" accessibilityLabel={label}
      onLayout={e => setBox({ w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height })}>
      {size > 0 && (
        <VideoView player={player} style={{ position: 'absolute', top: -Math.max(0, size - box.h) * focus, left: (box.w - size) / 2, width: size, height: size }}
          contentFit="cover" nativeControls={false} allowsPictureInPicture={false} />
      )}
      {size > 0 && Array.from({ length: STRIPS }, (_, k) => {
        // The fade is drawn as thin strips of the page colour, each a little more solid, so it always
        // ends fully solid at the bottom edge (a tinted image didn't in some browsers, leaving a line).
        // Whole-pixel edges so strips never overlap (no bright bands); eases in and out so the end is seamless.
        const y0 = Math.round(bottom - fadeH + (k * fadeH) / STRIPS), y1 = Math.round(bottom - fadeH + ((k + 1) * fadeH) / STRIPS);
        const x = (k + 1) / STRIPS, a = x * x * (3 - 2 * x);
        return <View key={k} style={{ position: 'absolute', left: 0, right: 0, top: y0, height: Math.max(0, y1 - y0), backgroundColor: fade, opacity: a }} />;
      })}
      {/* A solid strip on the bottom edge, so no line of video shows through where the fade meets the page. */}
      {size > 0 && <View style={{ position: 'absolute', left: 0, right: 0, top: bottom - 3, height: 6, backgroundColor: fade }} />}
      {children}
    </View>
  );
}
