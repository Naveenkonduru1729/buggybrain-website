'use client';
import { useEffect, useId, useState } from 'react';
import { toNumber } from './mark';
type Box = Record<string, number>;
/** What each line does. Whole-number division cuts towards zero, as C does since C99. */
export function trace(a: number, b: number): { line: string; mem: Box; put: string; say: string }[] {
  const q = Math.trunc(a / b) || 0, r = a % b || 0; const s = (line: string, mem: Box, put: string, say: string) => ({ line, mem, put, say });
  return [
    s(`int a = ${a};`, { a }, 'a', `A box called a is made. It holds ${a}.`),
    s(`int b = ${b};`, { a, b }, 'b', `A second box, b, holds ${b}.`),
    s('int q = a / b;', { a, b, q }, 'q', `${a} ÷ ${b} is ${Number((a / b).toFixed(2))}. C keeps only the whole part, ${q}.`),
    s('int r = a % b;', { a, b, q, r }, 'r', `What is left: ${a} - (${q} × ${b}) = ${r}.`),
    s('int x = a++;', { a: a + 1, b, q, r, x: a }, 'x', `x takes the old value of a, ${a}. Then a grows to ${a + 1}.`),
    s('int y = ++b;', { a: a + 1, b: b + 1, q, r, x: a, y: b + 1 }, 'y', `b grows to ${b + 1} first. Then y takes the new value, ${b + 1}.`),
  ];
}
export function Tracer() {
  const id = useId(); const [A, setA] = useState('17'); const [B, setB] = useState('5'); const [at, setAt] = useState(0); const [guess, setGuess] = useState(''); const [reply, setReply] = useState(''); const [play, setPlay] = useState(false);
  const a = toNumber(A), b = toNumber(B); const whole = (n: number) => Number.isInteger(n) && Math.abs(n) <= 9999;
  const err = !whole(a) || !whole(b) ? 'Use whole numbers from -9999 to 9999.' : b === 0 ? 'b cannot be 0. Dividing by zero has no answer, and the program would crash.' : '';
  const steps = err ? [] : trace(a, b); const now = steps[at - 1]; const next = steps[at];
  const go = () => { if (!next) return; const g = toNumber(guess); setReply(guess.trim() === '' ? '' : g === next.mem[next.put] ? `Your guess was right: ${next.put} is ${g}.` : `You guessed ${guess.trim()}. ${next.put} is ${next.mem[next.put]}.`); setGuess(''); setAt(at + 1); };
  const reset = () => { setAt(0); setGuess(''); setReply(''); setPlay(false); };
  useEffect(() => { if (!play) return; if (at >= 6) { setPlay(false); return; } const k = setTimeout(() => { setReply(''); setAt(at + 1); }, 1800); return () => clearTimeout(k); }, [play, at]);
  return <section className="panel p-4 sm:p-5" aria-label="Memory lab"><h3 className="text-lg">Memory lab</h3><p className="text-soft mt-1">Run the program one line at a time and watch the boxes change. Guess before each step.</p>
    <div className="mt-4 flex flex-wrap gap-4">{([['a', A, setA], ['b', B, setB]] as const).map(([n, v, set]) => <label key={n} className="w-28">Start {n} at<input id={`${id}${n}`} className="field mt-1" inputMode="text" autoComplete="off" value={v} onChange={(e) => { set(e.target.value); reset(); }} /></label>)}</div>
    {err ? <p role="alert" className="mt-4 rounded-xl bg-badbg text-bad px-4 py-3">{err}</p> : <>
      <ol className="mt-4 rounded-xl bg-sunk py-2 overflow-x-auto">{steps.map((s, i) => <li key={s.line} aria-current={i === at - 1 ? 'step' : undefined} className={`px-4 py-1 ${i === at - 1 ? 'row-on font-semibold' : i >= at ? 'text-soft' : ''}`}><code>{s.line}</code></li>)}</ol>
      <dl className="mt-4 grid grid-cols-3 sm:grid-cols-6 gap-2">{['a', 'b', 'q', 'r', 'x', 'y'].map((k) => { const v = now?.mem[k]; const hot = !!now && steps[at - 2]?.mem[k] !== v; return <div key={k} className={`rounded-xl border-2 text-center py-2 ${v === undefined ? 'border-dashed border-line' : hot ? 'border-main bg-sunk' : 'border-line'}`}><dt className="text-soft">{k}</dt><dd className="text-xl font-semibold tabular-nums min-h-8">{v ?? <span className="sr-only">not made yet</span>}</dd></div>; })}</dl>
      <div role="status" className="mt-4 min-h-14">{reply && <p className="font-semibold">{reply}</p>}<p>{now ? now.say : 'Nothing has run yet. No box exists.'}</p></div>
      {next && !play && <label className="block mt-3 max-w-72">Guess: what will {next.put} hold?<input className="field mt-1" inputMode="text" autoComplete="off" value={guess} onChange={(e) => setGuess(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') go(); }} /></label>}
      <div className="mt-4 flex flex-wrap gap-3"><button type="button" className="btn btn-main" disabled={!next || play} onClick={go}>Next line</button><button type="button" className="btn" disabled={!at || play} onClick={() => { setAt(at - 1); setReply(''); }}>Back</button><button type="button" className="btn" disabled={!next && !play} onClick={() => setPlay(!play)}>{play ? 'Pause' : 'Play'}</button><button type="button" className="btn" disabled={!at} onClick={reset}>Start again</button></div></>}
  </section>;
}
