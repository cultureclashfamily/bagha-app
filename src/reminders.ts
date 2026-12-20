// Bagha's daily reminder, scheduled on the phone itself (no server needed).
import * as Notifications from 'expo-notifications';
import { AndroidImportance } from 'expo-notifications';
import { Platform } from 'react-native';

Notifications.setNotificationHandler({
  handleNotification: async () => ({ shouldShowBanner: true, shouldShowList: true, shouldPlaySound: false, shouldSetBadge: false }),
});

export async function scheduleDailyReminder(name: string, hour: number, minute = 0, goal?: string) {
  if (Platform.OS === 'web') return false;
  try {
    const perm = await Notifications.requestPermissionsAsync();
    if (!perm.granted) return false;
    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('lessons', { name: 'Lesson reminders', importance: AndroidImportance.DEFAULT });
    }
    await Notifications.cancelAllScheduledNotificationsAsync();
    await Notifications.scheduleNotificationAsync({
      content: goal
        ? { title: `${name}, Bagha’s waiting for you!`, body: `Your ${goal}-minute lesson is ready. Don’t upset Bagha!` }
        : { title: `Bagha’s ready for you, ${name}!`, body: 'Just 3 minutes of Sylheti keeps him happy.' },
      trigger: { type: Notifications.SchedulableTriggerInputTypes.DAILY, hour, minute, channelId: 'lessons' },
    });
    return true;
  } catch {
    return false;
  }
}
