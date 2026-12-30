import type { MetadataRoute } from 'next';
import { INFO } from '@/content/group1';
import { LESSONS } from '@/content/lessons';
import { ARTICLES } from '@/content/news';
import { PAPERS } from '@/content/syllabus';
export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['/', '/daily-updates/', '/exam-dates/', '/current-affairs/', '/learn-english/', '/digital-library/', '/mock-tests/', '/my-performance/', '/group-1/', '/course/', '/feedback/', '/privacy/', '/terms/',
    ...PAPERS.map((x) => `/course/${x.slug}/`), ...LESSONS.map((x) => `/learn/${x.slug}/`), ...ARTICLES.map((x) => `/current-affairs/${x.slug}/`), ...INFO.map((x) => `/group-1/${x.slug}/`)];
  return pages.map((url) => ({ url: `https://buggybrain.in${url}` }));
}
