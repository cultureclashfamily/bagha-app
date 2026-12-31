// Sends the active learner's streak to the iPhone Home Screen and Lock Screen widgets.
// The widget works out Bagha's mood itself as the day goes on (same rules as the app), so this only
// needs to run when progress changes or the app opens. Does nothing on Android, on the web, or on an
// older build without the widget.
import { ExtensionStorage } from '@bacons/apple-targets';
import { Platform } from 'react-native';
import { PH } from './content';
import type { AppState } from './store';
import { realDay } from './store';

const GROUP = 'group.com.cultureclashfamily.bagha';
// A different phrase each day, from the learner's own track (none with a name gap in them).
function phraseOfDay(track: 'kids' | 'adults', day: number) {
  const ids = Object.keys(PH).filter((k) => PH[k].track === track && !PH[k].rom.includes('…') && PH[k].rom.length <= 22);
  const p = ids.length ? PH[ids[day % ids.length]] : null;
  return p ? { rom: p.rom, en: p.en } : { rom: 'Kita khobor?', en: 'How are you?' };
}

let last = '';
// force: write and refresh even if nothing changed (when the app opens), so a widget iOS hasn't refreshed catches up.
export function syncWidget(s: AppState, force = false) {
  if (Platform.OS !== 'ios') return;
  const q = s.profiles.find((p) => p.id === s.active) || s.profiles[0];
  const day = realDay();
  const ph = phraseOfDay(q?.track || 'adults', day);
  const data = q
    ? { has: 1, lastDone: q.lastDone ?? -1, startDay: q.startDay, streak: q.streak, shields: q.shields, happy: q.happy, name: q.name, rom: ph.rom, en: ph.en }
    : { has: 0, lastDone: -1, startDay: day, streak: 0, shields: 0, happy: 70, name: '', rom: ph.rom, en: ph.en };
  const json = JSON.stringify(data);
  if (json === last && !force) return;
  last = json;
  try {
    new ExtensionStorage(GROUP).set('bagha', json);
    ExtensionStorage.reloadWidget('BaghaWidget');
    ExtensionStorage.reloadWidget();
  } catch { /* the widget isn't in this build */ }
}

// True if the widget has been on the Home or Lock Screen in the last 2 weeks.
export function widgetAdded(): boolean {
  if (Platform.OS !== 'ios') return false;
  try {
    const v = Number(new ExtensionStorage(GROUP).get('widgetSeen') || 0);
    return v > 0 && Date.now() / 1000 - v < 14 * 86400;
  } catch { return false; }
}
