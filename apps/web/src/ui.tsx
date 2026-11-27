import type { ReactNode } from 'react';
import { ScrollView, Text, View, XStack, YStack } from 'tamagui';
import { layout, roles, typeSize } from '@breaking/design';
import { webClass } from './platform';

export function Shell({ children }: { children: ReactNode }) {
  return (
    <ScrollView flex={1}>
      <View {...webClass('archive-shell')}>{children}</View>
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
  return <Text {...webClass('label muted lower')} fontSize={typeSize.label}>{children}</Text>;
}

export function Caption({ children }: { children: ReactNode }) {
  return <Text {...webClass('caption muted')} fontSize={typeSize.caption}>{children}</Text>;
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return <Text fontSize={typeSize.heading} fontWeight="600" marginBottom={12}>{children}</Text>;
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

export function Notice({ children }: { children: ReactNode }) {
  return <Caption>{children}</Caption>;
}
