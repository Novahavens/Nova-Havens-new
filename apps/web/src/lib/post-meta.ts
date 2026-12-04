import type { BlogPost } from '@/content/blog';

/** Words per minute used for the reading-time label. */
const WPM = 220;

export function wordCount(content: string): number {
  return content.split(/\s+/).filter((token) => /[A-Za-z0-9]/.test(token)).length;
}

export function readingMinutes(content: string): number {
  return Math.max(1, Math.round(wordCount(content) / WPM));
}

/** Stable, URL-safe anchor id for a heading ("What is X?" -> "what-is-x"). */
export function headingId(text: string): string {
  return text
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

export interface TocEntry {
  id: string;
  text: string;
}

/** The post's H2 headings, in order, for the "In this article" jump list. */
export function tocFromContent(content: string): TocEntry[] {
  return content
    .split('\n')
    .filter((line) => line.startsWith('## '))
    .map((line) => line.slice(3).trim())
    .map((text) => ({ id: headingId(text), text }));
}

const STOP = new Set(['the', 'a', 'an', 'to', 'for', 'of', 'and', 'in', 'on', 'your', 'you', 'is', 'what', 'how']);

function terms(post: BlogPost): Set<string> {
  const out = new Set<string>();
  for (const phrase of [...post.keywords, post.title]) {
    for (const word of phrase.toLowerCase().split(/[^a-z0-9]+/)) {
      if (word.length > 3 && !STOP.has(word)) out.add(word);
    }
  }
  return out;
}

/**
 * Related posts for the end-of-post links: same category first, then keyword
 * overlap, then recency. Deterministic, so builds are stable.
 */
export function relatedPosts(post: BlogPost, all: BlogPost[], limit = 3): BlogPost[] {
  const mine = terms(post);
  return all
    .filter((candidate) => candidate.slug !== post.slug)
    .map((candidate) => {
      let overlap = 0;
      for (const term of terms(candidate)) if (mine.has(term)) overlap++;
      return { candidate, score: overlap + (candidate.category === post.category ? 3 : 0) };
    })
    .sort((a, b) => b.score - a.score || (a.candidate.dateISO < b.candidate.dateISO ? 1 : -1))
    .slice(0, limit)
    .map(({ candidate }) => candidate);
}

export function categorySlug(category: string): string {
  return headingId(category);
}
