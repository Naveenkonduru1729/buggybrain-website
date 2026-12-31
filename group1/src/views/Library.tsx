'use client';
import { useState } from 'react';
import { Head, Save } from '@/components/ui';
import { LIBRARY } from '@/content/library';
import { isTe, t } from '@/lib/lang';
import Link from 'next/link';
import { Icon } from '@/components/icons';
import { DOCS, inReader, readHref } from '@/content/docs';
import { put, useProgress } from '@/lib/store';
const CATS = ['Indian History', 'Telangana History', 'Indian Polity', 'Geography', 'Indian Economy', 'Telangana Economy', 'Science', 'Environment', 'General Studies', 'English', 'Current Affairs', 'Previous Year Papers', 'Government Reports'];
const STATES = ['Not started', 'Reading', 'Finished'];
export function Library() {
  const p = useProgress(); const [q, setQ] = useState(''); const [cat, setCat] = useState('All categories'); const [mine, setMine] = useState(false);
  const list = LIBRARY.filter((i) => (cat === 'All categories' || i.cat === cat) && (!mine || p.items.bookmark[`book:${i.id}`]) && (i.title + i.by + i.about + i.cat).toLowerCase().includes(q.trim().toLowerCase()));
  const shelves = CATS.filter((c) => list.some((i) => i.cat === c));
  return <><Head title="Digital Library" te="డిజిటల్ గ్రంథాలయం">{t('Our own notes, and free material from government and public institutions.')}</Head>
    {!q && cat === 'All categories' && !mine && <section className="mb-9"><h2>{t('Our notes as PDF')}</h2><p className="text-soft">{t('Read them here or download them. Written with AI help, and no teacher has checked them yet.')}</p><div className="panel rows mt-3 overflow-hidden">{DOCS.filter((d) => d.kind === 'own' && !d.branch).map((d) => <Link key={d.id} href={readHref(d.id)} className="flex items-center gap-3 px-4 py-3 min-h-11 hover:bg-sunk"><Icon n="book" className="size-5 text-link" /><span className="a">{isTe() && d.te ? d.te : d.title}</span></Link>)}</div><p className="mt-3"><Link className="a inline-flex items-center min-h-11" href="/read/">{t('Open a PDF from your own device')}</Link></p></section>}
    <div className="grid gap-3 sm:grid-cols-[1fr_15rem_auto] mb-4"><input type="search" className="field" placeholder={t('Search the library')} aria-label={t('Search the library')} value={q} onChange={(e) => setQ(e.target.value)} /><select className="field" aria-label={t('Category')} value={cat} onChange={(e) => setCat(e.target.value)}>{['All categories', ...CATS].map((c) => <option key={c} value={c}>{t(c)}</option>)}</select><button type="button" className="chip justify-center min-h-11!" aria-pressed={mine} onClick={() => setMine(!mine)}>{t('My reading list')}</button></div>
    {shelves.map((c) => <section key={c} className="mt-10 first-of-type:mt-6"><h2>{t(c)}</h2><div className="rows">{list.filter((i) => i.cat === c).map((i) => <article key={i.id} className="py-5 grid gap-x-6 gap-y-2 sm:grid-cols-[1fr_13rem]"><div><h3 className="text-lg!">{inReader(i.url) ? <Link className="a" href={inReader(i.url)!}>{i.title}</Link> : <a className="a" href={i.url} target="_blank" rel="noreferrer">{i.title}</a>}</h3><p className="text-soft">{t(i.by)}</p><p className="mt-1">{t(i.about)}</p><p className="text-soft">{t(i.use)}</p></div><div className="flex sm:flex-col gap-3 items-center sm:items-stretch"><select className="field" aria-label={`Reading status for ${i.title}`} value={String(p.items.library[i.id]?.state ?? STATES[0])} onChange={(e) => put('library', i.id, { state: e.target.value })}>{STATES.map((s) => <option key={s} value={s}>{t(s)}</option>)}</select><Save kind="bookmark" id={`book:${i.id}`} label="Add to list" on="In my list" /></div></article>)}</div></section>)}
    {!list.length && <p className="panel p-5">{t(mine ? 'Your reading list is empty. Choose “Add to list” on any title.' : 'Nothing matches yet. Clear the search or choose another category.')}</p>}
    </>;
}
