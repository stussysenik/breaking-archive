import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { serve } from '@hono/node-server';
import { createDatabase, ensureSchema, seedIfEmpty } from '@breaking/db';
import { createApp } from './app';
import { authToken, databaseUrl, port } from './env';

if (databaseUrl.startsWith('file:')) {
  mkdirSync(dirname(resolve(process.cwd(), databaseUrl.slice(5))), { recursive: true });
}

const database = createDatabase(databaseUrl, authToken);
await ensureSchema(database);
const seeded = await seedIfEmpty(database);

serve({ fetch: createApp(database.db).fetch, port });
console.log(`api listening on http://localhost:${port} · seeded ${seeded} records`);
