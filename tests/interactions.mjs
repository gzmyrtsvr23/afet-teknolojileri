import { chromium } from 'playwright';
import assert from 'node:assert/strict';
const browser = await chromium.launch({
  channel: process.env.CHROMIUM_CHANNEL,
});
try {
  const page = await browser.newPage({
    baseURL:
      (process.env.SITE || 'http://localhost:4321').replace(/\/$/, '') + '/',
  });
  await page.goto('./');
  const ticker = page.locator('.ticker');
  await ticker.scrollIntoViewIfNeeded();
  await page.mouse.move(0, 0);
  await page.waitForTimeout(800);
  const state = () =>
    ticker
      .locator('.track')
      .evaluate((el) => getComputedStyle(el).animationPlayState);
  assert.equal(
    await ticker.locator('.group').first().locator('> *').count(),
    7,
  );
  assert.equal(await state(), 'running');
  await ticker.hover();
  assert.equal(await state(), 'paused');
  await page.mouse.move(0, 0);
  assert.equal(await state(), 'running');
  await page.locator('#pause').click();
  assert.equal(await state(), 'paused');
  await page.locator('#pause').click();
  await ticker.locator('a').first().focus();
  assert.equal(await state(), 'paused');
  for (const path of ['./', 'en/', 'markalar/', 'en/markalar/']) {
    await page.goto(path);
    const links = page.locator('.group').first().locator('a');
    assert.equal(await links.count(), 7);
    for (const link of await links.all()) {
      assert.equal(
        await link
          .locator('.brand-lockup')
          .evaluate((e) => getComputedStyle(e).backgroundColor),
        'rgb(255, 255, 255)',
      );
      const image = link.locator('img');
      await image.evaluate(async (img) => {
        img.loading = 'eager';
        await img.decode();
      });
      assert.ok(await image.evaluate((img) => img.naturalWidth > 0));
    }
    assert.equal(
      await page
        .getByRole('link', { name: 'EXOPULSE', exact: true })
        .getAttribute('href'),
      'https://exopulse.stnm.com.tr/',
    );
    assert.equal(
      await page
        .getByRole('link', { name: 'Voltekno', exact: true })
        .getAttribute('href'),
      'https://www.voltekno.com/',
    );
  }
  await page.goto('iletisim/');
  await page.locator('form button').click();
  assert.equal(
    await page.locator('form').evaluate((f) => f.checkValidity()),
    false,
  );
  await page.locator('[name=name]').fill('Test User');
  await page.locator('[name=email]').fill('test@example.com');
  await page.locator('[name=message]').fill('Test message');
  await page.locator('form button').click();
  const draft = page.locator('#draft');
  const href = await draft.locator('a').getAttribute('href');
  assert.ok(href.startsWith('mailto:info@afetteknolojileri.com?'));
  assert.match(new URL(href).searchParams.get('body'), /Test message/);
  assert.match(
    await draft.locator('textarea').inputValue(),
    /test@example.com/,
  );
  await page.locator('[name=name]').fill('New name');
  assert.ok(await draft.isHidden());
  console.log('Marquee, validation and local mail draft OK');
} finally {
  await browser.close();
}
