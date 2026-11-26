import { createClient, type Client } from '@libsql/client';
import { drizzle } from 'drizzle-orm/libsql';
import * as schema from './schema';

export interface Database {
  client: Client;
  db: ReturnType<typeof drizzle<typeof schema>>;
}

export function createDatabase(url: string, authToken?: string): Database {
  const client = createClient({ url, authToken });
  return { client, db: drizzle({ client, schema }) };
}

export type Db = Database['db'];
