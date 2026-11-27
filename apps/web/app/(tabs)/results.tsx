import { useState } from 'react';
import { FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import * as Linking from 'expo-linking';
import { Button, Input, ScrollView, Text, XStack, YStack } from 'tamagui';
import { a11y, webClass } from '../../src/platform';
import { api } from '../../src/api';
import { useAsync } from '../../src/use-async';
import { Caption, Label, Notice, SectionTitle, Shell, Year, hairline } from '../../src/ui';

export default function Results() {
  const router = useRouter();
  const [q, setQ] = useState('');
  const [event, setEvent] = useState('');
  const [category, setCategory] = useState('');
  const [year, setYear] = useState('');
  const { data, error, loading } = useAsync(
    () => api.results({ q, event, category, year }),
    [q, event, category, year],
  );

  const header = (
    <YStack paddingBottom={12}>
      <SectionTitle>results matrix</SectionTitle>
      <Notice>one row per edition. every row carries a source.</Notice>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <XStack gap={8} paddingVertical={12}>
          <Input {...a11y('search winner, crew or place')} name="q" autoComplete="off" height={44} size="sm" width={200} placeholder="winner, crew, place…" value={q} onChangeText={setQ} />
          <Input {...a11y('filter by event id')} name="event" autoComplete="off" height={44} size="sm" width={150} placeholder="event id…" value={event} onChangeText={setEvent} />
          <Input {...a11y('filter by category')} name="category" autoComplete="off" height={44} size="sm" width={110} placeholder="category…" value={category} onChangeText={setCategory} />
          <Input {...a11y('filter by year')} name="year" inputMode="numeric" autoComplete="off" height={44} size="sm" width={90} placeholder="year…" value={year} onChangeText={setYear} />
        </XStack>
      </ScrollView>
      <XStack justifyContent="space-between" paddingBottom={8}>
        <Label>{loading ? 'loading…' : `${data?.total ?? 0} records`}</Label>
        {error ? <Notice live>api unreachable — {error}</Notice> : null}
      </XStack>
    </YStack>
  );

  return (
    <Shell scroll={false}>
      <FlatList
        data={data?.rows ?? []}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={header}
        ListEmptyComponent={loading ? <Notice>loading…</Notice> : <Notice>no records match these filters</Notice>}
        renderItem={({ item: row }) => (
          <XStack {...webClass('archive-result-row')} alignItems="center" gap={8}>
            <Button
              flex={1}
              minHeight={60}
              paddingHorizontal={8}
              backgroundColor="transparent"
              borderWidth={0}
              borderBottomWidth={1}
              borderBottomColor={hairline}
              justifyContent="flex-start"
              {...a11y(`open ${row.eventName} ${row.year}`)}
              onPress={() => router.push(`/event/${row.eventId}`)}
            >
              <YStack flex={1} minWidth={0}>
                <Text fontSize={15} numberOfLines={1}><Year value={row.year} /> · {row.winner}</Text>
                <Caption>{row.eventName} · {row.category} · {row.runnerUp}</Caption>
              </YStack>
            </Button>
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
        )}
      />
    </Shell>
  );
}
