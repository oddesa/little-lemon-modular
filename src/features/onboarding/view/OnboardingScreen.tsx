import { colors, fontSize, radius, spacing } from '@/shared/theme';
import {
    KeyboardAvoidingView,
    Platform,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
    type TextInputProps,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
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
          <Field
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
          <Field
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
          <Pressable
            onPress={vm.submit}
            disabled={!vm.canSubmit}
            accessibilityRole="button"
            accessibilityState={{ disabled: !vm.canSubmit }}
            style={({ pressed }) => [
              styles.button,
              !vm.canSubmit && styles.buttonDisabled,
              pressed && styles.buttonPressed,
            ]}
          >
            <Text style={styles.buttonText}>{vm.isSubmitting ? 'Saving…' : 'Next'}</Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

type FieldProps = TextInputProps & { label: string; error: string | null };

function Field({ label, error, ...inputProps }: FieldProps) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[styles.input, error ? styles.inputError : null]}
        accessibilityLabel={label}
        {...inputProps}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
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
  field: { gap: spacing.xs },
  label: { fontSize: fontSize.body, fontWeight: '600', color: colors.text },
  input: {
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    fontSize: fontSize.body,
    color: colors.text,
  },
  inputError: { borderColor: colors.error },
  error: { fontSize: fontSize.caption, color: colors.error },
  footer: { padding: spacing.lg, alignItems: 'flex-end' },
  button: {
    minWidth: 120,
    alignItems: 'center',
    backgroundColor: colors.accent,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    borderRadius: radius.sm,
  },
  buttonDisabled: { opacity: 0.4 },
  buttonPressed: { opacity: 0.8 },
  buttonText: { fontSize: fontSize.body, fontWeight: '700', color: colors.text },
});