import assert from 'node:assert/strict';
import { globSync } from 'node:fs';
import { preview } from 'astro';
import axe from 'axe-core';
import { chromium } from 'playwright';

const failures = [];
const routes = globSync('**/index.html', { cwd: 'manual/dist' })
  .map(file => '/' + file.slice(0, -'index.html'.length))
  .filter(path => path !== '/product-switcher/'); // Legacy redirect, not a document.
assert.ok(routes.includes('/') && routes.includes('/preview/synapse/'), 'Build the Manual first');

async function scan(page, label) {
  const { violations, overflow } = await page.evaluate(async () => {
    await document.fonts.ready;
    const { violations } = await window.axe.run({
      // Preview frames are scanned as separate documents at both widths. Combining
      // their landmarks with the Manual would give one document multiple mains.
      iframes: false,
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] },
    });
    return {
      violations: violations.flatMap(rule => rule.nodes.map(node =>
        [rule.id, node.target.join(' '), node.failureSummary, rule.helpUrl].join(' '))),
      overflow: document.documentElement.scrollWidth - innerWidth,
    };
  });
  if (overflow > 0) failures.push(`${label}: horizontal overflow by ${overflow}px`);
  for (const violation of violations) failures.push(`${label}: ${violation}`);
}

async function checkDialog(page, label) {
  const trigger = page.locator('[data-quick-install]');
  const product = new URL(page.url()).pathname.split('/').at(-2);
  const usesProductAccent = await page.evaluate(id => {
    const css = getComputedStyle(document.documentElement);
    return css.getPropertyValue('--accent') === css.getPropertyValue('--' + id);
  }, product);
  assert.ok(usesProductAccent, label + ' accent');
  await trigger.press('Enter');
  const dialog = page.getByRole('dialog');
  await dialog.waitFor();
  assert.ok(await dialog.locator('button[autofocus]:focus-visible').count(), label);
  await scan(page, label + ' dialog');
  await page.keyboard.press('Tab');
  const methods = dialog.locator('[data-setup] [role=group] button');
  assert.ok(await methods.first().evaluate(el => el === document.activeElement), label);
  const method = methods.last();
  await method.press('Space');
  assert.equal(await method.getAttribute('aria-pressed'), 'true', label);
  assert.equal(await dialog.locator('[data-option]:visible').getAttribute('data-option'), await method.getAttribute('value'), label);
  await page.keyboard.press('Escape');
  await dialog.waitFor({ state: 'hidden' });
  assert.ok(await trigger.evaluate(el => el === document.activeElement), label);
}

async function checkKeyboard(page) {
  await page.goto('/preview/synapse/');
  await page.keyboard.press('Tab');
  assert.equal(await page.locator(':focus').getAttribute('href'), '#main');
  await page.keyboard.press('Enter');
  await page.locator('main:focus').waitFor();
  await page.goto('/theme-button/');
  const buttons = page.locator('[data-theme-button]');
  const initial = await buttons.first().getAttribute('aria-pressed');
  await buttons.first().press('Space');
  const expected = initial === 'true' ? 'false' : 'true';
  assert.ok(await buttons.evaluateAll((nodes, value) => nodes.length >= 2 && nodes.every(n => n.ariaPressed === value), expected));
  await page.reload();
  await page.locator(`[data-theme-button][aria-pressed="${expected}"]`).first().waitFor();
}

const browser = await chromium.launch();
const server = await preview({ root: './manual', server: { host: '127.0.0.1' }, logLevel: 'error' });
const baseURL = 'http://127.0.0.1:' + server.port;
try {
  const fallback = await browser.newPage({ baseURL, javaScriptEnabled: false });
  await fallback.goto('/');
  assert.equal(await fallback.locator('.toolbar:visible, [data-theme-button]:visible').count(), 0);
  await fallback.goto('/preview/synapse/');
  const install = fallback.locator('[data-quick-install]');
  assert.ok(await install.isVisible());
  assert.equal(await install.getAttribute('href'), 'https://synapse.lockertools.org/docs/installation/');
  assert.equal(await install.getAttribute('aria-haspopup'), null);
  await fallback.close();

  for (const colorScheme of ['light', 'dark']) {
    const page = await browser.newPage({ baseURL, colorScheme, reducedMotion: 'reduce' });
    page.setDefaultTimeout(5000);
    page.on('pageerror', error => failures.push(page.url() + ': ' + error.message));
    await page.addInitScript({ content: axe.source });
    for (const width of [1280, 320]) {
      await page.setViewportSize({ width, height: 800 });
      for (const path of routes) {
        const label = `${colorScheme} ${width}px ${path}`;
        assert.equal((await page.goto(path)).status(), 200, label);
        assert.equal(await page.locator('html').getAttribute('data-theme'), colorScheme, label);
        for (const src of await page.locator('iframe').evaluateAll(frames => frames.map(f => f.getAttribute('src')))) {
          assert.ok(routes.includes(src), 'Missing standalone scan for ' + src);
        }
        await scan(page, label);
        if (await page.locator('[data-quick-install]').count()) await checkDialog(page, label);
      }
      console.log(`Scanned ${routes.length} routes and install dialogs at ${width}px (${colorScheme})`);
    }
    await checkKeyboard(page);
    await page.close();
  }
} finally {
  await browser.close();
  await server.stop();
}
if (failures.length) throw new Error(failures.join('\n'));
