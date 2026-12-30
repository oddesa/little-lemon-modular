import * as ImagePicker from 'expo-image-picker';

// Opens the photo library with a square crop.
// Returns the picked image's URI, or null if the user cancelled.
export async function pickSquareImage(): Promise<string | null> {
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ['images'],
    allowsEditing: true,
    aspect: [1, 1],
    quality: 0.7,
  });
  if (result.canceled) return null;
  return result.assets[0]?.uri ?? null;
}
