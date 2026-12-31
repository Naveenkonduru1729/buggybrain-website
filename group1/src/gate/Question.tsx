'use client';
import { useId, useState } from 'react';
import { addTry, change, useGate } from './store';
import { isRight, keyText, toNumber } from './mark';
import type { Answer, Q } from './types';
export const Code = ({ children }: { children: string }) => <pre tabIndex={0} aria-label="Program code"><code>{children}</code></pre>;
const KIND = { MCQ: 'Choose one', MSQ: 'Choose every right answer', NAT: 'Type a number' };
/** The boxes a student answers with. Used in practice and in tests. */
export function Fields({ q, value, set, locked = false }: { q: Q; value?: Answer; set: (a: Answer) => void; locked?: boolean }) {
  const id = useId(); const [text, setText] = useState(typeof value === 'number' ? String(value) : '');
  if (q.kind === 'NAT') { const bad = text.trim() !== '' && Number.isNaN(toNumber(text));
    return <div className="max-w-60"><label htmlFor={id}>Your number</label><input id={id} className="field mt-1" inputMode="text" autoComplete="off" disabled={locked} value={text} aria-describedby={bad ? `${id}-e` : undefined} onChange={(e) => { setText(e.target.value); set(e.target.value.trim() ? toNumber(e.target.value) : ''); }} />{bad && <p id={`${id}-e`} role="status" className="text-bad mt-1">Type digits only, such as 7 or -2.5.</p>}</div>; }
  const many = q.kind === 'MSQ'; const list = Array.isArray(value) ? value : [];
  return <fieldset disabled={locked}><legend className="sr-only">{KIND[q.kind]}</legend><div className="grid gap-2 sm:grid-cols-2">{q.o!.map((o, i) => { const l = 'ABCD'[i]; const on = many ? list.includes(l) : value === l;
    return <label key={o} className={`flex items-center gap-3 rounded-xl border px-3.5 py-2.5 min-h-11 ${on ? 'border-main bg-sunk font-semibold' : 'border-line bg-panel'} ${locked ? '' : 'cursor-pointer'}`}><input type={many ? 'checkbox' : 'radio'} name={id} className="size-5 shrink-0" style={{ accentColor: 'var(--main)' }} checked={on} onChange={() => set(many ? (on ? list.filter((x) => x !== l) : [...list, l]) : l)} /><span><span className="text-soft">{l}.</span> {o}</span></label>; })}</div></fieldset>;
}
export function Solution({ q }: { q: Q }) {
  return <div className="rounded-xl bg-sunk p-4 prose"><h4 className="font-semibold">Full solution</h4><ol className="list-decimal pl-5 space-y-1">{q.steps.map((s) => <li key={s}>{s}</li>)}</ol><p><strong>Answer: {keyText(q)}</strong></p>
    {q.why && <ul className="space-y-1">{q.why.map((w, i) => <li key={i}><strong>{'ABCD'[i]}:</strong> {w}</li>)}</ul>}{q.fast && <p><strong>Faster:</strong> {q.fast}</p>}<p><strong>The trap:</strong> {q.trap}</p></div>;
}
const HINTS = ['Which idea', 'Which way', 'Next step', 'Most of the way'];
export function Question({ q, n }: { q: Q; n?: number }) {
  const g = useGate(); const [a, setA] = useState<Answer | undefined>(undefined); const [hints, setHints] = useState(0); const [open, setOpen] = useState(false); const [ok, setOk] = useState<boolean | null>(null); const [round, setRound] = useState(0); const [ask, setAsk] = useState(false);
  const saved = g.saved.includes(q.id); const empty = a === undefined || a === '' || (Array.isArray(a) && !a.length) || Number.isNaN(a as number);
  const check = () => { if (empty) return setAsk(true); setAsk(false); const r = isRight(q, a); setOk(r); addTry(q.id, r, hints > 0 || open); };
  const again = () => { setA(undefined); setHints(0); setOpen(false); setOk(null); setRound(round + 1); };
  return <article className="py-7" aria-label={n ? `Question ${n}` : 'Question'}>
    <p className="text-soft">{n && <strong className="text-ink">Question {n}. </strong>}{KIND[q.kind]}, {q.marks} {q.marks === 1 ? 'mark' : 'marks'}{q.level > 0 && `, level ${q.level}`}</p>
    <p className="mt-1 text-lg prose">{q.stem}</p>{q.code && <div className="mt-3"><Code>{q.code}</Code></div>}
    <div className="mt-4"><Fields key={round} q={q} value={a} set={(x) => { setA(x); setAsk(false); }} locked={ok !== null} /></div>
    {ok !== null && <p role="status" className={`mt-4 rounded-xl px-4 py-3 ${ok ? 'bg-okbg text-ok' : 'bg-badbg text-bad'}`}><strong>{ok ? '✓ Right.' : '✗ Not yet.'}</strong> {ok ? (hints || open ? 'You used help, so this is counted separately.' : 'You solved it on your own.') : 'Read the solution, then try once more.'}</p>}
    {ask && <p role="status" className="mt-3">Answer first, then check. You can also open a hint.</p>}
    {hints > 0 && <ol className="mt-4 space-y-2">{q.hints.slice(0, hints).map((h, i) => <li key={h} className="prose"><strong>{HINTS[i]}:</strong> {h}</li>)}</ol>}
    <div className="mt-4 flex flex-wrap gap-3">{ok === null ? <button type="button" className="btn btn-main" onClick={check}>Check answer</button> : <button type="button" className="btn" onClick={again}>Try again</button>}
      {ok === null && hints < 4 && !open && q.hints[0] && <button type="button" className="btn" onClick={() => setHints(hints + 1)}>{hints ? 'Next hint' : 'Give me a hint'}</button>}
      <button type="button" className="btn" aria-expanded={open || ok !== null} onClick={() => setOpen(!open)} hidden={ok !== null}>{open ? 'Hide solution' : 'Show solution'}</button>
      <button type="button" className="btn" aria-pressed={saved} onClick={() => change((x) => ({ saved: saved ? x.saved.filter((s) => s !== q.id) : [...x.saved, q.id] }))}>{saved ? 'Saved' : 'Save'}</button></div>
    {(open || ok !== null) && <div className="mt-4"><Solution q={q} /></div>}
  </article>;
}
