'use client';
import { useEffect, useState } from 'react';
import { FUN } from '@/content/funfacts';
import { isTe, t } from '@/lib/lang';
import { addDays, istDate } from '@/lib/store';

/* Three new facts a day, because people hold only about three or four new things at once.
   Each fact then comes back as a question after 1, 3, 7, 16 and 35 days, which is what makes it stay. Kept on this device only. */
const KEY = 'bb.facts'; const GAPS = [1, 3, 7, 16, 35]; const A_DAY = 3;
type Mem = { day: string; fresh: number[]; seen: Record<string, { box: number; due: string }> };
type Card = { i: number; ask: boolean; again?: boolean };
const pickSome = (xs: number[], n: number) => { const a = [...xs]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a.slice(0, n); };
function recall(): Mem {
  let m: Mem = { day: '', fresh: [], seen: {} };
  try { const x = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Mem | null; if (x && Array.isArray(x.fresh) && x.seen) m = x; } catch { /* start again */ }
  const today = istDate();
  if (m.day !== today) { m = { ...m, day: today, fresh: pickSome(FUN.map((_, i) => i).filter((i) => !(i in m.seen)), A_DAY) }; keep(m); }
  return m;
}
const keep = (m: Mem) => { try { localStorage.setItem(KEY, JSON.stringify(m)); } catch { /* private window */ } };
const text = (i: number) => FUN[i][isTe() ? 1 : 0];
const parts = (i: number) => text(i).split(/[[\]]/);

/* Shown only while something loads. It waits a moment, so a quick load never flashes a line nobody can read. */
export function Waiting({ children }: { children: string }) {
  const [i, set] = useState<number | null>(null);
  useEffect(() => { const id = setTimeout(() => { const m = recall(); set(pickSome(m.fresh.length ? m.fresh : Object.keys(m.seen).map(Number), 1)[0] ?? 0); }, 350); return () => clearTimeout(id); }, []);
  return <div className="my-4"><p role="status">{children}</p>{i !== null && <p className="mt-3 max-w-md rounded-2xl bg-sunk p-5 text-lg">{parts(i).join('')}</p>}</div>;
}

export function Facts() {
  const [cards, setCards] = useState<Card[] | null>(null); const [at, setAt] = useState(0); const [open, setOpen] = useState(false);
  useEffect(() => {
    const m = recall(); const due = Object.entries(m.seen).filter(([i, x]) => x.due <= m.day && !m.fresh.includes(Number(i))).sort((a, b) => a[1].due.localeCompare(b[1].due)).slice(0, A_DAY).map(([i]) => ({ i: Number(i), ask: true }));
    const fresh = m.fresh.filter((i) => !(i in m.seen)).map((i) => ({ i, ask: false })); const list: Card[] = [...due, ...fresh];
    // Everything for today is done: a later visit asks about one of today's three.
    if (!list.length) { const one = pickSome(m.fresh.length ? m.fresh : Object.keys(m.seen).map(Number), 1)[0]; if (one !== undefined) list.push({ i: one, ask: true, again: true }); }
    setCards(list);
  }, []);
  if (!cards) return <section className="mt-8 min-h-56" aria-hidden="true" />;
  const c = cards[at];
  const next = (ok: boolean | null) => {
    if (!c.again) { const m = recall(); const box = ok === null ? 0 : ok ? Math.min((m.seen[c.i]?.box ?? 0) + 1, GAPS.length - 1) : 0; keep({ ...m, seen: { ...m.seen, [c.i]: { box, due: addDays(m.day, GAPS[box]) } } }); }
    setOpen(false); setAt(at + 1);
  };
  const [before, key, after] = c ? parts(c.i) : ['', '', ''];
  return <section className="mt-8" aria-label={t('Strange but true')}>
    <div className="flex items-baseline justify-between px-2 sm:px-4"><h2 className="text-xl!">{t('Strange but true')}</h2>{c && cards.length > 1 && <span className="text-soft tabular-nums">{t('{a} of {b}', { a: at + 1, b: cards.length })}</span>}</div>
    <div className="mt-2 rounded-2xl bg-sunk p-5 sm:p-6 min-h-44 flex flex-col" aria-live="polite">{!c ? <p className="text-lg">{t('That is enough for today. The mind keeps three new things well. Come back later and see if you remember them.')}</p> : <>
      <p className="text-soft">{t(c.ask ? 'Do you remember?' : 'New for you')}</p>
      <p className="text-xl leading-relaxed mt-1 mb-5">{before}{c.ask && !open ? <><span aria-hidden="true" className="inline-block w-24 border-b-2 border-soft">&nbsp;</span><span className="sr-only">{t('missing part')}</span></> : <strong>{key}</strong>}{after}</p>
      <div className="mt-auto flex flex-wrap gap-3">{!c.ask ? <button type="button" className="btn" onClick={() => next(null)}>{t(at + 1 < cards.length ? 'Next fact' : 'Finish')}</button> : !open ? <button type="button" className="btn" onClick={() => setOpen(true)}>{t('Show answer')}</button> : <><button type="button" className="btn" onClick={() => next(false)}>{t('Forgot it')}</button><button type="button" className="btn" onClick={() => next(true)}>{t('Remembered it')}</button></>}</div></>}</div>
  </section>;
}
