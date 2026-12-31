// Written Mains answers. Kept on this device, and copied to the student's private rows after sign-in.
import { useSyncExternalStore } from 'react';
import { onSignOut } from './store';
import { currentUser, db, onAuth } from './supabase';
/** t is the time of the last change, so the newer copy wins when two devices meet. An emptied answer stays as an empty one. */
export type Answer = { text: string; have: string[]; t: number };
type Kept = { owner?: string; due: string[]; all: Record<string, Answer> };
const KEY = 'bb.answers'; const NONE: Kept = { due: [], all: {} };
let cur: Kept = NONE; let read = false; let state: 'device' | 'saving' | 'saved' | 'waiting' = 'device'; const subs = new Set<() => void>();
const tell = () => subs.forEach((f) => f());
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(cur)); } catch { /* private window */ } tell(); };
function get(): Kept {
  if (read) return cur; read = true;
  try { const x = JSON.parse(localStorage.getItem(KEY) ?? 'null');
    if (x?.all && Array.isArray(x.due)) cur = x;
    else if (x && typeof x === 'object') { const all = Object.fromEntries(Object.entries(x as Record<string, Partial<Answer>>).filter(([, v]) => typeof v?.text === 'string').map(([k, v]) => [k, { text: v.text!, have: v.have ?? [], t: 1 }])); cur = { due: Object.keys(all), all }; }
  } catch { /* start empty */ }
  return cur;
}
const sub = (f: () => void) => { subs.add(f); return () => { subs.delete(f); }; };
export const useAnswers = () => useSyncExternalStore(sub, () => get().all, () => NONE.all);
export const useAnswerState = () => useSyncExternalStore(sub, () => state, () => 'device' as const);
let timer: ReturnType<typeof setTimeout> | undefined; let busy: Promise<void> | null = null;
async function work() {
  const me = currentUser()?.id; if (!me) return; state = 'saving'; tell();
  try {
    if (get().owner && cur.owner !== me) cur = NONE; // another student's answers on a shared phone
    const rows = await db.get<{ ref: string; data: Answer }[]>('g1_saved?kind=eq.answer&select=ref,data'); if (currentUser()?.id !== me) return;
    const all = { ...cur.all }; const due = new Set(cur.due); for (const r of rows) if ((r.data.t ?? 0) > (all[r.ref]?.t ?? 0)) { all[r.ref] = r.data; due.delete(r.ref); }
    cur = { owner: me, due: [...due], all }; keep(); const sent = cur;
    if (due.size) await db.upsert('g1_saved', [...due].map((ref) => ({ kind: 'answer', ref, data: all[ref], updated_at: new Date().toISOString() })));
    cur = { ...cur, due: cur.due.filter((k) => cur.all[k] !== sent.all[k]) }; state = cur.due.length ? 'saving' : 'saved'; if (cur.due.length) soon(); keep();
  } catch { state = 'waiting'; soon(20000); tell(); }
}
const run = () => { clearTimeout(timer); busy ??= work().finally(() => { busy = null; }); return busy; };
const soon = (ms = 1500) => { clearTimeout(timer); timer = setTimeout(run, ms); };
export function setAnswer(id: string, x: { text: string; have: string[] }) {
  const c = get(); cur = { ...c, due: c.due.includes(id) ? c.due : [...c.due, id], all: { ...c.all, [id]: { ...x, t: Date.now() } } };
  if (currentUser()) { state = 'saving'; soon(); } keep();
}
let started = false;
export function startAnswers() {
  if (started) return; started = true; let was = '';
  const check = () => { const id = currentUser()?.id ?? ''; if (id === was) return; was = id; if (id) void run(); else { state = 'device'; tell(); } };
  onAuth(check); check();
  onSignOut({ flush: async () => { await run(); if (cur.due.length) await run(); return !cur.due.length; }, clear: () => { cur = NONE; read = true; clearTimeout(timer); state = 'device'; try { localStorage.removeItem(KEY); } catch { /* private window */ } tell(); } });
  document.addEventListener('visibilitychange', () => { if (document.hidden && state === 'saving' && currentUser()) void run(); });
}
