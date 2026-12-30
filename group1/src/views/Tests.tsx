'use client';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Err, Head, Soon } from '@/components/ui';
import { DailyQuiz } from '@/components/DailyQuiz';
import { db } from '@/lib/supabase';
import { addResult, toResult, useProgress, useUser, type Graded } from '@/lib/store';

type T = { slug: string; title: string; kind: string; description: string; minutes: number; marks_wrong: number };
export function Tests() {
  const [list, set] = useState<T[] | null>(null); const [err, setErr] = useState(''); const p = useProgress();
  const load = useCallback(() => { db.get<T[]>('g1_tests?published=eq.true&order=position').then((l) => { set(l); setErr(''); }).catch((e: Error) => setErr(e.message)); }, []);
  useEffect(load, [load]);
  return <><Head title="Mock Tests" te="మాక్ టెస్టులు">Timed tests marked on our server, with an explanation for every answer. You can start without an account.</Head>
    {err && <Err>{err} <button type="button" className="underline min-h-11" onClick={load}>Try again</button></Err>}{!list && !err && <p role="status">Loading tests…</p>}
    <div className="panel rows">{list?.map((t) => { const best = Math.max(-1, ...p.results.filter((r) => r.slug === t.slug).map((r) => r.score)); return <article key={t.slug} className="p-4 grid gap-3 sm:grid-cols-[1fr_auto] items-center"><div><h2 className="text-lg!">{t.title}</h2><p>{t.description}</p><p className="text-soft">{t.kind}, {t.minutes} minutes, {Number(t.marks_wrong) === 0 ? 'no marks deducted' : `${t.marks_wrong} for each wrong answer`}{best >= 0 && `. Your best: ${best}`}</p></div><Link className="btn btn-main" href={`/mock-tests/take/?test=${t.slug}`}>Start test</Link></article>; })}</div>
    <section id="quiz" className="mt-12"><h2>Daily quiz</h2><p className="text-soft mt-1 mb-5">Five new questions every day. There is more practice at the end of <Link className="a" href="/course/">every lesson</Link>.</p><DailyQuiz /></section>
    <Soon title="Weekly, monthly and adaptive tests">Previous papers will also be added, with the Commission’s final keys.</Soon></>;
}
type Paper = { test: { slug: string; title: string; minutes: number; marks_correct: number; marks_wrong: number }; attempt: string | null; seconds_left: number; questions: { id: string; subject: string; stem: string; options: string[] }[] };
const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
export function TakeTest() {
  const user = useUser();
  const [slug, setSlug] = useState(''); const [paper, setPaper] = useState<Paper | null>(null); const [at, setAt] = useState(0); const [ans, setAns] = useState<Record<string, number>>({}); const [flag, setFlag] = useState<Record<string, boolean>>({}); const [seen, setSeen] = useState<Record<string, boolean>>({});
  const [left, setLeft] = useState(0); const [busy, setBusy] = useState(false); const [err, setErr] = useState(''); const [graded, setGraded] = useState<Graded | null>(null); const [earlier, setEarlier] = useState<number | null>(null);
  const end = useRef(0); const sent = useRef(false); const dlg = useRef<HTMLDialogElement>(null); const p = useProgress(); const latest = useRef(ans); latest.current = ans;
  useEffect(() => { setSlug(new URLSearchParams(location.search).get('test') ?? ''); }, []);
  const draft = (x: Paper) => `bb.draft.${x.attempt ?? x.test.slug}`;
  const start = async () => { setBusy(true); setErr(''); try {
    const x = await db.rpc<Paper>('g1_start_test', { p_slug: slug }); sent.current = false; let secs = x.seconds_left; let saved: Record<string, number> = {};
    try { const d = JSON.parse(localStorage.getItem(draft(x)) ?? 'null'); if (d && d.end > Date.now()) { saved = d.ans; if (!x.attempt) secs = Math.round((d.end - Date.now()) / 1000); } } catch { /* no draft */ }
    end.current = Date.now() + secs * 1000; setAns(saved); setFlag({}); setSeen({ [x.questions[0].id]: true }); setAt(0); setGraded(null); setLeft(secs); setPaper(x);
  } catch (e) { setErr((e as Error).message); } setBusy(false); };
  const submit = useCallback(async () => { if (!paper || sent.current) return; sent.current = true; dlg.current?.close(); setBusy(true); setErr('');
    try { const g = await db.rpc<Graded>('g1_submit_test', { p_slug: paper.test.slug, p_answers: latest.current, ...(paper.attempt ? { p_attempt: paper.attempt } : {}) });
      const used = g.seconds ?? Math.min(paper.test.minutes * 60, Math.max(0, paper.test.minutes * 60 - Math.round((end.current - Date.now()) / 1000)));
      setEarlier(p.results.find((r) => r.slug === paper.test.slug)?.score ?? null); addResult(toResult(g, paper.test.slug, paper.test.title, new Date().toISOString(), used)); try { localStorage.removeItem(draft(paper)); } catch { /* ignore */ } setGraded({ ...g, seconds: used }); scrollTo(0, 0);
    } catch (e) { setErr(`${(e as Error).message} Your answers are still here.`); sent.current = false; } setBusy(false); }, [paper, p.results]);
  const auto = useRef(submit); auto.current = submit;
  useEffect(() => { if (!paper || graded) return; const t = setInterval(() => { const s = Math.max(0, Math.round((end.current - Date.now()) / 1000)); setLeft(s); if (s === 0) { clearInterval(t); auto.current(); } }, 500); return () => clearInterval(t); }, [paper, graded]);
  useEffect(() => { if (paper && !graded) try { localStorage.setItem(draft(paper), JSON.stringify({ ans, end: end.current })); } catch { /* ignore */ } }, [ans, paper, graded]);
  useEffect(() => { if (!paper || graded) return; const f = (e: BeforeUnloadEvent) => e.preventDefault(); addEventListener('beforeunload', f); return () => removeEventListener('beforeunload', f); }, [paper, graded]);

  if (graded && paper) return <ResultView g={graded} title={paper.test.title} earlier={earlier} again={start} />;
  if (!paper) return <><Head title="Before you start">The clock starts when you open the paper. It submits by itself when time runs out.</Head><ul className="list-disc pl-5 space-y-1 mb-5"><li>Move between questions in any order.</li><li>Mark a question to come back to it.</li><li>No marks are deducted for a wrong answer in this test.</li><li>{user ? 'Your result will be saved to your account.' : 'You are not signed in, so your result stays on this device only.'}</li></ul>
    {err && <div className="mb-4"><Err>{err}</Err></div>}<div className="flex flex-wrap gap-3"><button type="button" className="btn btn-main" disabled={busy || !slug} onClick={start}>{busy ? 'Opening the paper…' : 'Open the paper'}</button><Link className="btn" href="/mock-tests/">Back to tests</Link></div></>;
  const q = paper.questions[at]; const n = paper.questions.length; const answered = Object.keys(ans).length; const go = (i: number) => { setAt(i); setSeen({ ...seen, [paper.questions[i].id]: true }); };
  const look = (id: string) => flag[id] ? 'bg-review text-panel' : id in ans ? 'bg-ok text-panel' : seen[id] ? 'bg-badbg text-bad' : 'bg-sunk text-ink';
  const palette = <><div className="grid grid-cols-6 lg:grid-cols-5 gap-2 p-1 max-h-96 lg:max-h-[60dvh] overflow-y-auto">{paper.questions.map((x, i) => <button key={x.id} type="button" onClick={() => go(i)} aria-current={i === at ? 'step' : undefined} aria-label={`Question ${i + 1}, ${flag[x.id] ? 'marked for review' : x.id in ans ? 'answered' : seen[x.id] ? 'not answered' : 'not opened'}`} className={`h-11 rounded-md font-semibold ${look(x.id)} ${i === at ? 'ring-3 ring-ink ring-offset-2 ring-offset-bg' : ''}`}>{i + 1}</button>)}</div>
    <dl className="mt-4 grid grid-cols-2 gap-1 text-[.95rem]">{([['Answered', 'bg-ok'], ['Not answered', 'bg-badbg border border-bad'], ['For review', 'bg-review'], ['Not opened', 'bg-sunk border border-line']] as const).map(([t, c]) => <div key={t} className="flex items-center gap-2"><span className={`size-4 rounded ${c}`} />{t}</div>)}</dl></>;
  return <><div className="sticky top-14 lg:top-0 z-10 bg-bg flex items-center justify-between gap-3 py-2 border-b border-line mb-5"><div className="min-w-0"><h1 className="text-lg! truncate">{paper.test.title}</h1><p className="text-soft">{answered} of {n} answered</p></div><div className="flex items-center gap-3"><span role="timer" aria-label="Time left" className={`text-2xl font-bold tabular-nums ${left <= 60 ? 'text-bad' : ''}`}>{clock(left)}</span><button type="button" className="btn btn-main" disabled={busy} onClick={() => dlg.current?.showModal()}>{busy ? 'Submitting…' : 'Submit'}</button></div></div>
    {err && <div className="mb-4"><Err>{err}</Err></div>}
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_17rem]"><section aria-live="polite"><p className="text-soft">Question {at + 1} of {n}, {q.subject}</p><fieldset className="mt-1"><legend className="text-xl font-semibold leading-snug mb-4">{q.stem}</legend><div className="space-y-2.5">{q.options.map((o, k) => <label key={o} className={`flex gap-3 items-start rounded-lg border px-4 py-3 cursor-pointer ${ans[q.id] === k ? 'border-ink bg-sunk font-semibold' : 'border-line bg-panel hover:border-soft'}`}><input type="radio" name={q.id} className="mt-1.5 size-4 accent-current" checked={ans[q.id] === k} onChange={() => setAns({ ...ans, [q.id]: k })} /><span>{o}</span></label>)}</div></fieldset>
      <div className="mt-5 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap"><button type="button" className="btn btn-main col-span-2 sm:order-last" onClick={() => at < n - 1 ? go(at + 1) : dlg.current?.showModal()}>{at < n - 1 ? 'Save and next' : 'Finish'}</button><button type="button" className="btn" disabled={at === 0} onClick={() => go(at - 1)}>Previous</button><button type="button" className="btn" disabled={!(q.id in ans)} onClick={() => { const x = { ...ans }; delete x[q.id]; setAns(x); }}>Clear response</button><button type="button" className="btn col-span-2" aria-pressed={!!flag[q.id]} onClick={() => setFlag({ ...flag, [q.id]: !flag[q.id] })}>{flag[q.id] ? 'Remove review mark' : 'Mark for review'}</button></div></section>
      <aside aria-label="Question list">{palette}</aside></div>
    <dialog ref={dlg} aria-labelledby="sub" className="m-auto w-[min(26rem,92vw)] rounded-xl bg-panel text-ink p-6 backdrop:bg-black/50"><h2 id="sub">Submit this test?</h2><p className="mt-2">{answered} answered, {n - answered} not answered, {Object.values(flag).filter(Boolean).length} marked for review. You cannot change answers after you submit.</p><div className="flex gap-3 mt-5"><button type="button" className="btn btn-main" onClick={submit}>Submit test</button><button type="button" className="btn" onClick={() => dlg.current?.close()}>Keep working</button></div></dialog></>;
}
export const accuracy = (c: number, i: number) => c + i ? Math.round((c / (c + i)) * 100) : null;
function ResultView({ g, title, earlier, again }: { g: Graded; title: string; earlier: number | null; again: () => void }) {
  const subj = [...new Set(g.items.map((i) => i.subject))]; const acc = accuracy(g.correct, g.incorrect); const diff = earlier === null ? null : Number(g.score) - earlier;
  return <><Head title={`You scored ${Number(g.score)} of ${Number(g.max)}`}>{title}. {diff !== null && (diff === 0 ? 'The same as your last attempt. ' : `${Math.abs(diff)} ${diff > 0 ? 'more' : 'less'} than your last attempt. `)}{g.saved ? 'Saved to your account.' : 'Saved on this device.'}</Head>
    <dl className="panel grid grid-cols-2 sm:grid-cols-5">{[['Correct', g.correct], ['Incorrect', g.incorrect], ['Not attempted', g.unattempted], ['Accuracy', acc === null ? 'None yet' : `${acc}%`], ['Time taken', clock(g.seconds ?? 0)]].map(([k, v]) => <div key={k} className="p-4"><dt className="text-soft">{k}</dt><dd className="text-xl font-bold">{v}</dd></div>)}</dl>
    <h2 className="mt-8 mb-2">By subject</h2><Bars rows={subj.map((s) => { const x = g.items.filter((i) => i.subject === s); return [s, x.filter((i) => i.chosen === i.correct).length, x.length]; })} />
    <div className="flex flex-wrap gap-3 mt-6"><button type="button" className="btn btn-main" onClick={again}>Take it again</button><Link className="btn" href="/my-performance/">My performance</Link></div>
    <h2 className="mt-10 mb-3">Solutions</h2><ol className="space-y-7">{g.items.map((i, k) => <li key={i.id}><p className="font-semibold">{k + 1}. {i.stem}</p><p className={i.chosen === null ? 'text-soft' : i.chosen === i.correct ? 'text-ok' : 'text-bad'}>{i.chosen === null ? 'You did not answer this.' : i.chosen === i.correct ? `Correct: ${i.options[i.chosen]}` : `Your answer: ${i.options[i.chosen]}`}</p>{i.chosen !== i.correct && <p className="text-ok font-semibold">Right answer: {i.options[i.correct]}</p>}<p className="mt-1">{i.explanation}</p><p className="text-soft text-[.95rem]">{i.topic}, {i.difficulty}. Reference: {i.reference}</p></li>)}</ol></>;
}
export const Bars = ({ rows }: { rows: [string, number, number][] }) => <dl className="space-y-3">{rows.map(([s, c, t]) => <div key={s} className="grid grid-cols-[1fr_auto] gap-x-4"><dt>{s}</dt><dd className="tabular-nums text-soft">{c} of {t} correct</dd><div aria-hidden="true" className="col-span-2 h-2 rounded-full bg-sunk overflow-hidden"><div className="h-full bg-link" style={{ width: `${(c / t) * 100}%` }} /></div></div>)}</dl>;
