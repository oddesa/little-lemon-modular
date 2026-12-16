import { useSession } from '@/core/session';
import { colors, fontSize, spacing } from '@/shared/theme';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function Onboarding() {
    const { signIn } = useSession();

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Welcome to Little Lemon</Text>
            <Button 
                title="Fake sign in"
                onPress={() => signIn({ firstName: 'Kane', email: 'kane@example.com'})}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', padding: spacing.lg, gap: spacing.md},
    title: { fontSize: fontSize.title, color: colors.primary }
});