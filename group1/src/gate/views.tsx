'use client';
import { BranchLine, partsPicked } from './Branches';
import { CheckHome, setWay, wayOf } from './Check';
import { comingOf, mocksOf, myBranch, nextOf, outlineOf, shortOf, subjectTest, subjectsOf } from './course';
import { Far, Path } from './Path';
import { useCourse } from './useCourse';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState, type ReactNode } from 'react';
import { StreakCard } from '@/components/Streak';
import { Chips, TextSize } from '@/components/ui';
import { isTe } from '@/lib/lang';
import { istDate, longDate } from '@/lib/store';
import './gate.css';
import { ALL, CARDS, QUESTIONS } from './lessons';
import { EXAM, blank, isRight, keyText, score } from './mark';
import { EASY, type Easy } from './easy';
import { Code, Fields, Question, Solution } from './Question';
import { LABS } from './labs';
import { accuracy, addTest, change, markDay, recall, saved, useGate, useSaving } from './store';
import { Tracer } from './Tracer';
import type { Answer, Lesson } from './types';
const NAV = [['/gate-preparation/', 'Learn'], ['/gate-preparation/today/', 'Today'], ['/gate-preparation/practice/', 'Practise'], ['/gate-preparation/tools/', 'Tools']] as const;
const at = (slug: string) => `/gate-preparation/learn/${slug}/`;
export function Frame({ children, bare = false }: { children: ReactNode; bare?: boolean }) {
  const path = usePathname() ?? '';
  return <div className="gate" lang="en">{!bare && <nav aria-label="GATE Preparation" className="noprint flex gap-1 border-b border-line mb-7">{NAV.map(([href, label]) => { const on = href === '/gate-preparation/' ? path === href || path.startsWith('/gate-preparation/learn/') || path.startsWith('/gate-preparation/tests/') : path.startsWith(href); return <Link key={href} href={href} aria-current={on ? 'page' : undefined} className={`inline-flex items-center min-h-12 px-1 max-[22rem]:text-sm min-[22rem]:px-1.5 min-[26rem]:px-3.5 border-b-3 -mb-px ${on ? 'border-main font-semibold' : 'border-transparent text-soft hover:text-ink'}`}>{label}</Link>; })}</nav>}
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
  const done = lessons.filter((l) => g.done[l.slug]).length; const all = done >= lessons.length; const acc = accuracy(g); const fresh = !done && !g.tries.length && !g.last;
  return <Frame><BranchLine /><header><h1>{fresh ? 'Start GATE from zero' : all ? 'You have finished every lesson here' : 'Your next step'}</h1><p className="text-soft mt-2 prose">{fresh ? b.code === 'CS' ? 'You do not need to know any programming. Begin with one idea and one small program.' : 'Begin with the first lesson. One idea at a time is enough.' : all ? 'Now practise: answer the question below, and take the mock tests on your path.' : 'Open your path and choose a stop. Nothing is lost when you stop.'}</p></header>
    <p className="mt-6"><Link className="btn btn-main" href="/gate-preparation/">Open my path</Link></p>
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
  const g = useGate(); const { b, lessons, subjects } = useCourse(); const coming = comingOf(b, partsPicked(g, b)); const done = lessons.filter((l) => g.done[l.slug]).length; const next = lessons.find((l) => !g.done[l.slug]);
  return <Frame><BranchLine /><header><h1>{shortOf(b.code)} course</h1></header>
    <div className="mt-5"><Far done={done} all={lessons.length} /></div>
    <StreakCard className="mt-6 max-w-xl" />
    {!next && <p role="status" className="mt-6 text-lg font-semibold text-ok">{coming.length ? 'You have finished all lessons that are ready.' : 'You have finished the whole path.'} Take the mock tests again to stay sharp.</p>}
    {next && !subjects[0].topics.some((t) => t.lesson === next.slug) && <p className="mt-5"><a className="a inline-flex items-center min-h-11" href="#here">Go to where I am</a></p>}
    <Path subjects={subjects} done={g.done} next={next?.slug ?? null} testOf={(s) => subjectTest(b.code, s)} full={mocksOf(b.code)} coming={coming} /><p className="text-soft mt-5 prose">You can open any stop at any time.</p>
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
export function Test({ l }: { l: Lesson }) {
  const [a, setA] = useState<Record<string, Answer>>({}); const [end, setEnd] = useState(false); const [sure, setSure] = useState(false); const [run, setRun] = useState(0); const max = l.test.reduce((n, q) => n + q.marks, 0); const got = l.test.reduce((n, q) => n + score(q, a[q.id]), 0); const left = l.test.filter((q) => blank(a[q.id])).length;
  const finish = () => { setEnd(true); setSure(false); addTest(l.slug, got, max); };
  return <div><p className="prose">{l.test.length} questions, {max} marks, no hints. Marked the GATE way: a wrong choose-one answer loses a third of its marks. Nothing else loses marks.</p>
    <div key={run} className="rows">{l.test.map((q, i) => <div key={q.id} className="py-6"><p className="text-soft"><strong className="text-ink">Question {i + 1}.</strong> {q.kind === 'MCQ' ? 'Choose one' : q.kind === 'MSQ' ? 'Choose every right answer' : 'Type a number'}, {q.marks} {q.marks === 1 ? 'mark' : 'marks'}</p><p className="mt-1 text-lg prose">{q.stem}</p>{q.code && <div className="mt-3"><Code>{q.code}</Code></div>}<div className="mt-4"><Fields q={q} value={a[q.id]} set={(x) => setA((o) => ({ ...o, [q.id]: x }))} locked={end} /></div>
      {end && <><p className={`mt-3 font-semibold ${isRight(q, a[q.id]) ? 'text-ok' : 'text-bad'}`}>{blank(a[q.id]) ? 'Not answered: 0' : isRight(q, a[q.id]) ? `✓ Right: +${q.marks}` : `✗ Wrong: ${score(q, a[q.id]) === 0 ? '0' : score(q, a[q.id]).toFixed(2)}`}. The answer is {keyText(q)}.</p><div className="mt-3"><Solution q={q} /></div></>}</div>)}</div>
    {end ? <div role="status" className="panel p-5"><p className="text-2xl font-semibold tabular-nums">{Number(got.toFixed(2))} of {max} marks</p><p className="text-soft mt-1">This is a lesson test. It is not a GATE score.</p><button type="button" className="btn mt-4" onClick={() => { setA({}); setEnd(false); setRun(run + 1); }}>Take it again</button></div>
      : sure ? <div role="alertdialog" aria-label="Finish the test" className="panel p-5"><p>{left ? `${left} ${left === 1 ? 'question is' : 'questions are'} not answered. ` : ''}Finish now?</p><div className="mt-4 flex flex-wrap gap-3"><button type="button" className="btn btn-main" onClick={finish}>Finish and see marks</button><button type="button" className="btn" onClick={() => setSure(false)}>Go back</button></div></div> : <button type="button" className="btn btn-main" onClick={() => setSure(true)}>Finish the test</button>}</div>;
}
/** The lesson that was finished a moment ago. The next lesson reads it once and shows how far the student is. */
const JUST = 'bb.justdone'; const setJust = (x: string) => { try { sessionStorage.setItem(JUST, x); } catch { /* private window */ } }; const takeJust = () => { try { const x = sessionStorage.getItem(JUST); sessionStorage.removeItem(JUST); return x ?? ''; } catch { return ''; } };
function Arrived({ from, code }: { from: string; code: string }) {
  const g = useGate(); const list = outlineOf(code); const n = list.filter((x) => g.done[x.slug]).length; const old = ALL.find((x) => x.slug === from)!; const [gone, setGone] = useState(false); if (gone) return null;
  return <section role="status" className="noprint panel p-4 mb-7"><p className="font-semibold text-ok">✓ Finished: {old.title}</p><div className="mt-3"><Far done={n} all={list.length} /></div><p className="mt-2 flex flex-wrap gap-x-6"><Link className="a inline-flex items-center min-h-11" href="/gate-preparation/learn/">See my path</Link><button type="button" className="a min-h-11" onClick={() => { change((x) => { const d = { ...x.done }; delete d[from]; return { done: d }; }); setGone(true); }}>Undo</button></p></section>;
}
/** The same topic in the easiest words, before the exam notes. */
function EasyGuide({ e }: { e: Easy }) {
  return <><section id="easy"><p className="text-soft">New to this? Start here.</p><h2>The easy guide</h2>
    {e.parts.map((x, i) => <div key={x.h}><h3>{i + 1}. {x.h}</h3><div className="reading prose">{x.p.map((t) => <p key={t}>{t}</p>)}</div>{x.pic && <pre className="mt-4 leading-snug! text-[.8rem]! sm:text-base!" tabIndex={0} aria-label={`Picture: ${x.h}`}>{x.pic.replace(/^ {3}/gm, '')}</pre>}{x.code && <div className="mt-4"><Code>{x.code}</Code></div>}{x.out !== undefined && <div className="mt-3"><p className="text-soft">The screen shows</p><pre tabIndex={0} aria-label="What the screen shows">{x.out.trimEnd()}</pre></div>}</div>)}
    <h3>New words</h3><dl className="reading prose">{e.words.map(([w, m]) => <div key={w}><dt className="inline font-semibold">{w}</dt><dd className="inline">: {m}</dd></div>)}</dl>
    <h3>Did you understand?</h3><p className="reading prose">Say your answer first. Then open it.</p><div className="mt-3">{e.ask.map(([q, a]) => <details key={q} className="border-b border-line py-1"><summary className="cursor-pointer py-2.5 text-lg">{q}</summary><p className="reading prose pb-3">{a}</p></details>)}</div></section>
    <section><h2>Now the GATE part</h2><p className="reading prose">You know the idea now. The next part says the same things in the words of the exam, and adds the details that GATE asks for. If something is hard, go back to <a className="a" href="#easy">the easy guide</a>.</p></section></>;
}
export const LessonView = ({ slug }: { slug: string }) => <LessonPage key={slug} slug={slug} />;
/** One long page to read from top to bottom: explanation, rule, examples, notes, exercises. */
function LessonPage({ slug }: { slug: string }) {
  const router = useRouter(); const [from, setFrom] = useState(''); useEffect(() => { const x = takeJust(); if (x && x !== slug && ALL.some((k) => k.slug === x)) { setFrom(x); scrollTo(0, 0); } }, [slug]);
  const l = ALL.find((x) => x.slug === slug)!; const g = useGate(); const code = myBranch(g).code; const mine = outlineOf(code).some((x) => x.slug === slug); const [pick, setPick] = useState<number | null>(null);
  useEffect(() => { change(() => ({ last: slug })); }, [slug]);
  const kept = g.saved.includes(l.slug); const nx = nextOf(code, slug, g.done); const lab = LABS[l.slug]; const done = !!g.done[slug];
  const home = mine ? code : ['CS', 'DA', 'EC', 'EE', 'IN', 'ME', 'CE'].find((c) => outlineOf(c).some((x) => x.slug === slug)) ?? 'CS'; const road = outlineOf(home); const at0 = road.findIndex((x) => x.slug === slug); const before = road[at0 - 1]; const after = road[at0 + 1];
  const group = subjectsOf(home).find((s) => s.topics.some((t) => t.lesson === slug));
  const finishLesson = () => { if (done) return change((x) => { const d = { ...x.done }; delete d[slug]; return { done: d }; }); markDay(); change((x) => ({ done: { ...x.done, [slug]: istDate() } })); if (nx) { setJust(slug); router.push(at(nx)); } else router.push('/gate-preparation/learn/'); };
  const turn = (label: string) => <nav aria-label={label} className="noprint flex justify-between gap-3">{before ? <Link className="btn btn-main" href={at(before.slug)}><span aria-hidden="true">❮ </span>Previous<span className="sr-only">: {before.title}</span></Link> : <Link className="btn btn-main" href="/gate-preparation/"><span aria-hidden="true">❮ </span>My path</Link>}{after && <Link className="btn btn-main" href={at(after.slug)}>Next<span className="sr-only">: {after.title}</span><span aria-hidden="true"> ❯</span></Link>}</nav>;
  return <Frame>{from && <Arrived from={from} code={mine ? code : 'CS'} />}<div className="xl:grid xl:grid-cols-[minmax(0,1fr)_14rem] xl:gap-10"><article className="lesson min-w-0">
    <header><Link className="a" href="/gate-preparation/learn/">{l.subject}</Link><h1 className="mt-2">{l.title}</h1><p className="text-soft mt-2">About {l.minutes} minutes. {l.level}.</p><div className="noprint mt-4 flex flex-wrap items-center gap-3"><TextSize /><button type="button" className="btn" aria-pressed={kept} onClick={() => change((x) => ({ saved: kept ? x.saved.filter((s) => s !== l.slug) : [...x.saved, l.slug] }))}>{kept ? 'Saved' : 'Save'}</button></div></header>
    <div className="mt-5">{turn('Lessons')}</div>
    {EASY[slug] && <EasyGuide e={EASY[slug]} />}
    <section><h2>Why we need this</h2><div className="reading prose"><p>{l.need}</p><p>{l.used}</p></div><h3>After this lesson you can</h3><ul className="reading prose list-disc pl-5">{l.goals.map((x) => <li key={x}>{x}</li>)}</ul><div className="note"><p><strong>Know first:</strong> {l.before}</p></div></section>
    <section><h2>{l.names[0]}</h2><div className="reading prose"><p>{l.likeness}</p>{l.explain.Beginner.map((p) => <p key={p}>{p}</p>)}</div><h3>More detail</h3><div className="reading prose">{l.explain.Standard.map((p) => <p key={p}>{p}</p>)}</div><h3>For the exam</h3><div className="reading prose">{l.explain.Advanced.map((p) => <p key={p}>{p}</p>)}</div></section>
    {lab && <section><h2>Try it yourself</h2><div className="mt-4"><Tracer lab={lab} /></div></section>}
    <section><h2>{l.names[1]}</h2><div className="example"><p className="text-lg font-semibold">Rule</p><p className="code text-lg"><code>{l.rule.text}</code></p></div>
      {l.rule.terms.length > 0 && <div className="overflow-x-auto"><table className="table mt-5"><thead><tr><th scope="col">Sign</th><th scope="col">Meaning</th></tr></thead><tbody>{l.rule.terms.map(([k, v]) => <tr key={k}><td><code>{k}</code></td><td>{v}</td></tr>)}</tbody></table></div>}
      <h3>Where it comes from</h3><ol className="reading prose list-decimal pl-5">{l.rule.reason.map((x) => <li key={x}>{x}</li>)}</ol></section>
    <section><h2>Examples</h2>{l.examples.map((x, i) => <div key={x.q} className="example"><h3>Example {i + 1}</h3><p className="reading prose">{x.q}</p>{x.code && <Code>{x.code}</Code>}<ol className="reading prose list-decimal pl-5">{x.steps.map((s) => <li key={s}>{s}</li>)}</ol><p className="reading"><strong>Answer: {x.answer}</strong></p>{x.other && <p className="reading prose"><strong>Another way:</strong> {x.other}</p>}</div>)}</section>
    <section><h2>Common mistakes</h2><ul className="reading prose list-disc pl-5">{l.mistakes.map(([a, b]) => <li key={a}><strong>{a}</strong> {b}</li>)}</ul><div className="note"><p><strong>Exam tips</strong></p><ul className="list-disc pl-5 mt-1 space-y-1">{l.exam.map((x) => <li key={x}>{x}</li>)}</ul></div></section>
    <section><h2>Remember</h2><ul className="reading prose list-disc pl-5">{l.quick.map((x) => <li key={x}>{x}</li>)}</ul></section>
    <section><h2>Quick question</h2><p className="reading prose">{l.wonder.ask}</p>{l.wonder.code && <div className="mt-3"><Code>{l.wonder.code}</Code></div>}<div className="mt-4 flex flex-wrap gap-3" role="group" aria-label="Your answer">{l.wonder.o.map((o, i) => <button key={o} type="button" className={`btn min-w-20 ${pick === i ? 'btn-main' : ''}`} aria-pressed={pick === i} onClick={() => setPick(i)}>{o}</button>)}</div>
      {pick !== null && <p role="status" className="mt-4 rounded-xl bg-sunk px-4 py-3 prose"><strong>{pick === l.wonder.a ? 'Yes.' : 'Good try, but no.'}</strong> {l.wonder.reply}</p>}</section>
    <section><h2>Exercises</h2><div className="rows">{l.practice.map((q, i) => <Question key={q.id} q={q} n={i + 1} />)}</div></section>
    <section className="noprint"><h2>Recall cards</h2><div className="mt-4"><Cards ids={CARDS.filter((c) => c.lesson === l.slug).map((c) => c.id)} /></div><label className="block mt-8"><span className="font-semibold">Your own notes</span><textarea className="field mt-2" rows={4} maxLength={5000} value={g.notes[l.slug] ?? ''} onChange={(e) => { const v = e.target.value; change((x) => ({ notes: { ...x.notes, [l.slug]: v } })); }} /></label><p className="text-soft mt-1">Saved on this device as you type.</p></section>
    <section><div className="noprint flex flex-wrap gap-3"><button type="button" className={`btn ${done ? '' : 'btn-main'}`} onClick={finishLesson}>{done ? '✓ Finished. Undo' : nx ? 'I have finished this lesson. Go to the next' : 'I have finished this lesson'}</button><button type="button" className="btn no-preview" onClick={() => print()}>Print or save as PDF</button></div><div className="mt-6">{turn('More lessons')}</div>
      <h3>Sources</h3><ul className="mt-1">{l.sources.map(([n, u]) => <li key={u}><a className="a inline-flex items-center min-h-11" href={u} target="_blank" rel="noreferrer">{n}</a></li>)}</ul><p className="prose">Real GATE questions are on the official site: <a className="a" href={EXAM.papers} target="_blank" rel="noreferrer">papers from 2007 to 2026</a>. We link to them and do not copy them.</p>{!l.checked && <p className="mt-6 text-soft prose">Written with AI. The programs and sums were checked by computer, but no teacher has read this lesson yet.</p>}</section>
    </article>
    {group && <aside className="noprint hidden xl:block"><nav aria-label={`Lessons in ${group.title}`} className="sticky top-24 max-h-[calc(100dvh-7rem)] overflow-y-auto"><p className="font-semibold px-3 pb-2">{group.title}</p><ul>{group.topics.filter((t) => t.lesson).map((t) => <li key={t.lesson}><Link href={at(t.lesson!)} aria-current={t.lesson === slug ? 'page' : undefined} className={`flex items-center justify-between gap-2 min-h-11 rounded-lg px-3 leading-tight ${t.lesson === slug ? 'bg-main text-onmain font-semibold' : 'hover:bg-sunk'}`}>{t.title}{g.done[t.lesson!] && <span aria-label="finished">✓</span>}</Link></li>)}</ul></nav></aside>}</div></Frame>;
}
