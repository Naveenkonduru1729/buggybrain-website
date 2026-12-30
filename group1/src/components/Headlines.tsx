'use client';
import { useEffect, useState } from 'react';
import { Waiting } from './Facts';
import { Chips, EnglishOnly, Err } from './ui';
import { isTe, t } from '@/lib/lang';
import { istDate, longDate } from '@/lib/store';
import { db } from '@/lib/supabase';

type Line = { id: number; title: string; url: string; at: string; source: string; region: string; official: boolean };
const REGIONS = ['All', 'Telangana', 'National', 'International', 'Finance', 'Science', 'Environment', 'Education', 'Sports'] as const;
const clock = (iso: string) => new Date(iso).toLocaleTimeString(isTe() ? 'te-IN' : 'en-IN', { hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata' });
/* Headlines that arrive by themselves. They are the publisher's own words and are kept apart from our checked articles. */
export function Headlines() {
  const [d, set] = useState<{ checked: string | null; items: Line[] } | null>(null); const [err, setErr] = useState(''); const [region, setRegion] = useState<(typeof REGIONS)[number]>('All'); const [all, setAll] = useState(false);
  useEffect(() => { const load = () => { if (!document.hidden) db.rpc<{ checked: string | null; items: Line[] }>('g1_latest_headlines', { p_limit: 100 }).then((x) => { set(x); setErr(''); }).catch((e: Error) => setErr(e.message)); }; load(); const id = setInterval(load, 10 * 60000); document.addEventListener('visibilitychange', load); return () => { clearInterval(id); document.removeEventListener('visibilitychange', load); }; }, []);
  const list = (d?.items ?? []).filter((x) => region === 'All' || x.region === region); const show = all ? list : list.slice(0, 8);
  return <section className="mb-12"><h2>{t('Latest headlines')}</h2>
    <p className="text-soft mt-1 mb-4">{t('New headlines arrive every 30 minutes from the publishers below. We have not checked them, so open the link before you note a fact.')}{d?.checked && ` ${t('Last updated {d}, {h}.', { d: longDate(istDate(new Date(d.checked))), h: clock(d.checked) })}`}</p>
    <EnglishOnly what="Headlines appear in the publisher’s own language." />{err && !d && <Err>{err}</Err>}{!d && !err && <Waiting>{t('Loading headlines…')}</Waiting>}
    {d && <><Chips label="Topic" options={REGIONS} value={region} set={(r) => { setRegion(r); setAll(false); }} />
      {!list.length ? <p className="mt-4">{t('No headlines here right now. Please check again later.')}</p> : <ul className="rows mt-3">{show.map((x) => <li key={x.id} className="py-3.5"><a className="font-semibold hover:underline underline-offset-4" href={x.url} target="_blank" rel="noreferrer nofollow">{x.title}</a><p className="text-soft text-[.95rem] mt-1">{x.source}{x.official && t(' (official)')}, <time dateTime={x.at}>{longDate(istDate(new Date(x.at)))}, {clock(x.at)}</time></p></li>)}</ul>}
      {list.length > 8 && <button type="button" className="btn mt-3" onClick={() => setAll(!all)}>{all ? t('Show fewer') : t('Show all {n}', { n: list.length })}</button>}</>}
  </section>;
}
