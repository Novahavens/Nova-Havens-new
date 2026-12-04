import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';

import { JsonLd } from '@/components/shared/json-ld';
import { getAllPosts } from '@/content/source';
import { categorySlug } from '@/lib/post-meta';
import { blogCategorySchema, pageMetadata } from '@/lib/seo';

type Params = { category: string };

/** One-paragraph hub intro per category: the "pillar" copy that anchors the cluster. */
const CATEGORY_COPY: Record<string, { lead: string; description: string }> = {
  'for-displaced-families': {
    lead: 'What to do when your home is unsafe: the first 72 hours, what to bring, how furnished temporary housing is arranged, and what to expect during the stay.',
    description:
      'Guides for families displaced by fire, water, mold or disaster: first 72 hours, what to bring and how furnished temporary housing is arranged.',
  },
  'market-guides': {
    lead: 'Plain-language explainers for families and property owners: how mid-term rentals work, how to prepare a furnished home, and what is changing in furnished housing.',
    description:
      'Market guides on mid-term rentals, preparing a furnished home for a displaced household and trends in furnished temporary housing.',
  },
  'for-insurance-professionals': {
    lead: 'Archived guides written for insurance professionals comparing hotels and furnished homes for displaced policyholders.',
    description: 'Archived Nova Havens guides for insurance professionals on temporary housing options.',
  },
};

export const dynamicParams = false;

export async function generateStaticParams(): Promise<Params[]> {
  const posts = await getAllPosts();
  return [...new Set(posts.map((post) => categorySlug(post.category)))].map((category) => ({ category }));
}

async function load(slug: string) {
  const posts = (await getAllPosts()).filter((post) => categorySlug(post.category) === slug);
  const name = posts[0]?.category;
  return name ? { name, posts, copy: CATEGORY_COPY[slug] } : undefined;
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { category } = await params;
  const data = await load(category);
  if (!data) return {};
  return pageMetadata({
    title: `${data.name} | Blog`,
    description: data.copy?.description ?? `Nova Havens articles filed under ${data.name}.`,
    path: `/blog/category/${category}`,
  });
}

export default async function BlogCategoryPage({ params }: { params: Promise<Params> }) {
  const { category } = await params;
  const data = await load(category);
  if (!data) notFound();
  const description = data.copy?.description ?? `Nova Havens articles filed under ${data.name}.`;

  return (
    <div className="w-full">
      <JsonLd data={blogCategorySchema(data.name, description, data.posts)} />
      <section className="bg-background pt-24 pb-12 px-4 md:px-8 border-b border-white/10">
        <div className="mx-auto max-w-site w-full">
          <nav aria-label="Breadcrumb" className="mb-4 text-sm text-muted-foreground">
            <Link href="/blog" className="hover:text-primary transition-colors">
              Blog
            </Link>{' '}
            / <span>{data.name}</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-foreground mb-6" data-testid="heading-category">
            {data.name}
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">{data.copy?.lead ?? description}</p>
        </div>
      </section>
      <section className="py-12 px-4 md:px-8 max-w-site mx-auto w-full">
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.posts.map((post) => (
            <li key={post.slug} className="bg-card rounded-lg border border-white/[0.08] p-6 flex flex-col">
              <h2 className="text-xl font-bold text-foreground mb-3 leading-tight">
                <Link href={`/blog/${post.slug}`} className="hover:text-primary transition-colors">
                  {post.title}
                </Link>
              </h2>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1">{post.excerpt}</p>
              <div className="flex items-center justify-between pt-4 border-t border-white/[0.06]">
                <time dateTime={post.dateISO} className="text-xs text-muted-foreground">
                  {post.date}
                </time>
                <Link
                  href={`/blog/${post.slug}`}
                  className="text-primary text-sm font-semibold hover:underline inline-flex items-center gap-1 min-h-11"
                  aria-label={`Read ${post.title}`}
                >
                  Read
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
