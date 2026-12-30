'use client';
import { useState } from 'react';
import { Head, Save, Soon } from '@/components/ui';
import { LIBRARY } from '@/content/library';
import { put, useProgress } from '@/lib/store';
const CATS = ['Indian History', 'Telangana History', 'Indian Polity', 'Geography', 'Indian Economy', 'Telangana Economy', 'Science', 'Environment', 'General Studies', 'English', 'Current Affairs', 'Previous Year Papers', 'Government Reports'];
const STATES = ['Not started', 'Reading', 'Finished'];
export function Library() {
  const p = useProgress(); const [q, setQ] = useState(''); const [cat, setCat] = useState('All categories'); const [mine, setMine] = useState(false);
  const list = LIBRARY.filter((i) => (cat === 'All categories' || i.cat === cat) && (!mine || p.items.bookmark[`book:${i.id}`]) && (i.title + i.by + i.about + i.cat).toLowerCase().includes(q.trim().toLowerCase()));
  const shelves = CATS.filter((c) => list.some((i) => i.cat === c));
  return <><Head title="Digital Library" te="డిజిటల్ గ్రంథాలయం">Free material from government and public institutions. Each link opens on the publisher’s own site.</Head>
    <div className="grid gap-3 sm:grid-cols-[1fr_15rem_auto] mb-4"><input type="search" className="field" placeholder="Search the library" aria-label="Search the library" value={q} onChange={(e) => setQ(e.target.value)} /><select className="field" aria-label="Category" value={cat} onChange={(e) => setCat(e.target.value)}>{['All categories', ...CATS].map((c) => <option key={c}>{c}</option>)}</select><button type="button" className="chip justify-center min-h-11!" aria-pressed={mine} onClick={() => setMine(!mine)}>My reading list</button></div>
    {shelves.map((c) => <section key={c} className="mt-10 first-of-type:mt-6"><h2>{c}</h2><div className="rows">{list.filter((i) => i.cat === c).map((i) => <article key={i.id} className="py-5 grid gap-x-6 gap-y-2 sm:grid-cols-[1fr_13rem]"><div><h3 className="text-lg!"><a className="a" href={i.url} target="_blank" rel="noreferrer">{i.title}</a></h3><p className="text-soft">{i.by}</p><p className="mt-1">{i.about}</p><p className="text-soft">{i.use}</p></div><div className="flex sm:flex-col gap-3 items-center sm:items-stretch"><select className="field" aria-label={`Reading status for ${i.title}`} value={String(p.items.library[i.id]?.state ?? STATES[0])} onChange={(e) => put('library', i.id, { state: e.target.value })}>{STATES.map((s) => <option key={s}>{s}</option>)}</select><Save kind="bookmark" id={`book:${i.id}`} label="Add to list" on="In my list" /></div></article>)}</div></section>)}
    {!list.length && <p className="panel p-5">{mine ? 'Your reading list is empty. Choose “Add to list” on any title.' : 'Nothing matches yet. Clear the search or choose another category.'}</p>}
    <Soon title="Built-in PDF reader">Reading inside BuggyBrain, with chapters and saved pages, will open once we have files that we are licensed to host.</Soon></>;
}
