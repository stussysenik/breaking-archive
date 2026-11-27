import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = process.cwd();
const sourceFiles = (dir) => {
  const found = [];
  const walk = (path) => {
    for (const entry of readdirSync(path)) {
      const next = join(path, entry);
      if (statSync(next).isDirectory()) walk(next);
      else if (/\.(ts|tsx)$/.test(entry) && !/\.test\.ts$/.test(entry)) found.push(next);
    }
  };
  walk(join(root, dir));
  return found.map((path) => ({ path: relative(root, path), text: readFileSync(path, 'utf8') }));
};

const forbidden = (side) => {
  if (side === 'web') return ['apps/api', '@breaking/db', 'drizzle-orm', '@libsql/client', 'hono'];
  return ['apps/web', 'expo-router', 'tamagui', '@tamagui/', '@breaking/contract/client'];
};

let failures = 0;
for (const side of ['web', 'api']) {
  const patterns = forbidden(side);
  for (const file of sourceFiles(`apps/${side}`)) {
    const imports = [...file.text.matchAll(/(?:from\s*|import\s*\(|require\s*\()\s*['"]([^'"]+)['"]/g)]
      .map((match) => match[1]);
    for (const specifier of imports) {
      const hit = patterns.find((pattern) => specifier.includes(pattern));
      if (hit) {
        console.error(`${file.path}: forbidden import ${specifier} (${hit})`);
        failures += 1;
      }
    }
  }
}

if (failures) {
  console.error(`boundary check failed with ${failures} violation(s)`);
  process.exit(1);
}
console.log('boundary check passed — web has no backend imports, api has no UI imports');
