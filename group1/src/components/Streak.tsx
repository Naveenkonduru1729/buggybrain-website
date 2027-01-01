'use client';
import { studyDays, useGate } from '@/gate/store';
import { isTe, t } from '@/lib/lang';
import { useProgress, useToday } from '@/lib/store';
import { LIVES, WEEK, streakOf, type Streak } from '@/lib/streak';
/** The streak over GATE and Group 1 together. Null until the date is known. */
export function useStreak(): Streak | null { const today = useToday(); const p = useProgress(); const g = useGate(); return today ? streakOf([...Object.keys(p.items.day), ...studyDays(g)], today) : null; }
const Heart = ({ full }: { full: boolean }) => <svg viewBox="0 0 24 24" aria-hidden="true" className={`size-7 ${full ? 'text-bad' : 'text-soft'}`} fill={full ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><path d="M12 20.500C5 15.500 3 12 3 8.800A4.800 4.800 0 0 1 12 6.500a4.800 4.800 0 0 1 9 2.300c0 3.200-2 6.700-9 11.700z" /></svg>;
/** Days studied, three lives and what to do next. */
export function StreakCard({ className = '' }: { className?: string }) {
  const s = useStreak(); if (!s) return <div className={`panel min-h-40 ${className}`} aria-hidden="true" />;
  const left = WEEK - s.run;
  return <section lang={isTe() ? 'te' : 'en'} aria-label={t('Study streak')} className={`panel p-5 ${className}`}>
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2"><p className="text-xl font-semibold tabular-nums">{s.days ? t(s.days === 1 ? 'Streak: {n} day' : 'Streak: {n} days', { n: s.days }) : t('Start your streak today')}</p>
      <p className="flex items-center gap-1" role="img" aria-label={t('{n} of {m} lives', { n: s.lives, m: LIVES })}>{Array.from({ length: LIVES }, (_, i) => <Heart key={i} full={i < s.lives} />)}</p></div>
    <p className="mt-2">{s.today ? t('Today is counted. Well done.') : s.rescued ? t('You missed yesterday, and a life kept your streak. Study something today to go on.') : t(s.days ? 'Study something today to go on.' : 'Finish a lesson or answer a question, and day 1 is done.')}</p>
    {s.lives < LIVES && <p className="text-soft mt-1">{t(left === 1 ? 'One life comes back after 1 more study day in a row.' : 'One life comes back after {n} more study days in a row.', { n: left })}</p>}
    <details className="mt-1"><summary className="a inline-flex items-center min-h-11 cursor-pointer">{t('How lives work')}</summary><ul className="list-disc pl-5 space-y-1 prose"><li>{t('A day counts when you finish a lesson, answer a question, take a test or go through a memory card.')}</li><li>{t('You have 3 lives. If you miss a day, one life is used and your streak stays.')}</li><li>{t('Study 7 days in a row, and one life comes back. You can have at most 3.')}</li><li>{t('If you miss a day with no life left, the streak ends. Your next streak starts with 3 lives.')}</li></ul></details>
  </section>;
}
