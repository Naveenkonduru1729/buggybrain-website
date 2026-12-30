'use client';
import { useEffect, useRef, useState } from 'react';
import { shuffle, type Step } from '@/content/english';
import { Icon } from './icons';
import { isTe, t } from '@/lib/lang';

export const canSpeak = () => typeof window !== 'undefined' && 'speechSynthesis' in window;
export const speak = (w: string, slow = false) => { if (!canSpeak()) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(w); u.lang = 'en-IN'; u.rate = slow ? .55 : .85; speechSynthesis.speak(u); };
const plain = (s: string) => s.toLowerCase().replace(/[^a-z0-9' ]/g, '').replace(/\s+/g, ' ').trim();
const Hear = ({ text, big = false }: { text: string; big?: boolean }) => <span className="inline-flex gap-2"><button type="button" onClick={() => speak(text)} aria-label={t('Listen')} className={`grid place-items-center rounded-full bg-main text-onmain ${big ? 'size-20' : 'size-11'}`}><Icon n="sound" className={big ? 'size-9' : 'size-5'} /></button>{big && <button type="button" className="btn self-center" onClick={() => speak(text, true)}>{t('Slowly')}</button>}</span>;
const optionBase = 'w-full text-left rounded-2xl border-2 px-4 py-3 min-h-13 text-lg';

/* One small task at a time. A wrong answer is explained at once and comes back before the lesson ends. */
export function EnglishLesson({ title, tip, steps, onDone, onClose }: { title: string; tip?: string; steps: Step[]; onDone: (right: number, total: number) => void; onClose: () => void }) {
  const [queue, setQueue] = useState(steps); const [at, setAt] = useState(tip ? -1 : 0); const [state, setState] = useState<'ask' | 'right' | 'wrong'>('ask'); const [picked, setPicked] = useState<string | null>(null);
  const tasks = steps.filter((s) => s.k !== 'word').length; const missed = useRef(new Set<Step>()); const cleared = useRef(0); const top = useRef<HTMLDivElement>(null); const go = useRef<HTMLButtonElement>(null);
  const s = queue[at];
  useEffect(() => { top.current?.scrollIntoView({ block: 'nearest' }); if (s?.k === 'word' || (s?.k === 'pick' && s.ask === 'listen')) speak(s.k === 'word' ? s.en : s.q); if (s?.k === 'build' && s.listen) speak(s.a); }, [s]);
  useEffect(() => { if (state !== 'ask') go.current?.focus({ preventScroll: true }); }, [state]);
  const mark = (ok: boolean) => { setState(ok ? 'right' : 'wrong'); if (ok) cleared.current++; else { missed.current.add(s); setQueue([...queue, s]); } if (s.k === 'gap') speak(s.q.replace('___', s.a)); else if (s.k === 'build' || s.k === 'type') speak(s.a); };
  const next = () => { if (at + 1 >= queue.length) { onDone(tasks - missed.current.size, tasks); return; } setAt(at + 1); setState('ask'); setPicked(null); };
  const full = queue.length ? Math.max(0, at) / queue.length : 0;
  const answer = s && s.k !== 'word' && s.k !== 'match' ? s.k === 'gap' ? s.q.replace('___', s.a) : s.a : '';
  return <div ref={top} className="max-w-xl mx-auto scroll-mt-20">
    <div className="flex items-center gap-3"><button type="button" onClick={onClose} aria-label={t('Close the lesson')} className="grid place-items-center size-11 -ml-2"><Icon n="close" /></button><div className="flex-1 h-3 rounded-full bg-sunk overflow-hidden" role="progressbar" aria-label={t('Lesson progress')} aria-valuenow={Math.round(full * 100)} aria-valuemin={0} aria-valuemax={100}><div className="h-full rounded-full bg-tangedu transition-[width] duration-300" style={{ width: `${full * 100}%` }} /></div></div>
    <h1 className="sr-only">{title}</h1>
    <div className="min-h-80 py-7" key={at}>
      {at < 0 && <><p className="text-soft">{t('Before you start')}</p><p className="font-read text-3xl mt-1">{title}</p><p className="text-xl leading-relaxed mt-4">{tip}</p></>}
      {s?.k === 'word' && <><p className="text-soft">{t('New word')}</p><p className="font-read text-4xl mt-3 mb-4">{s.en}</p><Hear text={s.en} /><p lang="te" className="text-2xl mt-5">{s.te}</p>{s.more && <p className="text-soft text-lg mt-3">{s.more}</p>}<p className="mt-5">{t('Say it aloud once.')}</p></>}
      {s?.k === 'pick' && <><p className="text-soft mb-3">{t(s.ask === 'meaning' ? 'What does this word mean?' : s.ask === 'listen' ? 'Which word do you hear?' : 'Which word has nearly the same meaning?')}</p>{s.ask === 'listen' ? <Hear text={s.q} big /> : <p className="font-read text-4xl">{s.q}</p>}<Options o={s.o} a={s.a} state={state} picked={picked} pick={(o) => { setPicked(o); mark(o === s.a); }} /></>}
      {s?.k === 'gap' && <><p className="text-soft mb-3">{t('Fill the gap')}</p><p className="text-2xl leading-relaxed">{s.q.split('___')[0]}<span className="inline-block min-w-16 border-b-2 border-soft text-center font-semibold">{state === 'ask' ? '\u00a0' : s.a}</span>{s.q.split('___')[1]}</p><Options o={s.o} a={s.a} state={state} picked={picked} pick={(o) => { setPicked(o); mark(o === s.a); }} /></>}
      {s?.k === 'build' && <Build s={s} locked={state !== 'ask'} mark={mark} />}
      {s?.k === 'type' && <Type s={s} locked={state !== 'ask'} mark={mark} />}
      {s?.k === 'match' && <Match pairs={s.pairs} done={() => { cleared.current++; setState('right'); }} slip={() => missed.current.add(s)} />}
    </div>
    <div role="status" className={`rounded-2xl p-5 ${state === 'right' ? 'bg-okbg' : state === 'wrong' ? 'bg-badbg' : ''}`}>
      {state !== 'ask' && <><p className={`text-lg font-semibold ${state === 'right' ? 'text-ok' : 'text-bad'}`}>{t(state === 'right' ? 'Correct' : 'Not yet. You will see this again.')}</p>{answer && <p className="text-lg mt-1">{state === 'wrong' && `${t('Right answer')}: `}<span lang="en">{answer}</span></p>}{s?.k === 'gap' && <p className="mt-1">{isTe() ? s.te : s.en}</p>}</>}
      {(at < 0 || s?.k === 'word' || state !== 'ask') && <button ref={go} type="button" className="btn btn-main w-full mt-4 min-h-13! text-lg" onClick={next}>{t(at < 0 ? 'Begin' : 'Continue')}</button>}
      {state === 'ask' && s?.k === 'pick' && s.ask === 'listen' && <button type="button" className="a min-h-11" onClick={next}>{t('I cannot listen now')}</button>}
    </div></div>;
}
function Options({ o, a, state, picked, pick }: { o: string[]; a: string; state: string; picked: string | null; pick: (x: string) => void }) {
  return <div className="grid gap-3 mt-7">{o.map((x) => <button key={x} type="button" disabled={state !== 'ask'} onClick={() => pick(x)} className={`${optionBase} ${state !== 'ask' && x === a ? 'border-ok bg-okbg opacity-100!' : state === 'wrong' && x === picked ? 'border-bad bg-badbg opacity-100!' : 'border-line bg-panel hover:border-soft'}`}>{x}</button>)}</div>;
}
function Build({ s, locked, mark }: { s: Extract<Step, { k: 'build' }>; locked: boolean; mark: (ok: boolean) => void }) {
  const [put, setPut] = useState<number[]>([]); const [show, setShow] = useState(!s.listen); const tile = 'rounded-xl border-2 border-line bg-panel px-4 min-h-11 text-lg';
  return <><p className="text-soft mb-3">{t(s.listen ? 'Build what you hear' : 'Say this in English')}</p>{s.listen && <Hear text={s.a} big />}{show ? <p lang="te" className="text-2xl leading-relaxed mt-2">{s.te}</p> : <button type="button" className="a min-h-11 mt-2" onClick={() => setShow(true)}>{t('Show the meaning')}</button>}
    <div className="mt-6 min-h-16 border-b-2 border-line flex flex-wrap gap-2 pb-3" aria-label={t('Your sentence')} role="group">{put.map((i) => <button key={i} type="button" disabled={locked} className={tile} onClick={() => setPut(put.filter((x) => x !== i))}>{s.tiles[i]}</button>)}</div>
    <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label={t('Words to use')}>{s.tiles.map((w, i) => <button key={i} type="button" disabled={locked || put.includes(i)} className={`${tile} ${put.includes(i) ? 'invisible' : ''}`} onClick={() => { speak(w); setPut([...put, i]); }}>{w}</button>)}</div>
    {!locked && <button type="button" className="btn btn-main w-full mt-6" disabled={!put.length} onClick={() => mark(plain(put.map((i) => s.tiles[i]).join(' ')) === plain(s.a))}>{t('Check')}</button>}</>;
}
function Type({ s, locked, mark }: { s: Extract<Step, { k: 'type' }>; locked: boolean; mark: (ok: boolean) => void }) {
  const [v, setV] = useState('');
  return <form onSubmit={(e) => { e.preventDefault(); if (!locked && v.trim()) mark(plain(v) === plain(s.a)); }}><p className="text-soft mb-3">{t('Write this in English')}</p><p lang="te" className="text-3xl">{s.te}</p><p className="text-soft mt-2">{t('It starts with {x} and has {n} letters.', { x: s.a[0], n: s.a.replace(/ /g, '').length })}</p><input className="field mt-5 text-xl!" aria-label={t('Your answer')} autoCapitalize="none" autoCorrect="off" autoComplete="off" spellCheck={false} disabled={locked} value={v} onChange={(e) => setV(e.target.value)} />{!locked && <button className="btn btn-main w-full mt-4" disabled={!v.trim()}>{t('Check')}</button>}</form>;
}
function Match({ pairs, done, slip }: { pairs: [string, string][]; done: () => void; slip: () => void }) {
  const [right] = useState(() => shuffle(pairs.map((p) => p[1]))); const [left, setLeft] = useState<string | null>(null); const [ok, setOk] = useState<string[]>([]); const [bad, setBad] = useState<string | null>(null);
  const tap = (te: string) => { if (!left) return; if (pairs.some((p) => p[0] === left && p[1] === te)) { const n = [...ok, left]; setOk(n); setLeft(null); setBad(null); if (n.length === pairs.length) done(); } else { setBad(te); slip(); setTimeout(() => setBad(null), 400); } };
  const gone = (te: string) => ok.some((e) => pairs.find((p) => p[0] === e)![1] === te);
  return <><p className="text-soft mb-4">{t('Match the pairs. Tap an English word, then its meaning.')}</p><div className="grid grid-cols-2 gap-3"><div className="grid gap-3 content-start">{pairs.map(([en]) => <button key={en} type="button" aria-pressed={left === en} disabled={ok.includes(en)} onClick={() => { speak(en); setLeft(en); }} className={`${optionBase} ${left === en ? 'border-main bg-sunk' : 'border-line bg-panel'}`}>{en}</button>)}</div><div className="grid gap-3 content-start">{right.map((te) => <button key={te} type="button" lang="te" disabled={gone(te) || !left} onClick={() => tap(te)} className={`${optionBase} ${gone(te) ? '' : 'opacity-100!'} ${bad === te ? 'border-bad nudge' : 'border-line bg-panel'}`}>{te}</button>)}</div></div></>;
}
