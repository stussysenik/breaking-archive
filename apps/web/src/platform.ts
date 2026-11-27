import { Platform } from 'react-native';

// Uno CSS generates a web-only stylesheet. Native keeps the same look through
// Tamagui style props, so a className never reaches a native view.
export function webClass(name: string): { className?: string } {
  return Platform.OS === 'web' ? { className: name } : {};
}

export function webAttrs(attrs: Record<string, string>): Record<string, string> {
  return Platform.OS === 'web' ? attrs : {};
}

// Tamagui forwards RN a11y props to the DOM on web, where React rejects them.
// Each platform gets the attribute spelling it actually understands.
export function a11y(label: string): Record<string, string> {
  return Platform.OS === 'web' ? { 'aria-label': label } : { accessibilityLabel: label };
}

export function heading(level: number): Record<string, string> {
  return Platform.OS === 'web'
    ? { role: 'heading', 'aria-level': String(level) }
    : { accessibilityRole: 'header' };
}
