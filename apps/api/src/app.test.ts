import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createDatabase, ensureSchema, seedIfEmpty } from '@breaking/db';
import { createApp } from './app';

async function fixture() {
  const database = createDatabase('file::memory:');
  await ensureSchema(database);
  await seedIfEmpty(database);
  return createApp(database.db);
}

test('stats derive from the seeded records', async () => {
  const app = await fixture();
  const response = await app.request('/api/stats');
  assert.equal(response.status, 200);
  const body = (await response.json()) as { events: number; results: number; years: number; regions: unknown[] };
  assert.equal(body.events, 8);
  assert.equal(body.results, 108);
  assert.equal(body.years, 36);
  assert.equal(body.regions.length, 5);
});

test('results filter narrows without changing the stored set', async () => {
  const app = await fixture();
  const all = (await (await app.request('/api/results')).json()) as { total: number };
  const narrow = (await (await app.request('/api/results?category=b-girl&year=2025')).json()) as {
    total: number;
    rows: { winner: string }[];
  };
  assert.equal(all.total, 108);
  assert.equal(narrow.total, 1);
  assert.equal(narrow.rows[0]?.winner, 'riko');
});

test('a contribution without a source url is rejected', async () => {
  const app = await fixture();
  const response = await app.request('/api/contributions', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ eventId: 'boty', year: 2025, category: 'crew', winner: 'x' }),
  });
  assert.equal(response.status, 400);
});

test('a sourced contribution is queued and listed', async () => {
  const app = await fixture();
  const response = await app.request('/api/contributions', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      eventId: 'boty', year: 2025, category: 'crew', winner: 'test crew',
      runnerUp: 'test two', sourceUrl: 'https://example.org/source', videoUrl: null,
    }),
  });
  assert.equal(response.status, 201);
  const listed = (await (await app.request('/api/contributions')).json()) as { status: string }[];
  assert.equal(listed.length, 1);
  assert.equal(listed[0]?.status, 'pending');
});
