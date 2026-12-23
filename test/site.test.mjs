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

const examples = readFileSync('test/fixture/dist/releases/index.html', 'utf8');

test('Quick Install preserves base-prefixed links and the product slot', () => {
  assert.match(examples, /<a [^>]*href="\/preview\/install\/"[^>]*aria-controls="quick-install"/);
  assert.match(examples, /<dialog id="quick-install" aria-labelledby="install-title"/);
  assert.match(examples, /All install methods →/);
  assert.match(examples, /Continue setup →/);
  assert.ok(examples.includes('<code>example install</code>'));
  assert.ok(examples.includes('href="/preview/start/"'));
});

test('Journal selects three stable entries, supports missing art and skips an empty feed', () => {
  const sections = examples.match(/<section\b[\s\S]*?<\/section>/g);
  assert.equal(sections.length, 1);
  const [news] = sections;
  assert.doesNotMatch(news, /illustrated/);
  assert.match(news, /&lt;markup&gt;/);
  const tags = [...news.matchAll(/href="\/preview\/changes\/([^/]+)\/"/g)].map(m => m[1]);
  assert.deepEqual(tags, ['current', 'previous', 'earlier']);
});

test('Timeline preserves page boundaries and distinguishes latest from the first row', () => {
  assert.match(examples, /No releases yet/);
  assert.equal(examples.match(/aria-label="Changelog pages"/g)?.length, 1);
  const list = examples.match(/<ol[^>]*>\s*<li[\s\S]*?<\/ol>/)[0];
  assert.match(list, /candidate[\s\S]*Pre-release[\s\S]*historical[\s\S]*Archive[\s\S]*current[\s\S]*Latest[\s\S]*Breaking/);
  assert.equal(list.match(/Latest/g)?.length, 1);
  assert.match(examples, /Show stable only/);
  assert.match(examples, /4–6 of 9 releases/);
  assert.ok(examples.includes('rel="prev" href="/preview/changes/all/"'));
  assert.ok(examples.includes('rel="next" href="/preview/changes/all/3/"'));
});

const layout = readFileSync('test/fixture/dist/layout/index.html', 'utf8');

test('product pages preserve social metadata, landmarks and the deployment prefix', () => {
  const head = layout.split('</head>')[0];
  assert.ok(head.includes('property="og:type" content="article"'));
  assert.ok(head.includes('property="og:image" content="https://example.org/cover.png"'));
  assert.ok(head.includes('href="/preview/synod.svg"'));
  assert.ok(layout.includes('href="/preview/changelog/" aria-current="page"'));
  assert.ok(layout.includes('href="https://github.com/Locker-Room-Tools/synod/releases"'));
  assert.match(layout, /<main[^>]*>\s*<h1>Changes/);
  assert.equal(layout.match(/id="products"/g)?.length, 1);
});

test('docs slots, shortcuts and mobile links survive a non-root base', () => {
  const main = layout.split('</main>')[0].split('<main')[1];
  assert.match(main, /Synod docs[\s\S]*Search docs[\s\S]*GitHub/);
  assert.ok(main.includes('href="/preview/docs/"'));
  assert.ok(!main.includes('aria-current'));
  const matches = main.match(/data-matches="([^"]+)"/)[1];
  assert.deepEqual(JSON.parse(matches.replaceAll('&quot;', '"')), [['quick start', 'docs/']]);
  assert.match(main, /aria-label="Product"[\s\S]*href="\/preview\/"[\s\S]*href="\/preview\/changelog\/"[\s\S]*Product links/);
});

const setup = readFileSync('test/fixture/dist/setup/index.html', 'utf8');

test('WorldsHero uses the product name without a wordmark and keeps local paths', () => {
  assert.match(setup, /<h1 [^>]*aria-label="Demo"[^>]*>Demo<\/h1>/);
  for (const path of ['day.png', 'night.png', 'docs/']) assert.ok(setup.includes('/preview/' + path));
});

test('Setup renders both commands before binding and reserves checks for the guide', () => {
  const [promo, guide] = setup.split('data-setup="guide"');
  assert.ok(!promo.includes('Verify output'));
  assert.ok(guide.includes('Verify output'));
  assert.ok(guide.includes('Package'));
  for (const [group, html] of [['install', promo], ['guide', guide]]) {
    assert.match(html, /role="group"[^>]*hidden/);
    assert.equal(html.match(/<button[^>]*class="copy"[^>]*hidden/g)?.length, 2);
    assert.equal(html.match(/<strong class="fallback"/g)?.length, 2);
    assert.ok(html.includes('echo &lt;sample&gt;'));
    for (const id of ['one', 'two']) {
      assert.ok(html.includes(`aria-controls="${group}-${id}"`));
      assert.match(html, new RegExp(`id="${group}-${id}"[^>]*data-option="${id}"`));
    }
  }
});
