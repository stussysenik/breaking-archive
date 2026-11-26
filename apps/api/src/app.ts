import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { and, asc, count, desc, eq, sql } from 'drizzle-orm';
import {
  ContributionInputSchema,
  ResultsQuerySchema,
} from '@breaking/contract/schema';
import { contributions, events, media, results, type Db } from '@breaking/db';

const EUROPE = new Set(['switzerland', 'germany', 'france', 'austria', 'italy', 'netherlands', 'poland', 'russia']);
const ASIA = new Set(['japan', 'south korea', 'india']);
const AMERICAS = new Set(['brazil', 'united states']);

function regionOf(place: string): string | null {
  const country = place.split(',').pop()?.trim().toLowerCase() ?? '';
  if (EUROPE.has(country)) return 'europe';
  if (ASIA.has(country)) return 'asia';
  if (AMERICAS.has(country)) return country === 'brazil' ? 'south america' : 'north america';
  if (country === 'south africa') return 'africa';
  return null;
}

export function createApp(db: Db) {
  const app = new Hono();
  app.use('/*', cors());

  app.get('/api/health', async (c) => {
    const [row] = await db.select({ value: count() }).from(results);
    return c.json({ status: 'ok' as const, results: row?.value ?? 0 });
  });

  app.get('/api/stats', async (c) => {
    const [totals] = await db.select({ events: count() }).from(events);
    const [resultTotals] = await db.select({ results: count() }).from(results);
    const [range] = await db.select({ min: sql<number>`min(${results.year})`, max: sql<number>`max(${results.year})` }).from(results);
    const places = await db.select({ place: results.place }).from(results);
    const tally = new Map<string, number>();
    for (const { place } of places) {
      const region = regionOf(place);
      if (region) tally.set(region, (tally.get(region) ?? 0) + 1);
    }
    return c.json({
      events: totals?.events ?? 0,
      results: resultTotals?.results ?? 0,
      years: (range?.max ?? 0) - (range?.min ?? 0) + 1,
      regions: [...tally].map(([name, value]) => ({ name, count: value })).sort((a, b) => b.count - a.count),
    });
  });

  app.get('/api/events', async (c) => {
    const rows = await db.select({
      id: events.id, name: events.name, founded: events.founded,
      origin: events.origin, sourceUrl: events.sourceUrl,
      resultCount: sql<number>`count(${results.id})`,
    }).from(events).leftJoin(results, eq(results.eventId, events.id))
      .groupBy(events.id).orderBy(asc(events.name));
    return c.json(rows);
  });

  app.get('/api/results', async (c) => {
    const query = ResultsQuerySchema.parse(c.req.query());
    const filters = [];
    if (query.q) {
      const needle = `%${query.q.toLowerCase()}%`;
      filters.push(sql`(lower(${results.winner}) like ${needle} or lower(${results.runnerUp}) like ${needle} or lower(${results.place}) like ${needle})`);
    }
    if (query.event) filters.push(eq(results.eventId, query.event));
    if (query.category) filters.push(eq(results.category, query.category));
    if (query.year) filters.push(eq(results.year, Number(query.year)));
    const where = filters.length ? and(...filters) : undefined;

    const [totalRow] = await db.select({ value: count() }).from(results).where(where);
    const rows = await db.select({
      id: results.id, eventId: results.eventId, eventName: events.name,
      year: results.year, category: results.category, winner: results.winner,
      runnerUp: results.runnerUp, place: results.place, sourceUrl: results.sourceUrl,
    }).from(results).innerJoin(events, eq(events.id, results.eventId))
      .where(where).orderBy(desc(results.year), asc(events.name));
    return c.json({ total: totalRow?.value ?? 0, rows });
  });

  app.get('/api/events/:id', async (c) => {
    const id = c.req.param('id');
    const [event] = await db.select().from(events).where(eq(events.id, id));
    if (!event) return c.json({ error: 'event not found' }, 404);
    const [eventResults, eventMedia] = await Promise.all([
      db.select({
        id: results.id, eventId: results.eventId, eventName: events.name,
        year: results.year, category: results.category, winner: results.winner,
        runnerUp: results.runnerUp, place: results.place, sourceUrl: results.sourceUrl,
      }).from(results).innerJoin(events, eq(events.id, results.eventId))
        .where(eq(results.eventId, id)).orderBy(desc(results.year)),
      db.select().from(media).where(eq(media.eventId, id)).orderBy(desc(media.year)),
    ]);
    return c.json({
      event: { ...event, resultCount: eventResults.length },
      results: eventResults,
      media: eventMedia,
    });
  });

  app.get('/api/media', async (c) => {
    const rows = await db.select().from(media).orderBy(desc(media.year));
    return c.json(rows);
  });

  app.get('/api/contributions', async (c) => {
    const rows = await db.select().from(contributions).orderBy(desc(contributions.createdAt));
    return c.json(rows);
  });

  app.post('/api/contributions', async (c) => {
    const parsed = ContributionInputSchema.safeParse(await c.req.json());
    if (!parsed.success) return c.json({ error: 'invalid contribution' }, 400);
    const input = parsed.data;
    const [event] = await db.select({ id: events.id }).from(events).where(eq(events.id, input.eventId));
    if (!event) return c.json({ error: 'unknown event' }, 400);
    const record = {
      id: crypto.randomUUID(),
      ...input,
      status: 'pending' as const,
      createdAt: new Date().toISOString(),
    };
    await db.insert(contributions).values(record).run();
    return c.json(record, 201);
  });

  return app;
}
