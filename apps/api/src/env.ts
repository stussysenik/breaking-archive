import { config } from 'dotenv';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
config({ path: resolve(here, '../../../.env') });

export const databaseUrl =
  process.env.TURSO_DATABASE_URL ?? process.env.DATABASE_URL ?? 'file:./data/breaking.db';

export const authToken = process.env.TURSO_AUTH_TOKEN;
export const port = Number(process.env.API_PORT ?? 8787);
