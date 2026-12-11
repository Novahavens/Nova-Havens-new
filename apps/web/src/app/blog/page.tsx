import type { Metadata } from 'next';
import Link from 'next/link';

import { BlogList } from '@/components/blog/blog-list';
import { JsonLd } from '@/components/shared/json-ld';
import { getAllPosts } from '@/content/source';
import { SITE_URL } from '@/config/site';
import { categorySlug } from '@/lib/post-meta';
import { blogIndexSchema, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = {
  ...pageMetadata({
    title: 'Blog & Resources',
    description:
      'Guides for displaced families and property owners on furnished temporary housing: what to do first, what to bring, how stays are arranged and how to prepare a home.',
    path: '/blog',
  }),
  alternates: {
    canonical: `${SITE_URL}/blog`,
    types: { 'application/rss+xml': `${SITE_URL}/blog/feed.xml` },
  },
};

export default async function BlogPage() {
  const posts = await getAllPosts();
  const categories = [...new Set(posts.map((post) => post.category))];
  return (
    <div className="w-full">
      <JsonLd data={blogIndexSchema(posts)} />
      <section className="bg-background pt-24 pb-16 px-4 md:px-8 border-b border-white/10">
        <div className="mx-auto max-w-site w-full">
          <h1
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground mb-6"
            data-testid="heading-blog-hero"
          >
            Blog &amp; Resources
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl">
            Practical guides on furnished temporary housing for displaced families and the property owners who host
            them.
          </p>
          <nav aria-label="Browse by topic" className="mt-6 flex flex-wrap gap-3" data-testid="blog-topic-links">
            {categories.map((category) => (
              <Link
                key={category}
                href={`/blog/category/${categorySlug(category)}`}
                className="inline-flex items-center min-h-11 px-5 rounded-full border border-white/10 text-sm text-muted-foreground hover:text-primary hover:border-white/20 transition-colors"
              >
                {category}
              </Link>
            ))}
            <a
              href="/blog/feed.xml"
              className="inline-flex items-center min-h-11 px-5 rounded-full border border-white/10 text-sm text-muted-foreground hover:text-primary hover:border-white/20 transition-colors"
            >
              RSS feed
            </a>
          </nav>
        </div>
      </section>
      <section className="py-12 md:py-16 px-4 md:px-8 max-w-site mx-auto w-full">
        <BlogList posts={posts} />
      </section>
    </div>
  );
}
