import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

const dist = new URL('../dist/', import.meta.url);
const read = path => readFileSync(new URL(path, dist), 'utf8');
const pages = ['', 'installation/', 'colors/', 'typography/', 'product-switcher/', 'theme-button/', 'theme-provider/', 'starlight/'];
const products = ['synapse', 'synod', 'rdt'];

test('the sidebar reaches every article and Pagefind excludes previews', () => {
  const overview = read('index.html');
  for (const page of pages) {
    assert.ok(overview.includes(`href="/${page}"`), page);
    const html = read(page + 'index.html');
    assert.match(html, /<h1 /);
    assert.ok(html.includes('data-theme-button'));
    assert.ok(html.includes('noindex, nofollow'));
  }
  const index = JSON.parse(read('pagefind/pagefind-entry.json'));
  assert.equal(index.languages.en.page_count, pages.length);
});

test('each preview uses one switcher with its own active product and two scenes', () => {
  for (const product of products) {
    const path = `preview/${product}/`;
    for (const article of ['index.html', 'product-switcher/index.html']) {
      assert.ok(read(article).includes(`data-src="/${path}"`), product);
    }
    const html = read(path + 'index.html');
    assert.equal(html.match(/id="products"/g)?.length, 1);
    assert.equal(html.match(/aria-current="true"/g)?.length, 1);
    const active = html.match(/<a [^>]*aria-current="true"[^>]*>([\s\S]*?)<\/a>/);
    assert.ok(active?.[1].includes(`/products/${product}-app.svg`));
    assert.ok(html.includes('data-theme-button'));
    for (const theme of ['light', 'dark']) assert.ok(html.includes(`-${theme}.png`));
  }
});

test('internal links, fragments and local assets resolve', () => {
  for (const page of [...pages, ...products.map(id => `preview/${id}/`)]) {
    const html = read(page + 'index.html');
    for (const [, ref] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      const url = new URL(ref, 'https://manual.invalid/' + page);
      if (url.origin !== 'https://manual.invalid') continue;
      const path = url.pathname.slice(1) + (url.pathname.endsWith('/') ? 'index.html' : '');
      assert.ok(existsSync(new URL(path, dist)), page + ' → ' + ref);
      if (url.hash) assert.ok(read(path).includes(`id="${url.hash.slice(1)}"`), page + ' → ' + ref);
    }
  }
});
