import {
  Pressable,
  StyleSheet,
  Text,
  type PressableProps,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from 'react-native';
import { colors, fontSize, radius, spacing } from '@/shared/theme';

type Variant = 'primary' | 'secondary' | 'outline';

export type ButtonProps = Omit<PressableProps, 'style' | 'children'> & {
  title: string;
  variant?: Variant;
  style?: StyleProp<ViewStyle>;
};

export function Button({ title, variant = 'primary', disabled, style, ...pressableProps }: ButtonProps) {
  const look = variants[variant];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      {...pressableProps}
      style={({ pressed }) => [
        styles.base,
        look.container,
        disabled ? styles.disabled : null,
        pressed ? styles.pressed : null,
        style,
      ]}
    >
      <Text style={[styles.text, look.text]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    borderRadius: radius.sm,
  },
  text: { fontSize: fontSize.body, fontWeight: '700' },
  disabled: { opacity: 0.4 },
  pressed: { opacity: 0.8 },
});

const variants = {
  primary: StyleSheet.create({
    container: { backgroundColor: colors.accent },
    text: { color: colors.text },
  }),
  secondary: StyleSheet.create({
    container: { backgroundColor: colors.primary },
    text: { color: colors.white },
  }),
  outline: StyleSheet.create({
    container: { borderWidth: 1, borderColor: colors.primary },
    text: { color: colors.primary },
  }),
} satisfies Record<Variant, { container: ViewStyle; text: TextStyle }>;