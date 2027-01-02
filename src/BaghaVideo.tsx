// Bagha's animated clips, by mood, playing silently inside the white circle.
import { useEffect } from 'react';
import { useVideoPlayer, VideoPlayer, VideoView } from 'expo-video';
import { AppState, Platform, View } from 'react-native';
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
  jumping: require('../assets/vid/jumping.mp4'),
  sitting: require('../assets/vid/sitting.mp4'),
};
export type ClipName = keyof typeof CLIPS;
const BY_MOOD: Partial<Record<Pool, ClipName>> = {
  happy: 'welcome', ready: 'hello', waiting: 'welcome', sad: 'sad', tears: 'crying',
  back: 'welcome', sleepy: 'sleeping', cheer: 'amazing', talk: 'talking',
};

// In a browser the first play() can fire before the video is on the page, so keep nudging it until it runs.
export function useWebAutoplay(player: VideoPlayer) {
  // Phones pause videos when you leave the app; start Bagha moving again as soon as you come back.
  useEffect(() => {
    const sub = AppState.addEventListener('change', st => { if (st === 'active') { try { player.play(); } catch {} } });
    return () => sub.remove();
  }, [player]);
  useEffect(() => {
    if (Platform.OS !== 'web') return;
    let n = 0;
    const t = setInterval(() => { if (player.playing || n++ > 20) clearInterval(t); else try { player.play(); } catch {} }, 300);
    return () => clearInterval(t);
  }, [player]);
}

function Clip({ clip, size, label, once }: { clip: ClipName; size: number; label: string; once?: boolean }) {
  const player = useVideoPlayer(CLIPS[clip], p => {
    p.muted = true;
    p.loop = !once; // "welcome back" plays once
    p.audioMixingMode = 'mixWithOthers'; // never interrupts the lesson recordings
    p.play();
  });
  useWebAutoplay(player);
  return (
    <View style={[s.pet, { width: size, height: size, borderRadius: size / 2 }]} accessible accessibilityRole="image" accessibilityLabel={label}>
      <VideoView player={player} style={{ width: size, height: size }} contentFit="cover" nativeControls={false} allowsPictureInPicture={false} />
    </View>
  );
}

export function BaghaVideo({ mood, size = 200, label = 'Bagha the tiger cub' }: { mood: Pool; size?: number; label?: string }) {
  const clip = BY_MOOD[mood];
  if (!clip) return <Pet img={pick(mood)} size={size} label={label} />;
  return <Clip key={mood} clip={clip} size={size} label={label} once={mood === 'back'} />;
}
