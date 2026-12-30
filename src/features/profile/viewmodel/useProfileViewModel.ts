import { useEffect, useState } from 'react';
import { useSession } from '@/core/session';
import { keyValueStore } from '@/core/storage';
import { validateEmail, validateFirstName, validateLastName } from '@/shared/validation';
import { pickSquareImage } from '../data/imagePicker';
import {
  createNotificationsRepository,
  type NotificationsRepository,
} from '../data/notificationsRepository';
import {
  NOTIFICATION_OPTIONS,
  type NotificationKey,
  type NotificationPreferences,
} from '../model/notifications';
import { formatUsPhone, validateUsPhone } from '../model/phone';
import { isSameDraft, toProfileDraft, type ProfileDraft } from '../model/profileDraft';

const defaultNotificationsRepository = createNotificationsRepository(keyValueStore);

export function useProfileViewModel(
  notificationsRepository: NotificationsRepository = defaultNotificationsRepository,
) {
  const { user, updateUser, signOut } = useSession();

  const [savedNotifications, setSavedNotifications] = useState<NotificationPreferences | null>(null);
  // Only the fields the user has changed. Discard = clear this object.
  const [edits, setEdits] = useState<Partial<ProfileDraft>>({});
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    let active = true;
    notificationsRepository.get().then((preferences) => {
      if (active) setSavedNotifications(preferences);
    });
    return () => {
      active = false;
    };
  }, [notificationsRepository]);

  // What's saved, and what the form shows (saved values with the user's edits on top).
  const saved = user && savedNotifications ? toProfileDraft(user, savedNotifications) : null;
  const form: ProfileDraft | null = saved ? { ...saved, ...edits } : null;

  const errors = {
    firstName: form ? validateFirstName(form.firstName) : null,
    lastName: form ? validateLastName(form.lastName) : null,
    email: form ? validateEmail(form.email) : null,
    phone: form ? validateUsPhone(form.phone) : null,
  };
  const hasErrors = Object.values(errors).some((error) => error !== null);
  const isDirty = saved !== null && form !== null && !isSameDraft(saved, form);
  const canSave = isDirty && !hasErrors && !isSaving;

  function edit<K extends keyof ProfileDraft>(key: K, value: ProfileDraft[K]) {
    setEdits((previous) => ({ ...previous, [key]: value }));
  }

  function toggleNotification(key: NotificationKey, checked: boolean) {
    if (!form) return;
    edit('notifications', { ...form.notifications, [key]: checked });
  }

  async function pickAvatar() {
    const uri = await pickSquareImage();
    if (uri) edit('avatarUri', uri);
  }

  async function save() {
    if (!form || !canSave) return;
    setIsSaving(true);
    try {
      await updateUser({
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim() || undefined,
        email: form.email.trim().toLowerCase(),
        phone: form.phone || undefined,
        avatarUri: form.avatarUri ?? undefined,
      });
      await notificationsRepository.save(form.notifications);
      setSavedNotifications(form.notifications);
      setEdits({});
    } finally {
      setIsSaving(false);
    }
  }

  return {
    form,
    errors,
    notificationOptions: form
      ? NOTIFICATION_OPTIONS.map((option) => ({ ...option, checked: form.notifications[option.key] }))
      : [],
    isDirty,
    canSave,
    isSaving,
    onChangeFirstName: (value: string) => edit('firstName', value),
    onChangeLastName: (value: string) => edit('lastName', value),
    onChangeEmail: (value: string) => edit('email', value),
    onChangePhone: (value: string) => edit('phone', formatUsPhone(value)),
    toggleNotification,
    pickAvatar,
    removeAvatar: () => edit('avatarUri', null),
    discard: () => setEdits({}),
    save,
    logOut: signOut,
  };
}
