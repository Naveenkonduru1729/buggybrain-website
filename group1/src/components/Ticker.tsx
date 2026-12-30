'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { evLine, useEvents, type ExamLine } from '@/lib/events';
import { isTe, t } from '@/lib/lang';
import { addDays, istDate } from '@/lib/store';
import { db } from '@/lib/supabase';

/* One moving line with the nearest exam dates. It stops under a finger or pointer, and has a Pause button. */
export function Ticker() {
  const { list } = useEvents(); const [news, setNews] = useState<ExamLine[]>([]); const [run, setRun] = useState(true);
  useEffect(() => { db.rpc<ExamLine[]>('g1_exam_headlines').then((x) => setNews(Array.isArray(x) ? x : [])).catch(() => {}); }, []);
  const today = istDate(); const soon = (list ?? []).filter((e) => e.kind === 'Important day' ? e.starts <= addDays(today, 14) : e.starts <= addDays(today, 150)).slice(0, 9);
  const lines = [...(isTe() ? [] : news.slice(0, 4).map((n) => ({ key: `n${n.id}`, text: `${n.title} (${n.source})` }))), ...soon.map((e) => ({ key: e.id, text: evLine(e) }))];
  if (!lines.length) return null;
  const secs = Math.max(24, Math.round(lines.reduce((n, l) => n + l.text.length + 6, 0) * .15));
  const row = (hide: boolean) => <ul aria-hidden={hide || undefined} className="flex shrink-0">{lines.map((l) => <li key={l.key} className="shrink-0 whitespace-nowrap pr-10">{l.text}</li>)}</ul>;
  return <div className="noprint flex items-center border-b border-line bg-panel text-[.95rem]">
    <Link href="/exam-dates/" aria-label={t('Exam dates')} className="ticker flex-1 min-w-0 overflow-hidden py-2 pl-4 lg:pl-8"><span className={`flex w-max ${run ? '' : 'stop'}`} style={{ animationDuration: `${secs}s` }}>{row(false)}{row(true)}</span></Link>
    <button type="button" className="shrink-0 min-h-11 px-4 text-soft hover:text-ink" onClick={() => setRun(!run)}>{t(run ? 'Pause' : 'Play')}</button></div>;
}
