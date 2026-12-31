import { useEffect, useState } from 'react';
import { ARTICLES, type Article } from '@/content/news';
import { db } from './supabase';
export type UpdateRow = { id: string; slug: string; title: string; summary: string; explanation: string; background: string; facts: string[]; exam_relevance: string; syllabus: string; category: string; region: Article['region']; event_date: string; source_name: string; source_url: string; status: string; published_at: string | null };
export const fromRow = (r: UpdateRow): Article => ({ slug: r.slug, title: r.title, summary: r.summary, explanation: r.explanation, background: r.background, facts: r.facts, exam: r.exam_relevance, syllabus: r.syllabus, category: r.category, region: r.region, date: r.event_date, checked: r.published_at?.slice(0, 10), at: r.published_at ?? undefined, official: /\.gov\.in(\/|$)|\.nic\.in(\/|$)|rbi\.org\.in/.test(r.source_url), source: { name: r.source_name, url: r.source_url } });
let cache: Article[] | null = null;
/** Starter articles ship with the site; anything approved by an admin is added from the database. */
export function useArticles() {
  const [list, set] = useState<Article[]>(ARTICLES);
  useEffect(() => {
    if (cache) { set(cache); return; }
    db.get<UpdateRow[]>('g1_updates?status=eq.published&order=event_date.desc&limit=300').then((rows) => {
      const own = new Set(rows.map((r) => r.slug));
      cache = [...rows.map(fromRow), ...ARTICLES.filter((a) => !own.has(a.slug))].sort((a, b) => b.date.localeCompare(a.date)); set(cache);
    }).catch(() => {});
  }, []);
  return list;
}
const shipped = new Set(ARTICLES.map((a) => a.slug));
export const articleHref = (slug: string) => shipped.has(slug) ? `/current-affairs/${slug}/` : `/current-affairs/article/?slug=${slug}`;
