import { BRANCHES } from '@/gate/allpapers';
import type { MetadataRoute } from 'next';
import { INFO } from '@/content/group1';
import { LESSONS } from '@/content/lessons';
import { ARTICLES } from '@/content/news';
import { ALL as GATE } from '@/gate/lessons';
import { PAPERS } from '@/content/syllabus';
export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['/', '/daily-updates/', '/exam-dates/', '/current-affairs/', '/learn-english/', '/digital-library/', '/mock-tests/', '/mock-tests/scoreboard/', '/my-performance/', '/my-performance/week/', '/my-performance/mistakes/', '/group-1/', '/course/', '/course/answer-practice/', '/feedback/', '/privacy/', '/terms/', '/gate-preparation/', '/gate-preparation/how-it-works/', '/gate-preparation/papers/', ...BRANCHES.filter((b) => b.code !== 'CS').map((b) => `/gate-preparation/papers/${b.code.toLowerCase()}/`), '/gate-preparation/learn/', '/gate-preparation/today/', '/gate-preparation/check/', '/gate-preparation/practice/', '/gate-preparation/tests/', ...['', 'formulas/', 'planner/', 'charts/', 'papers/', 'library/', 'calculator/', 'mistakes/', 'scoreboard/'].map((x) => `/gate-preparation/tools/${x}`), ...GATE.map((x) => `/gate-preparation/learn/${x.slug}/`),
    ...PAPERS.map((x) => `/course/${x.slug}/`), ...LESSONS.map((x) => `/learn/${x.slug}/`), ...ARTICLES.map((x) => `/current-affairs/${x.slug}/`), ...INFO.map((x) => `/group-1/${x.slug}/`)];
  return pages.map((url) => ({ url: `https://buggybrain.in${url}` }));
}
