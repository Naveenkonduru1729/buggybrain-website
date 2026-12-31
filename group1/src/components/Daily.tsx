'use client';
import Link from 'next/link';
import { calendarFile, googleLink } from '@/lib/remind';
import { useEffect, useState } from 'react';
import { isTe, t } from '@/lib/lang';
import { istDate, longDate, useProgress } from '@/lib/store';
import { db } from '@/lib/supabase';

export type Slot = 'morning' | 'evening';
export const SLOTS: Slot[] = ['morning', 'evening'];
const HOURS: Record<Slot, number[]> = { morning: [5, 6, 7, 8, 9, 10, 11], evening: [15, 16, 17, 18, 19, 20, 21, 22] };
const KEY = 'bb.times';
export const clockHour = (h: number) => isTe() ? `${h < 12 ? 'ఉదయం' : h < 16 ? 'మధ్యాహ్నం' : h < 19 ? 'సాయంత్రం' : 'రాత్రి'} ${h % 12 || 12}:00` : `${h % 12 || 12}:00 ${h < 12 ? 'AM' : 'PM'}`;
export const answersHref = (slug: string) => `/mock-tests/answers/?test=${slug}`;
/** Daily tests are named by their day, so their names can follow the language. */
export function testName(slug: string, title: string) { const m = /^daily-(\d{4}-\d\d-\d\d)-(morning|evening)$/.exec(slug); return m ? `${t(m[2] === 'morning' ? 'Morning test' : 'Evening test')}, ${longDate(m[1])}` : t(title); }
function useTimes(): [Record<Slot, number>, (s: Slot, h: number) => void] {
  const [v, set] = useState<Record<Slot, number>>({ morning: 7, evening: 19 });
  useEffect(() => { try { const x = JSON.parse(localStorage.getItem(KEY) ?? 'null'); if (x && HOURS.morning.includes(x.morning) && HOURS.evening.includes(x.evening)) set(x); } catch { /* use the usual times */ } }, []);
  return [v, (s, h) => { const n = { ...v, [s]: h }; set(n); try { localStorage.setItem(KEY, JSON.stringify(n)); } catch { /* ignore */ } }];
}
type State = { slot: Slot; slug: string; kind: 'done' | 'wait' | 'ready' | 'soon'; note: string };
function useToday2() {
  const p = useProgress(); const [times, setTime] = useTimes(); const [now, setNow] = useState<Date | null>(null); const [made, setMade] = useState<string[] | null>(null);
  useEffect(() => { const f = () => { if (!document.hidden) setNow(new Date()); }; f(); const id = setInterval(f, 60000); document.addEventListener('visibilitychange', f); return () => { clearInterval(id); document.removeEventListener('visibilitychange', f); }; }, []);
  const day = now ? istDate(now) : ''; const hour = now ? new Date(now.getTime() + 330 * 60000).getUTCHours() : 0;
  useEffect(() => { if (day) db.get<{ slug: string }[]>(`g1_tests?select=slug&published=eq.true&day=eq.${day}`).then((l) => setMade(l.map((x) => x.slug))).catch(() => setMade([])); }, [day, hour]);
  const list: State[] = !now || !made ? [] : SLOTS.map((slot) => { const slug = `daily-${day}-${slot}`; const r = p.results.find((x) => x.slug === slug);
    if (r) return { slot, slug, kind: 'done', note: t('You scored {a} of {b}', { a: r.score, b: r.max }) };
    if (hour < times[slot]) return { slot, slug, kind: 'wait', note: t('Opens at {h}', { h: clockHour(times[slot]) }) };
    return made.includes(slug) ? { slot, slug, kind: 'ready', note: t('10 questions, 10 minutes') } : { slot, slug, kind: 'soon', note: t('Being prepared. Please check again in a few minutes.') }; });
  return { list, times, setTime };
}
const TESTS = 'https://buggybrain.in/mock-tests/';
const NAME: Record<Slot, string> = { morning: 'Morning test', evening: 'Evening test' };
const take = (s: string) => `/mock-tests/take/?test=${s}`;
/* The top of the Group 1 course shows only the one that matters now. */
export function DailyLine() {
  const { list } = useToday2(); const x = list.find((s) => s.kind === 'ready') ?? list.find((s) => s.kind === 'wait') ?? list.find((s) => s.kind === 'soon') ?? list[1];
  return <section aria-label={t('Today’s tests')} className="mt-4 min-h-20 flex items-center justify-between gap-4 rounded-2xl border border-line bg-panel px-5 py-4">{x && <><div><h2 className="text-lg!">{t(x.slot === 'morning' ? 'Group 1 morning test' : 'Group 1 evening test')}</h2><p className="text-soft">{list.every((s) => s.kind === 'done') ? t('Both tests are done for today') : x.note}</p></div>{x.kind === 'ready' ? <Link className="btn" href={take(x.slug)}>{t('Start')}</Link> : <Link className="a" href="/mock-tests/">{t('All tests')}</Link>}</>}</section>;
}
export function DailyTests() {
  const { list, times, setTime } = useToday2(); const [edit, setEdit] = useState(false);
  return <section aria-label={t('Today’s tests')}><h2>{t('Today’s tests')}</h2><div className="panel rows mt-3 min-h-40">{list.map((x) => <article key={x.slot} className="p-4 flex flex-wrap items-center justify-between gap-3"><div><h3 className="text-lg!">{t(NAME[x.slot])}</h3><p className="text-soft">{x.note}</p></div>{x.kind === 'ready' ? <Link className="btn btn-main" href={take(x.slug)}>{t('Start test')}</Link> : x.kind === 'done' ? <Link className="btn" href={answersHref(x.slug)}>{t('See answers')}</Link> : null}</article>)}</div>
    {edit ? <div className="flex flex-wrap items-end gap-4 mt-3">{SLOTS.map((s) => <label key={s}>{t(NAME[s])}<select className="field mt-1" value={times[s]} onChange={(e) => setTime(s, Number(e.target.value))}>{HOURS[s].map((h) => <option key={h} value={h}>{clockHour(h)}</option>)}</select></label>)}<button type="button" className="btn" onClick={() => setEdit(false)}>{t('Done')}</button></div> : <button type="button" className="a min-h-11" onClick={() => setEdit(true)}>{t('Change my test times')}</button>}
    <details className="mt-1"><summary className="a min-h-11 inline-flex items-center">{t('Remind me every day')}</summary><p className="text-soft mt-1 prose">{t('Your own calendar reminds you at the times you chose. To stop, delete the event there.')}</p><div className="flex flex-wrap gap-3 mt-3">{SLOTS.map((s) => <a key={s} className="btn" href={googleLink(`BuggyBrain: ${t(NAME[s])}`, times[s], TESTS)} target="_blank" rel="noreferrer">{t('Google Calendar')}: {t(NAME[s])}, {clockHour(times[s])}</a>)}<button type="button" className="btn" onClick={() => { const u = URL.createObjectURL(new Blob([calendarFile(SLOTS.map((s) => ({ id: `daily-${s}`, title: `BuggyBrain: ${t(NAME[s])}`, hour: times[s] })), TESTS)], { type: 'text/calendar' })); const a = document.createElement('a'); a.href = u; a.download = 'buggybrain-tests.ics'; a.click(); setTimeout(() => URL.revokeObjectURL(u), 10000); }}>{t('iPhone or another calendar')}</button></div></details></section>;
}
