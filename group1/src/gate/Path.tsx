'use client';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import type { Subject } from './syllabus';
/* The road map as a path with stops. Finished stops are filled, the next one is marked, and nothing is locked. */
const H = 76, SWAY = [0, 26, 40, 26]; const x = (i: number) => 24 + SWAY[i % 4];
export function Path({ subjects, done, next, open }: { subjects: Subject[]; done: Record<string, string>; next: string | null; open?: string }) {
  const here = useRef<HTMLLIElement>(null); const size = (s: Subject) => s.topics.filter((t) => t.lesson).length;
  useEffect(() => { if (open) here.current?.scrollIntoView({ block: 'center' }); }, [open]);
  return <ol className="mt-8">{subjects.map((s, si) => { const own = s.topics.filter((t) => t.lesson); const n = own.filter((t) => done[t.lesson!]).length; const current = own.some((t) => t.lesson === next); const start = subjects.slice(0, si).reduce((m, y) => m + size(y), 0);
    return <li key={s.slug}><details open={current || (!next && s === subjects[0])} className="border-b border-line"><summary className="py-3.5 min-h-14"><span className="text-lg font-semibold">{s.title}</span><span className={`block ${n === own.length ? 'text-ok font-semibold' : 'text-soft'}`}>{n === own.length ? `\u2713 All ${own.length} finished` : n ? `${n} finished, ${own.length - n} left` : `${own.length} ${own.length === 1 ? 'lesson' : 'lessons'}`}</span></summary>
      <p className="text-soft pb-2 prose">Know first: {s.needs}</p><ol className="pb-5">{own.map((t, i) => { const ok = !!done[t.lesson!]; const now = t.lesson === next; const last = i === own.length - 1; const a = x(i), b = x(i + 1);
        return <li key={t.lesson} ref={now ? here : undefined} className="relative flex items-center" style={{ minHeight: H }}>
          {!last && <svg aria-hidden="true" className="absolute left-0 top-1/2 w-20 h-full overflow-visible" viewBox={`0 0 80 ${H}`} preserveAspectRatio="none"><path d={`M${a} 0 C${a} ${H / 2} ${b} ${H / 2} ${b} ${H}`} fill="none" strokeWidth="5" strokeLinecap="round" className={ok ? 'path-on' : 'path-off'} /></svg>}
          <Link href={`/gate-preparation/learn/${t.lesson}/`} aria-current={now ? 'step' : undefined} className="relative flex items-center gap-3 min-h-14 w-full" style={{ paddingLeft: a - 22 }}><span aria-hidden="true" className={`stop ${ok ? 'on' : now ? 'now' : ''}`}>{ok ? '\u2713' : start + i + 1}</span><span className="leading-snug"><span className={now ? 'font-semibold' : ok ? 'text-soft' : ''}>{t.title}</span>{now ? <span className="block text-link font-semibold">You are here</span> : ok && <span className="sr-only">, finished</span>}</span></Link></li>; })}</ol></details></li>; })}</ol>;
}
/** How far the student is: finished, left, and a bar. */
export function Far({ done, all }: { done: number; all: number }) {
  return <div className="max-w-md"><p className="flex justify-between gap-4 tabular-nums"><strong>{done} finished</strong><span>{all - done} left of {all}</span></p><div className="h-2.5 mt-1.5 rounded-full bg-sunk overflow-hidden" role="img" aria-label={`${done} of ${all} lessons finished`}><div className="h-full rounded-full bg-ok" style={{ width: `${(100 * done) / all}%` }} /></div></div>;
}
