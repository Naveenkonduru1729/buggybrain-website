// The site language. One language at a time; only vocabulary and grammar show both.
import { useSyncExternalStore } from 'react';
export type Lang = 'en' | 'te';
export const LANGS: [Lang, string][] = [['en', 'English'], ['te', 'తెలుగు']];
const KEY = 'bb.lang';
let cur: Lang = 'en'; // pages are pre-built in English; the saved choice is applied after the first paint
let TE: Record<string, string> = {}; // fetched only when a reader picks Telugu
const subs = new Set<() => void>();
const show = () => { const d = document.documentElement; d.lang = cur === 'te' ? 'te' : 'en'; d.dataset.lang = cur; d.dataset.ready = '1'; subs.forEach((f) => f()); };
export const lang = () => cur;
async function apply(l: Lang) {
  if (l === 'te') try { TE = (await import('@/content/te')).TE; } catch { l = 'en'; }
  cur = l; show();
}
export function startLang() { let v: string | null = null; try { v = localStorage.getItem(KEY); } catch { /* ignore */ } void apply(v === 'te' ? 'te' : 'en'); }
export function setLang(l: Lang) { void apply(l); try { localStorage.setItem(KEY, l); } catch { /* ignore */ } }
export const useLang = () => useSyncExternalStore((f) => { subs.add(f); return () => { subs.delete(f); }; }, lang, () => 'en' as Lang);
/** Telugu text when the site is in Telugu, otherwise the English given. {name} is filled from vars. */
export function t(s: string, vars?: Record<string, string | number>): string {
  const x = cur === 'te' ? TE[s] ?? s : s;
  return vars ? x.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? '')) : x;
}
/** Picks the name of a lesson, paper or topic that carries its own Telugu title. */
export const nameOf = (x: { title: string; te: string }) => cur === 'te' ? x.te : x.title;
export const isTe = () => cur === 'te';
