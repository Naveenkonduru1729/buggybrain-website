'use client';
import Link from 'next/link';
import { useMemo } from 'react';
import { ArticleRow, Quiz, Save } from '@/components/ui';
import { Scene } from '@/components/Scene';
import { Icon } from '@/components/icons';
import { LESSONS } from '@/content/lessons';
import { WORDS } from '@/content/words';
import { PAPERS, lessonsIn } from '@/content/syllabus';
import { useArticles } from '@/lib/articles';
import { dayNumber, longDate, put, streak, useProgress, useToday, useUser } from '@/lib/store';

export function Home() {
  const today = useToday(); const p = useProgress(); const user = useUser(); const news = useArticles();
  const n = today ? dayNumber(today) : 0;
  const next = LESSONS.find((l) => !p.items.lesson[l.slug]);
  const lesson = next ?? LESSONS[n % LESSONS.length];
  const word = WORDS[(n * 11) % WORDS.length];
  const quiz = useMemo(() => { const all = LESSONS.flatMap((l) => l.mcqs); return [0, 1, 2, 3, 4].map((i) => all[(n * 5 + i * 7) % all.length]); }, [n]);
  const quizId = `quiz:${today}`; const quizDone = !!p.items.read[quizId];
  const doneLessons = Object.keys(p.items.lesson).length;
  const days = today ? streak(p.items.day, today) : 0;
  const last = p.results[0];
  const plan: [boolean, string, string, string][] = [
    [today !== null && !next, `Lesson: ${lesson.title}`, `${lesson.subject}, about ${lesson.minutes} minutes`, `/learn/${lesson.slug}/`],
    [quizDone, 'Daily quiz: 5 questions', 'Answers explained as you go', '#quiz'],
    [!!p.items.read[news[0].slug], `Update: ${news[0].title}`, longDate(news[0].date), '#updates'],
    [!!p.items.word[word.w], `Word: ${word.w}`, word.te, '#word'],
  ];
  return <>
    <div className="relative overflow-hidden -mt-6 lg:-mt-9 ml-[calc(50%-50cqw)] w-[100cqw] h-88 lg:h-96"><Scene /><div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-7 lg:pt-10">
    <h1 className="max-w-[15ch] lg:max-w-none">{user ? 'Welcome back. ' : ''}Your Group 1 plan for today</h1>
    <p className="mt-1 min-h-7">{today ? longDate(today) : ''}{days > 0 && `, day ${days} of your study streak`}</p></div></div>

    <section aria-label="Today’s study plan" className="panel relative -mt-24 lg:-mt-20 rows overflow-hidden">{plan.map(([done, title, sub, href]) => (
      <Link key={href} href={href} className="flex items-center gap-4 px-4 py-3.5 hover:bg-sunk">
        <span className={`grid place-items-center shrink-0 size-7 rounded-full border-2 ${done ? 'bg-ok border-ok text-panel' : 'border-soft'}`}>{done && <Icon n="check" className="size-4" />}<span className="sr-only">{done ? 'Done' : 'To do'}</span></span>
        <span className="min-w-0"><span className="block font-semibold">{title}</span><span className="block text-soft">{sub}</span></span></Link>))}
    </section>

    <section className="mt-14">
      <h2>The exam, paper by paper</h2>
      <p className="text-soft">Prelims shortlists you. The six Mains papers, 150 marks each, decide your rank out of 900.</p>
      <div className="mt-4 grid grid-cols-2 @lg:grid-cols-4 @5xl:grid-cols-7 gap-2.5">{PAPERS.filter((x) => x.slug !== 'general-english').map((x) => { const ls = lessonsIn(x); const d = ls.filter((s) => p.items.lesson[s]).length; return (
        <Link key={x.slug} href={`/course/${x.slug}/`} className={`relative overflow-hidden rounded-2xl p-3.5 min-h-36 flex flex-col border hover:border-soft ${x.stage === 'Prelims' ? 'border-dashed border-soft' : 'border-line bg-panel'}`}>
          <span aria-hidden="true" className="absolute inset-x-0 bottom-0 bg-water/55" style={{ height: `${ls.length ? (d / ls.length) * 100 : 0}%` }} />
          <span className="relative font-bold">{x.code}</span><span className="relative text-[.95rem] leading-snug text-soft">{x.title}</span>
          <span className="relative mt-auto pt-2 text-[.95rem]">{ls.length ? `${d} of ${ls.length} lessons` : 'Outline ready'}</span></Link>); })}</div>
      <p className="mt-3">{doneLessons > 0 ? `You have finished ${doneLessons} of ${LESSONS.length} lessons published so far.` : `${LESSONS.length} full lessons are ready, and the whole syllabus is mapped.`} <Link className="a" href="/course/">Open the course</Link></p>
    </section>

    <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
      <section id="updates"><h2 className="mb-3">Latest updates</h2><div className="rows">{news.slice(0, 3).map((a) => <ArticleRow key={a.slug} a={a} />)}</div><Link className="a" href="/daily-updates/">See all updates</Link></section>
      <div className="space-y-8">
        <section id="word" className="rounded-2xl bg-sunk p-5"><h2 className="text-base! text-soft">Word of the day</h2>
          <p className="font-read text-3xl mt-1">{word.w}</p><p className="text-soft">{word.pos}, {word.ph}</p><p lang="te" className="text-xl mt-2">{word.te}</p><p className="mt-1">{word.mean}</p><p className="text-soft mt-2">{word.ex}</p><Save kind="word" id={word.w} label="Add to my words" on="In my words" /></section>
        <section><h2>Your tests</h2>{last ? <p className="mt-1">{last.title}: <strong>{last.score} of {last.max}</strong>. <Link className="a" href="/my-performance/">See your performance</Link></p> : <p className="text-soft mt-1">You have not taken a test yet.</p>}
          <Link href="/mock-tests/take/?test=foundation-mock-1" className="btn mt-3">Take Foundation mock 1</Link><p className="text-soft mt-2">30 questions, 30 minutes</p></section>
      </div>
    </div>
    <section id="quiz" className="mt-12"><h2 className="mb-4">Daily quiz</h2>{today && <Quiz key={today} items={quiz} tag="dq" onDone={() => put('read', quizId)} />}</section>
  </>;
}
