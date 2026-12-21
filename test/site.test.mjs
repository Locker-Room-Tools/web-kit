import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const html = readFileSync('test/fixture/dist/index.html', 'utf8');

test('only the current product uses the local base and all icons stay site-owned', () => {
  assert.equal(html.match(/aria-current="true"/g)?.length, 1);
  assert.match(html, /href="\/preview\/" aria-current="true"/);
  assert.ok(html.includes('href="https://synod.lockertools.org/"'));
  assert.ok(html.includes('href="https://rdt.lockertools.org/"'));
  assert.ok(html.includes('href="https://lockertools.org/products/"'));
  for (const id of ['synod', 'synapse', 'sifilis', 'rdt']) {
    assert.ok(html.includes(`src="/preview/products/${id}-app.svg"`), id);
  }
});

test('theme initialization precedes the body and the toggle starts hidden', () => {
  const head = html.split('</head>')[0];
  assert.ok(head.includes('prefers-color-scheme'));
  assert.ok(head.includes('lrt-theme'));
  assert.match(html, /<button[^>]*hidden[^>]*data-theme-button/);
});
