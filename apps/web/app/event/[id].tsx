import { useLocalSearchParams } from 'expo-router';
import * as Linking from 'expo-linking';
import { Button, Text, XStack, YStack } from 'tamagui';
import { a11y, heading } from '../../src/platform';
import { api } from '../../src/api';
import { useAsync } from '../../src/use-async';
import { Caption, Hair, Notice, Numeral, SectionTitle, Shell, Year, hairline } from '../../src/ui';

export default function EventDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data, error, loading } = useAsync(() => api.event(id ?? ''), [id]);

  return (
    <Shell>
      {error ? <Notice live>api unreachable — {error}</Notice> : null}
      {loading ? <Caption>loading…</Caption> : null}
      {data ? (
        <>
          <XStack alignItems="flex-end" gap={96} paddingBottom={24} borderBottomWidth={1} borderBottomColor={hairline}>
            <YStack flex={1} minWidth={0}>
              <Text {...heading(1)} fontSize={22} fontWeight="600">{data.event.name}</Text>
              <Caption>founded {data.event.founded ?? 'not yet sourced'} · {data.event.origin ?? 'origin not yet sourced'}</Caption>
            </YStack>
            <Numeral value={data.results.length} />
          </XStack>
          <SectionTitle>editions</SectionTitle>
          {data.results.map((row) => (
            <XStack key={row.id} justifyContent="space-between" alignItems="center" minHeight={60} borderBottomWidth={1} borderBottomColor={hairline} paddingHorizontal={8}>
              <YStack flex={1} minWidth={0}>
                <Text fontSize={15} numberOfLines={1}><Year value={row.year} /> · {row.winner}</Text>
                <Caption>{row.category} · {row.runnerUp} · {row.place}</Caption>
              </YStack>
              <Button
                minHeight={44}
                paddingHorizontal={8}
                backgroundColor="transparent"
                borderWidth={0}
                {...a11y(`source for ${row.winner} ${row.year}`)}
                onPress={() => void Linking.openURL(row.sourceUrl)}
              >
                <Text textDecorationLine="underline" fontSize={13}>source</Text>
              </Button>
            </XStack>
          ))}
          <Hair />
          <SectionTitle>battles</SectionTitle>
          {data.media.length ? data.media.map((item) => (
            <XStack key={item.id} justifyContent="space-between" minHeight={60} alignItems="center" borderBottomWidth={1} borderBottomColor={hairline}>
              <Text fontSize={15} numberOfLines={1}>{item.title}</Text>
              <Caption>{item.status === 'linked' && item.url ? 'watch' : 'link pending'}</Caption>
            </XStack>
          )) : <Caption>no links yet</Caption>}
        </>
      ) : null}
    </Shell>
  );
}
