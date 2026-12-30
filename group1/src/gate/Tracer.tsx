'use client';
import { useEffect, useId, useState } from 'react';
import type { Lab } from './labs';
import { toNumber } from './mark';
/** Steps through one of the programs in labs.ts. */
export function Tracer({ lab }: { lab: Lab }) {
  const id = useId(); const [vals, setVals] = useState(() => lab.inputs.map((x) => String(x[1]))); const [at, setAt] = useState(0); const [guess, setGuess] = useState(''); const [reply, setReply] = useState(''); const [play, setPlay] = useState(false);
  const v = vals.map(toNumber); const wrong = lab.inputs.find(([, , lo, hi], i) => !Number.isInteger(v[i]) || v[i] < lo || v[i] > hi); const err = wrong ? `Use whole numbers from ${wrong[2]} to ${wrong[3]}${lab.inputs.length > 1 ? ` for ${wrong[0]}` : ''}.` : lab.bad?.(v) ?? '';
  const steps = err ? [] : lab.run(v); const code = err ? [] : lab.code(v); const now = steps[at - 1]; const next = steps[at]; const n = steps.length;
  const go = () => { if (!next) return; const g = guess.trim(); const real = next.ask ? String(next.mem[next.ask]) : ''; const same = g.replace(/^'|'$/g, '').toUpperCase() === real.toUpperCase() || toNumber(g) === Number(real); setReply(!g || !next.ask ? '' : same ? `Your guess was right: ${next.ask} is ${real}.` : `You guessed ${g}. ${next.ask} is ${real}.`); setGuess(''); setAt(at + 1); };
  const reset = () => { setAt(0); setGuess(''); setReply(''); setPlay(false); };
  useEffect(() => { if (!play) return; if (at >= n) { setPlay(false); return; } const k = setTimeout(() => { setReply(''); setAt(at + 1); }, 1800); return () => clearTimeout(k); }, [play, at, n]);
  const before = steps[at - 2];
  return <section className="panel p-4 sm:p-5" aria-label={lab.title}><h3 className="text-lg">{lab.title}</h3><p className="text-soft mt-1">{lab.intro}</p>
    {lab.inputs.length > 0 && <div className="mt-4 flex flex-wrap gap-4">{lab.inputs.map(([name], i) => <label key={name} className="w-28">Value of {name}<input id={`${id}${i}`} className="field mt-1" inputMode="text" autoComplete="off" value={vals[i]} onChange={(e) => { setVals(vals.map((x, k) => k === i ? e.target.value : x)); reset(); }} /></label>)}</div>}
    {err ? <p role="alert" className="mt-4 rounded-xl bg-badbg text-bad px-4 py-3">{err}</p> : <>
      <ol className="mt-4 rounded-xl bg-sunk py-2 overflow-x-auto">{code.map((line, i) => <li key={i} aria-current={now?.at === i ? 'step' : undefined} className={`px-4 py-0.5 whitespace-pre ${now?.at === i ? 'row-on font-semibold' : ''}`}><code>{line}</code></li>)}</ol>
      <dl className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(5.5rem,1fr))] gap-2">{lab.boxes.map((k) => { const x = now?.mem[k]; const hot = !!now && before?.mem[k] !== x; return <div key={k} className={`rounded-xl border-2 text-center py-2 ${x === undefined ? 'border-dashed border-line' : hot ? 'border-main bg-sunk' : 'border-line'}`}><dt className="text-soft">{k}</dt><dd className="text-xl font-semibold tabular-nums min-h-8">{x ?? <span className="sr-only">no value</span>}</dd></div>; })}</dl>
      {now?.wait && <div className="mt-4"><h4 className="text-soft">{lab.pile ? lab.pile[now.wait.length ? 0 : 1] : now.wait.length ? 'Calls that are open, newest on top' : 'No call is open'}</h4><ol className="mt-1 max-w-48">{(!lab.pile && lab.boxes.length > 1 ? [...now.wait].reverse() : now.wait).map((w, i) => <li key={`${w}${i}`} className="border border-line bg-bg px-3 py-1 first:rounded-t-lg last:rounded-b-lg"><code>{w}</code></li>)}</ol></div>}
      <div role="status" className="mt-4 min-h-14">{reply && <p className="font-semibold">{reply}</p>}<p>{now ? now.say : 'Nothing has run yet.'}</p></div>
      {next?.ask && !play && <label className="block mt-3 max-w-72">Guess: what will {next.ask} hold?<input className="field mt-1" inputMode="text" autoComplete="off" value={guess} onChange={(e) => setGuess(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') go(); }} /></label>}
      <div className="mt-4 flex flex-wrap gap-3"><button type="button" className="btn btn-main" disabled={!next || play} onClick={go}>Next line</button><button type="button" className="btn" disabled={!at || play} onClick={() => { setAt(at - 1); setReply(''); }}>Back</button><button type="button" className="btn" disabled={!next && !play} onClick={() => setPlay(!play)}>{play ? 'Pause' : 'Play'}</button><button type="button" className="btn" disabled={!at} onClick={reset}>Start again</button></div></>}
  </section>;
}
