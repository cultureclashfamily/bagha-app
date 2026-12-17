// Plays the family's recordings. One player is reused so clips never overlap.
import { AudioPlayer, createAudioPlayer, setAudioModeAsync } from 'expo-audio';
import { AUDIO } from './audioMap';

let player: AudioPlayer | null = null;
let modeSet = false;

export const hasAudio = (id: string) => id in AUDIO;

let endSub: { remove: () => void } | null = null;

// onEnd runs once when the clip finishes (or straight away if it can't play).
export async function playPhrase(id: string, slow = false, onEnd?: () => void) {
  const src = AUDIO[id];
  endSub?.remove(); endSub = null;
  if (src == null) { onEnd?.(); return false; }
  try {
    if (!modeSet) { modeSet = true; await setAudioModeAsync({ playsInSilentMode: true }); }
    if (!player) player = createAudioPlayer(src);
    else player.replace(src);
    player.setPlaybackRate(slow ? 0.7 : 1);
    await player.seekTo(0);
    if (onEnd) {
      endSub = player.addListener('playbackStatusUpdate', st => { if (st.didJustFinish) { endSub?.remove(); endSub = null; onEnd(); } });
    }
    player.play();
    return true;
  } catch {
    onEnd?.();
    return false;
  }
}
