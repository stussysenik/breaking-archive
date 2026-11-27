import { useState } from 'react';
import { Button, Input, Text, XStack, YStack } from 'tamagui';
import { a11y } from '../../src/platform';
import { api } from '../../src/api';
import { useAsync } from '../../src/use-async';
import { Caption, Notice, SectionTitle, Shell, hairline } from '../../src/ui';

const empty = { eventId: '', year: '', category: '', winner: '', runnerUp: '', sourceUrl: '', videoUrl: '' };

export default function Contribute() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const { data: pending, error, loading } = useAsync(() => api.contributions(), [status]);
  const { data: events } = useAsync(() => api.events(), []);

  function set(key: keyof typeof empty, value: string) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function submit() {
    setStatus(null);
    setSubmitting(true);
    try {
      const record = await api.contribute({
        eventId: form.eventId,
        year: Number(form.year),
        category: form.category,
        winner: form.winner,
        runnerUp: form.runnerUp,
        sourceUrl: form.sourceUrl,
        videoUrl: form.videoUrl || null,
      });
      setStatus(`queued ${record.id.slice(0, 8)} — status ${record.status}`);
      setForm(empty);
    } catch (cause) {
      setStatus(cause instanceof Error ? cause.message : 'submission failed — add a source url and retry');
    } finally {
      setSubmitting(false);
    }
  }

  const fields: { key: keyof typeof empty; label: string; placeholder: string; mode?: 'numeric' | 'url' }[] = [
    { key: 'eventId', label: 'event id', placeholder: 'boty…' },
    { key: 'year', label: 'year', placeholder: '2025…', mode: 'numeric' },
    { key: 'category', label: 'category', placeholder: 'crew…' },
    { key: 'winner', label: 'winner', placeholder: 'winner name…' },
    { key: 'runnerUp', label: 'runner-up', placeholder: 'runner-up name…' },
    { key: 'sourceUrl', label: 'source url', placeholder: 'https://…', mode: 'url' },
    { key: 'videoUrl', label: 'video url, optional', placeholder: 'https://…', mode: 'url' },
  ];

  return (
    <Shell>
      <SectionTitle>contribute a result</SectionTitle>
      <Notice>a source url is required. the record is queued for review and stays visible to everyone.</Notice>
      <Notice>{(events ?? []).map((event) => `${event.name} (${event.id})`).join(' · ')}</Notice>
      <YStack maxWidth={560} gap={8} marginVertical={16}>
        {fields.map((field) => (
          <Input
            key={field.key}
            {...a11y(field.label)}
            name={field.key}
            autoComplete="off"
            inputMode={field.mode}
            height={44}
            placeholder={field.placeholder}
            value={form[field.key]}
            onChangeText={(value) => set(field.key, value)}
          />
        ))}
        <XStack gap={8}>
          <Button minHeight={44} disabled={submitting} onPress={() => void submit()}>
            <Text>{submitting ? 'queuing…' : 'queue draft'}</Text>
          </Button>
          <Button minHeight={44} onPress={() => setForm(empty)}>
            <Text>clear</Text>
          </Button>
        </XStack>
        {status ? <Notice live>{status}</Notice> : null}
      </YStack>
      <SectionTitle>pending changes</SectionTitle>
      {error ? <Notice live>api unreachable — {error}</Notice> : null}
      {loading ? <Caption>loading…</Caption> : null}
      {pending?.length ? pending.map((item) => (
        <XStack key={item.id} justifyContent="space-between" minHeight={60} alignItems="center" borderBottomWidth={1} borderBottomColor={hairline}>
          <YStack flex={1} minWidth={0}>
            <Text fontSize={15} numberOfLines={1}>{item.eventId} · {item.year} · {item.winner}</Text>
            <Caption>{item.status} · {item.sourceUrl}</Caption>
          </YStack>
        </XStack>
      )) : <Notice>no pending drafts</Notice>}
    </Shell>
  );
}
