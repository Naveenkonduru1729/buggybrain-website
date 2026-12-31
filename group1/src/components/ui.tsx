'use client';
import Link from 'next/link';
import { useState, type ReactNode } from 'react';
import { clock, drop, istDate, longDate, put, toggle, useProgress, type Kind } from '@/lib/store';
import { articleHref } from '@/lib/articles';
import type { Article } from '@/content/news';
import type { Mcq } from '@/content/lessons';
import { isTe, t } from '@/lib/lang';
import { Icon } from './icons';

export const Head = ({ title, te, children }: { title: string; te?: string; children?: ReactNode }) => <header className="mb-8"><h1>{isTe() && te ? te : t(title)}</h1>{children && <div className="text-soft mt-2 max-w-[65ch]">{children}</div>}</header>;
const step = (by: number) => { const el = document.documentElement; const n = String(Math.min(4, Math.max(0, Number(el.dataset.read ?? 1) + by))); el.dataset.read = n; try { localStorage.setItem('bb.read', n); } catch { /* ignore */ } };
export const TextSize = () => <div role="group" aria-label={t('Text size')} className="noprint flex w-fit rounded-full border border-line bg-panel"><button type="button" aria-label={t('Smaller text')} onClick={() => step(-1)} className="size-11 text-base">A</button><button type="button" aria-label={t('Larger text')} onClick={() => step(1)} className="size-11 text-2xl leading-none">A</button></div>;
export const ReadBar = () => <div className="readbar noprint" aria-hidden="true" />;
export const Soon = ({ title, children }: { title: string; children: ReactNode }) => <section className="border border-dashed border-soft/60 rounded-2xl p-4 mt-8"><h2>{t(title)} <span className="ml-1 text-base font-medium text-soft">{t('Coming soon')}</span></h2><p className="text-soft mt-1 max-w-[65ch]">{children}</p></section>;
/** Shown only in Telugu, where the text below has no Telugu version yet. */
export const EnglishOnly = ({ what }: { what: string }) => isTe() ? <p className="text-soft text-[.95rem]">{t(what)}</p> : null;
export const Report = ({ about }: { about: string }) => <Link className="a inline-flex items-center min-h-11 noprint" href={`/feedback/?about=${encodeURIComponent(about.slice(0, 280))}`}>{t('Report a mistake')}</Link>;
export const Err = ({ children }: { children: ReactNode }) => <p role="alert" className="rounded-lg bg-badbg text-bad px-4 py-3">{children}</p>;
export function Save({ kind, id, label = 'Save', on = 'Saved' }: { kind: Kind; id: string; label?: string; on?: string }) {
  const has = !!useProgress().items[kind][id];
  return <button type="button" aria-pressed={has} onClick={() => toggle(kind, id)} className="inline-flex items-center gap-1.5 min-h-11 text-soft hover:text-ink"><Icon n="mark" fill={has} />{t(has ? on : label)}</button>;
}
export function Chips<T extends string>({ options, value, set, label }: { options: readonly T[]; value: T; set: (v: T) => void; label: string }) {
  return <div role="group" aria-label={t(label)} className="flex gap-2 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap">{options.map((o) => <button key={o} type="button" className="chip" aria-pressed={o === value} onClick={() => set(o)}>{t(o)}</button>)}</div>;
}
export function ArticleRow({ a }: { a: Article }) {
  const read = !!useProgress().items.read[a.slug];
  return <article className="py-4 first:pt-0">
    <h3 className="text-lg"><Link href={articleHref(a.slug)} className="hover:underline underline-offset-4">{!read && <span className="inline-block size-2 rounded-full bg-tangedu mr-2 align-middle"><span className="sr-only">Unread: </span></span>}{t(a.title)}</Link></h3>
    <p className="text-soft mt-0.5">{t(a.summary)}</p>
    <div className="flex flex-wrap items-center gap-x-5 text-[.95rem] text-soft"><time dateTime={a.date}>{longDate(a.date)}</time>{a.at && <time dateTime={a.at}>{t('Added {d}, {h}', { d: longDate(istDate(new Date(a.at))), h: clock(a.at) })}</time>}<span>{t(a.category)}</span><a className="a inline-flex items-center min-h-11" href={a.source.url} target="_blank" rel="noreferrer">{a.source.name}{a.official ? t(' (official)') : ''}</a>
      <button type="button" className="min-h-11 hover:text-ink" onClick={() => read ? drop('read', a.slug) : put('read', a.slug)}>{t(read ? 'Mark unread' : 'Mark read')}</button><Save kind="bookmark" id={`news:${a.slug}`} /></div>
  </article>;
}
export function Quiz({ items, onDone, tag = 'q' }: { items: Mcq[]; onDone?: (right: number) => void; tag?: string }) {
  const [picked, setPicked] = useState<Record<number, number>>({});
  const right = items.filter((m, i) => picked[i] === m.a).length;
  const done = Object.keys(picked).length === items.length;
  const pick = (i: number, o: number) => { if (i in picked) return; const next = { ...picked, [i]: o }; setPicked(next); if (Object.keys(next).length === items.length) onDone?.(items.filter((m, k) => next[k] === m.a).length); };
  return <div className="space-y-7"><EnglishOnly what="Questions are in English for now." />{items.map((m, i) => <fieldset key={m.q}>
    <legend className="font-semibold mb-2">{i + 1}. {m.q}</legend>
    <div className="grid gap-2 sm:grid-cols-2">{m.o.map((o, k) => { const shown = i in picked; const good = shown && k === m.a; const bad = shown && picked[i] === k && k !== m.a;
      return <button key={o} type="button" id={`${tag}-${i}-${k}`} disabled={shown && !good && !bad} aria-pressed={picked[i] === k} onClick={() => pick(i, k)} className={`text-left rounded-xl border px-3.5 py-2.5 min-h-11 flex gap-2.5 ${good ? 'bg-okbg border-ok text-ok font-semibold' : bad ? 'bg-badbg border-bad text-bad' : 'border-line hover:border-soft bg-panel'}`}><span aria-hidden="true">{'ABCD'[k]}</span><span>{o}{good && <span className="sr-only"> (correct answer)</span>}{bad && <span className="sr-only"> (your answer, incorrect)</span>}</span></button>; })}</div>
    {i in picked && <p className="mt-2 text-soft" role="status"><strong className="text-ink">{picked[i] === m.a ? t('Correct.') : t('Not quite. The answer is {x}.', { x: m.o[m.a] })}</strong> {m.why}</p>}
  </fieldset>)}{done && <p className="font-semibold" role="status">{t('You got {a} of {b}.', { a: right, b: items.length })} <button type="button" className="a font-normal min-h-11" onClick={() => setPicked({})}>{t('Try again')}</button></p>}</div>;
}
export function PasswordField({ id, label, hint, isNew = false, value, set }: { id: string; label: string; hint?: string; isNew?: boolean; value: string; set: (v: string) => void }) {
  const [show, setShow] = useState(false);
  return <div><label htmlFor={id}>{label}</label>
    <div className="relative mt-1"><input id={id} className="field pr-13!" type={show ? 'text' : 'password'} required minLength={isNew ? 8 : undefined} autoComplete={isNew ? 'new-password' : 'current-password'} autoCapitalize="none" autoCorrect="off" spellCheck={false} aria-describedby={hint ? `${id}-hint` : undefined} value={value} onChange={(e) => set(e.target.value)} />
      <button type="button" onClick={() => setShow(!show)} aria-pressed={show} aria-controls={id} aria-label={t(show ? 'Hide password' : 'Show password')} title={t(show ? 'Hide password' : 'Show password')} className="absolute right-0 inset-y-0 grid place-items-center w-12 text-soft hover:text-ink"><Icon n={show ? 'eyeOff' : 'eye'} /></button></div>
    {hint && <span id={`${id}-hint`} className="text-soft text-[.95rem]">{hint}</span>}</div>;
}
