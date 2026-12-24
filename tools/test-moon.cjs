const assert = require('node:assert/strict'),
  path = require('node:path'),
  { pathToFileURL } = require('node:url');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    for (const width of [930, 390, 320]) {
      const page = await browser.newPage({
        viewport: { width, height: 900 },
        reducedMotion: width === 320 ? 'reduce' : 'no-preference'
      });
      const errors = [];
      page.on('pageerror', (e) => errors.push(e.message));
      await page.goto(pathToFileURL(path.resolve(__dirname, '../moon-phases/index.html')).href);
      assert.equal(
        await page.locator('img').evaluate(async (i) => {
          await i.decode();
          return i.naturalWidth > 0;
        }),
        true
      );
      assert.equal(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        true
      );
      const samples = () =>
        page
          .locator('#lit')
          .evaluate((p) => [
            p.isPointInFill(new DOMPoint(75, 125)),
            p.isPointInFill(new DOMPoint(205, 125))
          ]);
      assert.deepEqual(await samples(), [false, true]);
      assert.equal(await page.locator('#illumination').textContent(), '50.0%');
      await page.getByRole('button', { name: 'New moon', exact: true }).click();
      assert.equal(await page.locator('#lit').getAttribute('d'), '');
      assert.equal(await page.locator('#illumination').textContent(), '0.0%');
      await page.getByRole('button', { name: 'Full moon', exact: true }).click();
      assert.deepEqual(await samples(), [true, true]);
      assert.equal(await page.locator('#illumination').textContent(), '100.0%');
      await page.getByRole('button', { name: 'Last quarter', exact: true }).click();
      assert.deepEqual(await samples(), [true, false]);
      await page.locator('#phase').fill('38');
      const f = await page.locator('#fraction').evaluate((x) => x.value);
      assert.ok(Math.abs(f - (1 - Math.cos(0.76 * Math.PI)) / 2) < 1e-10);
      await page.screenshot({ path: '/tmp/sora-moon-' + width + '.png', fullPage: true });
      await page.getByRole('button', { name: 'Restore first quarter' }).click();
      assert.equal(await page.locator('#phase').inputValue(), '25');
      assert.deepEqual(errors, []);
      await page.close();
      console.log('Moon Folio pass', width);
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
