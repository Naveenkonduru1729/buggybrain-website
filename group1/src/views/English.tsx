'use client';
import { useMemo, useState } from 'react';
import { Chips, Head, Quiz, Save } from '@/components/ui';
import { Icon } from '@/components/icons';
import { GRAMMAR, WORDS, type Word } from '@/content/words';
import type { Mcq } from '@/content/lessons';
import { t } from '@/lib/lang';
import { addDays, dayNumber, longDate, put, useProgress, useToday } from '@/lib/store';

const say = (w: string) => { const s = window.speechSynthesis; if (!s) return; s.cancel(); const u = new SpeechSynthesisUtterance(w); u.lang = 'en-IN'; u.rate = .85; s.speak(u); };
const GAPS = [1, 3, 7, 16, 35];
function Card({ w }: { w: Word }) {
  return <article className="py-4"><div className="flex flex-wrap items-baseline gap-x-3"><h3 className="font-read text-xl! font-medium!">{w.w}</h3><span className="text-soft">{w.pos}, {w.ph}</span><button type="button" onClick={() => say(w.w)} aria-label={`Hear ${w.w}`} className="self-center grid place-items-center size-11 text-link"><Icon n="sound" /></button></div>
    <p><span lang="te" className="text-lg">{w.te}</span>. {w.mean[0].toUpperCase() + w.mean.slice(1)}.</p><p className="text-soft">{w.ex}</p><p className="text-[.95rem]"><span className="text-soft">{t('Similar:')}</span> {w.syn}{w.ant !== '—' && <>. <span className="text-soft">{t('Opposite:')}</span> {w.ant}</>}</p><Save kind="word" id={w.w} label="Add to my words" on="In my words" /></article>;
}
function Review() {
  const p = useProgress(); const today = useToday(); const [open, setOpen] = useState(false);
  const mine = WORDS.filter((w) => p.items.word[w.w]); const due = today ? mine.filter((w) => String(p.items.word[w.w].due ?? '') <= today) : []; const w = due[0];
  const mark = (ok: boolean) => { const box = ok ? Math.min(Number(p.items.word[w.w].box ?? -1) + 1, 4) : 0; put('word', w.w, { box, due: addDays(today!, ok ? GAPS[box] : 1) }); setOpen(false); };
  if (!mine.length) return <p className="panel p-5">{t('You have no saved words. Open Word bank and choose “Add to my words”. They will come back here for revision after 1, 3, 7, 16 and 35 days.')}</p>;
  const nextDue = mine.map((x) => String(p.items.word[x.w].due ?? '')).sort()[0];
  return <>{w ? <div className="panel p-6 max-w-xl"><p className="text-soft">{t('{n} to revise today', { n: due.length })}</p><p className="font-read text-3xl mt-1">{w.w}</p>{open ? <><p lang="te" className="text-xl mt-2">{w.te}</p><p>{w.mean}</p><p className="text-soft">{w.ex}</p><div className="flex gap-3 mt-4"><button type="button" className="btn" onClick={() => mark(false)}>{t('Forgot it')}</button><button type="button" className="btn btn-main" onClick={() => mark(true)}>{t('Knew it')}</button></div></> : <button type="button" className="btn btn-main mt-4" onClick={() => setOpen(true)}>{t('Show meaning')}</button>}</div> : today && <p className="panel p-5">{t('All caught up. Your next revision is on {d}.', { d: longDate(nextDue) })}</p>}
    <h2 className="mt-8">{t('My words')} ({mine.length})</h2><div className="rows">{mine.map((x) => <Card key={x.w} w={x} />)}</div></>;
}
export function English() {
  const [tab, setTab] = useState<'Word bank' | 'My words' | 'Quiz' | 'Grammar'>('Word bank'); const [q, setQ] = useState(''); const [round, setRound] = useState(0); const today = useToday(); const n = (today ? dayNumber(today) : 0) + round * 3;
  const wod = WORDS[((today ? dayNumber(today) : 0) * 11) % WORDS.length];
  const quiz: Mcq[] = useMemo(() => [0, 1, 2, 3, 4].map((i) => { const at = (n * 5 + i * 8) % WORDS.length; const w = WORDS[at]; const a = (n + i * 3) % 4; const others = [7, 15, 26].map((k) => WORDS[(at + k) % WORDS.length].mean); const o = [...others]; o.splice(a, 0, w.mean); return { q: `What does “${w.w}” mean?`, o, a, why: `${w.te}. ${w.ex}` }; }), [n]);
  const s = q.trim().toLowerCase(); const list = WORDS.filter((w) => !s || (w.w + ' ' + w.te + ' ' + w.mean + ' ' + w.syn).toLowerCase().includes(s));
  return <><Head title="Learn English / Vocabulary" te="ఇంగ్లీష్ నేర్చుకోండి">{t('Built for the SSC-level General English paper, with Telugu meanings.')}</Head>
    <div className="mb-6"><Chips label="Section" options={['Word bank', 'My words', 'Quiz', 'Grammar'] as const} value={tab} set={setTab} /></div>
    {tab === 'Word bank' && <><section className="rounded-2xl bg-sunk px-5 pt-4 pb-1 mb-6"><h2 className="text-base! text-soft">{t('Word of the day')}</h2><Card w={wod} /></section><input type="search" className="field" placeholder={t('Search in English or Telugu')} aria-label={t('Search words')} value={q} onChange={(e) => setQ(e.target.value)} /><p className="text-soft mt-2">{t('{a} of {b} words', { a: list.length, b: WORDS.length })}</p><div className="rows">{list.map((w) => <Card key={w.w} w={w} />)}</div></>}
    {tab === 'My words' && <Review />}
    {tab === 'Quiz' && today && <><Quiz key={n} items={quiz} tag="vq" /><button type="button" className="btn mt-6" onClick={() => setRound(round + 1)}>{t('New set of words')}</button></>}
    {tab === 'Grammar' && <div className="space-y-10 max-w-[72ch]">{GRAMMAR.map((g) => <section key={g.slug} id={g.slug}><h2>{g.title} <span lang="te" className="text-soft font-medium">{g.te}</span></h2><p className="mt-1">{g.rule}</p><div className="overflow-x-auto mt-3"><table className="table"><tbody>{g.rows.map(([a, b]) => <tr key={a}><td>{a}</td><td>{b}</td></tr>)}</tbody></table></div><p className="mt-3"><span className="text-bad line-through">{g.mistake[0]}</span><br /><span className="text-ok font-semibold">{g.mistake[1]}</span></p><p className="text-soft mt-2">{g.tip}</p></section>)}</div>}</>;
}
