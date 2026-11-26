import { sql } from 'drizzle-orm';
import { events, media, results } from './schema';
import type { Database } from './client';
import { events as seedEvents, media as seedMedia, results as seedResults } from '@breaking/data';

const DDL = `
CREATE TABLE IF NOT EXISTS events (
  id TEXT PRIMARY KEY, name TEXT NOT NULL, founded INTEGER, origin TEXT, source_url TEXT
);
CREATE TABLE IF NOT EXISTS results (
  id TEXT PRIMARY KEY, event_id TEXT NOT NULL REFERENCES events(id), year INTEGER NOT NULL,
  category TEXT NOT NULL, winner TEXT NOT NULL, runner_up TEXT NOT NULL,
  place TEXT NOT NULL, source_url TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS media (
  id TEXT PRIMARY KEY, event_id TEXT NOT NULL REFERENCES events(id), year INTEGER NOT NULL,
  title TEXT NOT NULL, round TEXT NOT NULL, url TEXT, status TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS contributions (
  id TEXT PRIMARY KEY, event_id TEXT NOT NULL, year INTEGER NOT NULL, category TEXT NOT NULL,
  winner TEXT NOT NULL, runner_up TEXT NOT NULL, source_url TEXT NOT NULL,
  video_url TEXT, status TEXT NOT NULL, created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS results_year_idx ON results(year);
CREATE INDEX IF NOT EXISTS results_event_idx ON results(event_id);
`;

export async function ensureSchema({ client }: Database): Promise<void> {
  await client.executeMultiple(DDL);
}

export async function seedIfEmpty({ db }: Database): Promise<number> {
  const existing = await db.select({ count: sql<number>`count(*)` }).from(results).get();
  if ((existing?.count ?? 0) > 0) return 0;

  await db.insert(events).values(seedEvents.map(({ id, name, founded, origin, sourceUrl }) => ({
    id, name, founded, origin, sourceUrl,
  }))).run();

  await db.insert(results).values(seedResults.map((r) => ({
    id: `${r.eventId}-${r.year}-${r.category}`,
    eventId: r.eventId,
    year: r.year,
    category: r.category,
    winner: r.winner,
    runnerUp: r.runnerUp,
    place: r.place,
    sourceUrl: r.sourceUrl,
  }))).run();

  await db.insert(media).values(seedMedia.map((m) => ({
    id: `${m.eventId}-${m.year}`,
    eventId: m.eventId,
    year: m.year,
    title: m.title,
    round: m.round,
    url: null,
    status: 'pending' as const,
  }))).run();

  return seedResults.length;
}
