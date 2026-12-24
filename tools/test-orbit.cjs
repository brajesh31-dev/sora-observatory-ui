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
      await page.goto(pathToFileURL(path.resolve(__dirname, '../orbit-model/index.html')).href);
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
      await page.locator('#phase').fill('25');
      assert.equal(await page.locator('#planet').getAttribute('cy'), '252');
      await page.locator('#shape').selectOption('circle');
      assert.equal(await page.locator('#planet').getAttribute('cy'), '292');
      await page.locator('#period').fill('2');
      assert.equal(await page.locator('#period-out').textContent(), '2 s');
      await page.getByRole('button', { name: 'Start model' }).click();
      await page.waitForFunction(() => Number(document.querySelector('#phase').value) > 32);
      await page.getByRole('button', { name: 'Pause model' }).click();
      const phase = await page.locator('#phase').inputValue();
      await page.waitForTimeout(200);
      assert.equal(await page.locator('#phase').inputValue(), phase);
      await page.screenshot({ path: '/tmp/sora-orbit-' + width + '.png', fullPage: true });
      await page.getByRole('button', { name: 'Reset model' }).click();
      assert.equal(await page.locator('#planet').getAttribute('cx'), '332');
      assert.equal(await page.locator('#phase').inputValue(), '0');
      assert.equal(await page.locator('#state').textContent(), 'STOPPED');
      assert.deepEqual(errors, []);
      await page.close();
      console.log('Orrery Desk pass', width);
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
