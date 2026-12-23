import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import test from 'node:test';

test('npm ships all exports and the internal release type without Manual assets', () => {
  const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
  const [archive] = JSON.parse(execFileSync('npm', ['pack', '--dry-run', '--json', '--ignore-scripts'], { encoding: 'utf8' }));
  const files = archive.files.map(file => file.path);
  const exports = Object.values(pkg.exports).map(path => path.slice(2));
  for (const path of exports) assert.match(path, /^src\/[\w-]+\.(astro|css|mjs|ts)$/);
  assert.deepEqual(files.sort(), [
    'LICENSE', 'NOTICE', 'README.md', 'package.json', 'src/release.ts', 'src/search-label.ts', 'src/llms-endpoint.ts', ...exports,
  ].sort());
});
