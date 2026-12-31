'use client';
import { t } from '@/lib/lang';
import { BRANCHES, GROUPS } from './allpapers';
import { MINE, myBranch, shortOf } from './course';
import { change, useGate } from './store';
/* The chosen GATE course with a down arrow. The phone or computer shows its own list, so it works with touch, keys and screen readers. Must not load the lessons: the home page uses it. */
export function CoursePicker() {
  const b = myBranch(useGate());
  return <label className="relative inline-flex items-center justify-between gap-5 min-h-12 min-w-40 rounded-xl border-2 border-line bg-panel text-ink px-4 text-lg font-semibold has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-main">
    <span aria-hidden="true">{shortOf(b.code)}</span><svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
    <span className="sr-only">{t('GATE course')}</span>
    <select lang="en" className="absolute inset-0 size-full opacity-0 cursor-pointer text-base" value={b.code} onChange={(e) => { const code = e.target.value; change((g) => ({ notes: { ...g.notes, [MINE]: code } })); }}>
      {GROUPS.map((k) => <optgroup key={k} label={k}>{BRANCHES.filter((x) => x.group === k).map((x) => <option key={x.code} value={x.code}>{shortOf(x.code) === x.name ? x.name : `${shortOf(x.code)}: ${x.name}`}</option>)}</optgroup>)}
    </select></label>;
}
