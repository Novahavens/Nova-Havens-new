import { expect, test } from '@playwright/test';

test.describe('Blog SEO and internal linking', () => {
  test('post renders in-article internal links, a table of contents, related posts and a byline', async ({ page }) => {
    await page.goto('/blog/what-is-a-mid-term-rental');
    const article = page.getByTestId('article-body');
    await expect(article.locator('a[href^="/blog/"]').first()).toBeVisible();
    await expect(article.locator('a[href="tel:+16294010054"]').first()).toBeVisible();
    await expect(page.getByTestId('post-toc')).toBeVisible();
    await expect(page.getByTestId('related-posts').locator('a[href^="/blog/"]').first()).toBeVisible();
    await expect(page.getByTestId('post-byline')).toContainText('Nova Havens Temporary Housing');
    await expect(page.getByRole('navigation', { name: 'Breadcrumb' })).toBeVisible();
  });

  test('post JSON-LD has BlogPosting, FAQPage and BreadcrumbList with dateModified and wordCount', async ({ page }) => {
    await page.goto('/blog/what-to-bring-to-furnished-temporary-housing');
    const raw = await page.locator('script[type="application/ld+json"]').first().textContent();
    const graph = JSON.parse(raw ?? '{}')['@graph'] as { '@type': string; dateModified?: string; wordCount?: number }[];
    const types = graph.map((node) => node['@type']);
    expect(types).toEqual(expect.arrayContaining(['BlogPosting', 'FAQPage', 'BreadcrumbList']));
    const post = graph.find((node) => node['@type'] === 'BlogPosting');
    expect(post?.dateModified).toBeTruthy();
    expect(post?.wordCount).toBeGreaterThan(800);
  });

  test('category hub, RSS feed and sitemap list every post', async ({ page, request }) => {
    await page.goto('/blog/category/market-guides');
    await expect(page.getByTestId('heading-category')).toHaveText('Market Guides');
    await expect(page.locator('a[href="/blog/what-is-a-mid-term-rental"]').first()).toBeVisible();

    const feed = await request.get('/blog/feed.xml');
    expect(feed.ok()).toBeTruthy();
    expect(feed.headers()['content-type']).toContain('application/rss+xml');
    expect(await feed.text()).toContain('/blog/what-is-a-mid-term-rental');

    const xml = await (await request.get('/sitemap.xml')).text();
    expect(xml).toContain('/blog/category/market-guides');
    expect(xml).toContain('/blog/prepare-a-furnished-home-for-displaced-families');

    const llms = await (await request.get('/llms.txt')).text();
    expect(llms).toContain('/blog/what-is-a-mid-term-rental');
  });

  test('blog index no longer carries FAQPage schema and links to topic hubs', async ({ page }) => {
    await page.goto('/blog');
    const raw = await page.locator('script[type="application/ld+json"]').first().textContent();
    expect(raw).not.toContain('FAQPage');
    await expect(page.getByTestId('blog-topic-links').locator('a[href^="/blog/category/"]').first()).toBeVisible();
  });
});
