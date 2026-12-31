'use client';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Chips, EnglishOnly, Err, Head, Report } from '@/components/ui';
import { Waiting } from '@/components/Facts';
import { Scoreboard } from '@/components/Scoreboard';
import { ShareScore } from '@/components/Share';
import { DailyQuiz } from '@/components/DailyQuiz';
import { DailyTests, answersHref, testName } from '@/components/Daily';
import { db } from '@/lib/supabase';
import { t } from '@/lib/lang';
import { addResult, istDate, longDate, toResult, useProgress, useUser, type Graded, type Item } from '@/lib/store';

type T = { slug: string; title: string; kind: string; description: string; minutes: number; marks_wrong: number; slot: string | null; day: string | null };
const SHOW = ['All', 'Attempted', 'Not attempted'] as const;
export function Tests() {
  const [list, set] = useState<T[] | null>(null); const [err, setErr] = useState(''); const [show, setShow] = useState<(typeof SHOW)[number]>('All'); const [more, setMore] = useState(false); const p = useProgress();
  const load = useCallback(() => { db.get<T[]>('g1_tests?published=eq.true&order=position,day.desc&limit=400').then((l) => { set(l); setErr(''); }).catch((e: Error) => setErr(e.message)); }, []);
  useEffect(load, [load]);
  const tries = (slug: string) => p.results.filter((r) => r.slug === slug); const today = istDate();
  const rows = (list ?? []).filter((x) => !(x.slot && x.day === today && !tries(x.slug).length)).filter((x) => show === 'All' || (show === 'Attempted') === tries(x.slug).length > 0); const seen = more ? rows : rows.slice(0, 12);
  return <><Head title="Group 1 mock tests" te="గ్రూప్ 1 మాక్ టెస్టులు">{t('Two short tests every day, and longer papers for any time. You can start without an account.')}</Head>
    <DailyTests /><p className="mt-3"><Link className="a inline-flex items-center min-h-11" href="/mock-tests/scoreboard/">{t('Scoreboard')}</Link></p>
    <section className="mt-10"><h2 className="mb-3">{t('All tests')}</h2><Chips label="Show" options={SHOW} value={show} set={setShow} />
      {err && <Err>{err} <button type="button" className="underline min-h-11" onClick={load}>{t('Try again')}</button></Err>}{!list && !err && <Waiting>{t('Loading tests…')}</Waiting>}
      {list && !rows.length && <p className="mt-4">{t(show === 'Attempted' ? 'You have not taken a test yet.' : 'You have taken every test here.')}</p>}
      {seen.length > 0 && <div className="panel rows mt-4">{seen.map((x) => { const mine = tries(x.slug); const best = Math.max(...mine.map((r) => r.score)); return <article key={x.slug} className="p-4 grid gap-3 sm:grid-cols-[1fr_auto] items-center"><div><h3 className="text-lg!">{testName(x.slug, x.title)}</h3>{!x.slot && <p>{t(x.description)}</p>}<p className="text-soft">{t('{n} minutes', { n: x.minutes })}, {Number(x.marks_wrong) === 0 ? t('no marks deducted') : t('{n} for each wrong answer', { n: x.marks_wrong })}</p><p className={mine.length ? 'font-semibold' : 'text-soft'}>{mine.length ? t(mine.length === 1 ? 'Taken once. Your best: {b} of {m}' : 'Taken {n} times. Your best: {b} of {m}', { n: mine.length, b: best, m: mine[0].max }) : t('Not attempted')}</p></div><div className="flex flex-wrap gap-3"><Link className={mine.length ? 'btn' : 'btn btn-main'} href={`/mock-tests/take/?test=${x.slug}`}>{t(mine.length ? 'Take it again' : 'Start test')}</Link><Link className="btn" href={answersHref(x.slug)}>{t(mine.length ? 'See answers' : 'Answer key')}</Link></div></article>; })}</div>}
      {rows.length > 12 && !more && <button type="button" className="btn mt-4" onClick={() => setMore(true)}>{t('Show all {n}', { n: rows.length })}</button>}</section>
    <section id="quiz" className="mt-12"><h2>{t('Daily quiz')}</h2><p className="text-soft mt-1 mb-5">{t('Five new questions every day. There is more practice at the end of every lesson.')} <Link className="a" href="/course/">{t('Open the course')}</Link></p><DailyQuiz /></section>
    <section className="mt-12"><h2>{t('Previous papers')}</h2><p className="text-soft mt-1">{t('See what the last three Group 1 papers asked most, and how to practise with them.')}</p><Link className="btn mt-4" href="/group-1/papers/">{t('Open previous papers')}</Link></section></>;
}
export const Group1Board = () => <div><Link className="a inline-flex items-center min-h-11" href="/mock-tests/">{t('Back to tests')}</Link><Head title="Group 1 scoreboard" te="గ్రూప్ 1 స్కోర్‌బోర్డ్">{t('The ranking in the Group 1 tests.')}</Head><Scoreboard exam="g1" /></div>;
/* The key of one test, with the student's own choices when they have taken it. */
export function Answers() {
  const p = useProgress(); const [slug, setSlug] = useState<string | null>(null); const [open, setOpen] = useState(false); const [at, setAt] = useState(0); const [key, setKey] = useState<{ title: string; items: Item[] } | null>(null); const [err, setErr] = useState('');
  useEffect(() => { setSlug(new URLSearchParams(location.search).get('test') ?? ''); }, []);
  const mine = p.results.filter((r) => r.slug === slug); const go = open || mine.length > 0; const r = mine[at];
  useEffect(() => { if (slug && go) db.rpc<{ title: string; items: Item[] } | null>('g1_test_key', { p_slug: slug }).then((k) => k ? setKey(k) : setErr(t('This test is not available.'))).catch((e: Error) => setErr(e.message)); }, [slug, go]);
  const name = slug ? testName(slug, key?.title ?? mine[0]?.title ?? '') : '';
  if (slug === null) return <Head title="Answers" />;
  if (!slug) return <><Head title="Answers" /><Link className="btn" href="/mock-tests/">{t('Back to tests')}</Link></>;
  return <><Head title={name || t('Answer key')}>{r ? t('Your answers and the right ones.') : t('Answer key')}</Head>{err && <Err>{err}</Err>}
    {!go ? <div className="panel p-6 max-w-xl"><h2>{t('You have not taken this test')}</h2><p className="mt-1">{t('Try it before you read the key. Trying first, even with mistakes, helps you remember the answers.')}</p><div className="flex flex-wrap gap-3 mt-4"><Link className="btn btn-main" href={`/mock-tests/take/?test=${slug}`}>{t('Start test')}</Link><button type="button" className="btn" onClick={() => setOpen(true)}>{t('Show the answer key')}</button></div></div>
      : <>{mine.length > 0 && <section className="mb-8"><h2 className="mb-2">{t('Your attempts')}</h2><ul className="panel rows overflow-hidden">{mine.map((x, i) => <li key={x.at}><button type="button" aria-pressed={i === at} onClick={() => setAt(i)} className={`w-full flex justify-between gap-4 px-4 py-3 min-h-11 text-left ${i === at ? 'bg-sunk font-semibold' : 'hover:bg-sunk'}`}><span>{longDate(istDate(new Date(x.at)))}</span><span className="tabular-nums">{t('{a} of {b}', { a: x.score, b: x.max })}</span></button></li>)}</ul></section>}
        {!key && !err && <Waiting>{t('Loading answers…')}</Waiting>}
        {key && <>{r && !r.picks && <p className="text-soft mb-4">{t('This is an older result, so your own choices were not kept. The right answers are below.')}</p>}<EnglishOnly what="Questions are in English for now." /><Solutions items={key.items.map((i) => ({ ...i, chosen: r?.picks?.[i.id] ?? null }))} keyOnly={!r?.picks} /></>}</>}
    <p className="mt-8"><Link className="btn" href="/mock-tests/">{t('Back to tests')}</Link></p></>;
}
function Solutions({ items, keyOnly = false }: { items: Item[]; keyOnly?: boolean }) {
  return <ol className="space-y-7">{items.map((i, k) => <li key={i.id}><p className="font-semibold">{k + 1}. {i.stem}</p>{!keyOnly && <p className={i.chosen === null ? 'text-soft' : i.chosen === i.correct ? 'text-ok' : 'text-bad'}>{i.chosen === null ? t('You did not answer this.') : `${t(i.chosen === i.correct ? 'Correct' : 'Your answer')}: ${i.options[i.chosen]}`}</p>}{i.chosen !== i.correct && <p className="text-ok font-semibold">{t('Right answer')}: {i.options[i.correct]}</p>}<p className="mt-1">{i.explanation}</p><p className="text-soft text-[.95rem]">{i.topic}, {t(i.difficulty)}. {t('Reference')}: {i.reference}</p><Report about={`Question: ${i.stem}`} /></li>)}</ol>;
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
  useEffect(() => { if (!paper || graded) return; const id = setInterval(() => { const s = Math.max(0, Math.round((end.current - Date.now()) / 1000)); setLeft(s); if (s === 0) { clearInterval(id); auto.current(); } }, 500); return () => clearInterval(id); }, [paper, graded]);
  useEffect(() => { if (paper && !graded) try { localStorage.setItem(draft(paper), JSON.stringify({ ans, end: end.current })); } catch { /* ignore */ } }, [ans, paper, graded]);
  useEffect(() => { if (!paper || graded) return; const f = (e: BeforeUnloadEvent) => e.preventDefault(); addEventListener('beforeunload', f); return () => removeEventListener('beforeunload', f); }, [paper, graded]);

  if (graded && paper) return <ResultView g={graded} title={testName(paper.test.slug, paper.test.title)} earlier={earlier} again={start} />;
  if (!paper) return <><Head title="Before you start">{t('The clock starts when you open the paper. It submits by itself when time runs out.')}</Head><ul className="list-disc pl-5 space-y-1 mb-5"><li>{t('Move between questions in any order.')}</li><li>{t('Mark a question to come back to it.')}</li><li>{t('No marks are deducted for a wrong answer in this test.')}</li><li>{t(user ? 'Your result will be saved to your account.' : 'You are not signed in, so your result stays on this device only.')}</li></ul><EnglishOnly what="Questions are in English for now." />
    {err && <div className="mb-4"><Err>{err}</Err></div>}<div className="flex flex-wrap gap-3"><button type="button" className="btn btn-main" disabled={busy || !slug} onClick={start}>{t(busy ? 'Opening the paper…' : 'Open the paper')}</button><Link className="btn" href="/mock-tests/">{t('Back to tests')}</Link></div>{busy && <Waiting>{t('Opening the paper…')}</Waiting>}</>;
  const q = paper.questions[at]; const n = paper.questions.length; const answered = Object.keys(ans).length; const go = (i: number) => { setAt(i); setSeen({ ...seen, [paper.questions[i].id]: true }); };
  const look = (id: string) => flag[id] ? 'bg-review text-panel' : id in ans ? 'bg-ok text-panel' : seen[id] ? 'bg-badbg text-bad' : 'bg-sunk text-ink';
  const palette = <><div className="grid grid-cols-6 lg:grid-cols-5 gap-2 p-1 max-h-96 lg:max-h-[60dvh] overflow-y-auto">{paper.questions.map((x, i) => <button key={x.id} type="button" onClick={() => go(i)} aria-current={i === at ? 'step' : undefined} aria-label={`${t('Question {n}', { n: i + 1 })}, ${t(flag[x.id] ? 'marked for review' : x.id in ans ? 'answered' : seen[x.id] ? 'not answered' : 'not opened')}`} className={`h-11 rounded-md font-semibold ${look(x.id)} ${i === at ? 'ring-3 ring-ink ring-offset-2 ring-offset-bg' : ''}`}>{i + 1}</button>)}</div>
    <dl className="mt-4 grid grid-cols-2 gap-1 text-[.95rem]">{([['Answered', 'bg-ok'], ['Not answered', 'bg-badbg border border-bad'], ['For review', 'bg-review'], ['Not opened', 'bg-sunk border border-line']] as const).map(([k, c]) => <div key={k} className="flex items-center gap-2"><span className={`size-4 rounded ${c}`} />{t(k)}</div>)}</dl></>;
  return <><div className="sticky top-14 lg:top-0 z-10 bg-bg flex items-center justify-between gap-3 py-2 border-b border-line mb-5"><div className="min-w-0"><h1 className="text-lg! truncate">{testName(paper.test.slug, paper.test.title)}</h1><p className="text-soft">{t('{a} of {b} answered', { a: answered, b: n })}</p></div><div className="flex items-center gap-3"><span role="timer" aria-label={t('Time left')} className={`text-2xl font-bold tabular-nums ${left <= 60 ? 'text-bad' : ''}`}>{clock(left)}</span><button type="button" className="btn btn-main" disabled={busy} onClick={() => dlg.current?.showModal()}>{t(busy ? 'Submitting…' : 'Submit')}</button></div></div>
    {err && <div className="mb-4"><Err>{err}</Err></div>}
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_17rem]"><section aria-live="polite"><p className="text-soft">{t('Question {a} of {b}', { a: at + 1, b: n })}, {t(q.subject)}</p><fieldset className="mt-1"><legend className="text-xl font-semibold leading-snug mb-4">{q.stem}</legend><div className="space-y-2.5">{q.options.map((o, k) => <label key={o} className={`flex gap-3 items-start rounded-lg border px-4 py-3 cursor-pointer ${ans[q.id] === k ? 'border-ink bg-sunk font-semibold' : 'border-line bg-panel hover:border-soft'}`}><input type="radio" name={q.id} className="mt-1.5 size-4 accent-current" checked={ans[q.id] === k} onChange={() => setAns({ ...ans, [q.id]: k })} /><span>{o}</span></label>)}</div></fieldset>
      <div className="mt-5 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap"><button type="button" className="btn btn-main col-span-2 sm:order-last" onClick={() => at < n - 1 ? go(at + 1) : dlg.current?.showModal()}>{t(at < n - 1 ? 'Save and next' : 'Finish')}</button><button type="button" className="btn" disabled={at === 0} onClick={() => go(at - 1)}>{t('Previous')}</button><button type="button" className="btn" disabled={!(q.id in ans)} onClick={() => { const x = { ...ans }; delete x[q.id]; setAns(x); }}>{t('Clear response')}</button><button type="button" className="btn col-span-2" aria-pressed={!!flag[q.id]} onClick={() => setFlag({ ...flag, [q.id]: !flag[q.id] })}>{t(flag[q.id] ? 'Remove review mark' : 'Mark for review')}</button></div></section>
      <aside aria-label={t('Question list')}>{palette}</aside></div>
    <dialog ref={dlg} aria-labelledby="sub" className="m-auto w-[min(26rem,92vw)] rounded-xl bg-panel text-ink p-6 backdrop:bg-black/50"><h2 id="sub">{t('Submit this test?')}</h2><p className="mt-2">{t('{a} answered, {b} not answered, {c} marked for review. You cannot change answers after you submit.', { a: answered, b: n - answered, c: Object.values(flag).filter(Boolean).length })}</p><div className="flex gap-3 mt-5"><button type="button" className="btn btn-main" onClick={submit}>{t('Submit test')}</button><button type="button" className="btn" onClick={() => dlg.current?.close()}>{t('Keep working')}</button></div></dialog></>;
}
export const accuracy = (c: number, i: number) => c + i ? Math.round((c / (c + i)) * 100) : null;
function ResultView({ g, title, earlier, again }: { g: Graded; title: string; earlier: number | null; again: () => void }) {
  const subj = [...new Set(g.items.map((i) => i.subject))]; const acc = accuracy(g.correct, g.incorrect); const diff = earlier === null ? null : Number(g.score) - earlier;
  return <><Head title={t('You scored {a} of {b}', { a: Number(g.score), b: Number(g.max) })}>{title}. {diff !== null && (diff === 0 ? t('The same as your last attempt. ') : t(diff > 0 ? '{n} more than your last attempt. ' : '{n} less than your last attempt. ', { n: Math.abs(diff) }))}{t(g.saved ? 'Saved to your account.' : 'Saved on this device.')}</Head>
    <dl className="panel grid grid-cols-2 sm:grid-cols-5">{[['Correct', g.correct], ['Incorrect', g.incorrect], ['Not attempted', g.unattempted], ['Accuracy', acc === null ? t('None yet') : `${acc}%`], ['Time taken', clock(g.seconds ?? 0)]].map(([k, v]) => <div key={k} className="p-4"><dt className="text-soft">{t(String(k))}</dt><dd className="text-xl font-bold">{v}</dd></div>)}</dl>
    <h2 className="mt-8 mb-2">{t('By subject')}</h2><Bars rows={subj.map((s) => { const x = g.items.filter((i) => i.subject === s); return [s, x.filter((i) => i.chosen === i.correct).length, x.length]; })} />
    <div className="flex flex-wrap gap-3 mt-6"><button type="button" className="btn btn-main" onClick={again}>{t('Take it again')}</button><ShareScore a={Number(g.score)} b={Number(g.max)} test={title} path="/mock-tests/" />{g.incorrect > 0 && <Link className="btn" href="/my-performance/mistakes/">{t('Practise my mistakes')}</Link>}<Link className="btn" href="/mock-tests/scoreboard/">{t('Scoreboard')}</Link><Link className="btn" href="/my-performance/">{t('My performance')}</Link></div>
    <h2 className="mt-10 mb-3">{t('Solutions')}</h2><Solutions items={g.items} /></>;
}
export const Bars = ({ rows }: { rows: [string, number, number][] }) => <dl className="space-y-3">{rows.map(([s, c, n]) => <div key={s} className="grid grid-cols-[1fr_auto] gap-x-4"><dt>{t(s)}</dt><dd className="tabular-nums text-soft">{t('{a} of {b} correct', { a: c, b: n })}</dd><div aria-hidden="true" className="col-span-2 h-2 rounded-full bg-sunk overflow-hidden"><div className="h-full bg-link" style={{ width: `${(c / n) * 100}%` }} /></div></div>)}</dl>;
