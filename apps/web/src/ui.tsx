import type { ReactNode } from 'react';
import { Platform } from 'react-native';
import { Button, ScrollView, Text, View, XStack, YStack } from 'tamagui';
import { layout, roles, typeSize } from '@breaking/design';
import { a11y, heading, webAttrs, webClass } from './platform';

export const hairline = roles('light').border;
export const hairlineStrong = roles('light').borderStrong;

export function Shell({ children, scroll = true }: { children: ReactNode; scroll?: boolean }) {
  const skip = Platform.OS === 'web' ? (
    <Button
      {...webClass('skip-link')}
      height={44}
      paddingHorizontal={12}
      backgroundColor={roles('light').canvas}
      borderWidth={1}
      borderColor={hairlineStrong}
      {...a11y('skip to content')}
      onPress={() => {
        if (typeof document === 'undefined') return;
        document.getElementById('main')?.scrollIntoView();
      }}
    >
      <Text fontSize={typeSize.label}>skip to content</Text>
    </Button>
  ) : null;

  if (!scroll) {
    return (
      <YStack flex={1}>
        {skip}
        <View id="main" {...webClass('archive-shell')} flex={1}>{children}</View>
      </YStack>
    );
  }

  return (
    <ScrollView flex={1}>
      {skip}
      <View id="main" {...webClass('archive-shell')}>{children}</View>
    </ScrollView>
  );
}

export function Numeral({ value }: { value: number }) {
  return (
    <Text
      {...webClass('num')}
      fontSize={typeSize.numeral}
      lineHeight={0.95}
      fontWeight="500"
      letterSpacing={-1.6}
    >
      {value}
    </Text>
  );
}

export function Label({ children }: { children: ReactNode }) {
  return (
    <Text {...webClass('label muted lower')} color={roles('light').textMuted} fontSize={typeSize.label}>
      {children}
    </Text>
  );
}

export function Caption({ children, live }: { children: ReactNode; live?: boolean }) {
  return (
    <Text
      {...webClass('caption muted')}
      {...webAttrs(live ? { 'aria-live': 'polite' } : {})}
      color={roles('light').textMuted}
      fontSize={typeSize.caption}
    >
      {children}
    </Text>
  );
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <Text
      {...heading(2)}
      fontSize={typeSize.heading}
      fontWeight="600"
      marginBottom={12}
    >
      {children}
    </Text>
  );
}

export function Year({ value }: { value: number }) {
  return <Text {...webClass('num')} fontSize={typeSize.body}>{value}</Text>;
}

export function Hair() {
  return <View height={1} backgroundColor={roles('light').border} />;
}

export function ArchiveRow({ title, meta, side }: { title: string; meta?: string | null; side?: string }) {
  return (
    <XStack
      {...webClass('archive-row')}
      minHeight={layout.row}
      alignItems="center"
      gap={16}
      paddingHorizontal={8}
      borderBottomWidth={1}
      borderBottomColor={roles('light').border}
    >
      <YStack flex={1} minWidth={0}>
        <Text fontSize={typeSize.body} numberOfLines={1}>{title}</Text>
        {meta ? <Caption>{meta}</Caption> : null}
      </YStack>
      {side ? <Text fontSize={typeSize.caption}>{side}</Text> : null}
    </XStack>
  );
}

export function Notice({ children, live }: { children: ReactNode; live?: boolean }) {
  return <Caption live={live}>{children}</Caption>;
}
