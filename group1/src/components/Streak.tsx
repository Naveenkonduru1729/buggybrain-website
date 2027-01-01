'use client';
import { studyDays, useGate } from '@/gate/store';
import { isTe, t } from '@/lib/lang';
import { useProgress, useToday } from '@/lib/store';
import { LIVES, WEEK, streakOf, type Streak } from '@/lib/streak';
/** The streak over GATE and Group 1 together. Null until the date is known. */
export function useStreak(): Streak | null { const today = useToday(); const p = useProgress(); const g = useGate(); return today ? streakOf([...Object.keys(p.items.day), ...studyDays(g)], today) : null; }
/** One life: a thunderbolt, filled while the student still has it. */
const Bolt = ({ full }: { full: boolean }) => <svg viewBox="0 0 24 24" aria-hidden="true" className={`size-7 ${full ? 'text-[#b45309]' : 'text-soft opacity-60'}`} fill={full ? '#facc15' : 'none'} stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"><path d="M13.500 2.500 5 13.500h5.500L9 21.500l9.500-12H13z" /></svg>;
/** The streak itself: a fire that burns once today is counted. */
const Fire = ({ lit }: { lit: boolean }) => <svg viewBox="0 0 24 24" aria-hidden="true" className={`size-8 shrink-0 ${lit ? '' : 'text-soft'}`} fill="none" strokeLinejoin="round"><path d="M12 2.500c.6 3.200 5.800 5.400 5.800 11.200A5.900 5.900 0 0 1 12 21.500a5.900 5.900 0 0 1-5.800-6.300c0-2.700 1.500-4.300 2.500-5.700.4 1.300 1 2 1.800 2.400C10.200 8.500 10.600 5 12 2.500z" fill={lit ? '#f97316' : 'none'} stroke={lit ? '#c2410c' : 'currentColor'} strokeWidth="1.600" />{lit && <path d="M12.200 12.500c.3 1.600 2.300 2.500 2.300 4.700a2.500 2.500 0 0 1-5 0c0-1.300.7-2 1.200-2.700.3.500.6.700.9.800-.1-1 .1-2 .6-2.800z" fill="#fde047" />}</svg>;
/** Days studied, three lives and what to do next. */
export function StreakCard({ className = '' }: { className?: string }) {
  const s = useStreak(); if (!s) return <div className={`panel min-h-40 ${className}`} aria-hidden="true" />;
  const left = WEEK - s.run;
  return <section lang={isTe() ? 'te' : 'en'} aria-label={t('Study streak')} className={`panel p-5 ${className}`}>
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2"><p className="flex items-center gap-2 text-xl font-semibold tabular-nums"><Fire lit={s.today} />{s.days ? t(s.days === 1 ? 'Streak: {n} day' : 'Streak: {n} days', { n: s.days }) : t('Start your streak today')}</p>
      <p className="flex items-center gap-1" role="img" aria-label={t('{n} of {m} lives', { n: s.lives, m: LIVES })}>{Array.from({ length: LIVES }, (_, i) => <Bolt key={i} full={i < s.lives} />)}</p></div>
    <p className="mt-2">{s.today ? t('Today is counted. Well done.') : s.rescued ? t('You missed yesterday, and a life kept your streak. Study something today to go on.') : t(s.days ? 'Study something today to go on.' : 'Finish a lesson or answer a question, and day 1 is done.')}</p>
    {s.lives < LIVES && <p className="text-soft mt-1">{t(left === 1 ? 'One life comes back after 1 more study day in a row.' : 'One life comes back after {n} more study days in a row.', { n: left })}</p>}
    <details className="mt-1"><summary className="a inline-flex items-center min-h-11 cursor-pointer">{t('How lives work')}</summary><ul className="list-disc pl-5 space-y-1 prose"><li>{t('A day counts when you finish a lesson, answer a question, take a test or go through a memory card.')}</li><li>{t('You have 3 lives. If you miss a day, one life is used and your streak stays.')}</li><li>{t('Study 7 days in a row, and one life comes back. You can have at most 3.')}</li><li>{t('If you miss a day with no life left, the streak ends. Your next streak starts with 3 lives.')}</li></ul></details>
  </section>;
}
