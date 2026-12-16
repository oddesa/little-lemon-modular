import { Button, StyleSheet, Text, View } from 'react-native';
import { useSession } from '@/core/session';
import { colors, fontSize, spacing } from '@/shared/theme'

export default function Home() {
    const { user, signOut } = useSession();

    return (
        <View style={styles.container}>
            <Text style={ styles.title }>Hi, {user?.firstName} </Text>
            <Button title="Log out" onPress={signOut} />
        </View>
    )
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', padding: spacing.lg, gap: spacing.md },
    title: {fontSize: fontSize.title, color: colors.primary },
})