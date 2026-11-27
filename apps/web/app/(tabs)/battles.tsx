import * as Linking from 'expo-linking';
import { Button, Text, XStack, YStack } from 'tamagui';
import { a11y } from '../../src/platform';
import { api } from '../../src/api';
import { useAsync } from '../../src/use-async';
import { Caption, Notice, SectionTitle, Shell, hairline } from '../../src/ui';

export default function Battles() {
  const { data: media, error, loading } = useAsync(() => api.media(), []);

  return (
    <Shell>
      <SectionTitle>battles</SectionTitle>
      <Notice>video links belong to an edition. an unsourced link is shown as pending, never playable.</Notice>
      {error ? <Notice live>api unreachable — {error}</Notice> : null}
      {loading ? <Caption>loading…</Caption> : null}
      {media?.map((item) => (
        <XStack key={item.id} alignItems="center" gap={12} minHeight={60} borderBottomWidth={1} borderBottomColor={hairline} paddingHorizontal={8}>
          <YStack flex={1} minWidth={0}>
            <Text fontSize={15} numberOfLines={1}>{item.title}</Text>
            <Caption>{item.year} · {item.round}</Caption>
          </YStack>
          {item.status === 'linked' && item.url ? (
            <Button
              minHeight={44}
              paddingHorizontal={8}
              backgroundColor="transparent"
              borderWidth={0}
              {...a11y(`watch ${item.title}`)}
              onPress={() => void Linking.openURL(item.url!)}
            >
              <Text textDecorationLine="underline" fontSize={13}>watch</Text>
            </Button>
          ) : (
            <Caption>link pending</Caption>
          )}
        </XStack>
      ))}
    </Shell>
  );
}
