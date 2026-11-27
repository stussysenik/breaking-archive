import { build } from 'esbuild';

await build({
  entryPoints: ['scripts/api-handler.ts'],
  outfile: 'api/index.js',
  bundle: true,
  platform: 'node',
  format: 'cjs',
  target: 'node22',
  external: ['libsql'],
  logLevel: 'warning',
});
