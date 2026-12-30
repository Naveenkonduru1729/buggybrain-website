'use client';
import { LANGS, setLang, useLang, type Lang } from '@/lib/lang';
export function LanguageTabs() {
  const cur = useLang();
  return <div role="group" aria-label="Language / భాష" className="flex rounded-full border border-line bg-panel p-1 text-[.95rem]">{LANGS.map(([k, label]) => <button key={k} type="button" lang={k === 'te' ? 'te' : undefined} aria-pressed={cur === k} onClick={() => setLang(k)} className={`flex-1 rounded-full px-2.5 min-h-10 whitespace-nowrap ${cur === k ? 'bg-main text-onmain font-semibold' : 'text-soft hover:text-ink'}`}>{label}</button>)}</div>;
}
export function LanguageSelect() {
  const cur = useLang();
  return <select aria-label="Language / భాష" value={cur} onChange={(e) => setLang(e.target.value as Lang)} className="h-11 max-w-30 rounded-lg bg-transparent text-ink text-[.95rem]">{LANGS.map(([k, label]) => <option key={k} value={k} className="bg-panel">{label}</option>)}</select>;
}
