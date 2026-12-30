import type { MenuFilter, MenuItem } from '../model/menuItem';
import type { MenuApi } from './menuApi';
import type { MenuDatabase } from './menuDatabase';
import { menuImageSource } from './menuImages';
import type { StoredMenuRecord } from './menuRecord';

function toMenuItem({ imageFile, ...record }: StoredMenuRecord): MenuItem {
  return { ...record, image: menuImageSource(imageFile) };
}

// The single place that decides where menu data comes from:
// the API on first launch, the local database after that.
export function createMenuRepository(api: MenuApi, database: MenuDatabase) {
  return {
    async loadMenu(): Promise<void> {
      if ((await database.count()) > 0) return;
      await database.replaceAll(await api.fetchMenu());
    },

    // Pull-to-refresh: fetch a fresh copy and replace the stored one.
    async refresh(): Promise<void> {
      await database.replaceAll(await api.fetchMenu());
    },

    async getItems(filter: MenuFilter): Promise<MenuItem[]> {
      const records = await database.query(filter);
      return records.map(toMenuItem);
    },

    getCategories: () => database.getCategories(),
  };
}

export type MenuRepository = ReturnType<typeof createMenuRepository>;
