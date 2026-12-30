import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors, fontSize, spacing } from '@/shared/theme';
import { Avatar, Button, Checkbox, TextField } from '@/shared/ui';
import { useProfileViewModel } from '../viewmodel/useProfileViewModel';

export function ProfileScreen() {
  const vm = useProfileViewModel();

  if (!vm.form) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }

  const { form, errors } = vm;

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      automaticallyAdjustKeyboardInsets
    >
        <Text style={styles.sectionTitle}>Personal information</Text>

        <View style={styles.avatarRow}>
          <Avatar
            firstName={form.firstName}
            lastName={form.lastName}
            uri={form.avatarUri}
            size={80}
          />
          <Button title="Change" variant="secondary" onPress={vm.pickAvatar} />
          <Button
            title="Remove"
            variant="outline"
            onPress={vm.removeAvatar}
            disabled={!form.avatarUri}
          />
        </View>

        <TextField
          label="First name"
          value={form.firstName}
          error={errors.firstName}
          onChangeText={vm.onChangeFirstName}
          autoCapitalize="words"
          autoComplete="given-name"
          textContentType="givenName"
        />
        <TextField
          label="Last name"
          value={form.lastName}
          error={errors.lastName}
          onChangeText={vm.onChangeLastName}
          autoCapitalize="words"
          autoComplete="family-name"
          textContentType="familyName"
        />
        <TextField
          label="Email"
          value={form.email}
          error={errors.email}
          onChangeText={vm.onChangeEmail}
          autoCapitalize="none"
          autoComplete="email"
          keyboardType="email-address"
          textContentType="emailAddress"
        />
        <TextField
          label="Phone number"
          value={form.phone}
          error={errors.phone}
          onChangeText={vm.onChangePhone}
          placeholder="(312) 555-0123"
          autoComplete="tel"
          keyboardType="phone-pad"
          textContentType="telephoneNumber"
        />

        <Text style={styles.sectionTitle}>Email notifications</Text>
        <View>
          {vm.notificationOptions.map((option) => (
            <Checkbox
              key={option.key}
              label={option.label}
              checked={option.checked}
              onChange={(checked) => vm.toggleNotification(option.key, checked)}
            />
          ))}
        </View>

        <Button title="Log out" onPress={vm.logOut} style={styles.logOut} />

        <View style={styles.actions}>
          <Button
            title="Discard changes"
            variant="outline"
            onPress={vm.discard}
            disabled={!vm.isDirty || vm.isSaving}
            style={styles.flex}
          />
          <Button
            title={vm.isSaving ? 'Saving…' : 'Save changes'}
            variant="secondary"
            onPress={vm.save}
            disabled={!vm.canSave}
            style={styles.flex}
          />
        </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  screen: { flex: 1, backgroundColor: colors.white },
  content: { padding: spacing.lg, gap: spacing.md },
  sectionTitle: {
    fontSize: fontSize.subtitle,
    fontWeight: '700',
    color: colors.text,
    marginTop: spacing.sm,
  },
  avatarRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  logOut: { marginTop: spacing.md },
  actions: { flexDirection: 'row', gap: spacing.md },
});
