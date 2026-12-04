import type { MetadataRoute } from 'next';

import { SITE_PAGES } from '@/config/routes';
import { SITE_URL } from '@/config/site';
import { getAllPosts } from '@/content/source';
import { categorySlug } from '@/lib/post-meta';
import { NOINDEX_PATHS } from '@/lib/seo';

/**
 * /sitemap.xml — generated at build time from the route registry
 * (src/config/routes.ts) and every blog post. Google reads <lastmod>;
 * <changefreq>/<priority> are ignored by Google but harmless elsewhere.
 * See docs/SEO.md for submitting it. For sites beyond ~50k URLs, switch to
 * `generateSitemaps()` to emit an index of chunked sitemaps.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllPosts();
  const newestPost = posts
    .map((p) => p.dateISO)
    .sort()
    .at(-1);

  // noindex pages (pending owner/legal approval) must not be advertised in the sitemap.
  const indexablePages = SITE_PAGES.filter((page) => !NOINDEX_PATHS.includes(page.path));

  const staticRoutes: MetadataRoute.Sitemap = indexablePages.map((page) => ({
    url: page.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${page.path}`,
    // Pages that list posts move whenever a post is published.
    lastModified:
      (page.path === '/blog' || page.path === '/') && newestPost && newestPost > page.lastModified
        ? newestPost
        : page.lastModified,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));

  const postRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: post.updatedISO ?? post.dateISO,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  // Category hubs: lastmod is the newest post in that category.
  const hubs = new Map<string, string>();
  for (const post of posts) {
    const key = categorySlug(post.category);
    const stamp = post.updatedISO ?? post.dateISO;
    if ((hubs.get(key) ?? '') < stamp) hubs.set(key, stamp);
  }
  const categoryRoutes: MetadataRoute.Sitemap = [...hubs].map(([slug, lastModified]) => ({
    url: `${SITE_URL}/blog/category/${slug}`,
    lastModified,
    changeFrequency: 'weekly',
    priority: 0.5,
  }));

  return [...staticRoutes, ...categoryRoutes, ...postRoutes];
}
