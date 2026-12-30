'use client';
import { useEffect, useState } from 'react';
import { Waiting } from '@/components/Facts';
import { Chips, EnglishOnly, Err, Head } from '@/components/ui';
import { evName, inDays, useEvents, type ExamLine } from '@/lib/events';
import { isTe, t } from '@/lib/lang';
import { istDate, longDate } from '@/lib/store';
import { db } from '@/lib/supabase';
const SHOW = ['All', 'Exams', 'Important days'] as const;
export function ExamDates() {
  const { list, err } = useEvents(); const [show, setShow] = useState<(typeof SHOW)[number]>('All'); const [news, setNews] = useState<ExamLine[]>([]);
  useEffect(() => { db.rpc<ExamLine[]>('g1_exam_headlines').then((x) => setNews(Array.isArray(x) ? x : [])).catch(() => {}); }, []);
  const rows = (list ?? []).filter((e) => show === 'All' || (show === 'Exams') === (e.kind !== 'Important day')); const months = [...new Set(rows.map((e) => e.starts.slice(0, 7)))];
  const month = (m: string) => new Date(`${m}-01T00:00:00Z`).toLocaleDateString(isTe() ? 'te-IN' : 'en-IN', { month: 'long', year: 'numeric', timeZone: 'UTC' });
  return <><Head title="Exam dates" te="పరీక్ష తేదీలు">{t('Dates change. Open the official link before you apply or travel. We found no new TGPSC Group 1 date as of 30 December 2026.')}</Head>
    <Chips label="Show" options={SHOW} value={show} set={setShow} />{err && <Err>{err}</Err>}{!list && !err && <Waiting>{t('Loading dates…')}</Waiting>}
    {months.map((m) => <section key={m} className="mt-8"><h2>{month(m)}</h2><ul className="rows mt-1">{rows.filter((e) => e.starts.startsWith(m)).map((e) => <li key={e.id} className="py-3.5 flex gap-4"><span className="w-10 shrink-0 text-2xl font-semibold tabular-nums leading-tight">{Number(e.starts.slice(8))}</span><div className="min-w-0"><h3>{evName(e)}</h3><p className="text-soft">{t(e.kind)}, {inDays(e)}{e.ends && `. ${t('Until {d}', { d: longDate(e.ends) })}`}</p>{e.source_url && <a className="a inline-flex items-center min-h-11" href={e.source_url} target="_blank" rel="noreferrer">{e.source_name}</a>}</div></li>)}</ul></section>)}
    {list && !rows.length && <p className="mt-6">{t('No dates here right now.')}</p>}
    {news.length > 0 && <section className="mt-10"><h2>{t('Exam news')}</h2><p className="text-soft mt-1">{t('Headlines from the last week. We have not checked them.')}</p><EnglishOnly what="Headlines appear in the publisher’s own language." /><ul className="rows mt-2">{news.map((n) => <li key={n.id} className="py-3.5"><a className="font-semibold hover:underline underline-offset-4" href={n.url} target="_blank" rel="noreferrer nofollow">{n.title}</a><p className="text-soft text-[.95rem] mt-1">{n.source}, {longDate(istDate(new Date(n.at)))}</p></li>)}</ul></section>}</>;
}
