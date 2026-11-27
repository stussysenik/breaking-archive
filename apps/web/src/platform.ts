import { Platform } from 'react-native';

// Uno CSS generates a web-only stylesheet. Native keeps the same look through
// Tamagui style props, so a className never reaches a native view.
export function webClass(name: string): { className?: string } {
  return Platform.OS === 'web' ? { className: name } : {};
}
