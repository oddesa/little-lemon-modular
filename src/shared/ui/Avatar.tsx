import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '@/shared/theme';

export type AvatarProps = {
  firstName: string;
  lastName?: string;
  uri?: string | null;
  size?: number;
};

export function Avatar({ firstName, lastName, uri, size = 64 }: AvatarProps) {
  const circle = { width: size, height: size, borderRadius: size / 2 };
  const label = `${firstName}'s profile picture`;

  if (uri) {
    return (
      <Image
        source={uri}
        style={circle}
        contentFit="cover"
        transition={200}
        accessibilityLabel={label}
      />
    );
  }

  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel={label}
      style={[styles.placeholder, circle]}
    >
      <Text style={[styles.initials, { fontSize: size * 0.4 }]}>
        {getInitials(firstName, lastName)}
      </Text>
    </View>
  );
}

function getInitials(firstName: string, lastName?: string) {
  const first = firstName.trim().charAt(0);
  const last = lastName?.trim().charAt(0) ?? '';
  return `${first}${last}`.toUpperCase();
}

const styles = StyleSheet.create({
  placeholder: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.secondaryLight,
  },
  initials: { fontWeight: '700', color: colors.primary },
});