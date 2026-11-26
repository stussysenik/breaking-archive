import {
  ContributionInputSchema,
  ContributionSchema,
  EventDetailSchema,
  EventSchema,
  HealthSchema,
  MediaSchema,
  ResultsQuerySchema,
  StatsSchema,
  type Contribution,
  type ContributionInput,
  type Event,
  type EventDetail,
  type Health,
  type Media,
  type ResultsQuery,
  type Stats,
} from './schema';

export class ApiError extends Error {
  constructor(readonly status: number, message: string) {
    super(message);
    this.name = 'ApiError';
  }
}

export interface ArchiveClient {
  health(): Promise<Health>;
  stats(): Promise<Stats>;
  events(): Promise<Event[]>;
  results(query?: Partial<ResultsQuery>): Promise<{ total: number; rows: import('./schema').Result[] }>;
  event(id: string): Promise<EventDetail>;
  media(): Promise<Media[]>;
  contributions(): Promise<Contribution[]>;
  contribute(input: ContributionInput): Promise<Contribution>;
}

export function createArchiveClient(baseUrl: string, fetchImpl: typeof fetch = fetch): ArchiveClient {
  const root = baseUrl.replace(/\/+$/, '');

  async function request<T>(path: string, schema: { parse(value: unknown): T }, init?: RequestInit): Promise<T> {
    const response = await fetchImpl(`${root}${path}`, {
      ...init,
      headers: { accept: 'application/json', ...init?.headers },
    });
    if (!response.ok) {
      throw new ApiError(response.status, `${response.status} ${response.statusText}`);
    }
    return schema.parse(await response.json());
  }

  return {
    health: () => request('/api/health', HealthSchema),
    stats: () => request('/api/stats', StatsSchema),
    events: () => request('/api/events', EventSchema.array()),
    results: (query = {}) => {
      const params = ResultsQuerySchema.parse(query);
      const search = new URLSearchParams(
        Object.entries(params).filter(([, value]) => value !== ''),
      );
      const queryString = search.toString();
      return request(`/api/results${queryString ? `?${queryString}` : ''}`, ResultsResponseSchema);
    },
    event: (id) => request(`/api/events/${encodeURIComponent(id)}`, EventDetailSchema),
    media: () => request('/api/media', MediaSchema.array()),
    contributions: () => request('/api/contributions', ContributionSchema.array()),
    contribute: (input) => {
      const body = ContributionInputSchema.parse(input);
      return request('/api/contributions', ContributionSchema, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(body),
      });
    },
  };
}

import { z } from 'zod';
import { ResultSchema } from './schema';

const ResultsResponseSchema = z.object({
  total: z.number().int(),
  rows: z.array(ResultSchema),
});
