import { KeyboardAvoidingView, Platform, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, fontSize, spacing } from '@/shared/theme';
import { Button, TextField } from '@/shared/ui';
import { useOnboardingViewModel } from '../viewmodel/useOnboardingViewModel';

export function OnboardingScreen() {
  const vm = useOnboardingViewModel();

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.header}>
          <Text style={styles.brand}>LITTLE LEMON</Text>
        </View>

        <View style={styles.hero}>
          <Text style={styles.heroText}>Let us get to know you</Text>
        </View>

        <View style={styles.form}>
          <TextField
            label="First name"
            value={vm.firstName}
            error={vm.firstNameError}
            onChangeText={vm.onChangeFirstName}
            onBlur={vm.onBlurFirstName}
            autoCapitalize="words"
            autoComplete="given-name"
            textContentType="givenName"
            returnKeyType="next"
          />
          <TextField
            label="Email"
            value={vm.email}
            error={vm.emailError}
            onChangeText={vm.onChangeEmail}
            onBlur={vm.onBlurEmail}
            autoCapitalize="none"
            autoComplete="email"
            keyboardType="email-address"
            textContentType="emailAddress"
            returnKeyType="done"
            onSubmitEditing={vm.submit}
          />
        </View>

        <View style={styles.footer}>
          <Button
            title={vm.isSubmitting ? 'Saving…' : 'Next'}
            onPress={vm.submit}
            disabled={!vm.canSubmit}
            style={styles.nextButton}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.white },
  flex: { flex: 1 },
  header: { alignItems: 'center', paddingVertical: spacing.md },
  brand: { fontSize: fontSize.subtitle, fontWeight: '700', letterSpacing: 2, color: colors.primary },
  hero: { backgroundColor: colors.primary, paddingVertical: spacing.xl, paddingHorizontal: spacing.lg },
  heroText: { fontSize: fontSize.title, color: colors.white, textAlign: 'center' },
  form: { flex: 1, padding: spacing.lg, gap: spacing.lg },
  footer: { padding: spacing.lg, alignItems: 'flex-end' },
  nextButton: { minWidth: 120 },
});