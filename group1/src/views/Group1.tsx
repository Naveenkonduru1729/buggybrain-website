'use client';
import Link from 'next/link';
import { Head, TextSize } from '@/components/ui';
import { INFO, NOTIFICATION } from '@/content/group1';
import { inReader } from '@/content/docs';
import { t } from '@/lib/lang';
import { longDate } from '@/lib/store';
const Stamp = () => <dl className="panel p-4 grid grid-cols-2 sm:grid-cols-4 gap-4">{[['Notification', NOTIFICATION.no], ['Recruitment year', NOTIFICATION.year], ['Published', longDate(NOTIFICATION.published)], ['Last checked', longDate(NOTIFICATION.checked)]].map(([k, v]) => <div key={k}><dt className="text-soft">{t(k)}</dt><dd className="font-semibold">{v}</dd></div>)}</dl>;
const Official = () => <Link className="btn mt-4" href={inReader(NOTIFICATION.url)!}>{t('Read the official notification')}</Link>;
export function Group1() {
  return <><Head title="Group 1 Information" te="గ్రూప్ 1 సమాచారం">{t('Based on the latest notification we could find. A new notification can change any of these rules.')}</Head><Stamp /><Official />
    <div className="panel rows mt-8 overflow-hidden"><Link href="/course/" className="block px-4 py-3.5 hover:bg-sunk"><span className="font-semibold">{t('Official syllabus')}</span><span className="block text-soft">{t('All papers, sections and units.')}</span></Link>{INFO.map((i) => <Link key={i.slug} href={`/group-1/${i.slug}/`} className="block px-4 py-3.5 hover:bg-sunk"><span className="font-semibold">{t(i.title)}</span><span className="block text-soft">{t(i.lead)}</span></Link>)}</div></>;
}
export function InfoView({ slug }: { slug: string }) {
  const i = INFO.find((x) => x.slug === slug)!; const at = INFO.indexOf(i); const next = INFO[(at + 1) % INFO.length];
  return <article className="max-w-[46rem] mx-auto"><Link className="a" href="/group-1/">{t('Group 1 Information')}</Link><div className="h-3" /><h1>{t(i.title)}</h1><div className="mt-3 mb-4"><TextSize /></div><p className="reading">{t(i.lead)}</p>
    {i.table && <div className="overflow-x-auto mt-5 panel"><table className="table"><thead><tr>{i.table.head.map((h) => <th key={h}>{t(h)}</th>)}</tr></thead><tbody>{i.table.rows.map((r) => <tr key={r[0]}>{r.map((c, k) => <td key={k}>{t(c)}</td>)}</tr>)}</tbody></table></div>}
    {i.extra && <section className="mt-9"><h2>{t(i.extra.title)}</h2><p className="text-soft mt-1">{t(i.extra.lead)}</p><div className="overflow-x-auto mt-4 panel"><table className="table"><thead><tr>{i.extra.table.head.map((h) => <th key={h}>{t(h)}</th>)}</tr></thead><tbody>{i.extra.table.rows.map((r) => <tr key={r[0]}>{r.map((c, k) => <td key={k} className={k ? 'tabular-nums' : ''}>{t(c)}</td>)}</tr>)}</tbody></table></div></section>}
    {i.points && <ul className="reading list-disc pl-5 space-y-2 mt-5">{i.points.map((x) => <li key={x}>{t(x)}</li>)}</ul>}{i.note && <p className="mt-5 rounded-lg bg-sunk px-4 py-3">{t(i.note)}</p>}
    {i.links && <p className="flex flex-wrap gap-3 mt-5">{i.links.map(([label, u]) => u.startsWith('/') || inReader(u) ? <Link key={u} className="btn" href={inReader(u) ?? u}>{t(label)}</Link> : <a key={u} className="btn" href={u} target="_blank" rel="noreferrer">{t(label)}</a>)}</p>}
    {i.source === 'notification' && <div className="mt-8"><Stamp /><Official /></div>}<p className="mt-8">{t('Next')}: <Link className="a" href={`/group-1/${next.slug}/`}>{t(next.title)}</Link></p></article>;
}
