export type NotificationPreferences = {
  orderStatuses: boolean;
  passwordChanges: boolean;
  specialOffers: boolean;
  newsletter: boolean;
};

export type NotificationKey = keyof NotificationPreferences;

export const DEFAULT_NOTIFICATIONS: NotificationPreferences = {
  orderStatuses: true,
  passwordChanges: true,
  specialOffers: true,
  newsletter: true,
};

// Display order and labels for the checkboxes.
export const NOTIFICATION_OPTIONS: readonly { key: NotificationKey; label: string }[] = [
  { key: 'orderStatuses', label: 'Order statuses' },
  { key: 'passwordChanges', label: 'Password changes' },
  { key: 'specialOffers', label: 'Special offers' },
  { key: 'newsletter', label: 'Newsletter' },
];
