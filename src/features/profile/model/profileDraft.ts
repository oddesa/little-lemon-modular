import type { User } from '@/core/session';
import { NOTIFICATION_OPTIONS, type NotificationPreferences } from './notifications';

// Everything the Profile form edits, with optional fields filled in as empty strings
// so every input always has a string value.
export type ProfileDraft = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  avatarUri: string | null;
  notifications: NotificationPreferences;
};

export function toProfileDraft(user: User, notifications: NotificationPreferences): ProfileDraft {
  return {
    firstName: user.firstName,
    lastName: user.lastName ?? '',
    email: user.email,
    phone: user.phone ?? '',
    avatarUri: user.avatarUri ?? null,
    notifications,
  };
}

export function isSameDraft(a: ProfileDraft, b: ProfileDraft): boolean {
  return (
    a.firstName === b.firstName &&
    a.lastName === b.lastName &&
    a.email === b.email &&
    a.phone === b.phone &&
    a.avatarUri === b.avatarUri &&
    NOTIFICATION_OPTIONS.every(({ key }) => a.notifications[key] === b.notifications[key])
  );
}
