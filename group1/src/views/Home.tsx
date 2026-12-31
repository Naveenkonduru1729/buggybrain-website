'use client';
import Link from 'next/link';
import { Scene } from '@/components/Scene';
import { Icon } from '@/components/icons';
import { Facts } from '@/components/Facts';
import { nameOf, t } from '@/lib/lang';
import { LESSONS } from '@/content/lessons';
import { useGate } from '@/gate/store';
import { started, hrefOf, myBranch, outlineOf } from '@/gate/course';
import { dayNumber, streak, useMyName, useProgress, useToday } from '@/lib/store';

const DOORS = [
  ['/course/', 'course', 'Group 1 course', 'Every paper, topic by topic'],
  ['/daily-updates/', 'news', 'Read the news', 'Only what matters for the exam'],
  ['/exam-dates/', 'calendar', 'See exam dates', 'What is coming next'],
  ['/learn-english/', 'word', 'Learn English', 'Short lessons you can answer aloud'],
] as const;

/* The two exams first, then four ways in. Everything else lives in its own tab. */
export function Home() {
  const today = useToday(); const p = useProgress(); const name = useMyName(); const g = useGate(); const b = myBranch(g);
  const done = LESSONS.filter((l) => p.items.lesson[l.slug]).length;
  const next = LESSONS.find((l) => !p.items.lesson[l.slug]);
  const lesson = next ?? LESSONS[(today ? dayNumber(today) : 0) % LESSONS.length];
  const OUTLINE = outlineOf(b.code); const gdone = OUTLINE.filter((x) => g.done[x.slug]).length; const gnext = OUTLINE.find((x) => !g.done[x.slug]) ?? OUTLINE[0];
  const days = today ? streak(p.items.day, today) : 0;
  return <>
    <div className="relative overflow-hidden -mt-6 lg:-mt-9 ml-[calc(50%-50cqw)] w-[100cqw] h-88 lg:h-96"><Scene /><div className="relative max-w-3xl mx-auto px-4 sm:px-6 pt-7 lg:pt-10">
      <h1 className="text-[2.125rem]! sm:text-5xl! max-w-[16ch] sm:max-w-none">{name ? <span className="line-clamp-2 break-words">{t('Welcome, {n}', { n: name })}</span> : t(done || gdone ? 'Welcome back' : 'Prepare for GATE and Group 1')}</h1>
      <p className="mt-2 text-lg sm:text-xl">{done || gdone ? (days > 1 ? t('{n} days of study in a row', { n: days }) : t('Your next lesson is ready')) : t('One calm lesson at a time')}</p></div></div>
    <div className="max-w-3xl mx-auto">
      {!started(b.code) ? <section aria-label={t('GATE Preparation')} className="panel relative -mt-24 p-5 sm:p-7"><p className="font-semibold">GATE {b.code}</p><h2 className="text-2xl! sm:text-3xl! mt-1" lang="en">{b.name}</h2><p className="text-soft mt-1">{t('Exam details, syllabus and past papers')}</p><div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2"><Link className="btn btn-main w-full sm:w-auto px-7!" href={hrefOf(b)}>{t('Open my GATE paper')}</Link><Link className="a inline-flex items-center min-h-11" href="/gate-preparation/papers/">{t('Change paper')}</Link></div></section> : <section aria-label={t('GATE Preparation')} className="panel relative -mt-24 p-5 sm:p-7">
        <p className="font-semibold">{b.code === 'CS' ? t('GATE Computer Science') : b.code === 'DA' ? t('GATE Data Science and AI') : <span lang="en">GATE {b.code}: {b.name}</span>}</p>
        <p className="text-soft">{t(gdone >= OUTLINE.length ? 'You finished every lesson. Revise this one' : gdone ? 'Your next lesson' : 'Start from zero. Lessons are in English')}</p>
        <h2 className="text-2xl! sm:text-3xl! mt-1" lang="en">{gnext.title}</h2>
        <p className="text-soft mt-1">{t('{n} minutes', { n: gnext.minutes })}</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2"><Link className="btn btn-main w-full sm:w-auto px-7!" href={`/gate-preparation/learn/${gnext.slug}/`}>{t(gdone ? 'Continue' : 'Start GATE lessons')}</Link><Link className="a inline-flex items-center min-h-11" href="/gate-preparation/">{t('Open GATE Preparation')}</Link><Link className="a inline-flex items-center min-h-11" href="/gate-preparation/check/">{t('Already studied? Check yourself')}</Link><Link className="a inline-flex items-center min-h-11" href="/gate-preparation/papers/">{t('Choose another GATE paper')}</Link></div>
        {gdone > 0 && <div className="mt-4"><div className="h-1.5 rounded-full bg-sunk overflow-hidden" aria-hidden="true"><div className="h-full rounded-full bg-tangedu" style={{ width: `${(gdone / OUTLINE.length) * 100}%` }} /></div><p className="text-soft mt-2">{t('You have finished {a} of {b} lessons', { a: gdone, b: OUTLINE.length })}</p></div>}
      </section>}
      <section aria-label={t('Telangana Group 1')} className="panel mt-5 p-5 sm:p-7">
        <p className="font-semibold">{t('Telangana Group 1')}</p>
        <p className="text-soft">{t(!done ? 'Start here' : next ? 'Your next lesson' : 'You finished every lesson. Revise this one')}</p>
        <h2 className="text-2xl! sm:text-3xl! mt-1">{nameOf(lesson)}</h2>
        <p className="text-soft mt-1">{t('{n} minutes', { n: lesson.minutes })}</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2"><Link className="btn w-full sm:w-auto px-7!" href={`/learn/${lesson.slug}/`}>{t(done ? 'Continue' : 'Start Group 1 lessons')}</Link><Link className="a inline-flex items-center min-h-11" href="/course/">{t('Open the Group 1 course')}</Link></div>
        {done > 0 && <div className="mt-5"><div className="h-1.5 rounded-full bg-sunk overflow-hidden" aria-hidden="true"><div className="h-full rounded-full bg-tangedu" style={{ width: `${(done / LESSONS.length) * 100}%` }} /></div><p className="text-soft mt-2">{t('You have finished {a} of {b} lessons', { a: done, b: LESSONS.length })}</p></div>}
      </section>
      {today && days > 0 && new Date(today + 'T00:00:00Z').getUTCDay() === 0 && <Link href="/my-performance/week/" className="mt-4 flex items-center justify-between gap-4 rounded-2xl border border-line bg-panel px-5 py-4"><span className="font-semibold">{t('Your weekly report is ready')}</span><span className="a">{t('Open')}</span></Link>}
      <Facts />
      <nav className="mt-9 grid gap-x-8 sm:grid-cols-2">{DOORS.map(([href, icon, title, sub]) => (
        <Link key={href} href={href} className="flex items-center gap-4 rounded-xl px-2 sm:px-4 py-3.5 hover:bg-sunk"><Icon n={icon} className="size-6 text-link" /><span><span className="block font-semibold">{t(title)}</span><span className="block text-soft">{t(sub)}</span></span></Link>))}
      </nav>
      <div className="mt-7 px-2 sm:px-4 leading-relaxed"><p className="py-1.5">{t('New to GATE?')} <Link className="a" href="/gate-preparation/how-it-works/">{t('See how GATE works')}</Link></p><p className="py-1.5">{t('New to Group 1?')} <Link className="a" href="/group-1/">{t('See how Group 1 works')}</Link></p></div>
    </div>
  </>;
}
