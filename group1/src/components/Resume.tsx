'use client';
import Link from 'next/link';
import { LESSONS } from '@/content/lessons';
import { started, myBranch, outlineOf } from '@/gate/course';
import { useGate } from '@/gate/store';
import { nameOf, t } from '@/lib/lang';
import { useProgress, useUser } from '@/lib/store';
/** Both courses at a glance: how far the student is, and one button to go on. */
export function Resume() {
  const p = useProgress(); const g = useGate(); const user = useUser(); const b = myBranch(g); const code = started(b.code) ? b.code : 'CS'; const OUTLINE = outlineOf(code);
  const one = LESSONS.find((l) => !p.items.lesson[l.slug]) ?? LESSONS[0]; const last = OUTLINE.find((x) => x.slug === g.last && !g.done[x.slug]); const two = last ?? OUTLINE.find((x) => !g.done[x.slug]) ?? OUTLINE[0];
  const best = (xs: { score: number; max: number }[]) => Math.round(Math.max(...xs.map((x) => (100 * x.score) / x.max)));
  const rows = [
    { name: code === 'DA' ? 'GATE Data Science and AI' : code === 'CS' ? 'GATE Computer Science' : `GATE ${b.code}`, done: OUTLINE.filter((x) => g.done[x.slug]).length, all: OUTLINE.length, next: two.title, lang: 'en', href: `/gate-preparation/learn/${two.slug}/`, tests: g.tests.filter((x) => x.lesson.startsWith('test:')) },
    { name: 'Telangana Group 1', done: LESSONS.filter((l) => p.items.lesson[l.slug]).length, all: LESSONS.length, next: nameOf(one), lang: undefined, href: `/learn/${one.slug}/`, tests: p.results as { score: number; max: number }[] },
  ];
  return <section><h2>{t('Continue where you stopped')}</h2>{user && <p className="text-soft mt-1">{t('Your progress is saved in your account.')}</p>}
    <div className="grid gap-4 sm:grid-cols-2 mt-4">{rows.map((x) => <section key={x.name} aria-label={t(x.name)} className="panel p-5 flex flex-col"><h3 className="text-lg!">{t(x.name)}</h3><p className="mt-1">{t('You have finished {a} of {b} lessons', { a: x.done, b: x.all })}</p><div className="h-1.5 mt-2 rounded-full bg-sunk overflow-hidden" aria-hidden="true"><div className="h-full rounded-full bg-tangedu" style={{ width: `${(100 * x.done) / x.all}%` }} /></div><p className="text-soft mt-2">{x.tests.length ? t('Tests taken: {n}. Best: {b}%', { n: x.tests.length, b: best(x.tests) }) : t('No test taken yet')}</p><p className="mt-3 mb-4" lang={x.lang}>{t('Next: {x}', { x: x.next })}</p><Link className="btn btn-main mt-auto self-start" href={x.href}>{t('Continue')}</Link></section>)}</div></section>;
}
