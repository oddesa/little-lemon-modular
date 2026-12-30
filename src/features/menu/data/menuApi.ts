import type { MenuRecord } from './menuRecord';

const MENU_URL =
  'https://raw.githubusercontent.com/Meta-Mobile-Developer-PC/Working-With-Data-API/main/capstone.json';

// The API lists some image names that don't match the files in the repo.
const IMAGE_FILE_FIXES: Record<string, string> = {
  'lemonDessert.jpg': 'lemonDessert 2.jpg',
};

// The shape the server sends. Kept private: the rest of the app never sees it.
type ApiMenuItem = {
  name: string;
  price: number | string;
  description: string;
  image: string;
  category: string;
};

export type MenuApi = {
  fetchMenu(): Promise<MenuRecord[]>;
};

export const menuApi: MenuApi = {
  async fetchMenu() {
    const response = await fetch(MENU_URL);
    if (!response.ok) throw new Error(`Menu request failed with status ${response.status}`);

    const data = (await response.json()) as { menu: ApiMenuItem[] };
    return data.menu.map((item) => ({
      name: item.name,
      price: Number(item.price),
      description: item.description,
      imageFile: IMAGE_FILE_FIXES[item.image] ?? item.image,
      category: item.category,
    }));
  },
};
