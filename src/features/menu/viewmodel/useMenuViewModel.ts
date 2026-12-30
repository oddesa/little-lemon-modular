import { useEffect, useState } from 'react';
import { getDatabase } from '@/core/database';
import { useSession } from '@/core/session';
import { useDebouncedValue } from '@/shared/hooks';
import { menuApi } from '../data/menuApi';
import { createMenuDatabase } from '../data/menuDatabase';
import { createMenuRepository, type MenuRepository } from '../data/menuRepository';
import { formatCategory, type MenuItem } from '../model/menuItem';

const defaultRepository = createMenuRepository(menuApi, createMenuDatabase(getDatabase));

const SEARCH_DELAY_MS = 500;

type Status = 'loading' | 'ready' | 'error';

export function useMenuViewModel(repository: MenuRepository = defaultRepository) {
  const { user } = useSession();

  const [status, setStatus] = useState<Status>('loading');
  const [loadAttempt, setLoadAttempt] = useState(0);
  const [items, setItems] = useState<MenuItem[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [searchText, setSearchText] = useState('');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const search = useDebouncedValue(searchText, SEARCH_DELAY_MS);

  // 1. Make sure the menu is stored locally (fetches from the API on first launch).
  useEffect(() => {
    let active = true;
    repository
      .loadMenu()
      .then(() => repository.getCategories())
      .then((loaded) => {
        if (!active) return;
        setCategories(loaded);
        setStatus('ready');
      })
      .catch(() => {
        if (active) setStatus('error');
      });
    return () => {
      active = false;
    };
  }, [repository, loadAttempt]);

  // 2. Re-query the database whenever the search or the selected categories change.
  useEffect(() => {
    if (status !== 'ready') return;
    let active = true;
    repository.getItems({ search, categories: selectedCategories }).then((found) => {
      if (active) setItems(found);
    });
    return () => {
      active = false;
    };
  }, [repository, status, search, selectedCategories]);

  function toggleCategory(category: string) {
    setSelectedCategories((previous) =>
      previous.includes(category)
        ? previous.filter((selected) => selected !== category)
        : [...previous, category],
    );
  }

  function retry() {
    setStatus('loading');
    setLoadAttempt((attempt) => attempt + 1);
  }

  async function refresh() {
    setIsRefreshing(true);
    try {
      await repository.refresh();
      setCategories(await repository.getCategories());
      setItems(await repository.getItems({ search, categories: selectedCategories }));
    } catch {
      // Offline or server error: keep showing the menu we already have.
    } finally {
      setIsRefreshing(false);
    }
  }

  return {
    user,
    status,
    items,
    categoryOptions: categories.map((category) => ({
      value: category,
      label: formatCategory(category),
      selected: selectedCategories.includes(category),
    })),
    searchText,
    hasFilters: search.trim().length > 0 || selectedCategories.length > 0,
    isRefreshing,
    onChangeSearch: setSearchText,
    toggleCategory,
    retry,
    refresh,
  };
}
