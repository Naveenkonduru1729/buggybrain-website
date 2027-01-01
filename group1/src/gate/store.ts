// GATE progress. Kept on this device, and copied to the student's private row after sign-in.
import { useSyncExternalStore } from 'react';
import { istDate, onSignOut } from '@/lib/store';
import { currentUser, db, onAuth } from '@/lib/supabase';
type Try = { q: string; ok: boolean; helped: boolean; at: string; k?: number };
type Done = { lesson: string; score: number; max: number; at: string; k?: number };
export type Gate = { done: Record<string, string>; tries: Try[]; cards: Record<string, { step: number; due: string }>; saved: string[]; notes: Record<string, string>; tests: Done[]; last?: string; owner?: string;
  /** When each thing last changed, so that the newer one wins when two devices meet. */ t: Record<string, number> };
const KEY = 'bb.gate'; const EMPTY: Gate = { done: {}, tries: [], cards: {}, saved: [], notes: {}, tests: [], t: {} };
let cur: Gate = EMPTY; let read = false; let status: 'device' | 'saving' | 'saved' | 'waiting' = 'device'; const subs = new Set<() => void>();
const tell = () => subs.forEach((s) => s()); const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(cur)); } catch { /* private window */ } tell(); };
const get = () => { if (!read) { read = true; try { cur = { ...EMPTY, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') }; } catch { /* start empty */ } } return cur; };
/** The saved state right now. Effects use this, because the first paint still shows an empty state. */
export const saved = () => get();
const sub = (f: () => void) => { subs.add(f); return () => { subs.delete(f); }; };
export const useGate = () => useSyncExternalStore(sub, get, () => EMPTY);
export const useSaving = () => useSyncExternalStore(sub, () => status, () => 'device' as const);
const flat = (g: Gate): Record<string, unknown> => ({ ...Object.fromEntries(Object.entries(g.done).map(([k, v]) => [`done:${k}`, v])), ...Object.fromEntries(Object.entries(g.cards).map(([k, v]) => [`cards:${k}`, v])), ...Object.fromEntries(Object.entries(g.notes).map(([k, v]) => [`notes:${k}`, v])), ...Object.fromEntries(g.saved.map((k) => [`saved:${k}`, true])), ...(g.last ? { 'last:': g.last } : {}) });
/** Joins two copies. For each item the newer change wins, and that includes undoing something. */
export function merge(a: Gate, b: Gate): Gate {
  const A = flat(a), B = flat(b); const out: Gate = { ...EMPTY, done: {}, cards: {}, notes: {}, saved: [], t: {} };
  for (const k of new Set([...Object.keys(A), ...Object.keys(B), ...Object.keys(a.t), ...Object.keys(b.t)])) {
    const ta = a.t[k] ?? 0, tb = b.t[k] ?? 0; const v = ta === tb ? A[k] ?? B[k] : ta > tb ? A[k] : B[k]; if (ta || tb) out.t[k] = Math.max(ta, tb); if (v === undefined) continue;
    const i = k.indexOf(':'), kind = k.slice(0, i), id = k.slice(i + 1);
    if (kind === 'saved') out.saved.push(id); else if (kind === 'last') out.last = v as string; else (out[kind as 'done'] as Record<string, unknown>)[id] = v;
  }
  const join = <T extends { at: string; k?: number }>(x: T[], y: T[], max: number) => [...new Map([...x, ...y].map((r) => [JSON.stringify(Object.entries(r).sort()), r])).values()].sort((p, q) => p.at.localeCompare(q.at) || (p.k ?? 0) - (q.k ?? 0)).slice(-max);
  out.tries = join(a.tries, b.tries, 1500); out.tests = join(a.tests, b.tests, 200); return out;
}
let timer: ReturnType<typeof setTimeout> | undefined; let busy: Promise<void> | null = null;
async function push() {
  const me = currentUser()?.id; if (!me) return;
  status = 'saving'; tell();
  try {
    const rows = await db.get<{ data: Partial<Gate> }[]>('gt_progress?select=data'); if (currentUser()?.id !== me) return;
    if (get().owner && cur.owner !== me) cur = EMPTY; // another student's work on a shared phone
    cur = { ...merge(cur, { ...EMPTY, ...rows[0]?.data }), owner: me }; const sent = cur; keep();
    const { owner: _, ...data } = sent; void _; await db.upsert('gt_progress', { data, updated_at: new Date().toISOString() });
    status = cur === sent ? 'saved' : 'saving'; if (cur !== sent) later2();
  } catch { status = 'waiting'; later2(20000); }
  tell();
}
const run = () => { clearTimeout(timer); busy ??= push().finally(() => { busy = null; }); return busy; };
const later2 = (ms = 1500) => { clearTimeout(timer); timer = setTimeout(run, ms); };
export function change(f: (g: Gate) => Partial<Gate>) {
  const g = get(); const next = { ...g, ...f(g) }; const A = flat(g), B = flat(next); const t = { ...g.t }; const now = Date.now();
  for (const k of new Set([...Object.keys(A), ...Object.keys(B)])) if (JSON.stringify(A[k]) !== JSON.stringify(B[k])) t[k] = now;
  cur = { ...next, t }; if (currentUser()) { status = 'saving'; later2(); } keep();
}
let started = false;
/** Called once when the site opens. Brings in the account's copy after sign-in. */
export function startGate() {
  if (started) return; started = true; let was = '';
  const check = () => { const id = currentUser()?.id ?? ''; if (id === was) return; was = id; if (id) void run(); else { status = 'device'; tell(); } };
  onAuth(check); check();
  onSignOut({ flush: async () => { if (status !== 'saved') await run(); if (status === 'saving') await run(); return status === 'saved'; }, clear: () => { clearTimeout(timer); cur = EMPTY; read = true; status = 'device'; try { localStorage.removeItem(KEY); } catch { /* private window */ } tell(); } });
  document.addEventListener('visibilitychange', () => { if (document.hidden && status === 'saving' && currentUser()) void run(); });
}
/** Study days. Each one is a small note, so it is saved in the account and older answers may be dropped without losing it. */
const DAY = '~d:'; const withDay = (g: Gate): Gate['notes'] => { const k = DAY + istDate(); return g.notes[k] ? g.notes : { ...g.notes, [k]: '1' }; };
export const studyDays = (g: Gate): string[] => [...Object.keys(g.notes).filter((k) => k.startsWith(DAY)).map((k) => k.slice(DAY.length)), ...Object.values(g.done), ...g.tries.map((x) => x.at), ...g.tests.map((x) => x.at)];
/** Marks today as a study day. */
export const markDay = () => { if (withDay(get()) !== get().notes) change((g) => ({ notes: withDay(g) })); };
const GAPS = [1, 7, 30];
export const later = (days: number) => istDate(new Date(Date.now() + days * 864e5));
export const recall = (id: string, knew: boolean) => change((g) => { const step = knew ? Math.min((g.cards[id]?.step ?? -1) + 1, GAPS.length - 1) : -1; return { notes: withDay(g), cards: { ...g.cards, [id]: { step, due: later(knew ? GAPS[step] : 1) } } }; });
export const addTry = (q: string, ok: boolean, helped: boolean) => change((g) => ({ notes: withDay(g), tries: [...g.tries, { q, ok, helped, at: istDate(), k: Date.now() }].slice(-1500) }));
export const addTest = (lesson: string, score: number, max: number) => change((g) => ({ notes: withDay(g), tests: [...g.tests, { lesson, score: Math.round(score * 100) / 100, max, at: istDate(), k: Date.now() }].slice(-200) }));
/** Accuracy counts only answers given without a hint. Below ten answers it says so instead of showing a number. */
export const accuracy = (g: Gate) => { const own = g.tries.filter((t) => !t.helped); return own.length < 10 ? { need: 10 - own.length } : { value: Math.round(100 * own.filter((t) => t.ok).length / own.length), n: own.length }; };
