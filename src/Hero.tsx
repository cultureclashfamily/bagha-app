// A big, full-width video of Bagha that fills the space it's given and fades into the page below.
import { useState } from 'react';
import { Image, StyleProp, View, ViewStyle } from 'react-native';
import { useVideoPlayer, VideoView } from 'expo-video';
import { CLIPS, ClipName, useWebAutoplay } from './BaghaVideo';
import { C } from './theme';

const FADE = require('../assets/img/fade.png');

export function Hero({ clip, label, fade = C.bg, children, style, height, focus = 0 }: {
  clip: ClipName; label: string; fade?: string; children?: React.ReactNode; style?: StyleProp<ViewStyle>;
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
  // The clips are square. Fit them to the screen width (zooming in at most 5%, so they stay sharp),
  // pinned to the top so Bagha's head never gets cut off. Any space left below is the page colour.
  const size = Math.min(Math.max(box.w, box.h), box.w * 1.05);
  const bottom = Math.min(size, box.h), fadeH = bottom * 0.45;
  return (
    <View style={[height ? { height, flexShrink: 1, minHeight: 120 } : { flex: 1, minHeight: 120 }, { overflow: 'hidden', backgroundColor: fade }, style]} accessible accessibilityRole="image" accessibilityLabel={label}
      onLayout={e => setBox({ w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height })}>
      {size > 0 && (
        <VideoView player={player} style={{ position: 'absolute', top: -Math.max(0, size - box.h) * focus, left: (box.w - size) / 2, width: size, height: size }}
          contentFit="cover" nativeControls={false} allowsPictureInPicture={false} />
      )}
      {size > 0 && <Image source={FADE} resizeMode="stretch" style={{ position: 'absolute', left: 0, right: 0, top: bottom - fadeH + 1, width: '100%', height: fadeH, tintColor: fade }} />}
      {/* A solid strip on the bottom edge, so no line of video shows through where the fade meets the page. */}
      {size > 0 && <View style={{ position: 'absolute', left: 0, right: 0, top: bottom - 3, height: 6, backgroundColor: fade }} />}
      {children}
    </View>
  );
}
