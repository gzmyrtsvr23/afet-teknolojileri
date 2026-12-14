import { chromium } from 'playwright';
import assert from 'node:assert/strict';
const browser = await chromium.launch({
  channel: process.env.CHROMIUM_CHANNEL,
});
const root =
  (process.env.SITE || 'http://localhost:4322').replace(/\/$/, '') + '/';
try {
  const page = await browser.newPage({ baseURL: root });
  page.setDefaultTimeout(6000);
  for (const [lang, width] of [
    ['', 1440],
    ['en/', 375],
    ['', 320],
  ]) {
    await page.setViewportSize({ width, height: 980 });
    await page.goto(lang + 'software/');
    const modules = page.locator('.modules details');
    assert.equal(await modules.count(), 4);
    if (process.env.SHOTS)
      await page.screenshot({ path: 'tmp/sw' + width + '.jpg' });
    for (let i = 0; i < 4; i++) {
      const mod = modules.nth(i);
      await mod.locator('summary').click();
      assert.equal(await page.locator('.modules details[open]').count(), 1);
      await mod.locator('img').evaluate((img) => img.decode());
      assert.ok(await mod.locator('img').isVisible());
      assert.ok(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
      const name = await mod.locator('h2').textContent();
      await mod.locator('a').click();
      assert.equal(await page.locator('h1').textContent(), name);
      await page.locator('.brief a').click();
      assert.equal(await page.locator('select').inputValue(), name);
      await page.goto(lang + 'software/');
    }
    console.log(lang || 'tr', width, 'four solutions OK');
    await page.goto(lang + 'software/aft-os-enerji-izleme/');
    await page.locator('.solution .link').click();
    assert.match(
      await page.locator('textarea[name=message]').inputValue(),
      /demo/i,
    );
    assert.match(await page.locator('select').inputValue(), /AFT OS/);
    await page.goto(lang + 'software/karbon-zeka/');
    await page.waitForURL('**/markalar/');
  }
} finally {
  await browser.close();
}
