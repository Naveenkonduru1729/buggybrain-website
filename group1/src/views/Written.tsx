'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { EnglishOnly, Head, Report } from '@/components/ui';
import { WRITTEN } from '@/content/mains';
import { PAPERS } from '@/content/syllabus';
import { isTe, t } from '@/lib/lang';
const KEY = 'bb.answers'; type Kept = Record<string, { text: string; have: string[] }>;
const read = (): Kept => { try { const x = JSON.parse(localStorage.getItem(KEY) ?? '{}'); return x && typeof x === 'object' ? x : {}; } catch { return {}; } };
const words = (s: string) => s.trim() ? s.trim().split(/\s+/).length : 0;
/** Mains answers: write against a clock, then compare with the points a good answer can cover. */
export function WrittenPractice() {
  const [kept, setKept] = useState<Kept>({}); const [id, setId] = useState(''); const [show, setShow] = useState(false); const [end, setEnd] = useState<number | null>(null); const [now, setNow] = useState(0);
  useEffect(() => { setKept(read()); }, []);
  useEffect(() => { if (!end) return; const f = () => setNow(Date.now()); f(); const k = setInterval(f, 500); return () => clearInterval(k); }, [end]);
  const set = (k: string, x: { text: string; have: string[] }) => { const n = { ...kept }; if (x.text || x.have.length) n[k] = x; else delete n[k]; setKept(n); try { localStorage.setItem(KEY, JSON.stringify(n)); } catch { /* private window */ } };
  const q = WRITTEN.find((x) => x.id === id); const go = (k: string) => { setId(k); setShow(false); setEnd(null); scrollTo(0, 0); };
  if (!q) return <><Link className="a inline-flex items-center min-h-11" href="/course/">{t('Group 1 course')}</Link><Head title="Mains answer practice" te="మెయిన్స్ సమాధానాల సాధన">{t('Write an answer against the clock. Then compare it with the points a good answer can cover.')}</Head><EnglishOnly what="These questions are in English. You can write your answer in Telugu." />
    {PAPERS.filter((p) => WRITTEN.some((x) => x.paper === p.slug)).map((p) => <section key={p.slug} className="mt-8"><h2>{t(p.code)}: {isTe() ? p.te : p.title}</h2><ul className="panel rows mt-3">{WRITTEN.filter((x) => x.paper === p.slug).map((x) => <li key={x.id}><button type="button" className="w-full text-left px-4 py-3.5 hover:bg-sunk" onClick={() => go(x.id)}><span className="font-semibold">{x.q}</span><span className="block text-soft">{t('{m} marks, {n} minutes', { m: x.marks, n: x.marks * 1.2 })}{kept[x.id]?.text ? `. ${t('You wrote {n} words', { n: words(kept[x.id].text) })}` : ''}</span></button></li>)}</ul></section>)}
    <p className="text-soft mt-8 prose">{t('These are our own questions, written with AI help. They are not from a real paper, and no teacher has checked them yet.')}</p></>;
  const mine = kept[q.id] ?? { text: '', have: [] }; const left = end ? Math.max(0, Math.ceil((end - now) / 1000)) : null; const full = q.marks * 72;
  return <div className="max-w-[43rem]"><button type="button" className="a min-h-11" onClick={() => go('')}>{t('All questions')}</button><h1 className="mt-2 text-2xl!">{q.q}</h1><p className="text-soft mt-2">{t('{m} marks, {n} minutes', { m: q.marks, n: q.marks * 1.2 })}</p>
    <div className="mt-4 flex flex-wrap items-center gap-4">{end === null ? <button type="button" className="btn" onClick={() => { setNow(Date.now()); setEnd(Date.now() + full * 1000); }}>{t('Start the clock')}</button> : <><p className={`text-xl font-semibold tabular-nums ${left === 0 ? 'text-bad' : ''}`}>{left === 0 ? t('Time is over. You can still finish your answer.') : `${Math.floor(left! / 60)}:${String(left! % 60).padStart(2, '0')}`}</p><button type="button" className="btn" onClick={() => setEnd(null)}>{t('Stop the clock')}</button></>}</div>
    <label className="block mt-4">{t('Your answer')}<textarea className="field mt-1 leading-relaxed" rows={14} maxLength={20000} value={mine.text} onChange={(e) => set(q.id, { ...mine, text: e.target.value })} /></label>
    <p className="text-soft mt-1"><span role="status">{t('{n} words', { n: words(mine.text) })}</span>. {t('Kept only on this device. Signing out deletes it.')}</p>
    {!show ? <button type="button" className="btn btn-main mt-5" onClick={() => setShow(true)}>{t('Compare with the points')}</button> : <section className="panel p-5 mt-6"><h2 className="text-lg!">{t('Points a good answer can cover')}</h2><p className="text-soft mt-1">{t('Tick what your answer has. Other good points count too.')}</p><div className="mt-3">{q.points.map((x) => <label key={x} className="flex items-start gap-3 py-2 min-h-11"><input type="checkbox" className="size-5 mt-1 shrink-0" checked={mine.have.includes(x)} onChange={() => set(q.id, { ...mine, have: mine.have.includes(x) ? mine.have.filter((y) => y !== x) : [...mine.have, x] })} /><span>{x}</span></label>)}</div><p role="status" className="mt-3 font-semibold">{t('{a} of {b} points', { a: mine.have.length, b: q.points.length })}</p><p className="text-soft mt-1">{t('This is not a mark. Show your answer to a teacher if you can.')}</p></section>}
    <div className="mt-6"><Report about={`Mains question: ${q.q}`} /></div></div>;
}
