import type { MenuImage } from '../model/menuItem';

const REMOTE_IMAGE_BASE_URL =
  'https://github.com/Meta-Mobile-Developer-PC/Working-With-Data-API/blob/main/images';

// Photos shipped inside the app (resized to 300px). GitHub rate-limits image
// downloads (HTTP 429), so known dishes never depend on the network.
const BUNDLED_IMAGES: Record<string, number> = {
  'greekSalad.jpg': require('@/assets/images/menu/greekSalad.jpg'),
  'bruschetta.jpg': require('@/assets/images/menu/bruschetta.jpg'),
  'grilledFish.jpg': require('@/assets/images/menu/grilledFish.jpg'),
  'pasta.jpg': require('@/assets/images/menu/pasta.jpg'),
  'lemonDessert 2.jpg': require('@/assets/images/menu/lemonDessert.jpg'),
};

// Bundled photo when we have one, otherwise the image on GitHub.
export function menuImageSource(imageFile: string): MenuImage {
  return (
    BUNDLED_IMAGES[imageFile] ??
    `${REMOTE_IMAGE_BASE_URL}/${encodeURIComponent(imageFile)}?raw=true`
  );
}
