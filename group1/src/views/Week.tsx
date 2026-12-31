'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Chips, Head } from '@/components/ui';
import { useGate } from '@/gate/store';
import { t } from '@/lib/lang';
import { openMistakes } from '@/lib/notebook';
import { addDays, istDate, longDate, useProgress, useToday } from '@/lib/store';
/** Monday of the week that holds this day. */
export const monday = (d: string) => addDays(d, -((new Date(d + 'T00:00:00Z').getUTCDay() + 6) % 7));
const avg = (x: { score: number; max: number }[]) => x.length ? Math.round(x.reduce((n, r) => n + (100 * Math.max(0, r.score)) / r.max, 0) / x.length) : null;
export function Week() {
  const p = useProgress(); const g = useGate(); const today = useToday(); const [which, setWhich] = useState<'This week' | 'Last week'>('This week');
  if (!today) return <Head title="Weekly report" te="వారపు నివేదిక" />;
  const from = addDays(monday(today), which === 'This week' ? 0 : -7); const to = addDays(from, 6); const inside = (d: string, a = from) => d >= a && d <= addDays(a, 6); const day = (iso: string) => istDate(new Date(iso));
  const days = new Set([...Object.keys(p.items.day), ...Object.values(g.done), ...g.tries.map((x) => x.at), ...g.tests.map((x) => x.at)].filter((d) => inside(d)));
  const tests = p.results.filter((r) => inside(day(r.at))); const before = p.results.filter((r) => inside(day(r.at), addDays(from, -7))); const a = avg(tests), b = avg(before);
  const lessons = Object.values(p.items.lesson).filter((x) => typeof x.d === 'string' && inside(x.d)).length; const topics = new Map<string, [number, number]>(); for (const r of tests) for (const x of r.topics) if (x.done) { const v = topics.get(x.s) ?? [0, 0]; topics.set(x.s, [v[0] + (x.ok ? 1 : 0), v[1] + 1]); }
  const weak = [...topics].filter(([, v]) => v[1] >= 3 && v[0] < v[1]).sort((x, y) => x[1][0] / x[1][1] - y[1][0] / y[1][1])[0]; const gl = Object.values(g.done).filter((d) => inside(d)).length; const gq = g.tries.filter((x) => inside(x.at)); const own = gq.filter((x) => !x.helped); const gt = g.tests.filter((x) => inside(x.at) && /^(test|paper):/.test(x.lesson)); const wrong = openMistakes(p.results, p.items.read).length;
  const box = (rows: [string, string | number][]) => <dl className="panel grid grid-cols-2 sm:grid-cols-4 mt-3">{rows.map(([k, v]) => <div key={k} className="p-4"><dt className="text-soft">{t(k)}</dt><dd className="text-xl font-bold tabular-nums">{v}</dd></div>)}</dl>;
  const next = !days.size ? t('No study is recorded in this week. Start with one short test.') : weak ? t('Work on {x} first. It was your weakest subject.', { x: t(weak[0]) }) : days.size < 4 ? t('Try to study on one more day than this week.') : t('Good week. Keep the same days.');
  return <><Link className="a inline-flex items-center min-h-11 noprint" href="/my-performance/">{t('My Performance')}</Link><Head title="Weekly report" te="వారపు నివేదిక">{longDate(from)} – {longDate(to)}</Head><div className="noprint"><Chips label="Week" options={['This week', 'Last week'] as const} value={which} set={setWhich} /></div>
    <section className="mt-7"><h2>{t('Study days')}</h2><ol className="flex gap-1.5 sm:gap-3 mt-3 max-w-md" aria-label={t('{n} of 7 days', { n: days.size })}>{Array.from({ length: 7 }, (_, i) => { const d = addDays(from, i); const on = days.has(d); return <li key={d} className="flex-1 text-center"><span aria-hidden="true" className={`grid place-items-center h-10 rounded-xl border ${on ? 'bg-okbg border-ok text-ok font-bold' : 'border-line text-soft'}`}>{on ? '✓' : ''}</span><span className="text-sm text-soft">{Number(d.slice(8))}</span></li>; })}</ol><p className="mt-2">{t('{n} of 7 days', { n: days.size })}</p></section>
    <section className="mt-8"><h2>{t('Telangana Group 1')}</h2>{box([['Lessons finished', lessons], ['Tests taken', tests.length], ['Average score', a === null ? '–' : `${a}%`], ['Week before', b === null ? '–' : `${b}%`]])}{weak && <p className="mt-3">{t('Weakest subject: {x}, {a} of {b} right.', { x: t(weak[0]), a: weak[1][0], b: weak[1][1] })}</p>}{wrong > 0 && <p className="mt-2"><Link className="a inline-flex items-center min-h-11" href="/my-performance/mistakes/">{t('Mistakes notebook')}: {wrong}</Link></p>}</section>
    <section className="mt-8"><h2>{t('GATE Computer Science')}</h2>{box([['Lessons finished', gl], ['Questions answered', gq.length], ['Accuracy', own.length ? `${Math.round((100 * own.filter((x) => x.ok).length) / own.length)}%` : '–'], ['Tests taken', gt.length]])}</section>
    <section className="mt-8"><h2>{t('Next week')}</h2><p className="mt-1">{next}</p></section></>;
}
