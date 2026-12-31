'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { QUESTIONS } from './lessons';
import { Question } from './Question';
import { saved, type Gate } from './store';
import type { Q } from './types';
import { Frame } from './views';
export const WRONG = '~w:'; const MAX = 80;
/** Adds wrong answers of a timed test to the notes, which are saved in the account. Keeps the newest 80. */
export function keepWrong(g: Gate, qs: Q[]): Gate['notes'] {
  const now = Date.now(); const notes = { ...g.notes }; for (const q of qs) notes[WRONG + q.id] = JSON.stringify({ at: now, q });
  const mine = Object.keys(notes).filter((k) => k.startsWith(WRONG)); if (mine.length > MAX) { const age = (k: string) => { try { return JSON.parse(notes[k]).at as number; } catch { return 0; } }; mine.sort((a, b) => age(a) - age(b)).slice(0, mine.length - MAX).forEach((k) => { delete notes[k]; }); } return notes;
}
/** Questions whose newest answer is not yet right without help. */
export function openWrong(g: Gate): Q[] {
  const last = new Map(g.tries.map((x) => [x.q, x])); const out: Q[] = [];
  for (const k of Object.keys(g.notes)) if (k.startsWith(WRONG)) try { const x = JSON.parse(g.notes[k]) as { at: number; q: Q }; const l = last.get(x.q.id); if (!(l && l.ok && !l.helped && (l.k ?? 0) > x.at)) out.push(x.q); } catch { /* skip a broken note */ }
  for (const q of QUESTIONS) { const l = last.get(q.id); if (l && !l.ok) out.push(q); } return out;
}
export function GateMistakes() {
  const [list, setList] = useState<Q[] | null>(null); useEffect(() => { setList(openWrong(saved())); /* chosen once, so the list stays still while you answer */ }, []); const [n, setN] = useState(20);
  return <Frame><Link className="a inline-flex items-center min-h-11" href="/gate-preparation/tools/">All tools</Link><header><h1>Mistakes notebook</h1><p className="text-soft mt-2 prose">Questions you got wrong, in practice and in timed tests. Solve one without help, and it is gone the next time you open this page.</p></header>
    {list && (!list.length ? <p className="mt-6">Nothing here. Wrong answers will appear by themselves.</p> : <><p role="status" className="mt-6 font-semibold">{list.length} {list.length === 1 ? 'question' : 'questions'}</p><div className="rows">{list.slice(0, n).map((q, i) => <Question key={q.id} q={q} n={i + 1} />)}</div>{list.length > n && <button type="button" className="btn mt-4" onClick={() => setN(n + 20)}>Show more</button>}</>)}</Frame>;
}
