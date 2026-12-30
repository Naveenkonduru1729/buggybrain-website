// GATE progress. Kept on this device until the private database is ready.
import { useSyncExternalStore } from 'react';
import { istDate } from '@/lib/store';
type Try = { q: string; ok: boolean; helped: boolean; at: string };
export type Gate = { done: Record<string, string>; tries: Try[]; cards: Record<string, { step: number; due: string }>; saved: string[]; notes: Record<string, string>; tests: { lesson: string; score: number; max: number; at: string }[]; last?: string };
const KEY = 'bb.gate'; const EMPTY: Gate = { done: {}, tries: [], cards: {}, saved: [], notes: {}, tests: [] };
let cur: Gate = EMPTY; let read = false; const subs = new Set<() => void>();
const get = () => { if (!read) { read = true; try { cur = { ...EMPTY, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') }; } catch { /* start empty */ } } return cur; };
/** The saved state right now. Effects use this, because the first paint still shows an empty state. */
export const saved = () => get();
export function change(f: (g: Gate) => Partial<Gate>) { const g = get(); cur = { ...g, ...f(g) }; try { localStorage.setItem(KEY, JSON.stringify(cur)); } catch { /* private window */ } subs.forEach((s) => s()); }
export const useGate = () => useSyncExternalStore((f) => { subs.add(f); return () => { subs.delete(f); }; }, get, () => EMPTY);
const GAPS = [1, 7, 30];
export const later = (days: number) => istDate(new Date(Date.now() + days * 864e5));
export const recall = (id: string, knew: boolean) => change((g) => { const step = knew ? Math.min((g.cards[id]?.step ?? -1) + 1, GAPS.length - 1) : -1; return { cards: { ...g.cards, [id]: { step, due: later(knew ? GAPS[step] : 1) } } }; });
export const addTry = (q: string, ok: boolean, helped: boolean) => change((g) => ({ tries: [...g.tries, { q, ok, helped, at: istDate() }].slice(-2000) }));
/** Accuracy counts only answers given without a hint. Below ten answers it says so instead of showing a number. */
export const accuracy = (g: Gate) => { const own = g.tries.filter((t) => !t.helped); return own.length < 10 ? { need: 10 - own.length } : { value: Math.round(100 * own.filter((t) => t.ok).length / own.length), n: own.length }; };
