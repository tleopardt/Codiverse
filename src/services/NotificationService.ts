// Push notifications via @notifee/react-native
// Run: npm install @notifee/react-native && cd ios && pod install
// All calls are no-ops until the package is installed.

const STREAK_CHANNEL = 'streak-reminder';
const STREAK_NOTIF_ID = 'daily-streak-risk';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function getNotifee(): Promise<any | null> {
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    return require('@notifee/react-native').default;
  } catch {
    return null;
  }
}

export const NotificationService = {
  async requestPermission(): Promise<void> {
    const notifee = await getNotifee();
    if (!notifee) return;
    await notifee.requestPermission();
    await notifee.createChannel({
      id: STREAK_CHANNEL,
      name: 'Streak Reminders',
      vibration: true,
    });
  },

  async scheduleStreakReminder(): Promise<void> {
    const notifee = await getNotifee();
    if (!notifee) return;
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { TriggerType } = require('@notifee/react-native');

    const trigger8pm = new Date();
    trigger8pm.setHours(20, 0, 0, 0);
    if (trigger8pm.getTime() <= Date.now()) {
      trigger8pm.setDate(trigger8pm.getDate() + 1);
    }

    await notifee.createTriggerNotification(
      {
        id: STREAK_NOTIF_ID,
        title: 'Your streak is at risk 🔥',
        body: 'Complete a step today to keep your streak alive!',
        android: { channelId: STREAK_CHANNEL, pressAction: { id: 'default' } },
      },
      { type: TriggerType.TIMESTAMP, timestamp: trigger8pm.getTime(), repeatFrequency: 1 },
    );
  },

  async cancelStreakReminder(): Promise<void> {
    const notifee = await getNotifee();
    if (!notifee) return;
    await notifee.cancelNotification(STREAK_NOTIF_ID);
  },
};
