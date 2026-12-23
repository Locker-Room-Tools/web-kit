import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

const dist = new URL('../dist/', import.meta.url);
const read = path => readFileSync(new URL(path, dist), 'utf8');
const pages = ['', 'installation/', 'migration/', 'examples/', 'api-reference/', 'colors/', 'typography/', 'product-layout/', 'docs-navigation/', 'quick-install/', 'setup/', 'worlds-hero/', 'journal/', 'timeline/', 'theme-button/', 'theme-provider/', 'starlight/', 'llms/'];
const products = ['synapse', 'synod', 'rdt'];

test('the sidebar reaches every article and Pagefind excludes previews', () => {
  const overview = read('index.html');
  for (const page of pages) {
    assert.ok(overview.includes(`href="/${page}"`), page);
    const html = read(page + 'index.html');
    assert.match(html, /<h1 /);
    assert.match(html, /<footer[^>]*>[\s\S]*?href="https:\/\/lockertools.org\/products\/"[^>]*>All products/);
    assert.ok(html.includes('data-theme-button'));
    assert.doesNotMatch(html, /<meta [^>]*noindex/i);
    assert.ok(html.includes(`rel="canonical" href="https://kit.lockertools.org/${page}"`));
  }
  const index = JSON.parse(read('pagefind/pagefind-entry.json'));
  assert.equal(index.languages.en.page_count, pages.length);
});

test('the former switcher reference leads to the Brand migration notes', () => {
  assert.ok(read('product-switcher/index.html').includes('href="/product-layout/#brand"'));
  assert.ok(read('product-layout/index.html').includes('id="brand"'));
  assert.ok(!read('llms.txt').includes('/product-switcher/'));
});

test('llms.txt links to each Manual article exactly once with its description', () => {
  const index = read('llms.txt');
  assert.ok(index.startsWith('# kit.lockertools.org\n\n## Documentation\n\n'));
  const links = [...index.matchAll(/^- \[(.+?)\]\((https:\/\/[^)]+)\): (.+)$/gm)];
  assert.deepEqual(links.map(([, , href]) => href).sort(),
    pages.map(page => 'https://kit.lockertools.org/' + page).sort());
  assert.ok(index.includes('- [llms.txt](https://kit.lockertools.org/llms/): Generate a Markdown index'));
  assert.doesNotMatch(index, /\/preview\/|\/404\/|```/);
});

test('each preview uses its own product icon and two scenes', () => {
  for (const product of products) {
    const path = `preview/${product}/`;
    for (const article of ['index.html', 'product-layout/index.html', 'setup/index.html', 'worlds-hero/index.html']) {
      assert.ok(read(article).includes(`data-src="/${path}"`), product);
    }
    const html = read(path + 'index.html');
    assert.ok(html.includes(`/products/${product}-app.svg`));
    assert.ok(html.includes('data-theme-button'));
    for (const theme of ['light', 'dark']) assert.ok(html.includes(`-${theme}.png`));
  }
});

test('internal links, fragments and local assets resolve', () => {
  const examples = products.flatMap(id => ['','journal/','timeline/','navigation/'].map(view => `preview/${view}${id}/`));
  assert.doesNotMatch(read('sitemap-0.xml'), /\/preview\//);
  for (const page of examples) assert.match(read(page + 'index.html'), /noindex/);
  for (const page of [...pages, ...examples]) {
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

test('the installation and release examples use the right product URLs', () => {
  for (const id of products) {
    const host = 'https://' + id + '.lockertools.org/';
    const header = read('preview/' + id + '/index.html');
    assert.ok(header.includes('href="' + host + 'docs/' + (id === 'rdt' ? 'install' : 'installation') + '/"'));
    assert.match(header, /<dialog id="quick-install"/);
    assert.match(header, /data-setup="install"/);
    assert.equal(header.match(/data-option=/g)?.length, 2);
    const links = view => {
      const path = 'preview/' + view + '/' + id + '/';
      assert.ok(read(view + '/index.html').includes('data-src="/' + path + '"'));
      return [...read(path + 'index.html').matchAll(/href="([^"]+\/changelog\/release\/[^"]+)"/g)].map(m => m[1]);
    };
    const journal = links('journal');
    assert.equal(journal.length, 3);
    assert.ok(journal.every(href => href.startsWith(host)));
    assert.deepEqual(links('timeline'), journal);
  }
});

test('layout previews follow the selected product and link to its documentation', () => {
  for (const id of products) {
    const home = 'https://' + id + '.lockertools.org/';
    const overview = read('preview/' + id + '/index.html');
    const docs = read('preview/navigation/' + id + '/index.html');
    assert.ok(overview.includes('property="og:type" content="website"'));
    assert.ok(overview.includes('href="' + home + '" aria-current="page"'));
    assert.ok(docs.includes('href="' + home + 'docs/" aria-current="true"'));
    assert.ok(docs.includes('aria-label="Product"'));
    for (const example of [overview, docs]) {
      assert.doesNotMatch(example, /id="products"|popovertarget="products"/);
      assert.ok(example.includes('href="' + home + '"'));
      assert.ok(example.includes('href="https://lockertools.org/products/"'));
      assert.ok(example.includes('href="' + home + 'changelog/"'));
      assert.ok(example.includes('data-theme-button'));
    }
  }
});

test('the API reference lists every public package entry point', () => {
  const { name, exports } = JSON.parse(readFileSync(new URL('../../package.json', import.meta.url), 'utf8'));
  const html = read('api-reference/index.html');
  for (const key of Object.keys(exports)) {
    assert.ok(html.includes(`>${name}${key.slice(1)}</code>`), key);
  }
});
