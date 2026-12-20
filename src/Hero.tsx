// A big, full-width video of Bagha that fills the space it's given and fades into the page below.
import { useState } from 'react';
import { Image, StyleProp, View, ViewStyle } from 'react-native';
import { useVideoPlayer, VideoView } from 'expo-video';
import { CLIPS, ClipName } from './BaghaVideo';
import { C } from './theme';

const FADE = require('../assets/img/fade.png');

export function Hero({ clip, label, fade = C.bg, children, style }: {
  clip: ClipName; label: string; fade?: string; children?: React.ReactNode; style?: StyleProp<ViewStyle>;
}) {
  const player = useVideoPlayer(CLIPS[clip], p => {
    p.muted = true;
    p.loop = true;
    p.audioMixingMode = 'mixWithOthers';
    p.play();
  });
  const [box, setBox] = useState({ w: 0, h: 0 });
  // The clips are square: grow to cover the box, pinned to the top so Bagha's head never gets cut off.
  const size = Math.max(box.w, box.h);
  return (
    <View style={[{ flex: 1, minHeight: 120, overflow: 'hidden' }, style]} accessible accessibilityRole="image" accessibilityLabel={label}
      onLayout={e => setBox({ w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height })}>
      {size > 0 && (
        <VideoView player={player} style={{ position: 'absolute', top: 0, left: (box.w - size) / 2, width: size, height: size }}
          contentFit="cover" nativeControls={false} allowsPictureInPicture={false} />
      )}
      <Image source={FADE} resizeMode="stretch" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, width: '100%', height: '38%', tintColor: fade }} />
      {children}
    </View>
  );
}
