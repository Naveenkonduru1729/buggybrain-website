'use client';
import Link from 'next/link';
import { useState } from 'react';
import { istDate, longDate } from '@/lib/store';
import { BranchLine } from './Branches';
import { testsOf } from './course';
import { ALL } from './lessons';
import { blank, isRight, keyText } from './mark';
import { Code, Fields, Solution } from './Question';
import { change, useGate, type Gate } from './store';
import type { Subject } from './syllabus';
import type { Answer, Q } from './types';
import { useCourse } from './useCourse';
import { Frame } from './views';
/* For students who have already studied: short checks without hints. They show which topics are known and which to read again. */
const WAY = '~way'; const KEY = (s: string) => `~check:${s}`;
export type Way = 'learn' | 'check';
export const wayOf = (g: Gate): Way | null => { const w = g.notes[WAY]; return w === 'learn' || w === 'check' ? w : null; };
export const setWay = (w: Way) => change((g) => ({ notes: { ...g.notes, [WAY]: w } }));
type Saved = { at: string; n: number; right: string[]; wrong: string[] };
const readCheck = (g: Gate, s: string): Saved | null => { try { const x = JSON.parse(g.notes[KEY(s)] ?? 'null') as Saved | null; return x && Array.isArray(x.right) && Array.isArray(x.wrong) ? x : null; } catch { return null; } };
const share = (x: Saved) => x.right.length / Math.max(1, x.right.length + x.wrong.length);
const word = (x: Saved) => share(x) >= 0.8 ? ['Strong', 'text-ok'] : share(x) >= 0.5 ? ['Nearly there', 'text-soft'] : ['Read again', 'text-bad'];
const lessonsIn = (s: Subject) => s.topics.flatMap((t) => (t.lesson ? [t.lesson] : []));
/** The question of a lesson for the nth check, so that a second check asks something else. */
const ask = (slug: string, n: number): Q => { const t = ALL.find((l) => l.slug === slug)!.test; return t[n % t.length]; };
const titleOf = (slug: string) => ALL.find((l) => l.slug === slug)!.title;
type Item = { slug: string; q: Q; subject: Subject };
type Job = { name: string; key: string; items: Item[]; whole: boolean; n: number };
/** The first question for a new student: from the beginning, or straight to the check? */
export function TwoWays() {
  const card = 'panel p-5 text-left block w-full hover:border-main';
  return <Frame><BranchLine /><header><h1>How do you want to begin?</h1><p className="text-soft mt-2 prose">You can change this at any time.</p></header><div className="grid sm:grid-cols-2 gap-4 mt-6">
    <button type="button" className={card} onClick={() => { setWay('learn'); scrollTo(0, 0); }}><span className="block text-xl font-semibold">Learn from the beginning</span><span className="block mt-2">One lesson after another, from zero. You follow a path and always see your next stop.</span><span className="a inline-flex items-center min-h-11 mt-2">Show me the first lesson</span></button>
    <button type="button" className={card} onClick={() => { setWay('check'); scrollTo(0, 0); }}><span className="block text-xl font-semibold">I already studied, check me</span><span className="block mt-2">Short checks without hints. You see which topics you know and which to read again.</span><span className="a inline-flex items-center min-h-11 mt-2">Check what I know</span></button></div></Frame>;
}
export function CheckHome({ today = false }: { today?: boolean }) {
  const g = useGate(); const { b, subjects } = useCourse(); const [job, setJob] = useState<Job | null>(null); const [run, setRun] = useState(0);
  const start = (j: Job) => { setJob(j); setRun((x) => x + 1); scrollTo(0, 0); };
  const one = (s: Subject): Job => { const n = readCheck(g, s.slug)?.n ?? 0; return { name: s.title, key: s.slug, whole: false, n, items: lessonsIn(s).map((slug) => ({ slug, q: ask(slug, n), subject: s })) }; };
  const whole = (): Job => { const n = readCheck(g, `all-${b.code}`)?.n ?? 0; return { name: 'Whole paper', key: `all-${b.code}`, whole: true, n, items: subjects.map((s) => { const l = lessonsIn(s); const slug = l[(n * 2 + 1) % l.length]; return { slug, q: ask(slug, n), subject: s }; }) }; };
  if (job) return <Run key={run} job={job} close={() => { setJob(null); scrollTo(0, 0); }} again={(s) => start(one(s))} />;
  const seen = subjects.flatMap((s) => { const x = readCheck(g, s.slug); return x ? [{ s, x }] : []; }); const weak = [...new Set(seen.flatMap(({ x }) => x.wrong))].filter((x) => ALL.some((l) => l.slug === x)); const all = readCheck(g, `all-${b.code}`); const tests = testsOf(b.code);
  return <Frame>{today && <BranchLine />}<header><h1>Check what you know</h1><p className="text-soft mt-2 prose">For students who have already studied, here or somewhere else. No hints and no clock.</p></header>
    <section className="panel p-5 mt-6"><h2>{all ? 'Check the whole paper again' : 'Start with the whole paper'}</h2><p className="mt-1">{subjects.length} questions, one from each subject. It shows where to look first.</p>{all && <p className="text-soft mt-1">Last time: {all.right.length} of {all.right.length + all.wrong.length} right, on {longDate(all.at)}.</p>}<button type="button" className="btn btn-main mt-4" onClick={() => start(whole())}>Start the check</button></section>
    <section className="mt-9"><h2>Subject by subject</h2><p className="text-soft mt-1 prose">One question for each topic. A subject takes 5 to 20 minutes.</p><ul className="panel rows mt-3">{subjects.map((s) => { const x = readCheck(g, s.slug); const n = lessonsIn(s).length; return <li key={s.slug} className="px-4 py-3 flex flex-wrap items-center gap-x-4 gap-y-1"><span className="flex-1 min-w-40"><span className="block font-semibold">{s.title}</span>{x ? <span className={`block ${word(x)[1]}`}>{word(x)[0]}: {x.right.length} of {x.right.length + x.wrong.length} right</span> : <span className="block text-soft">{n} {n === 1 ? 'question' : 'questions'}, not checked yet</span>}</span><button type="button" className="btn" onClick={() => start(one(s))}>{x ? 'Check again' : 'Check'}<span className="sr-only">, {s.title}</span></button></li>; })}</ul></section>
    {weak.length > 0 && <section className="mt-9"><h2>Read these again</h2><p className="text-soft mt-1">Topics you did not get right in your last checks.</p><ul className="mt-2 grid sm:grid-cols-2 gap-x-8">{weak.map((x) => <li key={x}><Link className="a inline-flex items-center min-h-11" href={`/gate-preparation/learn/${x}/`}>{titleOf(x)}</Link></li>)}</ul></section>}
    <section className="mt-9"><h2>Then test yourself with a clock</h2><p className="mt-1 prose">Timed tests use the GATE marking rules{tests('mock-1') ? '. The full mock test has 65 questions and takes 3 hours' : ''}.</p><p className="mt-1 flex flex-wrap gap-x-6"><Link className="a inline-flex items-center min-h-11" href="/gate-preparation/tests/">Timed tests</Link><Link className="a inline-flex items-center min-h-11" href="/gate-preparation/tools/papers/">Real past papers</Link><Link className="a inline-flex items-center min-h-11" href="/gate-preparation/tools/mistakes/">Mistakes notebook</Link></p></section>
    <p className="mt-9 border-t border-line pt-5">{today ? <button type="button" className="a min-h-11" onClick={() => { setWay('learn'); scrollTo(0, 0); }}>I want to learn from the beginning instead</button> : <Link className="a inline-flex items-center min-h-11" href="/gate-preparation/learn/">Learn from the beginning instead</Link>}</p></Frame>;
}
function Run({ job, close, again }: { job: Job; close: () => void; again: (s: Subject) => void }) {
  const [i, setI] = useState(0); const [a, setA] = useState<Record<string, Answer>>({}); const [end, setEnd] = useState(false); const it = job.items[i]; const last = i === job.items.length - 1;
  const next = (x: Record<string, Answer>) => { setA(x); if (!last) { setI(i + 1); scrollTo(0, 0); return; } const good = (k: Item) => isRight(k.q, x[k.q.id]); const save: Saved = { at: istDate(), n: job.n + 1, right: job.items.filter(good).map((k) => k.slug), wrong: job.items.filter((k) => !good(k)).map((k) => k.slug) }; change((g) => ({ notes: { ...g.notes, [KEY(job.key)]: JSON.stringify(save) } })); setEnd(true); scrollTo(0, 0); };
  if (end) return <Result job={job} a={a} close={close} again={again} />;
  return <Frame bare><div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3"><h1 className="text-xl!">Check: {job.name}</h1><button type="button" className="a min-h-11" onClick={close}>Stop</button></div>
    <p className="text-soft mt-6"><strong className="text-ink">Question {i + 1} of {job.items.length}.</strong> {job.whole ? it.subject.title : titleOf(it.slug)}. {it.q.kind === 'MCQ' ? 'Choose one' : it.q.kind === 'MSQ' ? 'Choose every right answer' : 'Type a number'}</p><p className="mt-1 text-lg prose">{it.q.stem}</p>{it.q.code && <div className="mt-3"><Code>{it.q.code}</Code></div>}
    <div className="mt-4"><Fields key={it.q.id} q={it.q} value={a[it.q.id]} set={(v) => setA((o) => ({ ...o, [it.q.id]: v }))} locked={false} /></div>
    <div className="mt-6 flex flex-wrap gap-3"><button type="button" className="btn btn-main" disabled={blank(a[it.q.id])} onClick={() => next(a)}>{last ? 'Finish' : 'Next question'}</button><button type="button" className="btn" onClick={() => { const x = { ...a }; delete x[it.q.id]; next(x); }}>I don’t know</button></div></Frame>;
}
function Result({ job, a, close, again }: { job: Job; a: Record<string, Answer>; close: () => void; again: (s: Subject) => void }) {
  const g = useGate(); const good = job.items.filter((k) => isRight(k.q, a[k.q.id])); const bad = job.items.filter((k) => !isRight(k.q, a[k.q.id])); const open = good.filter((k) => !g.done[k.slug]);
  const link = (k: Item) => <li key={k.slug}><Link className="a inline-flex items-center min-h-11" href={`/gate-preparation/learn/${k.slug}/`}>{titleOf(k.slug)}</Link></li>;
  return <Frame><header><h1>{good.length} of {job.items.length} right</h1><p className="text-soft mt-2 prose">{job.name}. {job.whole ? 'One question for a subject is only a first hint. Check a subject on its own to be sure.' : 'One question for a topic is a hint, not a proof. This is not a GATE score.'}</p></header>
    {job.whole ? <section className="mt-7"><h2>{bad.length ? 'Look at these subjects first' : 'No weak subject found'}</h2>{bad.length > 0 ? <ul className="panel rows mt-3">{bad.map((k) => <li key={k.subject.slug} className="px-4 py-3 flex items-center gap-4"><span className="flex-1 font-semibold">{k.subject.title}</span><button type="button" className="btn" onClick={() => again(k.subject)}>Check it<span className="sr-only">, {k.subject.title}</span></button></li>)}</ul> : <p className="mt-2">Go on with the timed tests.</p>}</section>
      : <>{bad.length > 0 && <section className="mt-7"><h2>Read these again</h2><ul className="mt-1">{bad.map(link)}</ul></section>}{good.length > 0 && <section className="mt-7"><h2>You know these</h2><ul className="mt-1">{good.map(link)}</ul>{open.length > 0 ? <button type="button" className="btn mt-3" onClick={() => change((o) => ({ done: { ...Object.fromEntries(open.map((k) => [k.slug, istDate()])), ...o.done } }))}>Tick {open.length === 1 ? 'this topic' : `these ${open.length} topics`} on my path</button> : <p role="status" className="text-ok font-semibold mt-3">✓ Ticked on your path</p>}</section>}</>}
    <p className="mt-7 flex flex-wrap gap-3">{!job.whole && bad.length > 0 && <Link className="btn btn-main" href={`/gate-preparation/learn/${bad[0].slug}/`}>Open the first one to read again</Link>}<button type="button" className="btn" onClick={close}>All checks</button><Link className="btn" href="/gate-preparation/tests/">Timed tests</Link></p>
    <section className="mt-10"><h2>Every question, with its solution</h2><div className="rows">{job.items.map((k, i) => { const v = a[k.q.id]; const ok = isRight(k.q, v); return <article key={k.q.id} className="py-6" aria-label={`Question ${i + 1}`}><p className="text-soft"><strong className="text-ink">Question {i + 1}.</strong> {titleOf(k.slug)}</p><p className="mt-1 text-lg prose">{k.q.stem}</p>{k.q.code && <div className="mt-3"><Code>{k.q.code}</Code></div>}<div className="mt-4"><Fields q={k.q} value={v} set={() => {}} locked /></div><p className={`mt-3 font-semibold ${ok ? 'text-ok' : 'text-bad'}`}>{ok ? '✓ Right' : blank(v) ? 'Not known' : '✗ Wrong'}. The answer is {keyText(k.q)}.</p><details className="mt-2"><summary className="a min-h-11 inline-flex items-center">See the solution</summary><div className="mt-2"><Solution q={k.q} /></div></details></article>; })}</div></section></Frame>;
}
