import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';
import { colors, fontSize, spacing } from '@/shared/theme';
import { formatPrice, type MenuItem } from '../model/menuItem';

type Props = { item: MenuItem };

export function MenuItemRow({ item }: Props) {
  return (
    <View style={styles.row}>
      <View style={styles.text}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.description} numberOfLines={2}>
          {item.description}
        </Text>
        <Text style={styles.price}>{formatPrice(item.price)}</Text>
      </View>
      <Image
        source={item.image}
        style={styles.image}
        contentFit="cover"
        transition={200}
        accessibilityLabel={item.name}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  text: { flex: 1, gap: spacing.sm },
  name: { fontSize: fontSize.subtitle - 2, fontWeight: '700', color: '#000000' },
  description: { fontSize: fontSize.body, lineHeight: 22, color: colors.primary },
  price: { fontSize: fontSize.body + 2, fontWeight: '600', color: colors.primary },
  image: { width: 90, height: 90, backgroundColor: colors.surface },
});
