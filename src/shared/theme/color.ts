export const colors = {
  primary: '#495E57',
  accent: '#F4CE14',
  secondary: '#EE9972',
  secondaryLight: '#FBDABB',
  surface: '#EDEFEE',
  text: '#333333',
  white: '#FFFFFF',
  error: '#B3261E',
} as const;

export type ColorName = keyof typeof colors;