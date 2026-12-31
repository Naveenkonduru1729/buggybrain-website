'use client';
import Link from 'next/link';
import { useState, type ReactNode } from 'react';
import { Head, Quiz, ReadBar, Report, Save, TextSize } from '@/components/ui';
import { Icon } from '@/components/icons';
import { LESSONS, lessonBySlug } from '@/content/lessons';
import { PAPERS, lessonsIn, paperBySlug, unitCount } from '@/content/syllabus';
import { DailyLine } from '@/components/Daily';
import { readHref } from '@/content/docs';
import { isTe, nameOf, t } from '@/lib/lang';
import { drop, istDate, put, useProgress } from '@/lib/store';

const Source = () => <p className="text-soft mt-8 text-[.95rem]">{t('Outline paraphrased from Annexure-II of the notification. Checked on 30 December 2026.')} <Link className="a" href={readHref('notification')}>{t('Notification 02/2024')}</Link></p>;
export function Course() {
  const p = useProgress(); const subjects = [...new Set(LESSONS.map((l) => l.subject))];
  return <><Head title="Telangana Group 1 course" te="తెలంగాణ గ్రూప్ 1 కోర్సు">{t('Every unit of the official syllabus has a lesson. There are {n} lessons in all.', { n: LESSONS.length })}</Head>
    <DailyLine />
    <h2 className="mt-9 mb-2">{t('By paper')}</h2>
    <div className="panel rows overflow-hidden">{PAPERS.map((x) => <Link key={x.slug} href={`/course/${x.slug}/`} className="grid sm:grid-cols-[6rem_1fr_auto] gap-x-4 px-4 py-3.5 hover:bg-sunk"><span className="font-bold">{t(x.code)}</span><span><span className="font-semibold">{nameOf(x)}</span></span><span className="text-soft">{t(lessonsIn(x).length === 1 ? '{u} units, {l} lesson' : '{u} units, {l} lessons', { u: unitCount(x), l: lessonsIn(x).length })}</span></Link>)}</div>
    <Link href="/course/answer-practice/" className="panel block px-4 py-3.5 mt-6 hover:bg-sunk"><span className="a font-semibold">{t('Mains answer practice')}</span><span className="block text-soft">{t('Write an answer against the clock. Then compare it with the points a good answer can cover.')}</span></Link>
    <h2 className="mt-10 mb-2">{t('By subject')}</h2>
    <div className="grid gap-x-10 gap-y-6 sm:grid-cols-2">{subjects.map((s) => <section key={s}><h3>{t(s)}</h3><ul>{LESSONS.filter((l) => l.subject === s).map((l) => <li key={l.slug}><Link className="flex items-center gap-2 min-h-11" href={`/learn/${l.slug}/`}><Icon n={p.items.lesson[l.slug] ? 'check' : 'book'} className={`size-5 ${p.items.lesson[l.slug] ? 'text-ok' : 'text-soft'}`} /><span className="a">{nameOf(l)}</span></Link></li>)}</ul></section>)}</div>
    <Source /></>;
}
export function PaperView({ slug }: { slug: string }) {
  const x = paperBySlug(slug)!; const p = useProgress();
  return <><Link className="a" href="/course/">{t('All papers')}</Link><div className="h-3" /><Head title={`${t(x.code)}: ${nameOf(x)}`}>{t(x.note)}</Head>
    <p className="mb-7 flex flex-wrap gap-3"><Link className="btn" href={readHref(`notes-${x.slug}`)}>{t('Revision notes (PDF)')}</Link></p>
    {x.sections.map((s) => <section key={s.title} className="mb-8"><h2 className="mb-2">{t(s.title)}</h2><ol className="panel rows">{s.units.map((un, i) => <li key={un.title} className="px-4 py-3 flex gap-3"><span className="text-soft w-6">{i + 1}</span><div><p>{t(un.title)}</p>{un.lessons?.length ? <ul className="flex flex-wrap gap-x-5">{un.lessons.map((l) => <li key={l}><Link className="a inline-flex items-center gap-1.5 min-h-11 font-semibold" href={`/learn/${l}/`}>{p.items.lesson[l] && <Icon n="check" className="size-4 text-ok" />}{nameOf(lessonBySlug(l)!)}</Link></li>)}</ul> : slug === 'general-english' ? <Link className="a inline-flex min-h-11 items-center" href="/learn-english/">{t('Practise in Learn English')}</Link> : <p className="text-soft text-[.95rem]">{t('Lesson coming soon')}</p>}</div></li>)}</ol></section>)}
    <Source /></>;
}
const List = ({ items }: { items: string[] }) => <ul className="list-disc pl-5 space-y-1 marker:text-soft">{items.map((i) => <li key={i}>{i}</li>)}</ul>;
export function LessonView({ slug }: { slug: string }) {
  const l = lessonBySlug(slug)!; const p = useProgress(); const [te, setTe] = useState(isTe());
  const paper = paperBySlug(l.paper)!; const i = LESSONS.indexOf(l); const next = LESSONS[(i + 1) % LESSONS.length]; const done = !!p.items.lesson[slug];
  const parts: [string, ReactNode][] = [
    ['What you will learn', <List key="a" items={l.objectives} />], ['In simple words', <p key="b">{l.simple}</p>], ['In detail', <div key="c" className="space-y-[1em]">{l.detail.map((d) => <p key={d}>{d}</p>)}</div>],
    ['Background', <p key="d">{l.background}</p>], ['Important facts', <List key="e" items={l.facts} />], ['Examples', <List key="f" items={l.examples} />], ['Telangana connection', <p key="g">{l.telangana}</p>], ['In the exam', <p key="h">{l.exam}</p>],
    ...(l.dates.length ? [['Dates to remember', <dl key="i" className="grid grid-cols-[minmax(7rem,auto)_1fr] gap-x-4 gap-y-1.5">{l.dates.map(([d, e]) => <div key={d + e} className="contents"><dt className="font-semibold">{d}</dt><dd>{e}</dd></div>)}</dl>] as [string, ReactNode]] : []),
    ['Quick revision', <div key="j" className="rounded-2xl bg-sunk p-5"><List items={l.revision} /></div>],
    ['Keywords', <dl key="k" className="space-y-1.5">{l.keywords.map(([k, v]) => <div key={k}><dt className="inline font-semibold">{k}: </dt><dd className="inline">{v}</dd></div>)}</dl>],
  ];
  return <article className="max-w-[43rem] mx-auto"><ReadBar /><Link className="a" href={`/course/${paper.slug}/`}>{t(paper.code)}: {nameOf(paper)}</Link><div className="h-3" />
    <Head title={l.title} te={l.te}>{t(l.subject)}, {t('about {n} minutes', { n: l.minutes })}</Head>
    <div className="noprint flex flex-wrap items-center gap-x-5 gap-y-2 mb-8">{isTe() && <div role="group" aria-label="Language" className="flex gap-2"><button type="button" className="chip" lang="te" aria-pressed={te} onClick={() => setTe(true)}>తెలుగు సారాంశం</button><button type="button" className="chip" aria-pressed={!te} onClick={() => setTe(false)}>పూర్తి పాఠం (ఇంగ్లీష్)</button></div>}<TextSize /><Save kind="bookmark" id={`lesson:${slug}`} /></div>
    {te ? <section lang="te" className="reading"><p>{l.teSummary}</p><p className="font-sans text-soft mt-4 text-[.95rem]">{t('This is a short Telugu summary and has not yet been checked by a Telugu editor. The full lesson is in English.')}</p></section>
      : <div className="reading space-y-[2.2em]">{parts.map(([t, body]) => <section key={t}><h2 className="mb-2">{t}</h2>{body}</section>)}</div>}
    <section className="mt-10"><h2 className="mb-4">{t('Practice questions')}</h2><Quiz items={l.mcqs} tag="lq" /></section>
    <section className="mt-10"><h2 className="mb-2">{t('Sources')}</h2><List items={l.refs} /><p className="text-soft mt-2 text-[.95rem]">{t('Written with AI help and awaiting review by a subject expert. If you find an error, trust the source.')}</p><Report about={`Lesson: ${l.title}`} /></section>
    <div className="noprint mt-8 flex flex-wrap gap-3"><button type="button" className={`btn ${done ? '' : 'btn-main'}`} onClick={() => done ? drop('lesson', slug) : put('lesson', slug, { d: istDate() })}>{t(done ? 'Finished. Mark as not finished' : 'Mark lesson as finished')}</button><Link className="btn" href={`/learn/${next.slug}/`}>{t('Next')}: {nameOf(next)}</Link></div>
  </article>;
}
