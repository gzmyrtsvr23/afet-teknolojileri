import { chromium, firefox, webkit } from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const url = (process.env.SITE || 'http://localhost:4321').replace(/\/$/, '');
const host = new URL(url).origin;
const prefix = url.slice(host.length);
const engine = process.env.BROWSER || 'chromium';
const browser = await { chromium, firefox, webkit, edge: chromium }[
  engine
].launch(
  engine === 'edge'
    ? { channel: 'msedge' }
    : engine === 'chromium'
      ? { channel: process.env.CHROMIUM_CHANNEL }
      : {},
);
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 920 },
  });
  page.setDefaultTimeout(6500);
  let errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  for (let i = 0; i < 30; i++) {
    try {
      if ((await fetch(url + '/')).ok) break;
    } catch {
      await new Promise((r) => setTimeout(r, 500));
    }
  }
  await page.goto(url + '/');
  const loc = (s) => page.locator(s);
  if (process.env.SHOTS) {
    fs.mkdirSync('tmp', { recursive: true });
    await page.screenshot({ path: 'tmp/home.jpg' });
  }
  await loc('.drop button').hover();
  await loc('#sub a').last().hover();
  assert.ok(await loc('#sub').isVisible());
  await page.keyboard.press('Escape');
  assert.ok(await loc('#sub').isHidden());
  await loc('.hero a').click();
  await page.waitForTimeout(1000);
  const panel = loc('.panels a');
  const widths = () =>
    panel.evaluateAll((els) => els.map((e) => e.getBoundingClientRect().width));
  await page.mouse.move(1, 1);
  await page.waitForTimeout(650);
  const start = await widths();
  if (process.env.SHOTS) await page.screenshot({ path: 'tmp/panels.jpg' });
  await panel.first().hover();
  await page.waitForTimeout(650);
  const expanded = await widths();
  assert.ok(expanded[0] > start[0] && expanded[1] < start[1]);
  await panel.first().click();
  await loc('.cards a').first().click();
  assert.ok(await loc('table').isVisible());
  await loc('.detail .action').click();
  assert.match(await loc('select').inputValue(), /2.7/);
  await loc('.langs a').last().click();
  assert.equal(await loc('html').getAttribute('lang'), 'en');
  await page.goto(url + '/');
  for (const width of [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920, 2560]) {
    await page.setViewportSize({ width, height: 800 });
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      String(width),
    );
    if (width === 390) {
      if (process.env.SHOTS) await page.screenshot({ path: 'tmp/mobile.jpg' });
      await loc('.hamb').click();
      await loc('.drop button').click();
      await loc('#sub a').last().click();
      assert.ok(page.url().endsWith('/software/'));
      await loc('header .logo').click();
      assert.ok(
        await loc('.panels').evaluate((e) => e.scrollWidth > e.clientWidth),
      );
    }
  }
  const paths = [
    ...fs
      .readFileSync('dist/sitemap.xml', 'utf8')
      .matchAll(/<loc>(.*?)<\/loc>/g),
  ].map((m) => new URL(m[1]).pathname);
  // Disable HTTP cache so each direct navigation tests the original response.
  await page.route('**/*', (route) => route.continue());
  await page.setViewportSize({ width: 320, height: 740 });
  for (const path of paths) {
    assert.equal((await page.goto(host + path)).status(), 200);
    assert.equal(await loc('h1').count(), 1);
    for (const src of await loc('img').evaluateAll((els) =>
      els.map((i) => i.getAttribute('src')),
    ))
      assert.ok(
        fs.existsSync('dist' + new URL(src, host).pathname.slice(prefix.length)),
        src,
      );
    assert.equal(await loc('script[type="module"]:not([src])').count(), 0);
    assert.equal(await loc('link[hreflang]').count(), 2);
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      path,
    );
    for (const href of await loc('a[href^="/"]').evaluateAll((els) =>
      els.map((a) => a.pathname),
    ))
      assert.ok(
        paths.includes(href) || href === prefix + '/AFT-Power-2026.pdf',
        href,
      );
  }
  assert.equal(
    (await page.request.get(url + '/AFT-Power-2026.pdf')).status(),
    200,
  );
  assert.equal((await page.request.get(url + '/missing-page/')).status(), 404);
  assert.deepEqual(errors, []);
  console.log(engine, paths.length, 'pages OK');
} finally {
  await browser.close();
}
