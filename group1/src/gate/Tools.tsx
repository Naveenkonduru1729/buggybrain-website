'use client';
import Link from 'next/link';
import { useState, type ReactNode } from 'react';
import { Scoreboard } from '@/components/Scoreboard';
import { longDate, useToday } from '@/lib/store';
import { calc } from './calc';
import { LESSONS, QUESTIONS } from './lessons';
import { need, plan } from './plan';
import { addTest, change, useGate, type Gate } from './store';
import { SUBJECTS } from './syllabus';
import { GA_SOURCES } from './make';
import { EXAM, toNumber } from './mark';
import { Frame } from './views';
const D = 'https://gate2027.iitm.ac.in/static/doc/download/';
/** Links from the official download page, read on 31 December 2026. We link to the files and never copy them. */
export const PAPERS: { id: string; name: string; paper: string; key: string }[] = [
  { id: '2026-1', name: 'GATE 2026, CS paper 1', paper: `${D}2026/QPs/CS1.pdf`, key: `${D}2026/Keys/CS1_Keys.pdf` }, { id: '2026-2', name: 'GATE 2026, CS paper 2', paper: `${D}2026/QPs/CS2.pdf`, key: `${D}2026/Keys/CS2_Keys.pdf` },
  { id: '2025-1', name: 'GATE 2025, CS paper 1', paper: `${D}2025/CS12025.pdf`, key: `${D}2025_Key/CS1_Keys.pdf` }, { id: '2025-2', name: 'GATE 2025, CS paper 2', paper: `${D}2025/CS22025.pdf`, key: `${D}2025_Key/CS2_Keys.pdf` },
  { id: '2024-1', name: 'GATE 2024, CS paper 1', paper: `${D}2024/CS124S5.pdf`, key: `${D}2024/CS1FinalAnswerKey.pdf` }, { id: '2024-2', name: 'GATE 2024, CS paper 2', paper: `${D}2024/CS224S6.pdf`, key: `${D}2024/CS2FinalAnswerKey.pdf` },
  { id: '2023', name: 'GATE 2023, CS', paper: `${D}2023/cs_2023.pdf`, key: `${D}Answer_keys2023/CS_ANS_GATE2023.pdf` }, { id: '2022', name: 'GATE 2022, CS', paper: `${D}2022/cs_2022.pdf`, key: `${D}Answer_keys2022/cs_2022.pdf` }, { id: '2021', name: 'GATE 2021, CS', paper: `${D}2021/cs_2021.pdf`, key: `${D}Answer_keys2021/cs_merged_2021.pdf` },
];
const LIST = [['formulas', 'Formulas', 'The rule and the short facts of every lesson, on one page.'], ['planner', 'Study planner', 'Say how much time you have. Get a plan, week by week.'], ['charts', 'My charts', 'See which subjects are strong and which need work.'], ['papers', 'Past papers', 'The official papers and answer keys, and a place for your marks.'], ['library', 'Library', 'Free books and courses for each subject.'], ['mistakes', 'Mistakes notebook', 'Every question you got wrong, ready to try again.'], ['scoreboard', 'Scoreboard', 'See where you stand in the timed tests. You choose if others see you.'], ['calculator', 'Calculator', 'Powers, roots and logarithms. It is also inside every test.']] as const;
const Page = ({ title, text, children }: { title: string; text: string; children: ReactNode }) => <Frame><Link className="a noprint inline-flex items-center min-h-11" href="/gate-preparation/tools/">All tools</Link><header><h1>{title}</h1><p className="text-soft mt-2 prose">{text}</p></header>{children}</Frame>;
export function Tools() { return <Frame><header><h1>Tools</h1><p className="text-soft mt-2 prose">Everything beside the lessons and tests.</p></header><div className="panel rows mt-6">{LIST.map(([k, t, d]) => <Link key={k} href={`/gate-preparation/tools/${k}/`} className="block p-5"><span className="a text-lg font-semibold">{t}</span><span className="block text-soft mt-1">{d}</span></Link>)}</div></Frame>; }

const KEYS = ['7', '8', '9', '÷', '(', '4', '5', '6', '×', ')', '1', '2', '3', '−', '^', '0', '.', 'mod', '+', '!', '√(', 'ln(', 'log(', 'log₂(', 'π'];
const SAY: Record<string, string> = { '÷': 'divided by', '×': 'times', '−': 'minus', '^': 'to the power of', '!': 'factorial', '√(': 'square root of', 'ln(': 'natural logarithm of', 'log(': 'logarithm to base 10 of', 'log₂(': 'logarithm to base 2 of', 'π': 'pi', '(': 'open bracket', ')': 'close bracket' };
export function Calculator() {
  const [s, setS] = useState(''); const [out, setOut] = useState<string | null>(null);
  const put = (k: string) => { setS((x) => x + (k === 'mod' ? ' mod ' : k)); setOut(null); }; const go = () => { if (!s.trim()) return; const v = calc(s); setOut(Number.isNaN(v) ? 'This has no answer. Check the brackets and signs.' : String(v)); };
  return <form role="group" aria-label="Calculator" className="panel p-4 max-w-sm" onSubmit={(e) => { e.preventDefault(); go(); }}><label>What to work out<input className="field mt-1 tabular-nums" inputMode="text" autoComplete="off" autoCapitalize="off" spellCheck={false} maxLength={200} value={s} onChange={(e) => { setS(e.target.value); setOut(null); }} /></label>
    <p role="status" className="min-h-9 mt-2 text-xl font-semibold tabular-nums break-words">{out !== null && (out.startsWith('This') ? <span className="text-base text-bad">{out}</span> : `= ${out}`)}</p>
    <div className="grid grid-cols-5 gap-1.5 mt-1">{KEYS.map((k) => <button key={k} type="button" aria-label={SAY[k]} className="h-11 rounded-lg border border-line bg-sunk font-semibold" onClick={() => put(k)}>{k.replace('(', k.length > 1 ? '' : '(')}</button>)}</div>
    <div className="grid grid-cols-3 gap-1.5 mt-1.5"><button type="button" className="btn px-2!" onClick={() => { setS(''); setOut(null); }}>Clear</button><button type="button" className="btn px-2!" onClick={() => { setS((x) => x.replace(/( mod |√\(|ln\(|log₂?\(|.)$/u, '')); setOut(null); }}>Delete</button><button type="submit" className="btn btn-main" aria-label="Equals">=</button></div></form>;
}
export const GateBoard = () => <Page title="GATE scoreboard" text="The ranking in the GATE timed tests."><div className="mt-4"><Scoreboard exam="gate" /></div></Page>;
export const CalculatorPage = () => <Page title="Calculator" text="It works out powers before × and ÷, and these before + and −. The real exam has its own calculator on the screen, and its buttons look different."><div className="mt-6"><Calculator /></div><p className="prose mt-4 text-soft">Examples: 2^10, √(144), log₂(1024), 17 mod 5, 5!</p></Page>;

export function Formulas() {
  const [sub, setSub] = useState('All'); const [q, setQ] = useState(''); const has = (l: (typeof LESSONS)[number]) => !q.trim() || [l.title, l.rule.text, ...l.quick].join(' ').toLowerCase().includes(q.trim().toLowerCase());
  const rows = SUBJECTS.map((s) => ({ s, ls: LESSONS.filter((l) => s.topics.some((t) => t.lesson === l.slug) && has(l)) })).filter((x) => x.ls.length && (sub === 'All' || sub === x.s.slug));
  return <Page title="Formulas" text="The main rule and the short facts of every lesson. Read them before a test. Where a rule comes from is explained in its lesson.">
    <div className="noprint mt-5 grid gap-4 sm:grid-cols-2 max-w-2xl"><label>Subject<select className="field mt-1" value={sub} onChange={(e) => setSub(e.target.value)}><option value="All">All subjects</option>{SUBJECTS.map((s) => <option key={s.slug} value={s.slug}>{s.title}</option>)}</select></label><label>Search<input className="field mt-1" type="search" value={q} onChange={(e) => setQ(e.target.value)} /></label></div>
    <button type="button" className="btn noprint mt-4" onClick={() => print()}>Print or save as PDF</button>
    {!rows.length && <p role="status" className="mt-6">Nothing found. Try a shorter word.</p>}
    {rows.map(({ s, ls }) => <section key={s.slug} className="mt-9"><h2>{s.title}</h2><div className="rows">{ls.map((l) => <article key={l.slug} className="py-5"><h3><Link className="a" href={`/gate-preparation/learn/${l.slug}/`}>{l.title}</Link></h3><p className="mt-2 font-semibold break-words"><code>{l.rule.text}</code></p><ul className="list-disc pl-5 mt-2 prose">{l.quick.map((x) => <li key={x}>{x}</li>)}</ul></article>)}</div></section>)}</Page>;
}

type Plan = { minutes: number; days: number; date: string }; const PLAN = '~plan';
const readPlan = (g: Gate): Plan => { try { const p = JSON.parse(g.notes[PLAN] ?? '{}'); return { minutes: Number(p.minutes) || 60, days: Number(p.days) || 6, date: typeof p.date === 'string' ? p.date : '' }; } catch { return { minutes: 60, days: 6, date: '' }; } };
export function Planner() {
  const g = useGate(); const today = useToday(); const p = readPlan(g); const set = (x: Partial<Plan>) => change((o) => ({ notes: { ...o.notes, [PLAN]: JSON.stringify({ ...readPlan(o), ...x }) } }));
  const left = LESSONS.filter((l) => !g.done[l.slug]).map(({ slug, title, minutes }) => ({ slug, title, minutes })); const r = today ? plan(left, p.minutes, p.days, today) : null; const late = r && p.date && r.end > p.date; const must = today && p.date ? need(left, p.days, today, p.date) : null; const [all, setAll] = useState(false);
  return <Page title="Study planner" text="The plan uses the lessons you have not finished, in the order of the road map. One fifth of your time is kept for cards, questions and tests.">
    <div className="noprint mt-6 grid gap-4 sm:grid-cols-3 max-w-2xl"><label>Minutes a day<select className="field mt-1" value={p.minutes} onChange={(e) => set({ minutes: Number(e.target.value) })}>{[20, 30, 45, 60, 90, 120, 180, 240].map((x) => <option key={x} value={x}>{x} minutes</option>)}</select></label><label>Days a week<select className="field mt-1" value={p.days} onChange={(e) => set({ days: Number(e.target.value) })}>{[1, 2, 3, 4, 5, 6, 7].map((x) => <option key={x} value={x}>{x} {x === 1 ? 'day' : 'days'}</option>)}</select></label><label>I want to finish by<input className="field mt-1" type="date" min={today ?? undefined} value={p.date} onChange={(e) => set({ date: e.target.value })} /></label></div>
    {!r ? <p role="status" className="mt-6">Making your plan…</p> : !left.length ? <p className="mt-6 text-lg">You have finished every lesson. Use your time for tests and past papers now.</p> : <>
      <div role="status" className="panel p-5 mt-7"><p className="text-lg">{left.length} {left.length === 1 ? 'lesson is' : 'lessons are'} left. At this pace you finish them around <strong>{longDate(r.end)}</strong>.</p>{p.date && <p className={`mt-2 ${late ? 'text-bad font-semibold' : 'text-ok font-semibold'}`}>{late ? (must === null ? 'Choose a date that is at least a day away.' : `This is after your date. You would need about ${must} minutes a day.`) : 'This is in time for your date.'}</p>}<p className="text-soft mt-2">It is only a sum of the lesson times. Some lessons will take you longer.</p></div>
      <ol className="mt-6">{(all ? r.weeks : r.weeks.slice(0, 4)).map((w, i) => <li key={w.from} className="border-b border-line py-4"><h2 className="text-lg!">Week {i + 1}, from {longDate(w.from)}</h2>{w.items.length ? <ul className="mt-1">{w.items.map((x) => <li key={x.slug}><Link className="a inline-flex items-center min-h-11" href={`/gate-preparation/learn/${x.slug}/`}>{x.title}</Link> <span className="text-soft">{x.minutes} min</span></li>)}</ul> : <p className="text-soft mt-1">Go on with the lesson of the last week.</p>}</li>)}</ol>
      {r.weeks.length > 4 && <button type="button" className="btn noprint mt-5" onClick={() => setAll(!all)}>{all ? 'Show only 4 weeks' : `Show all ${r.weeks.length} weeks`}</button>}</>}</Page>;
}

const Bar = ({ part }: { part: number }) => <span aria-hidden="true" className="block h-2.5 rounded-full bg-sunk overflow-hidden mt-1.5"><span className="block h-full rounded-full bg-main" style={{ width: `${Math.round(100 * part)}%` }} /></span>;
const TOPIC = new Map(QUESTIONS.map((q) => [q.id, q.topic]));
export function Charts() {
  const g = useGate(); const today = useToday();
  const rows = SUBJECTS.map((s) => { const ids = s.topics.map((t) => t.lesson).filter(Boolean) as string[]; const own = g.tries.filter((t) => !t.helped && ids.includes(TOPIC.get(t.q) ?? '')); const tests = g.tests.filter((t) => t.lesson.startsWith(`test:${s.slug}-`)); return { s, n: ids.length, done: ids.filter((x) => g.done[x]).length, own: own.length, right: own.filter((t) => t.ok).length, best: tests.length ? Math.max(...tests.map((t) => Math.max(0, t.score) / t.max)) : null }; });
  const known = rows.filter((r) => r.own >= 5); const weak = known.length > 1 ? known.reduce((a, b) => (b.right / b.own < a.right / a.own ? b : a)) : null;
  const days = today ? Array.from({ length: 14 }, (_, i) => { const d = new Date(Date.parse(today + 'T00:00:00Z') - (13 - i) * 864e5).toISOString().slice(0, 10); return { d, n: g.tries.filter((t) => t.at === d).length }; }) : []; const top = Math.max(1, ...days.map((x) => x.n)); const any = g.tries.length || g.tests.length || Object.keys(g.done).length;
  return <Page title="My charts" text="Only your own work is counted here. Accuracy counts the practice answers you gave without a hint.">
    {!any && <p className="mt-6">Nothing to show yet. <Link className="a" href="/gate-preparation/learn/">Finish a lesson</Link> or answer some questions first.</p>}
    {weak && weak.right < weak.own && <p role="status" className="panel p-5 mt-6">Lowest accuracy at the moment: <strong>{weak.s.title}</strong>, {Math.round(100 * weak.right / weak.own)}% of {weak.own} answers.</p>}
    <section className="mt-8"><h2>Questions answered in the last 14 days</h2>{days.length > 0 && <><div className="mt-4 flex items-end gap-1 h-36 max-w-xl border-b border-line" role="img" aria-label={days.map((x) => `${longDate(x.d)}: ${x.n}`).join('. ')}>{days.map((x) => <div key={x.d} className="flex-1 h-full flex flex-col justify-end text-center">{x.n > 0 && <span className="text-sm tabular-nums">{x.n}</span>}<span className="block bg-main rounded-t" style={{ height: `${(80 * x.n) / top}%` }} /></div>)}</div><p className="flex justify-between max-w-xl text-soft text-sm mt-1"><span>{longDate(days[0].d)}</span><span>Today</span></p></>}</section>
    <section className="mt-9"><h2>Subject by subject</h2><div className="rows">{rows.map((r) => <article key={r.s.slug} className="py-5"><h3>{r.s.title}</h3><div className="grid sm:grid-cols-3 gap-x-8 gap-y-3 mt-2"><div><span className="text-soft">Lessons finished</span> <strong className="tabular-nums">{r.done} of {r.n}</strong><Bar part={r.done / r.n} /></div><div><span className="text-soft">Accuracy</span> <strong className="tabular-nums">{r.own < 5 ? `after ${5 - r.own} more` : `${Math.round(100 * r.right / r.own)}%`}</strong><Bar part={r.own < 5 ? 0 : r.right / r.own} /></div><div><span className="text-soft">Best timed test</span> <strong className="tabular-nums">{r.best === null ? 'not taken' : `${Math.round(100 * r.best)}%`}</strong><Bar part={r.best ?? 0} /></div></div></article>)}</div></section></Page>;
}

export function Papers() {
  const g = useGate(); const [open, setOpen] = useState(''); const [mark, setMark] = useState(''); const v = toNumber(mark); const ok = !Number.isNaN(v) && v >= -34 && v <= 100;
  return <Page title="Past papers" text="Take a real paper with a clock: 3 hours, 65 questions, 100 marks. Then mark it with the official key and write down your marks.">
    <p className="prose mt-4">The links open the official GATE 2027 site. If a link does not open, use its <a className="a" href="https://gate2027.iitm.ac.in/download" target="_blank" rel="noreferrer">download page</a>, which also has the papers back to 2007.</p>
    <div className="panel rows mt-6">{PAPERS.map((x) => { const mine = g.tests.filter((t) => t.lesson === `paper:${x.id}`); return <article key={x.id} className="p-5"><h2 className="text-lg!">{x.name}</h2><p className="flex flex-wrap gap-x-6"><a className="a inline-flex items-center min-h-11" href={x.paper} target="_blank" rel="noreferrer">Question paper<span className="sr-only">, {x.name}</span></a><a className="a inline-flex items-center min-h-11" href={x.key} target="_blank" rel="noreferrer">Answer key<span className="sr-only">, {x.name}</span></a></p>
      <p className={mine.length ? 'font-semibold' : 'text-soft'}>{mine.length ? `Done ${mine.length === 1 ? 'once' : `${mine.length} times`}. Last: ${mine[mine.length - 1].score} of 100, on ${longDate(mine[mine.length - 1].at)}.` : 'Not done yet'}</p>
      {open === x.id ? <form className="mt-3 flex flex-wrap items-end gap-3" onSubmit={(e) => { e.preventDefault(); if (!ok) return; addTest(`paper:${x.id}`, v, 100); setOpen(''); setMark(''); }}><label className="w-36">Your marks<input className="field mt-1" autoFocus autoComplete="off" value={mark} onChange={(e) => setMark(e.target.value)} /></label><button className="btn btn-main" disabled={!ok}>Save marks</button><button type="button" className="btn" onClick={() => setOpen('')}>Cancel</button>{mark && !ok && <p role="status" className="text-bad w-full">Type a number up to 100.</p>}</form> : <button type="button" className="btn mt-3" onClick={() => { setOpen(x.id); setMark(''); }}>Write down my marks</button>}</article>; })}</div>
    <p className="prose mt-6 text-soft">For a wrong choose-one answer, subtract a third of its marks. Nothing is subtracted for the other two kinds. Our own solutions to these papers are not ready yet.</p></Page>;
}
export function GateLibrary() {
  return <Page title="Library" text="Free books and courses from their own publishers. The links open their sites. BuggyBrain does not own or copy them.">
    <p className="mt-4 flex flex-wrap gap-x-6"><a className="a inline-flex items-center min-h-11" href={EXAM.syllabus} target="_blank" rel="noreferrer">Official GATE 2027 CS syllabus</a><a className="a inline-flex items-center min-h-11" href={GA_SOURCES[0][1]} target="_blank" rel="noreferrer">Official General Aptitude syllabus</a></p>
    <div className="rows mt-4">{SUBJECTS.map((s) => { const l = LESSONS.find((x) => s.topics.some((t) => t.lesson === x.slug)); return l && <section key={s.slug} className="py-5"><h2 className="text-lg!">{s.title}</h2><ul className="mt-1">{l.sources.slice(1).map(([t, u]) => <li key={u}><a className="a inline-flex items-center min-h-11" href={u} target="_blank" rel="noreferrer">{t}</a></li>)}</ul></section>; })}</div></Page>;
}
