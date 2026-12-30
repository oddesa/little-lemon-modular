import type { KeyValueStore } from '@/core/storage';
import { DEFAULT_NOTIFICATIONS, type NotificationPreferences } from '../model/notifications';

const NOTIFICATIONS_KEY = 'profile.notifications';

export function createNotificationsRepository(store: KeyValueStore) {
  return {
    // Merging over the defaults means a preference added in a later version
    // still gets a value for users who saved before it existed.
    async get(): Promise<NotificationPreferences> {
      const saved = await store.get<Partial<NotificationPreferences>>(NOTIFICATIONS_KEY);
      return { ...DEFAULT_NOTIFICATIONS, ...(saved ?? {}) };
    },
    save: (preferences: NotificationPreferences) => store.set(NOTIFICATIONS_KEY, preferences),
  };
}

export type NotificationsRepository = ReturnType<typeof createNotificationsRepository>;
