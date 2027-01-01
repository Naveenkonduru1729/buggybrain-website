'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Scene } from '@/components/Scene';
import { Icon } from '@/components/icons';
import { Facts } from '@/components/Facts';
import { t } from '@/lib/lang';
import { LESSONS } from '@/content/lessons';
import { useGate } from '@/gate/store';
import { CoursePicker } from '@/gate/CoursePicker';
import { myBranch, outlineOf, shortOf } from '@/gate/course';
import { StreakCard, useStreak } from '@/components/Streak';
import { useMyName, useProgress, useToday } from '@/lib/store';

const DOORS = [
  ['/course/', 'course', 'Group 1 course', 'Every paper, topic by topic'],
  ['/daily-updates/', 'news', 'Read the news', 'Only what matters for the exam'],
  ['/exam-dates/', 'calendar', 'See exam dates', 'What is coming next'],
  ['/learn-english/', 'word', 'Learn English', 'Short lessons you can answer aloud'],
] as const;

/* The two exams first, then four ways in. Everything else lives in its own tab. */
export function Home() {
  const today = useToday(); const p = useProgress(); const name = useMyName(); const g = useGate(); const b = myBranch(g); const [open, setOpen] = useState(false);
  const done = LESSONS.filter((l) => p.items.lesson[l.slug]).length;
  const OUTLINE = outlineOf(b.code); const gdone = OUTLINE.filter((x) => g.done[x.slug]).length;
  const days = useStreak()?.days ?? 0;
  return <>
    <div className="relative overflow-hidden -mt-6 lg:-mt-9 ml-[calc(50%-50cqw)] w-[100cqw] h-88 lg:h-96"><Scene /><div className="relative max-w-3xl mx-auto px-4 sm:px-6 pt-7 lg:pt-10">
      <h1 className="text-[2.125rem]! sm:text-5xl! max-w-[16ch] sm:max-w-none">{name ? <span className="line-clamp-2 break-words">{t('Welcome, {n}', { n: name })}</span> : t(done || gdone ? 'Welcome back' : 'Prepare for GATE and Group 1')}</h1>
      <p className="mt-2 text-lg sm:text-xl">{done || gdone ? (days > 1 ? t('Streak: {n} days', { n: days }) : t('Your next lesson is ready')) : t('One calm lesson at a time')}</p></div></div>
    <div className="max-w-3xl mx-auto">
      <div className="relative -mt-24 space-y-4">
        <section aria-label={t('GATE Preparation')} className="panel overflow-hidden"><h2><button type="button" aria-expanded={open} aria-controls="gate-courses" onClick={() => setOpen(!open)} className="tile"><span>GATE</span><svg aria-hidden="true" viewBox="0 0 24 24" className={`size-7 transition-transform motion-reduce:transition-none ${open ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></button></h2>
          <div id="gate-courses" hidden={!open} className="p-5 sm:p-7"><div className="flex flex-wrap items-center gap-4"><CoursePicker /><Link className="btn btn-main min-h-12! w-full sm:w-auto px-7!" href="/gate-preparation/">{t('Start {n} course', { n: shortOf(b.code) })}</Link></div><Link className="a inline-flex items-center min-h-11 mt-3" href="/gate-preparation/check/">{t('Already studied? Check yourself')}</Link></div></section>
        <h2 className="panel overflow-hidden"><Link href="/course/" className="tile">{t('Groups')}</Link></h2>
      </div>
      {today && days > 0 && new Date(today + 'T00:00:00Z').getUTCDay() === 0 && <Link href="/my-performance/week/" className="mt-4 flex items-center justify-between gap-4 rounded-2xl border border-line bg-panel px-5 py-4"><span className="font-semibold">{t('Your weekly report is ready')}</span><span className="a">{t('Open')}</span></Link>}
      <StreakCard className="mt-4" />
      <Facts />
      <nav className="mt-9 grid gap-x-8 sm:grid-cols-2">{DOORS.map(([href, icon, title, sub]) => (
        <Link key={href} href={href} className="flex items-center gap-4 rounded-xl px-2 sm:px-4 py-3.5 hover:bg-sunk"><Icon n={icon} className="size-6 text-link" /><span><span className="block font-semibold">{t(title)}</span><span className="block text-soft">{t(sub)}</span></span></Link>))}
      </nav>
      <div className="mt-7 px-2 sm:px-4 leading-relaxed"><p className="py-1.5">{t('New to GATE?')} <Link className="a" href="/gate-preparation/how-it-works/">{t('See how GATE works')}</Link></p><p className="py-1.5">{t('New to Group 1?')} <Link className="a" href="/group-1/">{t('See how Group 1 works')}</Link></p></div>
    </div>
  </>;
}
