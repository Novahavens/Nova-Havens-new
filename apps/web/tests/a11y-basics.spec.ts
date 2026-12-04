import { expect, test } from '@playwright/test';

const ROUTES = [
  '/',
  '/blog',
  '/blog/details-that-speed-up-housing-placement',
  '/meet-the-team',
  '/about-us',
  '/contact',
  '/privacy-policy',
  '/terms-of-service',
  '/sitemap',
];

const VIEWPORTS = [
  { name: 'mobile 390', width: 390, height: 844 },
  { name: 'desktop 1440', width: 1440, height: 900 },
];

test.describe('Accessibility basics', () => {
  for (const viewport of VIEWPORTS) {
    for (const path of ROUTES) {
      test(`${path} at ${viewport.name}`, async ({ page }) => {
        await page.setViewportSize({ width: viewport.width, height: viewport.height });
        const response = await page.goto(path);
        expect(response?.status()).toBe(200);

        await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
        await expect(page.locator('header').first()).toBeAttached();
        await expect(page.locator('main').first()).toBeAttached();
        await expect(page.locator('footer').first()).toBeAttached();
        await expect(page.locator('a[href^="#"]').first()).toBeAttached(); // skip link

        const missingAlt = await page.locator('img:not([alt])').count();
        expect(missingAlt, 'images without an alt attribute').toBe(0);

        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        );
        expect(overflow, 'horizontal overflow in px').toBeLessThanOrEqual(0);
      });
    }
  }

  test('privacy policy is noindex and absent from the sitemap', async ({ page, request }) => {
    await page.goto('/privacy-policy');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    const xml = await (await request.get('/sitemap.xml')).text();
    expect(xml).not.toContain('/privacy-policy');
  });
});
