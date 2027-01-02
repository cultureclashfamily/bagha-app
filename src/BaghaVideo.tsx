// Bagha's animated clips, by mood, playing silently inside the white circle.
import { useVideoPlayer, VideoView } from 'expo-video';
import { View } from 'react-native';
import type { Pool } from './store';
import { Pet, s } from './ui';
import { pick } from './store';

export const CLIPS = {
  happy: require('../assets/vid/happy.mp4'),
  sad: require('../assets/vid/sad.mp4'),
  crying: require('../assets/vid/crying.mp4'),
  welcome: require('../assets/vid/welcome.mp4'),
  sleeping: require('../assets/vid/sleeping.mp4'),
  celebrate: require('../assets/vid/celebrate.mp4'),
  talking: require('../assets/vid/talking.mp4'),
  cheer: require('../assets/vid/cheer.mp4'),
  amazing: require('../assets/vid/amazing.mp4'),
  adventure: require('../assets/vid/adventure.mp4'),
  hello: require('../assets/vid/hello.mp4'),
  waterfall: require('../assets/vid/waterfall.mp4'),
  rainbow: require('../assets/vid/rainbow.mp4'),
};
export type ClipName = keyof typeof CLIPS;
const BY_MOOD: Partial<Record<Pool, ClipName>> = {
  happy: 'welcome', ready: 'hello', waiting: 'welcome', sad: 'sad', tears: 'crying',
  back: 'welcome', sleepy: 'sleeping', cheer: 'amazing', talk: 'talking',
};

function Clip({ clip, size, label }: { clip: ClipName; size: number; label: string }) {
  const player = useVideoPlayer(CLIPS[clip], p => {
    p.muted = true;
    p.loop = clip !== 'welcome'; // welcome back plays once
    p.audioMixingMode = 'mixWithOthers'; // never interrupts the lesson recordings
    p.play();
  });
  return (
    <View style={[s.pet, { width: size, height: size, borderRadius: size / 2 }]} accessible accessibilityRole="image" accessibilityLabel={label}>
      <VideoView player={player} style={{ width: size, height: size }} contentFit="cover" nativeControls={false} allowsPictureInPicture={false} />
    </View>
  );
}

export function BaghaVideo({ mood, size = 200, label = 'Bagha the tiger cub' }: { mood: Pool; size?: number; label?: string }) {
  const clip = BY_MOOD[mood];
  if (!clip) return <Pet img={pick(mood)} size={size} label={label} />;
  return <Clip key={clip} clip={clip} size={size} label={label} />;
}
