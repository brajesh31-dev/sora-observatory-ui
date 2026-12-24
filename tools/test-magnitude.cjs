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
      await page.goto(
        pathToFileURL(path.resolve(__dirname, '../magnitude-compare/index.html')).href
      );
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
      assert.equal(await page.locator('#ratio').textContent(), '10.000×');
      const areaRatio = async () => {
        const a = Number(await page.locator('#disc-a').getAttribute('r')),
          b = Number(await page.locator('#disc-b').getAttribute('r'));
        return (a * a) / (b * b);
      };
      assert.ok(Math.abs((await areaRatio()) - 10) < 1e-8);
      await page.getByRole('button', { name: 'Swap values' }).click();
      assert.equal(await page.locator('#ratio').textContent(), '0.100×');
      assert.ok(Math.abs((await areaRatio()) - 0.1) < 1e-8);
      await page.getByRole('button', { name: 'Set equal' }).click();
      assert.equal(await areaRatio(), 1);
      await page.locator('#a').fill('-1');
      await page.locator('#b').fill('6');
      assert.ok(Math.abs((await areaRatio()) - 10 ** 2.8) < 1e-7);
      await page.screenshot({ path: '/tmp/sora-magnitude-' + width + '.png', fullPage: true });
      await page.getByRole('button', { name: 'Restore example' }).click();
      assert.equal(await page.locator('#ratio').textContent(), '10.000×');
      assert.deepEqual(errors, []);
      await page.close();
      console.log('Light Balance pass', width);
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
