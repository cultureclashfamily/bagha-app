import * as Updates from 'expo-updates';

let checking = false, last = 0;
/** Set by the lesson screen while it's open, so an update never restarts the app mid-lesson. */
export const lessonOpen = { v: false };

/** When the app comes back from the background, fetch any new update and apply it straight away
 *  (unless someone is in the middle of a lesson; then it applies the next time the app opens). */
export async function updateOnResume() {
  if (__DEV__ || !Updates.isEnabled || checking || Date.now() - last < 5 * 60 * 1000) return;
  checking = true; last = Date.now();
  try {
    const r = await Updates.checkForUpdateAsync();
    if (!r.isAvailable) return;
    await Updates.fetchUpdateAsync();
    if (!lessonOpen.v) await Updates.reloadAsync();
  } catch {} finally { checking = false; }
}
