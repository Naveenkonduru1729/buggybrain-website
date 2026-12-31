'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { longDate } from '@/lib/store';
import { ShareScore } from '@/components/Share';
import { db } from '@/lib/supabase';
import { blank, keyText } from './mark';
import { Code, Fields, Solution } from './Question';
import { keepWrong } from './Mistakes';
import { addTest, change, useGate } from './store';
import { ALL_SUBJECTS } from './course';
import { ALL } from './lessons';
import { Calculator } from './Tools';
import type { Answer, Q } from './types';
import { Frame, Test } from './views';
type Row = { slug: string; title: string; subject: string; about: string; minutes: number; questions: number; marks: number };
type Item = Pick<Q, 'id' | 'kind' | 'marks' | 'stem'> & { code: string | null; o: string[] | null };
type Paper = { slug: string; title: string; minutes: number; questions: Item[] };
type Graded = { score: number; max: number; items: { id: string; got: number; key: Q['key']; steps: string[]; trap: string }[] };
type Live = { paper: Paper; end: number; a: Record<string, Answer>; review: string[]; at: number };
const PATH = '/gate-preparation/'; const KEY = 'bb.gatetest'; const KIND = { MCQ: 'Choose one', MSQ: 'Choose every right answer', NAT: 'Type a number' };
const keep = (l: Live | null) => { try { if (l) localStorage.setItem(KEY, JSON.stringify(l)); else localStorage.removeItem(KEY); } catch { /* private window */ } };
const full = (q: Item, r?: Graded['items'][number]) => ({ ...q, code: q.code ?? undefined, o: q.o ?? undefined, topic: '', level: 0, hints: ['', '', '', ''], key: r?.key ?? '', steps: r?.steps ?? [], trap: r?.trap ?? '' }) as Q;
const clean = (a: Record<string, Answer>) => Object.fromEntries(Object.entries(a).filter(([, v]) => !blank(v)));
const name = (slug: string) => `test:${slug}`;
export function Tests() {
  const router = useRouter(); const g = useGate(); const [want, setWant] = useState<{ t: string; topic: string } | null>(null); const [rows, setList] = useState<Row[] | null>(null); const [err, setErr] = useState(''); const [live, setLive] = useState<Live | null>(null); const [done, setDone] = useState<{ live: Live; r: Graded } | null>(null); const [busy, setBusy] = useState(false);
  const load = useCallback(() => { setErr(''); db.rpc<Row[]>('gt_test_list').then(setList).catch((e: Error) => setErr(e.message)); }, []);
  useEffect(() => { const q = new URLSearchParams(location.search); const w = { t: q.get('t') ?? '', topic: q.get('topic') ?? '' }; setWant(w); if (w.topic) return; load(); let going = false; try { const l = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Live | null; if (l?.paper?.questions?.length) { going = true; setLive(l); } } catch { /* nothing to resume */ } if (!going && !w.t) router.replace(PATH); }, [load, router]);
  const top = () => scrollTo(0, 0);
  const start = async (x: Row) => { setBusy(true); setErr(''); try { const paper = await db.rpc<Paper | null>('gt_paper', { p_slug: x.slug }); if (!paper) throw new Error('This test is not available.'); const l: Live = { paper, end: Date.now() + paper.minutes * 60000, a: {}, review: [], at: 0 }; keep(l); setLive(l); top(); } catch (e) { setErr((e as Error).message); } setBusy(false); };
  const problem = err && <p role="alert" className="mt-4 rounded-xl bg-badbg text-bad px-4 py-3">{err}</p>;
  if (live) return <Frame bare><Run live={live} save={(l) => { setLive(l); keep(l); }} finish={async (l) => { const r = await db.rpc<Graded>('gt_grade', { p_slug: l.paper.slug, p_answers: clean(l.a) }); keep(null); addTest(name(l.paper.slug), Number(r.score), Number(r.max)); const missed = l.paper.questions.flatMap((q) => { const x = r.items.find((i) => i.id === q.id); return x && Number(x.got) <= 0 && !blank(l.a[q.id]) ? [full(q, x)] : []; }); if (missed.length) change((g) => ({ notes: keepWrong(g, missed) })); setDone({ live: l, r }); setLive(null); top(); }} /></Frame>;
  if (done) return <Frame><Result {...done} close={() => router.push(PATH)} /></Frame>;
  const back = <Link className="a inline-flex items-center min-h-11" href={PATH}>Back to my path</Link>;
  const lesson = want?.topic ? ALL.find((x) => x.slug === want.topic) : undefined;
  if (lesson) return <Frame>{back}<h1 className="mt-1">Mock test: {lesson.title}</h1><div className="mt-4"><Test l={lesson} /></div><p className="mt-8 flex flex-wrap gap-x-6"><Link className="a inline-flex items-center min-h-11" href={`/gate-preparation/learn/${lesson.slug}/`}>Read the lesson</Link>{back}</p></Frame>;
  const ready = rows?.find((x) => x.slug === want?.t); const mine = g.tests.filter((r) => r.lesson === name(want?.t ?? ''));
  if (ready) return <Frame>{back}<h1 className="mt-1">{ready.title}</h1><p className="text-soft mt-2">{ready.questions} questions, {ready.marks} marks, {ready.minutes} minutes</p>{mine.length > 0 && <p className="mt-1 font-semibold">Taken {mine.length === 1 ? 'once' : `${mine.length} times`}. Best: {Math.max(...mine.map((r) => r.score))} of {ready.marks}. Last: {mine[mine.length - 1].score}, on {longDate(mine[mine.length - 1].at)}.</p>}
    <ul className="prose list-disc pl-5 mt-5 space-y-1"><li>The clock starts when you open the test. At zero it finishes by itself.</li><li>Choose one: a wrong answer loses a third of its marks.</li><li>Choose every right answer: you need all of them. There are no part marks and nothing is taken away.</li><li>Type a number: nothing is taken away for a wrong answer.</li><li>If the page closes, open it again on this device. Your answers stay, and the clock keeps running.</li></ul>
    <p className="prose mt-4 text-soft">These questions are our own practice questions, written with AI. The programs were run to check the answers, but no teacher has read them yet. They are not from a real GATE paper.</p>
    {problem}<div className="mt-6 flex flex-wrap gap-3"><button type="button" className="btn btn-main" disabled={busy} onClick={() => start(ready)}>{busy ? 'Opening…' : 'Open the test'}</button></div></Frame>;
  return <Frame>{back}<h1 className="mt-1">Mock test</h1>{problem}{err ? <button type="button" className="btn mt-3" onClick={load}>Try again</button> : <p role="status" className="mt-6">{rows && (want?.t || want?.topic) ? 'This test is not here. Choose one on your path.' : want?.topic ? 'This test is not here. Choose one on your path.' : 'Opening…'}</p>}</Frame>;
}
function Run({ live, save, finish }: { live: Live; save: (l: Live) => void; finish: (l: Live) => Promise<void> }) {
  const { paper, a, review, at } = live; const [now, setNow] = useState(() => Date.now()); const [sure, setSure] = useState(false); const [busy, setBusy] = useState(false); const [err, setErr] = useState(''); const sent = useRef(false); const head = useRef<HTMLHeadingElement>(null);
  const q = paper.questions[at]; const left = Math.max(0, Math.ceil((live.end - now) / 1000)); const over = left === 0; const open = paper.questions.filter((x) => blank(a[x.id])).length; const marked = review.includes(q.id);
  const send = useCallback(async () => { setBusy(true); setErr(''); try { await finish(live); } catch (e) { setErr(`${(e as Error).message} Your answers are still here.`); setBusy(false); } }, [finish, live]);
  useEffect(() => { const k = setInterval(() => setNow(Date.now()), 500); return () => clearInterval(k); }, []);
  useEffect(() => { if (over && !sent.current) { sent.current = true; void send(); } }, [over, send]);
  const go = (n: number) => { save({ ...live, at: n }); setSure(false); requestAnimationFrame(() => { head.current?.focus({ preventScroll: true }); scrollTo(0, 0); }); };
  const state = (x: Item) => review.includes(x.id) ? 'marked for review' : blank(a[x.id]) ? 'not answered' : 'answered';
  return <><div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-line pb-3"><h1 className="text-xl!">{paper.title}</h1><p className={`text-xl font-semibold tabular-nums ${left <= 300 ? 'text-bad' : ''}`}><span className="sr-only">Time left: </span>{Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}</p><p role="status" className="sr-only">{left <= 300 && left > 0 ? 'Less than 5 minutes left' : ''}</p></div>
    {over ? <p className="mt-6 text-lg">Time is over. Your answers are being marked.</p> : <><p className="text-soft mt-6"><strong ref={head} tabIndex={-1} className="text-ink outline-none">Question {at + 1} of {paper.questions.length}.</strong> {KIND[q.kind]}, {q.marks} {q.marks === 1 ? 'mark' : 'marks'}</p>
      <p className="mt-1 text-lg prose">{q.stem}</p>{q.code && <div className="mt-3"><Code>{q.code}</Code></div>}
      <div className="mt-4"><Fields key={q.id} q={full(q)} value={a[q.id]} set={(v) => save({ ...live, a: { ...a, [q.id]: v } })} locked={busy} /></div>
      {q.kind !== 'NAT' && !blank(a[q.id]) && <button type="button" className="a min-h-11 mt-1" onClick={() => save({ ...live, a: { ...a, [q.id]: '' } })}>Clear my answer</button>}
      <div className="mt-6 flex flex-wrap gap-3"><button type="button" className="btn" disabled={at === 0} onClick={() => go(at - 1)}>Previous</button><button type="button" className="btn btn-main" disabled={at === paper.questions.length - 1} onClick={() => go(at + 1)}>Next</button><button type="button" className="btn" aria-pressed={marked} onClick={() => save({ ...live, review: marked ? review.filter((x) => x !== q.id) : [...review, q.id] })}>{marked ? 'Remove the mark' : 'Mark for review'}</button></div>
      <details className="mt-6"><summary className="a min-h-11 inline-flex items-center">Calculator</summary><div className="mt-2"><Calculator /></div></details>
      <h2 className="mt-6 text-lg!">All questions</h2><ol className="mt-3 grid grid-cols-[repeat(auto-fill,minmax(2.75rem,1fr))] gap-2 max-w-xl">{paper.questions.map((x, i) => <li key={x.id}><button type="button" aria-label={`Question ${i + 1}, ${state(x)}`} aria-current={i === at ? 'true' : undefined} onClick={() => go(i)} className={`w-full h-11 rounded-lg border-2 tabular-nums ${i === at ? 'border-main font-semibold' : 'border-line'} ${blank(a[x.id]) ? 'bg-panel' : 'bg-sunk font-semibold'}`}>{i + 1}{review.includes(x.id) && <span aria-hidden="true">?</span>}</button></li>)}</ol><p className="text-soft mt-2">Filled: answered. Question mark: marked for review.</p></>}
    {err && <p role="alert" className="mt-5 rounded-xl bg-badbg text-bad px-4 py-3">{err}</p>}
    {over ? err && <button type="button" className="btn btn-main mt-4" disabled={busy} onClick={send}>Try again</button> : sure ? <div role="alertdialog" aria-label="Finish the test" className="panel p-5 mt-7"><p>{open ? `${open} ${open === 1 ? 'question is' : 'questions are'} not answered. ` : ''}Finish now?</p><div className="mt-4 flex flex-wrap gap-3"><button type="button" className="btn btn-main" disabled={busy} onClick={send}>{busy ? 'Marking…' : 'Finish and see marks'}</button><button type="button" className="btn" disabled={busy} onClick={() => setSure(false)}>Go back</button></div></div> : <button type="button" className="btn mt-7" onClick={() => setSure(true)}>Finish the test</button>}</>;
}
function Result({ live, r, close }: { live: Live; r: Graded; close: () => void }) {
  const { paper, a } = live; const row = (id: string) => r.items.find((x) => x.id === id)!; const right = paper.questions.filter((q) => row(q.id).got > 0).length; const none = paper.questions.filter((q) => blank(a[q.id])).length; const lost = -r.items.reduce((n, x) => n + Math.min(0, Number(x.got)), 0);
  const parts = ALL_SUBJECTS.map((s) => { const qs = paper.questions.filter((q) => q.id.endsWith(`-${s.slug}`)); return { title: s.title, got: qs.reduce((n, q) => n + Number(row(q.id).got), 0), max: qs.reduce((n, q) => n + q.marks, 0) }; }).filter((x) => x.max);
  return <><h1>{Number(r.score)} of {r.max} marks</h1><p className="text-soft mt-2">{paper.title}. This is a practice test. It is not a GATE score or a rank.</p>
    <dl className="grid grid-cols-2 sm:grid-cols-4 gap-5 mt-6">{([['Right', right], ['Wrong', paper.questions.length - right - none], ['Not answered', none], ['Marks lost', Number(lost.toFixed(2))]] as const).map(([k, v]) => <div key={k}><dt className="text-soft">{k}</dt><dd className="text-2xl font-semibold tabular-nums">{v}</dd></div>)}</dl>
    {parts.length > 1 && <section className="mt-9"><h2>Marks by subject</h2><table className="table mt-3 max-w-xl"><thead><tr><th scope="col">Subject</th><th scope="col">Your marks</th><th scope="col">Of</th></tr></thead><tbody>{parts.map((x) => <tr key={x.title}><td>{x.title}</td><td className="tabular-nums">{Number(x.got.toFixed(2))}</td><td className="tabular-nums">{x.max}</td></tr>)}</tbody></table></section>}
    <div className="mt-6 flex flex-wrap gap-3"><ShareScore a={Number(r.score)} b={Number(r.max)} test={paper.title} path="/gate-preparation/" /><Link className="btn" href="/gate-preparation/tools/scoreboard/">Scoreboard</Link>{paper.questions.length > right + none && <Link className="btn" href="/gate-preparation/tools/mistakes/">Practise my mistakes</Link>}<button type="button" className="btn" onClick={close}>Back to my path</button></div><h2 className="mt-10">Every question, with its solution</h2>
    <div className="rows">{paper.questions.map((q, i) => { const x = row(q.id); const f = full(q, x); const got = Number(x.got); return <article key={q.id} className="py-6" aria-label={`Question ${i + 1}`}><p className="text-soft"><strong className="text-ink">Question {i + 1}.</strong> {KIND[q.kind]}, {q.marks} {q.marks === 1 ? 'mark' : 'marks'}</p><p className="mt-1 text-lg prose">{q.stem}</p>{q.code && <div className="mt-3"><Code>{q.code}</Code></div>}<div className="mt-4"><Fields q={f} value={a[q.id]} set={() => {}} locked /></div><p className={`mt-3 font-semibold ${got > 0 ? 'text-ok' : 'text-bad'}`}>{blank(a[q.id]) ? 'Not answered: 0' : got > 0 ? `✓ Right: +${q.marks}` : `✗ Wrong: ${got}`}. The answer is {keyText(f)}.</p><details className="mt-2"><summary className="a min-h-11 inline-flex items-center">See the solution</summary><div className="mt-2"><Solution q={f} /></div></details></article>; })}</div></>;
}
