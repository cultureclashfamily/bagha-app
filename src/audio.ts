// Plays the family's recordings. One player is reused so clips never overlap.
import { AudioPlayer, createAudioPlayer, setAudioModeAsync } from 'expo-audio';
import { AUDIO } from './audioMap';

let player: AudioPlayer | null = null;
let modeSet = false;

export const hasAudio = (id: string) => id in AUDIO;

export async function playPhrase(id: string, slow = false) {
  const src = AUDIO[id];
  if (src == null) return false;
  try {
    if (!modeSet) { modeSet = true; await setAudioModeAsync({ playsInSilentMode: true }); }
    if (!player) player = createAudioPlayer(src);
    else player.replace(src);
    player.setPlaybackRate(slow ? 0.7 : 1);
    await player.seekTo(0);
    player.play();
    return true;
  } catch {
    return false;
  }
}
