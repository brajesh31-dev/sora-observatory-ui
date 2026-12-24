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
        pathToFileURL(path.resolve(__dirname, '../observation-book/index.html')).href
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
      await page.locator('#title').fill('Test sketch');
      await page.locator('#category').selectOption('Observation');
      await page.locator('#date').fill('2026-01-02');
      await page.locator('#note').fill('A local note <3');
      await page.getByRole('button', { name: 'Add note' }).click();
      assert.equal(await page.locator('.page').count(), 3);
      await page.locator('#search').fill('Test sketch');
      assert.equal(await page.locator('.page').count(), 1);
      await page.getByRole('button', { name: 'Edit page 3' }).click();
      await page.locator('#note').fill('Edited local note & sketch');
      await page.getByRole('button', { name: 'Save edit' }).click();
      assert.equal(
        await page.locator('[data-id="3"] p').textContent(),
        'Edited local note & sketch'
      );
      await page.getByRole('button', { name: 'Remove page 3' }).click();
      assert.equal(await page.locator('.page').count(), 2);
      await page.getByRole('button', { name: 'Undo last removal' }).click();
      assert.equal(await page.locator('.page').count(), 3);
      const [dl] = await Promise.all([
        page.waitForEvent('download'),
        page.getByRole('button', { name: 'Download JSON' }).click()
      ]);
      assert.equal(dl.suggestedFilename(), 'sora-night-ledger.json');
      const data = JSON.parse(await fs.readFile(await dl.path(), 'utf8'));
      assert.deepEqual(data.entries[2], {
        id: 3,
        title: 'Test sketch',
        category: 'Observation',
        date: '2026-01-02',
        note: 'Edited local note & sketch'
      });
      await page.screenshot({ path: '/tmp/sora-journal-' + width + '.png', fullPage: true });
      assert.deepEqual(errors, []);
      await page.close();
      console.log('Night Ledger pass', width);
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
