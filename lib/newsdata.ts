import { newsArticles } from './news-data';

export interface DBArticle {
  id: string;
  title: string;
  content: string;
  excerpt: string | null;
  category: string | null;
  imageUrl: string | null;
  videoUrl: string | null;
  tags: string[];
  featured: boolean;
  aiResult: string | null;
  aiConfidence: number | null;
  aiVerified: boolean;
  publishedAt: string;
  author: { name: string; email: string };
}

const BASE_DATE = new Date('2026-06-27T12:00:00Z');

function relativeToISO(relative: string): string {
  const date = new Date(BASE_DATE);
  const match = relative.match(/^(\d+)\s+(\w+)/);
  if (match) {
    const n = parseInt(match[1]);
    const unit = match[2];
    if (unit.startsWith('minute')) date.setMinutes(date.getMinutes() - n);
    else if (unit.startsWith('hour')) date.setHours(date.getHours() - n);
    else if (unit.startsWith('day')) date.setDate(date.getDate() - n);
  }
  return date.toISOString();
}

export const hardcodedArticles: DBArticle[] = newsArticles.map((a) => ({
  id: String(a.id),
  title: a.title,
  content: a.content,
  excerpt: a.excerpt,
  category: a.category,
  imageUrl: a.image,
  videoUrl: null,
  tags: a.tags,
  featured: a.featured ?? false,
  aiResult: a.modelResult ?? null,
  aiConfidence: null,
  aiVerified: false,
  publishedAt: relativeToISO(a.publishedAt),
  author: {
    name: a.author,
    email: a.author.toLowerCase().replace(/[\s.]+/g, '_') + '@newshub.com',
  },
}));

export function findArticleById(id: string): DBArticle | undefined {
  return hardcodedArticles.find((a) => a.id === id);
}
