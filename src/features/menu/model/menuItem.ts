// A remote URL, or a photo bundled with the app (what `require()` returns).
export type MenuImage = string | number;

export type MenuItem = {
  id: number;
  name: string;
  price: number;
  description: string;
  image: MenuImage;
  category: string;
};

export type MenuFilter = {
  search: string;
  categories: string[]; // empty = all categories
};

export function formatPrice(price: number): string {
  return `$${price.toFixed(2)}`;
}

export function formatCategory(category: string): string {
  return category.charAt(0).toUpperCase() + category.slice(1);
}
