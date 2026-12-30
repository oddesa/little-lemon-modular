import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors, fontSize, radius, spacing } from '@/shared/theme';

type Option = { value: string; label: string; selected: boolean };

type Props = {
  options: Option[];
  onToggle: (value: string) => void;
};

export function CategoryFilters({ options, onToggle }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>ORDER FOR DELIVERY!</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
        {options.map((option) => (
          <Pressable
            key={option.value}
            onPress={() => onToggle(option.value)}
            accessibilityRole="togglebutton"
            accessibilityState={{ selected: option.selected }}
            style={({ pressed }) => [
              styles.chip,
              option.selected ? styles.chipSelected : null,
              pressed ? styles.chipPressed : null,
            ]}
          >
            <Text style={[styles.chipText, option.selected ? styles.chipTextSelected : null]}>
              {option.label}
            </Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: spacing.lg,
    gap: spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.primary,
  },
  heading: {
    paddingHorizontal: spacing.lg,
    fontSize: fontSize.body + 2,
    fontWeight: '800',
    color: '#000000',
  },
  chips: { paddingHorizontal: spacing.lg, gap: spacing.sm },
  chip: {
    minHeight: 40,
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
  },
  chipSelected: { backgroundColor: colors.primary },
  chipPressed: { opacity: 0.8 },
  chipText: { fontSize: fontSize.body, fontWeight: '700', color: colors.primary },
  chipTextSelected: { color: colors.white },
});
