import { Image } from 'expo-image';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { colors, fontSize, radius, spacing } from '@/shared/theme';

type Props = {
  searchText: string;
  onChangeSearch: (text: string) => void;
};

export function Hero({ searchText, onChangeSearch }: Props) {
  return (
    <View style={styles.hero}>
      <Text style={styles.title}>Little Lemon</Text>
      <View style={styles.body}>
        <View style={styles.copy}>
          <Text style={styles.city}>Chicago</Text>
          <Text style={styles.description}>
            We are a family owned Mediterranean restaurant, focused on traditional recipes served
            with a modern twist.
          </Text>
        </View>
        <Image
          source={require('@/assets/images/hero.jpg')}
          style={styles.image}
          contentFit="cover"
          accessibilityLabel="Bruschetta served at Little Lemon"
        />
      </View>
      <TextInput
        value={searchText}
        onChangeText={onChangeSearch}
        placeholder="Search menu"
        placeholderTextColor={`${colors.text}99`}
        accessibilityLabel="Search menu"
        autoCorrect={false}
        clearButtonMode="while-editing"
        returnKeyType="search"
        style={styles.search}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { backgroundColor: colors.primary, padding: spacing.lg, gap: spacing.sm },
  title: { fontSize: fontSize.display, fontWeight: '500', color: colors.accent, lineHeight: 60 },
  body: { flexDirection: 'row', gap: spacing.md },
  copy: { flex: 1, gap: spacing.sm },
  city: { fontSize: fontSize.title, color: colors.white },
  description: { fontSize: fontSize.body, lineHeight: 22, color: colors.white },
  image: { width: 120, height: 140, borderRadius: radius.md },
  search: {
    marginTop: spacing.sm,
    backgroundColor: colors.surface,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    fontSize: fontSize.body,
    color: colors.text,
  },
});
