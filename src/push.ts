import Constants from 'expo-constants';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import { ASK_URL } from './ask';

// Lets our server send a notification to this phone later (for example a friendly nudge to people who
// haven't started their free trial). It only runs if the person has already allowed notifications for
// their daily reminder, never asks again, and sends no names: just the phone's notification address,
// whether it has a plan, and the platform. Once a day at most.
export async function registerPush(pro: boolean, day: number, lastDay: number | undefined, done: (day: number) => void) {
  if (Platform.OS === 'web' || lastDay === day) return;
  try {
    const perm = await Notifications.getPermissionsAsync();
    if (perm.status !== 'granted') return;
    const projectId = Constants.expoConfig?.extra?.eas?.projectId;
    const { data: token } = await Notifications.getExpoPushTokenAsync({ projectId });
    if (!token) return;
    const r = await fetch(`${ASK_URL}/push`, { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token, pro, platform: Platform.OS, v: Constants.expoConfig?.version || '' }) });
    if (r.ok) done(day);
  } catch {}
}
