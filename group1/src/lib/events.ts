// Exam dates and important days, shared by the moving line at the top and the Exam dates page.
import { useEffect, useState } from 'react';
import { isTe, t } from './lang';
import { addDays, istDate, longDate } from './store';
import { db } from './supabase';
export type Ev = { id: string; title: string; title_te: string | null; kind: string; starts: string; ends: string | null; source_name: string | null; source_url: string | null };
export type ExamLine = { id: number; title: string; url: string; at: string; source: string };
let got: Promise<Ev[]> | null = null;
export const loadEvents = () => got ??= db.get<Ev[]>(`g1_events?select=id,title,title_te,kind,starts,ends,source_name,source_url&hidden=eq.false&starts=gte.${addDays(istDate(), -45)}&order=starts&limit=200`).then((l) => l.filter((e) => (e.ends ?? e.starts) >= istDate())).catch((e) => { got = null; throw e; });
export function useEvents() { const [l, set] = useState<Ev[] | null>(null); const [err, setErr] = useState(''); useEffect(() => { loadEvents().then(set).catch((e: Error) => setErr(e.message)); }, []); return { list: l, err }; }
export const evName = (e: Ev) => isTe() ? e.title_te ?? e.title : e.title;
export const inDays = (e: Ev) => { const n = Math.round((Date.parse(e.starts) - Date.parse(istDate())) / 864e5); return n < 0 ? t('on now') : n === 0 ? t('today') : n === 1 ? t('tomorrow') : t('in {n} days', { n }); };
export const evLine = (e: Ev) => `${evName(e)}: ${longDate(e.starts)}, ${inDays(e)}`;
