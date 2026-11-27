import { createArchiveClient } from '@breaking/contract';

const baseUrl = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:8797';

export const api = createArchiveClient(baseUrl);
