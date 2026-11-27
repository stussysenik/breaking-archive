export const spacing = [0, 2, 4, 8, 12, 16, 24, 32, 48, 64, 96] as const;

export const typeSize = {
  micro: 11,
  caption: 12,
  label: 13,
  body: 15,
  title: 17,
  heading: 22,
  statement: 26,
  numeral: 56,
} as const;

export const radius = {
  none: 0,
  xs: 2,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 20,
  full: 999,
} as const;

export const layout = {
  header: 52,
  row: 60,
  control: 44,
  gutter: 24,
  column: 560,
} as const;

export const motion = { fast: 120, base: 200, slow: 320, slower: 520 } as const;

export const neutral = {
  light: [
    '#fcfcfc', '#f6f6f6', '#f0f0f0', '#e8e8e8', '#dedede', '#c9c9c9',
    '#a8a8a8', '#7f7f7f', '#5c5c5c', '#3d3d3d', '#2a2a2a', '#1c1c1c',
  ],
  dark: [
    '#000000', '#0a0a0a', '#121212', '#1a1a1a', '#262626', '#333333',
    '#4d4d4d', '#737373', '#a3a3a3', '#c9c9c9', '#e0e0e0', '#f2f2f2',
  ],
} as const;

export type Appearance = keyof typeof neutral;

export function roles(appearance: Appearance) {
  const scale = neutral[appearance];
  return {
    canvas: scale[0]!,
    surface: scale[1]!,
    text: scale[11]!,
    textMuted: scale[9]!,
    textSubtle: scale[8]!,
    border: scale[3]!,
    borderStrong: scale[5]!,
    inverse: scale[11]!,
    onInverse: scale[0]!,
  };
}

export function cssVariables(appearance: Appearance): Record<string, string> {
  const scale = neutral[appearance];
  const semantic = roles(appearance);
  return {
    ...Object.fromEntries(scale.map((value, index) => [`--n${index + 1}`, value])),
    '--canvas': semantic.canvas,
    '--surface': semantic.surface,
    '--text': semantic.text,
    '--text-muted': semantic.textMuted,
    '--text-subtle': semantic.textSubtle,
    '--border': semantic.border,
    '--border-strong': semantic.borderStrong,
    '--inverse': semantic.inverse,
    '--on-inverse': semantic.onInverse,
  };
}

export function cssDeclarations(variables: Record<string, string>): string {
  return Object.entries(variables).map(([key, value]) => `${key}:${value}`).join(';');
}
