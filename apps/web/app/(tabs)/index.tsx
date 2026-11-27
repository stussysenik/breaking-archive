import { useEffect, useState, type ReactNode } from 'react';
import { XStack, YStack } from 'tamagui';
import type { Event, Stats } from '@breaking/contract';
import { roles } from '@breaking/design';
import { api } from '../../src/api';
import { ArchiveRow, Caption, Hair, Notice, Numeral, SectionTitle, Shell } from '../../src/ui';

export default function Overview() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [events, setEvents] = useState<Event[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let live = true;
    Promise.all([api.stats(), api.events()])
      .then(([nextStats, nextEvents]) => {
        if (!live) return;
        setStats(nextStats);
        setEvents(nextEvents);
      })
      .catch((cause: unknown) => {
        if (live) setError(cause instanceof Error ? cause.message : 'api unreachable');
      });
    return () => { live = false; };
  }, []);

  return (
    <Shell>
      {error ? <Notice live>api unreachable — {error}. start it with pnpm dev:api</Notice> : null}
      <XStack gap={96} alignItems="flex-end" paddingBottom={48} borderBottomWidth={1} borderBottomColor={roles('light').borderStrong} flexWrap="wrap">
        <YStack>
          {stats ? <Numeral value={stats.events} /> : <Caption>loading…</Caption>}
          <LabelText>events indexed</LabelText>
        </YStack>
        <YStack>
          {stats ? <Numeral value={stats.years} /> : <Caption>loading…</Caption>}
          <LabelText>years of results</LabelText>
        </YStack>
      </XStack>
      <Notice>an open record of breaking competitions. every result carries its source. every edit is reviewable.</Notice>
      <XStack gap={48} flexWrap="wrap" paddingTop={32}>
        <YStack flex={1} minWidth={280}>
          <SectionTitle>where finals happened</SectionTitle>
          {stats?.regions.map((region) => (
            <ArchiveRow key={region.name} title={region.name} side={String(region.count)} />
          ))}
        </YStack>
        <YStack flex={1} minWidth={280}>
          <SectionTitle>events in the record</SectionTitle>
          {events.map((event) => (
            <ArchiveRow key={event.id} title={event.name} meta={event.founded ? `founded ${event.founded}` : 'year not yet sourced'} side={String(event.resultCount)} />
          ))}
        </YStack>
      </XStack>
      <Hair />
      <Caption>{stats ? `${stats.results} sourced records · value derived from the api` : 'loading…'}</Caption>
    </Shell>
  );
}

function LabelText({ children }: { children: ReactNode }) {
  return <Caption>{children}</Caption>;
}
