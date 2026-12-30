import { Link, Stack } from 'expo-router';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fontSize, spacing } from '@/shared/theme';
import { Avatar, Button } from '@/shared/ui';
import { useMenuViewModel } from '../viewmodel/useMenuViewModel';
import { CategoryFilters } from './CategoryFilters';
import { Hero } from './Hero';
import { MenuItemRow } from './MenuItemRow';

export function HomeScreen() {
  const vm = useMenuViewModel();

  const header = (
    <>
      <Hero searchText={vm.searchText} onChangeSearch={vm.onChangeSearch} />
      <CategoryFilters options={vm.categoryOptions} onToggle={vm.toggleCategory} />
    </>
  );

  return (
    <>
      <Stack.Screen
        options={{
          headerRight: () =>
            vm.user ? (
              <Link href="/profile" asChild>
                <Pressable accessibilityRole="button" accessibilityLabel="Open profile" hitSlop={8}>
                  <Avatar
                    firstName={vm.user.firstName}
                    lastName={vm.user.lastName}
                    uri={vm.user.avatarUri}
                    size={36}
                  />
                </Pressable>
              </Link>
            ) : null,
        }}
      />
      <FlatList
        style={styles.list}
        data={vm.items}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <MenuItemRow item={item} />}
        ItemSeparatorComponent={Separator}
        ListHeaderComponent={header}
        ListEmptyComponent={
          <EmptyState status={vm.status} hasFilters={vm.hasFilters} onRetry={vm.retry} />
        }
        refreshing={vm.isRefreshing}
        onRefresh={vm.status === 'ready' ? vm.refresh : undefined}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
      />
    </>
  );
}

function Separator() {
  return <View style={styles.separator} />;
}

type EmptyStateProps = {
  status: 'loading' | 'ready' | 'error';
  hasFilters: boolean;
  onRetry: () => void;
};

function EmptyState({ status, hasFilters, onRetry }: EmptyStateProps) {
  if (status === 'loading') {
    return (
      <View style={styles.empty}>
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }

  if (status === 'error') {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyText}>We couldn&apos;t load the menu. Check your connection.</Text>
        <Button title="Try again" variant="secondary" onPress={onRetry} />
      </View>
    );
  }

  return (
    <View style={styles.empty}>
      <Text style={styles.emptyText}>
        {hasFilters ? 'No dishes match your search.' : 'The menu is empty.'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  list: { flex: 1, backgroundColor: colors.white },
  separator: {
    height: StyleSheet.hairlineWidth,
    marginHorizontal: spacing.lg,
    backgroundColor: `${colors.text}33`,
  },
  empty: { padding: spacing.xl, alignItems: 'center', gap: spacing.md },
  emptyText: { fontSize: fontSize.body, color: colors.text, textAlign: 'center' },
});
