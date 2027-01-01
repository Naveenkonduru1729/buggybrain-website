'use client';
import { useEffect, useId, useRef, useState } from 'react';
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
/** One fire button with the number of days. Holding it, or a tap, opens the lives and the rules. */
export function StreakButton({ side = false }: { side?: boolean }) {
  const s = useStreak(); const [open, setOpen] = useState(false); const box = useRef<HTMLDivElement>(null); const button = useRef<HTMLButtonElement>(null); const timer = useRef<ReturnType<typeof setTimeout>>(undefined); const held = useRef(false); const id = useId();
  useEffect(() => { if (!open) return; const out = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); }; const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); button.current?.focus(); } }; document.addEventListener('pointerdown', out); document.addEventListener('keydown', key); return () => { document.removeEventListener('pointerdown', out); document.removeEventListener('keydown', key); }; }, [open]);
  useEffect(() => () => clearTimeout(timer.current), []);
  if (!s) return <span className="inline-block w-13 h-11" aria-hidden="true" />;
  const left = WEEK - s.run; const name = t(s.days === 1 ? 'Streak: {n} day' : 'Streak: {n} days', { n: s.days }); const lives = t('{n} of {m} lives left', { n: s.lives, m: LIVES });
  return <div ref={box} className="relative" lang={isTe() ? 'te' : 'en'}>
    <button ref={button} type="button" aria-label={`${name}. ${lives}.`} aria-expanded={open} aria-controls={id} style={{ WebkitTouchCallout: 'none' }} className="flex items-center gap-0.5 min-h-11 min-w-11 px-1 rounded-xl font-bold text-lg tabular-nums select-none touch-manipulation hover:bg-sunk"
      onPointerDown={() => { held.current = false; clearTimeout(timer.current); timer.current = setTimeout(() => { held.current = true; setOpen(true); }, 350); }} onPointerUp={() => clearTimeout(timer.current)} onPointerLeave={() => clearTimeout(timer.current)} onPointerCancel={() => clearTimeout(timer.current)}
      onContextMenu={(e) => e.preventDefault()} onClick={() => { if (held.current) { held.current = false; return; } setOpen(!open); }}>{s.days}<Fire lit={s.today} /></button>
    {open && <section id={id} aria-label={t('Study streak')} className={`fixed z-40 w-[min(22rem,calc(100vw-2rem))] max-h-[calc(100dvh-9rem)] overflow-y-auto rounded-2xl border border-line bg-panel text-ink p-5 shadow-xl ${side ? 'left-4 top-16' : 'right-4 top-16'}`}>
      <p className="flex items-center gap-2 text-xl font-semibold tabular-nums"><Fire lit={s.today} />{s.days ? name : t('Start your streak today')}</p>
      <p className="mt-1">{s.today ? t('Today is counted. Well done.') : s.rescued ? t('You missed yesterday, and a life kept your streak. Study something today to go on.') : t(s.days ? 'Study something today to go on.' : 'Finish a lesson or answer a question, and day 1 is done.')}</p>
      <div className="mt-4 flex items-center justify-between gap-3 rounded-xl bg-sunk px-4 py-2.5"><span className="font-semibold">{lives}</span><span className="flex gap-1" aria-hidden="true">{Array.from({ length: LIVES }, (_, i) => <Bolt key={i} full={i < s.lives} />)}</span></div>
      {s.lives < LIVES && <p className="text-soft mt-2">{t(left === 1 ? 'One life comes back after 1 more study day in a row.' : 'One life comes back after {n} more study days in a row.', { n: left })}</p>}
      <p className="mt-4 font-semibold">{t('How lives work')}</p><ul className="mt-1 list-disc pl-5 space-y-1.5"><li>{t('A day counts when you finish a lesson, answer a question, take a test or go through a memory card.')}</li><li>{t('You have 3 lives. If you miss a day, one life is used and your streak stays.')}</li><li>{t('Study 7 days in a row, and one life comes back. You can have at most 3.')}</li><li>{t('If you miss a day with no life left, the streak ends. Your next streak starts with 3 lives.')}</li></ul>
    </section>}
  </div>;
}
