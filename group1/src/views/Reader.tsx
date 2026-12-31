'use client';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { Head } from '@/components/ui';
import { DOCS, readHref, type Doc } from '@/content/docs';
import { dropFile, getFile, keepFile } from '@/lib/files';
import { isTe, t } from '@/lib/lang';

/* PDF.js is kept in public/pdfjs (Mozilla, Apache 2.0) and is fetched only when a file is opened. */
type Task = { promise: Promise<unknown>; cancel: () => void };
type Page = { getViewport: (o: { scale: number }) => { width: number; height: number }; render: (o: object) => Task };
type Pdf = { numPages: number; getPage: (n: number) => Promise<Page> };
type Load = { promise: Promise<Pdf>; destroy: () => Promise<void> };
type Lib = { GlobalWorkerOptions: { workerSrc: string }; getDocument: (o: object) => Load };
let lib: Promise<Lib> | null = null;
function pdfjs(): Promise<Lib> {
  const url = '/pdfjs/pdf.min.mjs';
  lib ??= (import(/* webpackIgnore: true */ /* turbopackIgnore: true */ url) as Promise<Lib>).then((m) => { m.GlobalWorkerOptions.workerSrc = '/pdfjs/pdf.worker.min.mjs'; return m; }).catch((e) => { lib = null; throw e; });
  return lib;
}
const spot = (id: string) => `bb.pdf.${id}`;
const nameOf = (d: Doc) => isTe() && d.te ? d.te : d.title;
const fileName = (d: Doc) => `${d.title.replace(/[^\w\s-]/g, '').replace(/\s+/g, ' ')}.pdf`;

function Sheet({ pdf, n, width, ratio, onSeen }: { pdf: Pdf; n: number; width: number; ratio: number; onSeen: (n: number) => void }) {
  const box = useRef<HTMLDivElement>(null); const cv = useRef<HTMLCanvasElement>(null); const [near, setNear] = useState(false); const [shape, setShape] = useState(ratio); const [bad, setBad] = useState(false);
  useEffect(() => { const el = box.current!; const a = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: '900px 0px' }); const b = new IntersectionObserver(([e]) => { if (e.isIntersecting) onSeen(n); }, { rootMargin: '-45% 0px -54% 0px' }); a.observe(el); b.observe(el); return () => { a.disconnect(); b.disconnect(); }; }, [n, onSeen]);
  useEffect(() => {
    const c = cv.current; if (!near || !c || !width) return; let off = false; let task: Task | null = null;
    pdf.getPage(n).then((pg) => {
      if (off) return; const base = pg.getViewport({ scale: 1 }); setShape(base.height / base.width);
      const px = Math.min(width * Math.min(devicePixelRatio || 1, 2), 3200); const v = pg.getViewport({ scale: px / base.width });
      c.width = Math.floor(v.width); c.height = Math.floor(v.height); task = pg.render({ canvas: c, viewport: v }); return task.promise.then(() => setBad(false));
    }).catch((e: Error) => { if (!off && e?.name !== 'RenderingCancelledException') setBad(true); });
    return () => { off = true; task?.cancel(); if (c) { c.width = 0; c.height = 0; } };
  }, [near, pdf, n, width]);
  return <div ref={box} id={`page-${n}`} className="bg-white mx-auto mb-3 shadow-sm scroll-mt-32 relative" style={{ width, height: width * shape }}><canvas ref={cv} role="img" aria-label={t('Page {n}', { n })} className="block w-full h-full" />{bad && <p className="absolute inset-0 grid place-items-center text-[#a13a31]">{t('This page could not be shown.')}</p>}</div>;
}

/** All pages below each other. Only the pages near the screen are drawn. */
function Pages({ data, id, bar }: { data: Blob; id: string; bar: ReactNode }) {
  const [pdf, setPdf] = useState<Pdf | null>(null); const [fail, setFail] = useState(''); const [zoom, setZoom] = useState(1); const [wide, setWide] = useState(0); const [ratio, setRatio] = useState(1.414); const [now, setNow] = useState(1); const [typed, setTyped] = useState<string | null>(null); const area = useRef<HTMLDivElement>(null);
  useEffect(() => { let off = false; let load: Load | null = null; setPdf(null); setFail('');
    (async () => { try { const [L, bytes] = await Promise.all([pdfjs(), data.arrayBuffer()]); if (off) return; load = L.getDocument({ data: new Uint8Array(bytes), cMapUrl: '/pdfjs/cmaps/', cMapPacked: true, standardFontDataUrl: '/pdfjs/standard_fonts/', wasmUrl: '/pdfjs/wasm/' }); const d = await load.promise; const v = (await d.getPage(1)).getViewport({ scale: 1 }); if (!off) { setRatio(v.height / v.width); setPdf(d); } }
      catch (e) { if (!off) setFail((e as Error)?.name === 'PasswordException' ? 'This PDF has a password, so it cannot be opened here.' : 'This file could not be opened. Check that it is a PDF.'); } })();
    return () => { off = true; void load?.destroy(); }; }, [data]);
  useEffect(() => { const el = area.current; if (!el) return; const o = new ResizeObserver(() => setWide(el.clientWidth)); o.observe(el); setWide(el.clientWidth); return () => o.disconnect(); }, []);
  const go = useCallback((n: number) => document.getElementById(`page-${n}`)?.scrollIntoView(), []);
  const ready = !!pdf && wide > 0; const all = pdf?.numPages ?? 0;
  useEffect(() => { if (!ready) return; let n = 1; try { n = Number(localStorage.getItem(spot(id))) || 1; } catch { /* start at the first page */ } if (n > 1) requestAnimationFrame(() => go(n)); }, [ready, id, go]);
  const seen = useCallback((n: number) => { setNow(n); try { localStorage.setItem(spot(id), String(n)); } catch { /* private window */ } }, [id]);
  const scale = (z: number) => { const n = now; setZoom(z); requestAnimationFrame(() => requestAnimationFrame(() => go(n))); };
  const B = 'grid place-items-center size-11 text-xl rounded-lg hover:bg-sunk disabled:opacity-40';
  return <div>
    <div className="sticky top-14 lg:top-0 z-10 -mx-4 sm:-mx-6 lg:mx-0 px-3 bg-panel border-y border-line lg:border lg:rounded-xl flex items-center justify-between gap-2 min-h-13">
      <form className="flex items-center gap-1.5" onSubmit={(e) => { e.preventDefault(); const n = Number(typed); if (n >= 1 && n <= all) go(Math.floor(n)); setTyped(null); }}><label className="flex items-center gap-1.5"><span className="sr-only sm:not-sr-only">{t('Page')}</span><input inputMode="numeric" className="field w-14! px-2! text-center" value={typed ?? String(now)} onFocus={(e) => { setTyped(String(now)); e.target.select(); }} onChange={(e) => setTyped(e.target.value.replace(/\D/g, ''))} onBlur={() => setTyped(null)} /></label><span className="text-soft whitespace-nowrap">/ {all || '…'}</span></form>
      <div className="flex items-center"><button type="button" className={B} aria-label={t('Smaller')} disabled={zoom <= 0.5} onClick={() => scale(Math.max(0.5, zoom - 0.25))}>−</button><span className="w-12 text-center tabular-nums max-[22rem]:sr-only" aria-live="polite">{Math.round(zoom * 100)}%</span><button type="button" className={B} aria-label={t('Larger')} disabled={zoom >= 3} onClick={() => scale(Math.min(3, zoom + 0.25))}>+</button>{bar}</div></div>
    <div ref={area} className="mt-3 overflow-x-auto min-h-64" tabIndex={0} role="region" aria-label={t('Pages of the PDF')}>{fail ? <p role="alert" className="panel p-5">{t(fail)}</p> : !ready ? <p role="status" className="p-5">{t('Opening the PDF…')}</p> : Array.from({ length: all }, (_, i) => <Sheet key={i} pdf={pdf!} n={i + 1} width={Math.floor(wide * zoom)} ratio={ratio} onSeen={seen} />)}</div></div>;
}

const Pick = ({ onFile, main }: { onFile: (f: File) => void; main?: boolean }) => <label className={`btn ${main ? 'btn-main' : ''} cursor-pointer focus-within:outline-2`}>{t('Open a PDF from this device')}<input type="file" accept="application/pdf,.pdf" className="sr-only" onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ''; if (f) onFile(f); }} /></label>;
const Down = ({ d }: { d: Doc }) => d.kind === 'own' ? <a className="btn ml-1" href={d.url} download={fileName(d)}>{t('Download')}</a> : <a className="btn ml-1" href={d.url} target="_blank" rel="noreferrer">{t('Download')}</a>;

export function Reader() {
  const [doc, setDoc] = useState<Doc | null | undefined>(undefined); const [data, setData] = useState<Blob | null>(null); const [state, setState] = useState<'load' | 'ready' | 'error' | 'ask'>('load'); const [own, setOwn] = useState(''); const [view, setView] = useState(false); const [kept, setKept] = useState(false);
  useEffect(() => { setView(navigator.pdfViewerEnabled === true && matchMedia('(min-width: 64rem)').matches); const id = new URLSearchParams(location.search).get('doc'); setDoc(id ? DOCS.find((x) => x.id === id) ?? null : null); }, []);
  const fetchOwn = useCallback((d: Doc) => { setState('load'); fetch(d.url).then((r) => { if (!r.ok) throw new Error(); return r.blob(); }).then((b) => { setData(b); setState('ready'); }).catch(() => setState('error')); }, []);
  useEffect(() => { if (!doc) return; if (doc.kind === 'own') fetchOwn(doc); else void getFile(doc.id).then((b) => { if (b) { setData(b); setKept(true); setState('ready'); } else setState('ask'); }); }, [doc, fetchOwn]);
  const take = (f: File) => { setData(f); setState('ready'); if (doc) void keepFile(doc.id, f).then(setKept); else setOwn(f.name); };
  if (doc === undefined) return <p role="status">{t('Opening the PDF…')}</p>;
  if (!doc) return data ? <><Link className="a inline-flex items-center min-h-11" href="/digital-library/">{t('Digital Library')}</Link><h1 className="text-2xl! break-words mb-4">{own}</h1><Pages key={own} data={data} id="own" bar={null} /></> : <><Head title="PDF reader" te="పీడీఎఫ్ రీడర్">{t('Read our notes and the official papers here. You can also open a PDF of your own.')}</Head><Pick onFile={take} main /><p className="text-soft mt-3">{t('Your file stays on your device. It is not uploaded.')}</p>
    {(['gate', 'group1'] as const).map((e) => <section key={e} className="mt-9"><h2>{t(e === 'gate' ? 'GATE Computer Science' : 'Telangana Group 1')}</h2><div className="panel rows mt-3 overflow-hidden">{DOCS.filter((d) => d.exam === e).map((d) => <a key={d.id} href={readHref(d.id)} className="block px-4 py-3 hover:bg-sunk"><span className="a">{nameOf(d)}</span><span className="block text-soft text-[.95rem]">{d.by}</span></a>)}</div></section>)}</>;
  const back = doc.exam === 'gate' ? (doc.kind === 'own' ? ['/gate-preparation/tools/formulas/', 'Formulas'] : ['/gate-preparation/tools/papers/', 'Past papers']) : ['/digital-library/', 'Digital Library'];
  return <><Link className="a inline-flex items-center min-h-11" href={back[0]}>{t(back[1])}</Link><h1 className="text-2xl! sm:text-3xl! break-words">{nameOf(doc)}</h1><p className="text-soft mt-1 mb-4">{t(doc.kind === 'own' ? 'Written by BuggyBrain with AI help. No teacher has checked it yet.' : 'This file belongs to {x}.', { x: doc.by })}</p>
    {state === 'ready' && data ? <><Pages data={data} id={doc.id} bar={<Down d={doc} />} />{kept && <p className="mt-5 text-soft">{t('This file is saved in this browser only.')} <button type="button" className="a min-h-11" onClick={() => { void dropFile(doc.id).then((gone) => { if (gone) { setKept(false); setData(null); setState('ask'); } }); }}>{t('Remove it')}</button></p>}</>
      : state === 'error' ? <div role="alert" className="panel p-5"><p>{t('The file could not be loaded. Check your connection.')}</p><button type="button" className="btn mt-3" onClick={() => fetchOwn(doc)}>{t('Try again')}</button></div>
      : state === 'load' ? <p role="status">{t('Opening the PDF…')}</p>
      : view ? <><div className="flex flex-wrap items-center gap-3 mb-3"><Down d={doc} /><Pick onFile={take} /></div><iframe title={doc.title} src={doc.url} className="w-full h-[calc(100dvh-7rem)] rounded-xl border border-line bg-white" /><p className="text-soft mt-3">{t('Shown straight from the server of {x}. If the box stays empty, download the file and open it with the second button.', { x: doc.by })}</p></>
      : <div className="panel p-5 sm:p-7"><ol className="space-y-6"><li><h2 className="text-lg!">{t('1. Download the file from {x}', { x: doc.by })}</h2><p className="text-soft mt-1 mb-3">{t('We found no rule that lets us keep a copy, so the file comes from its owner.')}</p><a className="btn btn-main" href={doc.url} target="_blank" rel="noreferrer">{t('Download PDF')}</a></li><li><h2 className="text-lg!">{t('2. Open it here')}</h2><p className="text-soft mt-1 mb-3">{t('Choose the downloaded file. Next time it opens here at once, at the page where you stopped.')}</p><Pick onFile={take} /></li></ol></div>}</>;
}
