import { z } from 'zod';

export const EventSchema = z.object({
  id: z.string(),
  name: z.string(),
  founded: z.number().int().nullable(),
  origin: z.string().nullable(),
  sourceUrl: z.string().nullable(),
  resultCount: z.number().int(),
});

export const ResultSchema = z.object({
  id: z.string(),
  eventId: z.string(),
  eventName: z.string(),
  year: z.number().int(),
  category: z.string(),
  winner: z.string(),
  runnerUp: z.string(),
  place: z.string(),
  sourceUrl: z.string(),
});

export const MediaSchema = z.object({
  id: z.string(),
  eventId: z.string(),
  year: z.number().int(),
  title: z.string(),
  round: z.string(),
  url: z.string().nullable(),
  status: z.enum(['pending', 'linked']),
});

export const RegionSchema = z.object({
  name: z.string(),
  count: z.number().int(),
});

export const StatsSchema = z.object({
  events: z.number().int(),
  results: z.number().int(),
  years: z.number().int(),
  regions: z.array(RegionSchema),
});

export const HealthSchema = z.object({
  status: z.literal('ok'),
  results: z.number().int(),
});

export const ContributionInputSchema = z.object({
  eventId: z.string().min(1),
  year: z.number().int().min(1970).max(2100),
  category: z.string().min(1),
  winner: z.string().min(1),
  runnerUp: z.string().default(''),
  sourceUrl: z.url(),
  videoUrl: z.url().nullable().default(null),
});

export const ContributionSchema = ContributionInputSchema.extend({
  id: z.string(),
  status: z.enum(['pending', 'approved', 'rejected']),
  createdAt: z.string(),
});

export const ResultsQuerySchema = z.object({
  q: z.string().default(''),
  event: z.string().default(''),
  category: z.string().default(''),
  year: z.string().default(''),
});

export const EventDetailSchema = z.object({
  event: EventSchema,
  results: z.array(ResultSchema),
  media: z.array(MediaSchema),
});

export type Event = z.infer<typeof EventSchema>;
export type Result = z.infer<typeof ResultSchema>;
export type Media = z.infer<typeof MediaSchema>;
export type Region = z.infer<typeof RegionSchema>;
export type Stats = z.infer<typeof StatsSchema>;
export type Health = z.infer<typeof HealthSchema>;
export type ContributionInput = z.infer<typeof ContributionInputSchema>;
export type Contribution = z.infer<typeof ContributionSchema>;
export type ResultsQuery = z.infer<typeof ResultsQuerySchema>;
export type EventDetail = z.infer<typeof EventDetailSchema>;
