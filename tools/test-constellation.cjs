const assert = require('node:assert/strict'),
  path = require('node:path'),
  fs = require('node:fs/promises'),
  { pathToFileURL } = require('node:url');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    for (const width of [930, 390, 320]) {
      const page = await browser.newPage({
        viewport: { width, height: 900 },
        reducedMotion: width === 320 ? 'reduce' : 'no-preference',
        acceptDownloads: true
      });
      const errors = [];
      page.on('pageerror', (e) => errors.push(e.message));
      await page.goto(
        pathToFileURL(path.resolve(__dirname, '../constellation-chart/index.html')).href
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
      await page.getByRole('button', { name: 'Star A', exact: true }).focus();
      await page.keyboard.press('Enter');
      await page.getByRole('button', { name: 'Star E', exact: true }).click();
      await page.getByRole('button', { name: 'Star H', exact: true }).click();
      assert.equal(await page.locator('#lines line').count(), 2);
      assert.deepEqual(
        await page
          .locator('#lines line')
          .first()
          .evaluate((l) => ['x1', 'y1', 'x2', 'y2'].map((k) => Number(l.getAttribute(k)))),
        [54, 67, 261, 139]
      );
      await page.getByRole('button', { name: 'Star E', exact: true }).click();
      assert.equal(await page.locator('#path-list li').count(), 3);
      await page.getByRole('button', { name: 'Undo last star' }).click();
      assert.equal(await page.locator('#lines line').count(), 1);
      await page.locator('#name').fill('Night thread');
      const [dl] = await Promise.all([
        page.waitForEvent('download'),
        page.getByRole('button', { name: 'Export JSON' }).click()
      ]);
      assert.equal(dl.suggestedFilename(), 'sora-star-thread.json');
      const data = JSON.parse(await fs.readFile(await dl.path(), 'utf8'));
      assert.equal(data.name, 'Night thread');
      assert.deepEqual(data.stars, [
        { id: 'A', x: 54, y: 67 },
        { id: 'E', x: 261, y: 139 }
      ]);
      await page.screenshot({ path: '/tmp/sora-constellation-' + width + '.png', fullPage: true });
      await page.getByRole('button', { name: 'Clear path' }).click();
      assert.equal(await page.locator('#lines line').count(), 0);
      assert.deepEqual(errors, []);
      await page.close();
      console.log('Star Thread pass', width);
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
