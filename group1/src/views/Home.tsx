'use client';
import Link from 'next/link';
import { Scene } from '@/components/Scene';
import { Icon } from '@/components/icons';
import { DailyLine } from '@/components/Daily';
import { Facts } from '@/components/Facts';
import { nameOf, t } from '@/lib/lang';
import { LESSONS } from '@/content/lessons';
import { dayNumber, streak, useMyName, useProgress, useToday } from '@/lib/store';

const DOORS = [
  ['/course/', 'course', 'Study the course', 'Every paper, topic by topic'],
  ['/mock-tests/', 'test', 'Practise tests', 'A morning and an evening test every day'],
  ['/daily-updates/', 'news', 'Read the news', 'Only what matters for the exam'],
  ['/learn-english/', 'word', 'Learn English', 'Short lessons you can answer aloud'],
  ['/gate-preparation/', 'chip', 'Prepare for GATE', 'Computer Science, starting from zero'],
] as const;

/* One thing to do first, then four ways in. Everything else lives in its own tab. */
export function Home() {
  const today = useToday(); const p = useProgress(); const name = useMyName();
  const done = LESSONS.filter((l) => p.items.lesson[l.slug]).length;
  const next = LESSONS.find((l) => !p.items.lesson[l.slug]);
  const lesson = next ?? LESSONS[(today ? dayNumber(today) : 0) % LESSONS.length];
  const days = today ? streak(p.items.day, today) : 0;
  return <>
    <div className="relative overflow-hidden -mt-6 lg:-mt-9 ml-[calc(50%-50cqw)] w-[100cqw] h-88 lg:h-96"><Scene /><div className="relative max-w-3xl mx-auto px-4 sm:px-6 pt-7 lg:pt-10">
      <h1 className="text-[2.125rem]! sm:text-5xl! max-w-[16ch] sm:max-w-none">{name ? <span className="line-clamp-2 break-words">{t('Welcome, {n}', { n: name })}</span> : t(done ? 'Welcome back' : 'Prepare for Telangana Group 1')}</h1>
      <p className="mt-2 text-lg sm:text-xl">{done ? (days > 1 ? t('{n} days of study in a row', { n: days }) : t('Your next lesson is ready')) : t('One calm lesson at a time')}</p></div></div>
    <div className="max-w-3xl mx-auto">
      <section aria-label={t('Your next lesson')} className="panel relative -mt-24 p-5 sm:p-7">
        <p className="text-soft">{t(!done ? 'Start here' : next ? 'Your next lesson' : 'You finished every lesson. Revise this one')}</p>
        <h2 className="text-2xl! sm:text-3xl! mt-1">{nameOf(lesson)}</h2>
        <p className="text-soft mt-1">{t('{n} minutes', { n: lesson.minutes })}</p>
        <Link className="btn btn-main mt-5 w-full sm:w-auto px-7!" href={`/learn/${lesson.slug}/`}>{t(done ? 'Continue' : 'Start the first lesson')}</Link>
        {done > 0 && <div className="mt-5"><div className="h-1.5 rounded-full bg-sunk overflow-hidden" aria-hidden="true"><div className="h-full rounded-full bg-tangedu" style={{ width: `${(done / LESSONS.length) * 100}%` }} /></div><p className="text-soft mt-2">{t('You have finished {a} of {b} lessons', { a: done, b: LESSONS.length })}</p></div>}
      </section>
      <DailyLine />
      <Facts />
      <nav className="mt-9 grid gap-x-8 sm:grid-cols-2">{DOORS.map(([href, icon, title, sub]) => (
        <Link key={href} href={href} className="flex items-center gap-4 rounded-xl px-2 sm:px-4 py-3.5 hover:bg-sunk"><Icon n={icon} className="size-6 text-link" /><span><span className="block font-semibold">{t(title)}</span><span className="block text-soft">{t(sub)}</span></span></Link>))}
      </nav>
      <p className="mt-7 px-2 sm:px-4">{t('New to this exam?')} <Link className="a" href="/group-1/">{t('See how Group 1 works')}</Link></p>
    </div>
  </>;
}
