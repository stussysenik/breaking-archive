import { getRequestListener } from '@hono/node-server';
import { createDatabase, ensureSchema, seedIfEmpty } from '@breaking/db';
import { createApp } from '../apps/api/src/app';

type App = ReturnType<typeof createApp>;

// One seeded db handle per warm process. Vercel invokes classic functions with
// Node req/res; the same handler also answers a Web Request if the runtime
// switches to the standard adapter.
let ready: Promise<{ app: App; listener: ReturnType<typeof getRequestListener> }> | null = null;

function getReady() {
  ready ??= (async () => {
    const database = createDatabase(`file:${process.env.TMPDIR ?? '/tmp'}/breaking-archive.db`);
    await ensureSchema(database);
    await seedIfEmpty(database);
    const app = createApp(database.db);
    return { app, listener: getRequestListener(app.fetch) };
  })();
  return ready;
}

export default async function handler(req: any, res?: any): Promise<any> {
  const { app, listener } = await getReady();
  if (res && typeof req?.headers?.get !== 'function') {
    await listener(req, res);
    return;
  }
  return app.fetch(req);
}
