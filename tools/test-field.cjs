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
      await page.goto(pathToFileURL(path.resolve(__dirname, '../field-view/index.html')).href);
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
      const angle = (d, f) => (2 * Math.atan(d / (2 * f)) * 180) / Math.PI;
      assert.equal(await page.locator('#horizontal').textContent(), angle(24, 60).toFixed(2) + '°');
      await page.locator('#width').fill('36');
      await page.locator('#height').fill('24');
      await page.locator('#focal').fill('40');
      const a = angle(36, 40),
        b = angle(24, 40);
      assert.equal(await page.locator('#vertical').textContent(), b.toFixed(2) + '°');
      assert.ok(
        Math.abs(Number(await page.locator('#frame').getAttribute('width')) - a * 6) < 1e-8
      );
      const inside = await page
        .locator('#points circle')
        .evaluateAll((cs) =>
          cs.map((c) => ({
            x: Number(c.dataset.x),
            y: Number(c.dataset.y),
            inside: c.dataset.inside === 'true'
          }))
        );
      assert.ok(
        inside.every((x) => x.inside === (Math.abs(x.x) <= a / 2 && Math.abs(x.y) <= b / 2))
      );
      assert.equal(
        await page.locator('#visible').textContent(),
        inside.filter((x) => x.inside).length + ' / 10 POINTS'
      );
      await page.screenshot({ path: '/tmp/sora-field-' + width + '.png', fullPage: true });
      await page.getByRole('button', { name: 'Restore model' }).click();
      assert.equal(await page.locator('#focal').inputValue(), '60');
      assert.deepEqual(errors, []);
      await page.close();
      console.log('Frame Finder pass', width);
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
