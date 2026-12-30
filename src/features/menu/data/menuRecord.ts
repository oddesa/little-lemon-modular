// How a menu item is stored: the image as a file name, not a full URL,
// so changing where images are hosted never requires touching saved data.
export type MenuRecord = {
  name: string;
  price: number;
  description: string;
  imageFile: string;
  category: string;
};

export type StoredMenuRecord = MenuRecord & { id: number };
