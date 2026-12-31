'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { FUN } from '@/content/funfacts';
import { isTe, t } from '@/lib/lang';

/* Facts are dealt like cards from a shuffled pack kept on this device, so none repeats until all have been seen. */
const KEY = 'bb.fun';
function deal(n: number): number[] {
  let pack: number[] = [];
  try { const x: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]'); if (Array.isArray(x)) pack = x.filter((i) => Number.isInteger(i) && i >= 0 && i < FUN.length); } catch { /* start a new pack */ }
  if (pack.length < n) { const rest = FUN.map((_, i) => i).filter((i) => !pack.includes(i)); for (let i = rest.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [rest[i], rest[j]] = [rest[j], rest[i]]; } pack = [...pack, ...rest]; }
  try { localStorage.setItem(KEY, JSON.stringify(pack.slice(n))); } catch { /* private window */ }
  return pack.slice(0, n);
}
const say = (i: number) => FUN[i][isTe() ? 1 : 0].replace(/[[\]]/g, '');

/* Shown only while something loads. It waits a moment, so a quick load never flashes a line nobody can read. */
export function Waiting({ children }: { children: string }) {
  const [i, set] = useState<number | null>(null);
  useEffect(() => { const id = setTimeout(() => set(deal(1)[0]), 350); return () => clearTimeout(id); }, []);
  return <div className="my-4"><p role="status">{children}</p>{i !== null && <p className="mt-3 max-w-md rounded-2xl bg-sunk p-5 text-lg">{say(i)}</p>}</div>;
}

/* A short row of four strange facts, only to enjoy: no questions. New ones on every visit to Home and on coming back to the tab. It moves by itself until touched or paused. */
export function Facts() {
  const row = useRef<HTMLUListElement>(null); const [run, setRun] = useState(false); const [set, setSet] = useState<number[]>([]);
  const fresh = useCallback(() => { setSet(deal(4)); row.current?.scrollTo({ left: 0 }); }, []);
  useEffect(() => { fresh(); setRun(!matchMedia('(prefers-reduced-motion: reduce)').matches); let left = 0; const f = () => { if (document.hidden) left = Date.now(); else if (left && Date.now() - left > 5000) fresh(); }; document.addEventListener('visibilitychange', f); return () => document.removeEventListener('visibilitychange', f); }, [fresh]);
  useEffect(() => { if (!run) return; const id = setInterval(() => { const el = row.current; if (!el || document.hidden || el.children.length < 2) return; const step = (el.children[1] as HTMLElement).offsetLeft - (el.children[0] as HTMLElement).offsetLeft; const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8; el.scrollTo({ left: end ? 0 : el.scrollLeft + step, behavior: 'smooth' }); }, 6000); return () => clearInterval(id); }, [run]);
  return <section className="mt-8" aria-label={t('Fun facts')}>
    <div className="flex items-center justify-between px-2 sm:px-4"><h2 className="text-xl!"><mark className="text-ink rounded-sm px-1 -mx-1 bg-[linear-gradient(transparent_58%,color-mix(in_srgb,var(--color-tangedu)_55%,transparent)_58%)] bg-transparent">{t('Fun facts')}</mark></h2><button type="button" className="text-soft hover:text-ink min-h-11 px-2" onClick={() => setRun(!run)}>{run ? t('Pause') : t('Play')}</button></div>
    <ul ref={row} tabIndex={0} aria-label={t('Fun facts')} onPointerDown={() => setRun(false)} onFocus={() => setRun(false)} className="mt-2 min-h-36 flex gap-3 overflow-x-auto snap-x snap-mandatory -mx-4 px-4 scroll-px-4 pb-3 [scrollbar-width:none]">{set.map((i) => <li key={i} className="snap-start shrink-0 w-[min(19rem,80cqw)] rounded-2xl bg-sunk p-5 text-lg"><p>{say(i)}</p></li>)}</ul>
  </section>;
}
