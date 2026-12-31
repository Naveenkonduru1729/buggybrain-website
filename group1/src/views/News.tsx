'use client';
import { Waiting } from '@/components/Facts';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArticleRow, Chips, EnglishOnly, Err, Head, Quiz, ReadBar, Report, Save, TextSize } from '@/components/ui';
import { CATEGORIES, type Article } from '@/content/news';
import { lessonBySlug } from '@/content/lessons';
import { useArticles } from '@/lib/articles';
import { Headlines } from '@/components/Headlines';
import { isTe, nameOf, t } from '@/lib/lang';
import { addDays, clock, istDate, longDate, put, useProgress, useToday } from '@/lib/store';

const monthName = (m: string) => new Date(m + '-01T00:00:00Z').toLocaleDateString(isTe() ? 'te-IN' : 'en-IN', { month: 'long', year: 'numeric', timeZone: 'UTC' });
const shift = (m: string, n: number) => { const [y, k] = m.split('-').map(Number); return new Date(Date.UTC(y, k - 1 + n, 1)).toISOString().slice(0, 7); };
function Calendar({ dates, day, set }: { dates: Set<string>; day: string; set: (d: string) => void }) {
  const today = useToday(); const [m, setM] = useState('2026-12'); useEffect(() => { if (today) setM(today.slice(0, 7)); }, [today]);
  const first = new Date(m + '-01T00:00:00Z').getUTCDay(); const count = new Date(Date.UTC(+m.slice(0, 4), +m.slice(5), 0)).getUTCDate();
  return <div className="panel p-3"><div className="flex items-center justify-between"><button type="button" className="size-11" aria-label={t('Previous month')} onClick={() => setM(shift(m, -1))}>‹</button><span className="font-semibold">{monthName(m)}</span><button type="button" className="size-11" aria-label={t('Next month')} disabled={!today || m >= today.slice(0, 7)} onClick={() => setM(shift(m, 1))}>›</button></div>
    <div className="grid grid-cols-7 text-center">{['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => <span key={d} className="text-sm text-soft py-1">{t(d)}</span>)}{Array.from({ length: first }, (_, i) => <span key={'x' + i} />)}{Array.from({ length: count }, (_, i) => { const d = `${m}-${String(i + 1).padStart(2, '0')}`; const has = dates.has(d); return <button key={d} type="button" disabled={!has} aria-pressed={day === d} aria-label={`${longDate(d)}${has ? '' : t(', no updates')}`} onClick={() => set(day === d ? '' : d)} className={`h-10 rounded-md ${day === d ? 'bg-ink text-bg font-bold' : has ? 'font-bold bg-tangedu/30' : 'opacity-60!'}`}>{i + 1}</button>; })}</div></div>;
}
export function DailyUpdates() {
  const all = useArticles(); const p = useProgress(); const today = useToday();
  const [q, setQ] = useState(''); const [cat, setCat] = useState('All categories'); const [show, setShow] = useState<'All' | 'Unread' | 'Saved'>('All'); const [day, setDay] = useState('');
  const list = all.filter((a) => (cat === 'All categories' || a.category === cat) && (!day || a.date === day) && (show === 'All' || (show === 'Unread' ? !p.items.read[a.slug] : !!p.items.bookmark[`news:${a.slug}`])) && (a.title + a.summary + a.category).toLowerCase().includes(q.trim().toLowerCase()));
  const groups = [...new Set(list.map((a) => a.date))];
  return <><Head title="Daily Updates" te="రోజువారీ సమాచారం">{t('Government, economy, science and exam news. Every item shows its date and source.')}</Head>
    <Headlines />
    <h2>{t('Explained for the exam')}</h2><p className="text-soft mt-1 mb-5">{t('An editor approves each of these before it appears.')}</p>
    {today && all[0].date < today && <p className="mb-5 rounded-lg bg-sunk px-4 py-3">{t('No explained article for today yet. The newest is from {d}.', { d: longDate(all[0].date) })}</p>}
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_19rem]"><div className="order-2 lg:order-1 min-w-0">
      {day && <p className="mb-3">{t('Showing {d}.', { d: longDate(day) })} <button type="button" className="a min-h-11" onClick={() => setDay('')}>{t('Show all dates')}</button></p>}
      {groups.map((d) => <section key={d} className="mb-6"><h2 className="border-b border-line pb-2 mb-4">{longDate(d)}</h2><div className="rows">{list.filter((a) => a.date === d).map((a) => <ArticleRow key={a.slug} a={a} />)}</div></section>)}
      {!list.length && <p className="panel p-5">{t('No updates match. Clear the search or choose another category.')}</p>}
    </div><div className="order-1 lg:order-2 space-y-4"><input type="search" className="field" placeholder={t('Search updates')} aria-label={t('Search updates')} value={q} onChange={(e) => setQ(e.target.value)} />
      <select className="field" aria-label={t('Category')} value={cat} onChange={(e) => setCat(e.target.value)}>{['All categories', ...CATEGORIES].map((c) => <option key={c} value={c}>{t(c)}</option>)}</select>
      <Chips label="Show" options={['All', 'Unread', 'Saved'] as const} value={show} set={setShow} />
      <details className="lg:hidden"><summary className="a min-h-11 flex items-center">{t('Pick a date')}</summary><Calendar dates={new Set(all.map((a) => a.date))} day={day} set={setDay} /></details><div className="hidden lg:block"><Calendar dates={new Set(all.map((a) => a.date))} day={day} set={setDay} /></div></div></div>
    </>;
}
const TOPICS = ['Everything', 'Telangana', 'National', 'International', 'Economy', 'Science and technology', 'Environment', 'Government schemes', 'Reports and indexes'] as const;
const PERIODS = ['Daily', 'Weekly', 'Monthly', 'Yearly'] as const;
export function CurrentAffairs() {
  const all = useArticles(); const today = useToday(); const [period, setPeriod] = useState<(typeof PERIODS)[number]>('Monthly'); const [topic, setTopic] = useState<(typeof TOPICS)[number]>('Everything');
  const key = (a: Article) => { if (period === 'Daily') return longDate(a.date); if (period === 'Monthly') return monthName(a.date.slice(0, 7)); if (period === 'Yearly') return a.date.slice(0, 4); const w = addDays(a.date, -((new Date(a.date + 'T00:00:00Z').getUTCDay() + 6) % 7)); return t('Week of {d}', { d: longDate(w) }); };
  const list = all.filter((a) => topic === 'Everything' || a.region === topic || a.category === topic || (topic === 'Economy' && a.category === 'Banking'));
  const groups = [...new Set(list.map(key))]; const month = today?.slice(0, 7) ?? '2026-12'; const pack = all.filter((a) => a.date.startsWith(month));
  return <><Head title="Current Affairs" te="వర్తమాన వ్యవహారాలు">{t('Each article explains the event, its background and where it fits in the Group 1 syllabus.')}</Head>
    <div className="noprint"><Headlines /></div><h2 className="noprint mb-4">{t('Explained for the exam')}</h2>
    <div className="noprint space-y-3 mb-7"><Chips label="Period" options={PERIODS} value={period} set={setPeriod} /><Chips label="Topic" options={TOPICS} value={topic} set={setTopic} /></div>
    <div className="noprint">{groups.map((g) => <section key={g} className="mb-7"><h2 className="border-b border-line pb-2 mb-4">{g}</h2><div className="rows">{list.filter((a) => key(a) === g).map((a) => <ArticleRow key={a.slug} a={a} />)}</div></section>)}{!list.length && <p className="panel p-5">{t('No verified articles on this topic yet. Choose another topic.')}</p>}</div>
    <section className="mt-10"><div className="flex flex-wrap justify-between items-center gap-3 mb-3"><h2>{t('{m} revision sheet', { m: monthName(month) })}</h2>{pack.length > 0 && <button type="button" className="btn noprint" onClick={() => window.print()}>{t('Print or save as PDF')}</button>}</div>
      {pack.length ? <div className="panel rows">{pack.map((a) => <div key={a.slug} className="p-4"><h3>{t(a.title)}</h3><p className="text-soft">{longDate(a.date)}</p><ul className="list-disc pl-5 mt-1">{a.facts.map((f) => <li key={f}>{f}</li>)}</ul></div>)}</div> : <p className="text-soft">{t('The sheet fills as articles are approved this month.')}</p>}</section></>;
}
const Sec = ({ head, c }: { head: string; c: string }) => c ? <section><h2 className="mb-1">{t(head)}</h2><p>{c}</p></section> : null;
export function ArticleBody({ a }: { a: Article }) {
  useEffect(() => { put('read', a.slug); }, [a.slug]);
  return <article className="max-w-[43rem] mx-auto"><ReadBar /><Link className="a" href="/current-affairs/">{t('Current Affairs')}</Link><div className="h-3" /><h1>{t(a.title)}</h1><p className="text-soft mt-2">{longDate(a.date)}, {t(a.region)}, {t(a.category)}</p>{a.at && <p className="text-soft"><time dateTime={a.at}>{t('Added {d}, {h}', { d: longDate(istDate(new Date(a.at))), h: clock(a.at) })}</time></p>}<div className="mt-4"><TextSize /></div>
    <div className="reading space-y-[1.8em] mt-6"><p>{t(a.summary)}</p><EnglishOnly what="The details below are in English for now." /><Sec head="What it means" c={a.explanation} /><Sec head="Background" c={a.background} />{a.facts.length > 0 && <section><h2 className="mb-2">{t('Revise these')}</h2><ul className="rounded-2xl bg-sunk p-5 pl-10 list-disc">{a.facts.map((f) => <li key={f}>{f}</li>)}</ul></section>}<Sec head="In the exam" c={a.exam} /><Sec head="Syllabus link" c={a.syllabus} />
      {a.lesson && <p>{t('Related lesson')}: <Link className="a" href={`/learn/${a.lesson}/`}>{nameOf(lessonBySlug(a.lesson)!)}</Link></p>}{a.mcqs && <section><h2 className="mb-3">{t('Check yourself')}</h2><div className="font-sans text-base"><Quiz items={a.mcqs} tag="aq" /></div></section>}
      <section className="border-t border-line pt-4 font-sans text-base"><h2>{t('Source')}</h2><p><a className="a" href={a.source.url} target="_blank" rel="noreferrer">{a.source.name}</a>{t(a.official ? ', an official source' : ', a news report. Look for the official document before quoting it.')}</p>{a.checked && <p className="text-soft">{t('Checked on {d}', { d: longDate(a.checked) })}</p>}<div className="flex flex-wrap gap-x-5"><Save kind="bookmark" id={`news:${a.slug}`} /><Report about={`Article: ${a.title}`} /></div></section></div></article>;
}
export function ShippedArticle({ slug }: { slug: string }) { const a = useArticles().find((x) => x.slug === slug); return a ? <ArticleBody a={a} /> : null; }
export function LiveArticle() {
  const all = useArticles(); const [slug, set] = useState<string | null>(null); useEffect(() => { set(new URLSearchParams(location.search).get('slug') ?? ''); }, []);
  const a = all.find((x) => x.slug === slug);
  return a ? <ArticleBody a={a} /> : <><h1>{t('Article')}</h1><div className="mt-4">{slug === null ? <Waiting>{t('Loading the article…')}</Waiting> : <Err>{t('This article is not available. It may still be loading or may have been archived.')} <Link className="a" href="/current-affairs/">{t('Go to Current Affairs')}</Link></Err>}</div></>;
}
