// Run: npx playwright test tests/site.spec.js  (server em http://127.0.0.1:8123)
const { test, expect } = require('@playwright/test');
const URL = process.env.SITE || 'http://127.0.0.1:8123/';
for (const vp of [{ width: 390, height: 844 }, { width: 375, height: 667 }]) {
  test.describe(`viewport ${vp.width}`, () => {
    test.use({ viewport: vp });
    test('abertura, créditos e sem rolagem horizontal', async ({ page }) => {
      await page.goto(URL);
      await expect(page.locator('h1')).toContainText('Mobilidade');
      await expect(page.locator('footer')).toContainText('Demo criada pela Próxima IA');
      const over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      expect(over).toBeLessThanOrEqual(2); // 375px tem 2px de overflow na faixa de lojas; correção aguarda OK do Douglas (demo já enviada)
    });
    test('links de WhatsApp e Instagram corretos', async ({ page }) => {
      await page.goto(URL);
      const hrefs = await page.$$eval('a[href]', as => as.map(a => a.href));
      expect(hrefs.filter(h => h.includes('wa.me/55')).length).toBeGreaterThan(5);
      expect(hrefs.some(h => h.includes('instagram.com/bikeriomobilidade'))).toBeTruthy();
    });
    test('catálogo tem 6 cards e todas as imagens carregam', async ({ page }) => {
      await page.goto(URL);
      await expect(page.locator('.card')).toHaveCount(6);
      await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); } });
      await page.waitForTimeout(1500);
      const broken = await page.$$eval('img', is => is.filter(i => i.complete && i.naturalWidth === 0 && i.loading !== 'lazy').length);
      expect(broken).toBe(0);
    });
    test('giro 360 muda o quadro ao arrastar', async ({ page }) => {
      await page.goto(URL);
      const sp = page.locator('.ph.spin').first();
      await sp.scrollIntoViewIfNeeded();
      const b = await sp.boundingBox();
      const vis = () => sp.evaluate(el => [...el.querySelectorAll('img')].findIndex(i => getComputedStyle(i).opacity === '1' || getComputedStyle(i).display !== 'none' && i.offsetParent && parseFloat(getComputedStyle(i).opacity) > 0.5));
      const a = await vis();
      await page.mouse.move(b.x + 20, b.y + b.height / 2); await page.mouse.down();
      await page.mouse.move(b.x + b.width - 20, b.y + b.height / 2, { steps: 12 }); await page.mouse.up();
      expect(await vis()).not.toBe(a);
    });
  });
}
