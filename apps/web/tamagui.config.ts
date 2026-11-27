import { defaultConfig } from '@tamagui/config/v5';
import { createTamagui } from 'tamagui';

// The stock web config only allows shorthand style props. Longhands read
// better in a shared component library, so this is the one setting we bend.
export const tamaguiConfig = createTamagui({
  ...defaultConfig,
  settings: {
    ...defaultConfig.settings,
    onlyAllowShorthands: false as const,
  },
});

export type Conf = typeof tamaguiConfig;

declare module 'tamagui' {
  interface TamaguiCustomConfig extends Conf {}
}

export default tamaguiConfig;
