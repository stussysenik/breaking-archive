import { useLocalSearchParams } from 'expo-router';
import { Shell } from '../../src/ui';

export default function EventDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <Shell>event detail — next slice · {id}</Shell>;
}
