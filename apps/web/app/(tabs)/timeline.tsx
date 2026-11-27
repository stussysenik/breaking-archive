import { ScrollView, Text, XStack, YStack } from 'tamagui';
import { api } from '../../src/api';
import { useAsync } from '../../src/use-async';
import { ArchiveRow, Caption, Notice, SectionTitle, Shell, hairline } from '../../src/ui';

export default function Timeline() {
  const { data: events, error, loading } = useAsync(() => api.events(), []);
  const founded = (events ?? []).filter((event) => event.founded !== null).map((event) => event.founded!);
  const first = founded.length ? Math.min(...founded) : 1990;
  const last = founded.length ? Math.max(...founded) : 2026;
  const years = Array.from({ length: last - first + 1 }, (_, index) => first + index);

  return (
    <Shell>
      <SectionTitle>timeline</SectionTitle>
      <Notice>marks are founding years, not award years. an unsourced year stays unsaid.</Notice>
      {error ? <Notice live>api unreachable — {error}</Notice> : null}
      {loading ? <Caption>loading…</Caption> : null}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} marginVertical={16}>
        <XStack borderBottomWidth={1} borderBottomColor={hairline}>
          {years.map((year) => (
            <YStack key={year} width={52} alignItems="center" borderTopWidth={founded.includes(year) ? 2 : 1} borderTopColor={hairline}>
              <Caption>{String(year)}</Caption>
            </YStack>
          ))}
        </XStack>
      </ScrollView>
      <SectionTitle>founding ledger</SectionTitle>
      {events?.map((event) => (
        <ArchiveRow
          key={event.id}
          title={event.name}
          meta={event.origin ?? 'origin not yet sourced'}
          side={event.founded ? String(event.founded) : 'not yet sourced'}
        />
      ))}
    </Shell>
  );
}
