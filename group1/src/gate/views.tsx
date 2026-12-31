'use client';
import { BranchLine } from './Branches';
import { CheckHome, setWay, wayOf } from './Check';
import { hasCourse, myBranch, nextOf, outlineOf, ownLessons } from './course';
import { Far, Path } from './Path';
import { useCourse } from './useCourse';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Chips, TextSize } from '@/components/ui';
import { isTe } from '@/lib/lang';
import { istDate, longDate } from '@/lib/store';
import './gate.css';
import { ALL, CARDS, QUESTIONS } from './lessons';
import { EXAM, blank, isRight, keyText, score } from './mark';
import { Code, Fields, Question, Solution } from './Question';
import { LABS } from './labs';
import { accuracy, addTest, change, recall, saved, useGate, useSaving } from './store';
import { Tracer } from './Tracer';
import type { Answer, Lesson, Mode } from './types';
const NAV = [['/gate-preparation/', 'Learn'], ['/gate-preparation/today/', 'Today'], ['/gate-preparation/practice/', 'Practise'], ['/gate-preparation/tests/', 'Tests'], ['/gate-preparation/tools/', 'Tools']] as const;
const at = (slug: string) => `/gate-preparation/learn/${slug}/`;
export function Frame({ children, bare = false }: { children: ReactNode; bare?: boolean }) {
  const path = usePathname() ?? '';
  return <div className="gate" lang="en">{!bare && <nav aria-label="GATE Preparation" className="noprint flex gap-1 border-b border-line mb-7">{NAV.map(([href, label]) => { const on = href === '/gate-preparation/' ? path === href || path.startsWith('/gate-preparation/learn/') : path.startsWith(href); return <Link key={href} href={href} aria-current={on ? 'page' : undefined} className={`inline-flex items-center min-h-12 px-1 max-[22rem]:text-sm min-[22rem]:px-1.5 min-[26rem]:px-3.5 border-b-3 -mb-px ${on ? 'border-main font-semibold' : 'border-transparent text-soft hover:text-ink'}`}>{label}</Link>; })}</nav>}
    {!bare && isTe() && <p lang="te" className="text-soft mb-5">గేట్ పరీక్ష ఇంగ్లీష్‌లో ఉంటుంది, కాబట్టి ఈ పాఠాలు ప్రస్తుతం ఇంగ్లీష్‌లో ఉన్నాయి.</p>}{children}</div>;
}
function Cards({ ids, onDone }: { ids: string[]; onDone?: () => void }) {
  const [i, setI] = useState(0); const [show, setShow] = useState(false); const c = CARDS.find((x) => x.id === ids[i]);
  if (!c) return <p role="status" className="py-3">{ids.length ? 'Done. Cards you knew come back later. The others come back tomorrow.' : 'No cards are due.'} {ids.length > 0 && <button type="button" className="a min-h-11" onClick={() => { setI(0); setShow(false); }}>Go through them again</button>}</p>;
  const mark = (k: boolean) => { recall(c.id, k); setShow(false); setI(i + 1); if (i + 1 === ids.length) onDone?.(); };
  return <div className="panel p-5"><p className="text-soft">Card {i + 1} of {ids.length}</p><p className="mt-2 text-lg font-semibold">{c.front}</p>{show ? <><p role="status" className="mt-3 text-lg">{c.back}</p><div className="mt-5 flex flex-wrap gap-3"><button type="button" className="btn btn-main" onClick={() => mark(true)}>I knew it</button><button type="button" className="btn" onClick={() => mark(false)}>Not yet</button></div></> : <button type="button" className="btn btn-main mt-5" onClick={() => setShow(true)}>Say it, then show the answer</button>}</div>;
}
export function Today() { const g = useGate(); const b = myBranch(g); return wayOf(g) === 'check' ? <CheckHome key={b.code} today /> : <TodayCourse key={b.code} />; }
function TodayCourse() {
  const g = useGate(); const { b, lessons, has, questions } = useCourse(); const [due, setDue] = useState<string[]>([]); const [q, setQ] = useState<(typeof QUESTIONS)[number] | null>(null);
  useEffect(() => { setQ(questions[[...istDate()].reduce((n, c) => n + c.charCodeAt(0), 0) % questions.length]); setDue(CARDS.filter((c) => has.has(c.lesson)).filter((c) => { const x = saved().cards[c.id]; return x && x.due <= istDate(); }).map((c) => c.id)); /* chosen once, so the list stays still while you answer */ }, [has, questions]);
  const done = lessons.filter((l) => g.done[l.slug]).length; const lesson = lessons.find((l) => !g.done[l.slug]) ?? lessons[0]; const all = done >= lessons.length; const acc = accuracy(g); const fresh = !done && !g.tries.length && !g.last;
  return <Frame><BranchLine /><header><h1>{fresh ? 'Start GATE from zero' : all ? 'You have finished every lesson here' : 'Your next step'}</h1><p className="text-soft mt-2 prose">{fresh ? b.code === 'CS' ? 'You do not need to know any programming. Begin with one idea and one small program.' : 'Begin with the first lesson. One idea at a time is enough.' : all ? 'Now practise: answer the question below, and take the timed tests.' : 'Carry on from here. Stop whenever you like; nothing is lost.'}</p></header>
    <section className="panel p-5 mt-6"><p className="text-soft">{lesson.subject}, about {lesson.minutes} minutes</p><h2 className="mt-1">{lesson.title}</h2><Link className="btn btn-main mt-4" href={at(lesson.slug)}>{all ? 'Read it again' : g.last === lesson.slug ? 'Continue' : 'Start the lesson'}</Link></section>
    {due.length > 0 && <section className="mt-10"><h2 className="mb-3">Cards to remember today</h2><Cards ids={due} /></section>}
    {q && <section className="mt-10"><h2>Question of the day</h2><Question key={q.id} q={q} /></section>}
    <section className="mt-6"><h2>Where you are</h2><dl className="grid sm:grid-cols-3 gap-x-8 gap-y-5 mt-4"><div><dt className="text-soft">Topics finished</dt><dd className="text-2xl font-semibold tabular-nums">{done} of {lessons.length}</dd></div><div><dt className="text-soft">Answered without help</dt><dd className="text-2xl font-semibold tabular-nums">{g.tries.filter((x) => !x.helped).length}</dd></div><div><dt className="text-soft">Accuracy without help</dt><dd className={acc.value === undefined ? 'mt-1' : 'text-2xl font-semibold tabular-nums'}>{acc.value === undefined ? `Not enough answers yet. ${acc.need} more to go.` : `${acc.value}%`}</dd></div></dl>
      <Saving /></section>
    <p className="mt-8"><button type="button" className="a min-h-11 text-left" onClick={() => { setWay('check'); scrollTo(0, 0); }}>Already studied this? Check what you know instead</button></p>
    <Exam name={b.name} code={b.code} /></Frame>;
}
function Saving() {
  const s = useSaving();
  return <p role="status" className="text-soft mt-5 prose">{s === 'device' ? <>Your progress is kept on this device. <Link className="a" href="/account/">Sign in</Link> to keep it in your account and use it on any device.</> : s === 'saved' ? '✓ Your progress is saved in your account.' : s === 'saving' ? 'Saving to your account…' : 'Could not reach your account. Your work is safe on this device, and we will try again.'}</p>;
}
const Exam = ({ name, code }: { name: string; code: string }) => <section className="mt-10 border-t border-line pt-6"><h2>About the exam</h2><p className="mt-2"><Link className="a inline-flex items-center min-h-11" href="/gate-preparation/how-it-works/">New to GATE? See how it works</Link></p><p className="mt-1 prose">You are preparing for GATE {EXAM.year}, {code === 'CS' ? 'Computer Science' : name}. Its dates and rules are not announced yet. Until they are, this site uses the {EXAM.rulesFrom} rules: {EXAM.questions} questions, {EXAM.marks} marks, {EXAM.minutes} minutes.</p><p className="mt-3 flex flex-wrap gap-x-6"><a className="a inline-flex items-center min-h-11" href={EXAM.url} target="_blank" rel="noreferrer">Official exam pattern</a><a className="a inline-flex items-center min-h-11" href={EXAM.syllabus.replace('CS_', `${code}_`)} target="_blank" rel="noreferrer">Official syllabus</a><a className="a inline-flex items-center min-h-11" href={EXAM.papers} target="_blank" rel="noreferrer">Official past papers</a></p><p className="text-soft">Checked on {longDate(EXAM.checked)}. BuggyBrain is not connected with GATE or any IIT.</p></section>;
/** The road map. It is the first page of GATE, also after signing in. */
export function Learn() {
  const g = useGate(); const { b, lessons, subjects } = useCourse(); const done = lessons.filter((l) => g.done[l.slug]).length; const next = lessons.find((l) => !g.done[l.slug]);
  return <Frame><BranchLine /><header><h1>{done ? 'Your path' : 'The road from zero to GATE'}</h1></header>
    <div className="mt-5"><Far done={done} all={lessons.length} /></div>
    {!next && <section className="panel p-5 mt-6"><h2>{hasCourse(b.code) ? 'You have finished the whole path' : 'You have finished all lessons that are ready'}</h2><p className="mt-1">Now take the timed tests and the past papers.</p><Link className="btn btn-main mt-4" href="/gate-preparation/tests/">Open the tests</Link></section>}
    {!hasCourse(b.code) && <p className="mt-6 prose">{ownLessons(b.code) ? `Your course is being written. ${ownLessons(b.code)} lessons of its own are ready, and the others are shared with Computer Science. More parts follow.` : 'These are the lessons that your paper shares with Computer Science. Lessons of its own are not written yet.'} <Link className="a" href={`/gate-preparation/papers/${b.code.toLowerCase()}/`}>Open my paper</Link> for its syllabus, plan and past papers.</p>}
    <Path subjects={subjects} done={g.done} next={next?.slug ?? null} /><p className="text-soft mt-5 prose">You can open any stop at any time.</p>
    <section className="mt-8 border-y border-line py-4"><h2 className="text-lg!">Already studied this?</h2><p className="mt-1 prose">Short checks show which topics you know. Then you can tick them all at once.</p><Link className="btn mt-3" href="/gate-preparation/check/">Check what I know</Link></section>
    <Saving /></Frame>;
}
const STATUS = ['All', 'Not tried', 'Got wrong', 'Saved'] as const; const KINDS = ['All', 'Choose one', 'Choose many', 'Number'] as const;
export function Practice() {
  const g = useGate(); const { b, lessons, questions } = useCourse(); return <PracticeOf key={b.code} g={g} lessons={lessons} questions={questions} />;
}
function PracticeOf({ g, lessons, questions }: { g: ReturnType<typeof useGate>; lessons: Lesson[]; questions: typeof QUESTIONS }) {
  const [st, setSt] = useState<(typeof STATUS)[number]>('All'); const [k, setK] = useState<(typeof KINDS)[number]>('All'); const [ids, setIds] = useState(() => questions.map((q) => q.id));
  const pick = (s: typeof st, kind: typeof k) => { setSt(s); setK(kind); const last = (id: string) => [...g.tries].reverse().find((t) => t.q === id); setIds(questions.filter((q) => (kind === 'All' || q.kind === { 'Choose one': 'MCQ', 'Choose many': 'MSQ', Number: 'NAT' }[kind]) && (s === 'All' || (s === 'Saved' ? g.saved.includes(q.id) : s === 'Not tried' ? !last(q.id) : last(q.id)?.ok === false))).map((q) => q.id)); };
  const [topic, setTopic] = useState('All');
  const rows = ids.filter((id) => topic === 'All' || questions.find((q) => q.id === id)!.topic === topic).map((id) => questions.find((q) => q.id === id)!);
  return <Frame><header><h1>Practise</h1><p className="text-soft mt-2 prose">{questions.length} original questions on the subjects that are ready, easy to hard. They are written for BuggyBrain and are not from GATE papers.</p></header>
    <label className="block mt-5 max-w-72">Topic<select className="field mt-1" value={topic} onChange={(e) => setTopic(e.target.value)}><option value="All">All topics</option>{lessons.map((l) => <option key={l.slug} value={l.slug}>{l.short}</option>)}</select></label>
    <div className="mt-4 space-y-3"><Chips label="Which questions" options={STATUS} value={st} set={(v) => pick(v, k)} /><Chips label="Type of question" options={KINDS} value={k} set={(v) => pick(st, v)} /></div>
    <p role="status" className="mt-4 text-soft">{rows.length ? `${rows.length} ${rows.length === 1 ? 'question' : 'questions'}` : 'No questions here. Choose another filter.'}</p><div className="rows">{rows.map((q, i) => <Question key={q.id} q={q} n={i + 1} />)}</div></Frame>;
}
function Test({ l }: { l: Lesson }) {
  const [a, setA] = useState<Record<string, Answer>>({}); const [end, setEnd] = useState(false); const [sure, setSure] = useState(false); const [run, setRun] = useState(0); const max = l.test.reduce((n, q) => n + q.marks, 0); const got = l.test.reduce((n, q) => n + score(q, a[q.id]), 0); const left = l.test.filter((q) => blank(a[q.id])).length;
  const finish = () => { setEnd(true); setSure(false); addTest(l.slug, got, max); };
  return <div><p className="prose">{l.test.length} questions, {max} marks, no hints. Marked the GATE way: a wrong choose-one answer loses a third of its marks. Nothing else loses marks.</p>
    <div key={run} className="rows">{l.test.map((q, i) => <div key={q.id} className="py-6"><p className="text-soft"><strong className="text-ink">Question {i + 1}.</strong> {q.kind === 'MCQ' ? 'Choose one' : q.kind === 'MSQ' ? 'Choose every right answer' : 'Type a number'}, {q.marks} {q.marks === 1 ? 'mark' : 'marks'}</p><p className="mt-1 text-lg prose">{q.stem}</p>{q.code && <div className="mt-3"><Code>{q.code}</Code></div>}<div className="mt-4"><Fields q={q} value={a[q.id]} set={(x) => setA((o) => ({ ...o, [q.id]: x }))} locked={end} /></div>
      {end && <><p className={`mt-3 font-semibold ${isRight(q, a[q.id]) ? 'text-ok' : 'text-bad'}`}>{blank(a[q.id]) ? 'Not answered: 0' : isRight(q, a[q.id]) ? `✓ Right: +${q.marks}` : `✗ Wrong: ${score(q, a[q.id]) === 0 ? '0' : score(q, a[q.id]).toFixed(2)}`}. The answer is {keyText(q)}.</p><div className="mt-3"><Solution q={q} /></div></>}</div>)}</div>
    {end ? <div role="status" className="panel p-5"><p className="text-2xl font-semibold tabular-nums">{Number(got.toFixed(2))} of {max} marks</p><p className="text-soft mt-1">This is a lesson test. It is not a GATE score.</p><button type="button" className="btn mt-4" onClick={() => { setA({}); setEnd(false); setRun(run + 1); }}>Take it again</button></div>
      : sure ? <div role="alertdialog" aria-label="Finish the test" className="panel p-5"><p>{left ? `${left} ${left === 1 ? 'question is' : 'questions are'} not answered. ` : ''}Finish now?</p><div className="mt-4 flex flex-wrap gap-3"><button type="button" className="btn btn-main" onClick={finish}>Finish and see marks</button><button type="button" className="btn" onClick={() => setSure(false)}>Go back</button></div></div> : <button type="button" className="btn btn-main" onClick={() => setSure(true)}>Finish the test</button>}</div>;
}
const STEPS = ['Wonder', 'Understand', 'Work it out', 'Try', 'Remember'] as const; const MODES = ['Beginner', 'Standard', 'Advanced'] as const;
/** The lesson that was finished a moment ago. The next lesson reads it once and shows how far the student is. */
const JUST = 'bb.justdone'; const setJust = (x: string) => { try { sessionStorage.setItem(JUST, x); } catch { /* private window */ } }; const takeJust = () => { try { const x = sessionStorage.getItem(JUST); sessionStorage.removeItem(JUST); return x ?? ''; } catch { return ''; } };
function Arrived({ from, code }: { from: string; code: string }) {
  const g = useGate(); const list = outlineOf(code); const n = list.filter((x) => g.done[x.slug]).length; const old = ALL.find((x) => x.slug === from)!; const [gone, setGone] = useState(false); if (gone) return null;
  return <section role="status" className="noprint panel p-4 mb-7"><p className="font-semibold text-ok">✓ Finished: {old.title}</p><div className="mt-3"><Far done={n} all={list.length} /></div><p className="mt-2 flex flex-wrap gap-x-6"><Link className="a inline-flex items-center min-h-11" href="/gate-preparation/learn/">See my path</Link><button type="button" className="a min-h-11" onClick={() => { change((x) => { const d = { ...x.done }; delete d[from]; return { done: d }; }); setGone(true); }}>Undo</button></p></section>;
}
export const LessonView = ({ slug }: { slug: string }) => <LessonPage key={slug} slug={slug} />;
function LessonPage({ slug }: { slug: string }) {
  const router = useRouter(); const [from, setFrom] = useState(''); useEffect(() => { const x = takeJust(); if (x && x !== slug && ALL.some((k) => k.slug === x)) { setFrom(x); scrollTo(0, 0); } }, [slug]);
  const l = ALL.find((x) => x.slug === slug)!; const g = useGate(); const code = myBranch(g).code; const mine = outlineOf(code).some((x) => x.slug === slug); const [step, setStep] = useState(0); const [mode, setMode] = useState<Mode>('Beginner'); const [pick, setPick] = useState<number | null>(null); const [part, setPart] = useState<'Practice' | 'Short test'>('Practice'); const top = useRef<HTMLHeadingElement>(null);
  useEffect(() => { change(() => ({ last: slug })); }, [slug]);
  const go = (n: number) => { setStep(n); requestAnimationFrame(() => { top.current?.focus({ preventScroll: true }); top.current?.scrollIntoView({ block: 'start' }); }); };
  const kept = g.saved.includes(l.slug); const TITLES = ['What would you expect?', ...l.names, 'Your turn', 'Keep it']; const nx = nextOf(code, slug, g.done); const next = ALL.find((x) => x.slug === nx); const lab = LABS[l.slug];
  const finishLesson = () => { if (g.done[slug]) return change((x) => { const d = { ...x.done }; delete d[slug]; return { done: d }; }); change((x) => ({ done: { ...x.done, [slug]: istDate() } })); if (nx) { setJust(slug); router.push(at(nx)); } else router.push('/gate-preparation/learn/'); };
  return <Frame>{from && <Arrived from={from} code={mine ? code : 'CS'} />}<header><Link className="a" href="/gate-preparation/learn/">{l.subject}</Link><h1 className="mt-2">{l.title}</h1><p className="text-soft mt-2">About {l.minutes} minutes. {l.level}.</p><div className="noprint mt-4 flex flex-wrap items-center gap-3"><TextSize /><button type="button" className="btn" aria-pressed={kept} onClick={() => change((x) => ({ saved: kept ? x.saved.filter((s) => s !== l.slug) : [...x.saved, l.slug] }))}>{kept ? 'Saved' : 'Save'}</button></div></header>
    <ol className="noprint mt-7 grid grid-cols-[repeat(5,auto)] gap-1 sm:grid-cols-5 sm:gap-1.5" aria-label="Steps of this lesson">{STEPS.map((s, i) => <li key={s}><button type="button" aria-current={i === step ? 'step' : undefined} onClick={() => go(i)} className={`w-full min-h-14 text-left border-t-4 pt-1.5 leading-tight text-sm sm:text-base ${i === step ? 'border-main font-semibold' : i < step ? 'border-main/50 text-soft' : 'border-line text-soft'}`}>{s}</button></li>)}</ol>
    <div className="mt-6"><h2 ref={top} tabIndex={-1} className="scroll-mt-20 outline-none text-2xl!">{TITLES[step]}</h2>
      {step === 0 && <><p className="mt-3 text-lg prose">{l.wonder.ask}</p>{l.wonder.code && <div className="mt-3"><Code>{l.wonder.code}</Code></div>}<div className="mt-4 flex flex-wrap gap-3" role="group" aria-label="Your guess">{l.wonder.o.map((o, i) => <button key={o} type="button" className={`btn min-w-20 ${pick === i ? 'btn-main' : ''}`} aria-pressed={pick === i} onClick={() => setPick(i)}>{o}</button>)}</div>
        {pick !== null && <p role="status" className="mt-4 rounded-xl bg-sunk px-4 py-3 prose"><strong>{pick === l.wonder.a ? 'Yes.' : 'Good guess, but no.'}</strong> {l.wonder.reply}</p>}
        <div className="prose mt-8"><h3>Why we need this</h3><p>{l.need}</p><h3>Where it is used</h3><p>{l.used}</p><h3>What to know before</h3><p>{l.before}</p><h3>After this lesson you can</h3><ul className="list-disc pl-5 space-y-1">{l.goals.map((x) => <li key={x}>{x}</li>)}</ul></div></>}
      {step === 1 && <><p className="reading prose mt-3">{l.likeness}</p><h3 className="mt-8 mb-3">How should this be explained?</h3><Chips label="Level of explanation" options={MODES} value={mode} set={setMode} /><div className="reading prose mt-5" aria-live="polite">{l.explain[mode].map((p) => <p key={p}>{p}</p>)}</div>{lab && <div className="mt-9"><Tracer lab={lab} /></div>}</>}
      {step === 2 && <><p className="mt-4 text-xl font-semibold"><code>{l.rule.text}</code></p><dl className="mt-4 prose">{l.rule.terms.map(([k, v]) => <div key={k} className="flex gap-4 mt-1!"><dt className="w-16 shrink-0"><code>{k}</code></dt><dd>{v}</dd></div>)}</dl><h3 className="mt-7">Where it comes from</h3><ol className="prose list-decimal pl-5 mt-2 space-y-1">{l.rule.reason.map((x) => <li key={x}>{x}</li>)}</ol>
        <h3 className="mt-9 text-lg">Solved examples</h3><div className="rows">{l.examples.map((x, i) => <article key={x.q} className="py-6"><h4 className="font-semibold">{i + 1}. {x.q}</h4>{x.code && <div className="mt-3"><Code>{x.code}</Code></div>}<details className="mt-3"><summary className="a min-h-11 inline-flex items-center">Try it, then see the steps</summary><ol className="prose list-decimal pl-5 mt-2 space-y-1">{x.steps.map((s) => <li key={s}>{s}</li>)}</ol><p className="mt-3"><strong>Answer: {x.answer}</strong></p>{x.other && <p className="mt-2 prose"><strong>Another way:</strong> {x.other}</p>}</details></article>)}</div></>}
      {step === 3 && <><details className="mt-4 panel p-4"><summary className="font-semibold py-2">Common mistakes and exam tips</summary><dl className="prose mt-2">{l.mistakes.map(([a, b]) => <div key={a}><dt className="font-semibold">{a}</dt><dd>{b}</dd></div>)}</dl><ul className="prose list-disc pl-5 mt-5 space-y-1">{l.exam.map((x) => <li key={x}>{x}</li>)}</ul></details>
        <div className="mt-6"><Chips label="Practice or test" options={['Practice', 'Short test'] as const} value={part} set={setPart} /></div><div className="mt-3">{part === 'Practice' ? <div className="rows">{l.practice.map((q, i) => <Question key={q.id} q={q} n={i + 1} />)}</div> : <Test l={l} />}</div>
        <p className="mt-8 prose">Real GATE questions are on the official site: <a className="a" href={EXAM.papers} target="_blank" rel="noreferrer">papers from 2007 to 2026</a>. We link to them and do not copy them.</p></>}
      {step === 4 && <><ul className="reading prose list-disc pl-5 mt-4">{l.quick.map((x) => <li key={x}>{x}</li>)}</ul><h3 className="mt-9 mb-3 text-lg">Recall cards</h3><Cards ids={CARDS.filter((c) => c.lesson === l.slug).map((c) => c.id)} /><label className="block mt-9"><span className="font-semibold">Your own notes</span><textarea className="field mt-2" rows={5} maxLength={5000} value={g.notes[l.slug] ?? ''} onChange={(e) => { const v = e.target.value; change((x) => ({ notes: { ...x.notes, [l.slug]: v } })); }} /></label><p className="text-soft mt-1">Saved on this device as you type.</p>
        <div className="noprint mt-7 flex flex-wrap gap-3"><button type="button" className={`btn ${g.done[l.slug] ? '' : 'btn-main'}`} onClick={finishLesson}>{g.done[l.slug] ? '✓ Finished. Undo' : next ? 'I have finished this lesson. Go to the next' : 'I have finished this lesson'}</button><button type="button" className="btn no-preview" onClick={() => print()}>Print or save as PDF</button></div>
        <p className="mt-6">{next ? <>Next: <Link className="a" href={at(next.slug)}>{next.title}</Link></> : 'All other lessons are finished.'}</p><section className="mt-9 border-t border-line pt-5"><h3>Sources</h3><ul className="mt-1">{l.sources.map(([n, u]) => <li key={u}><a className="a inline-flex items-center min-h-11" href={u} target="_blank" rel="noreferrer">{n}</a></li>)}</ul></section></>}
    </div>
    <div className="noprint mt-9 flex justify-between gap-3">{step > 0 ? <button type="button" className="btn" onClick={() => go(step - 1)}>Back to {STEPS[step - 1]}</button> : <span />}{step < 4 && <button type="button" className={`btn ${step === 3 ? '' : 'btn-main'}`} onClick={() => go(step + 1)}>Go to {STEPS[step + 1]}</button>}</div>
    {!l.checked && <p className="mt-9 text-soft prose">Written with AI. The programs and sums were checked by computer, but no teacher has read this lesson yet.</p>}</Frame>;
}
