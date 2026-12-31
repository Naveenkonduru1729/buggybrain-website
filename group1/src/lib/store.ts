// Student progress. Kept on this device for guests; copied to the student's private rows after sign-in.
import { useEffect, useState, useSyncExternalStore } from 'react';
import { isTe, t } from './lang';
import { auth, currentUser, db, loadSession, onAuth, type User } from './supabase';

export type Kind = 'lesson' | 'bookmark' | 'read' | 'word' | 'day' | 'library' | 'english';
export type Item = { id: string; subject: string; topic: string; difficulty: string; stem: string; options: string[]; reference: string; correct: number; chosen: number | null; explanation: string };
export type Graded = { total: number; max: number; score: number; correct: number; incorrect: number; unattempted: number; items: Item[]; saved: boolean; seconds?: number };
export type Result = { slug: string; title: string; at: string; score: number; max: number; correct: number; incorrect: number; unattempted: number; seconds: number; topics: { s: string; t: string; ok: boolean; done: boolean }[]; mistakes: { stem: string; answer: string; why: string; s: string; o?: string[]; c?: number }[]; picks?: Record<string, number | null> };
type Data = { items: Record<Kind, Record<string, Record<string, unknown>>>; results: Result[]; owner?: string;
  /** Changes the account has not confirmed yet, as kind|ref. They are sent again until they arrive. */ due?: string[] };

const KEY = 'bb.progress';
const blank = (): Data => ({ items: { lesson: {}, bookmark: {}, read: {}, word: {}, day: {}, library: {}, english: {} }, results: [] });
const EMPTY = blank();
let data: Data = EMPTY;
let ready = false;
const subs = new Set<() => void>();
const emit = () => subs.forEach((f) => f());
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* storage full or blocked */ } emit(); };
function boot() {
  if (ready) return;
  ready = true;
  try { const raw = localStorage.getItem(KEY); const d = raw ? JSON.parse(raw) : null; data = d ? { items: { ...blank().items, ...d.items }, results: d.results ?? [], owner: d.owner, due: d.due } : blank(); } catch { data = blank(); }
}
const subscribe = (f: () => void) => { boot(); subs.add(f); queueMicrotask(f); return () => { subs.delete(f); }; };
export const useProgress = () => useSyncExternalStore(subscribe, () => data, () => EMPTY);

/** Today's date in India, YYYY-MM-DD. */
export const istDate = (d = new Date()) => new Date(d.getTime() + 330 * 60000).toISOString().slice(0, 10);
export const addDays = (iso: string, n: number) => new Date(Date.parse(iso) + n * 864e5).toISOString().slice(0, 10);
/** The time of day in India, the same on the server and in the browser. */
export const clock = (iso: string) => new Date(iso).toLocaleTimeString(isTe() ? 'te-IN' : 'en-IN', { hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata' }).replace(/\s/g, ' ');
export const longDate = (iso: string) => new Date(iso + 'T00:00:00Z').toLocaleDateString(isTe() ? 'te-IN' : 'en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export function useToday() { const [t, set] = useState<string | null>(null); useEffect(() => { set(istDate()); }, []); return t; }
export const dayNumber = (iso: string) => Math.floor(Date.parse(iso) / 864e5);

/** Sends every waiting change. A change made meanwhile stays waiting. True when nothing is left. */
let sending: Promise<boolean> | null = null; let again: ReturnType<typeof setTimeout> | undefined;
async function sendDue(): Promise<boolean> {
  const me = currentUser()?.id; const list = data.due ?? []; if (!me || !list.length) return !list.length;
  const at = (k: string) => { const i = k.indexOf('|'); return { kind: k.slice(0, i) as Kind, ref: k.slice(i + 1) }; };
  const now = data.items; const rows = list.map(at); const put = rows.filter((x) => now[x.kind]?.[x.ref]); const gone = rows.filter((x) => !now[x.kind]?.[x.ref]);
  try {
    const row = (x: { kind: Kind; ref: string }) => ({ ...x, data: now[x.kind][x.ref] }); const refused = (e: unknown) => { const n = (e as { status?: number }).status ?? 0; if (n !== 400 && n !== 409 && n !== 413) throw e; };
    // One entry the server refuses must not hold back the others.
    if (put.length) try { await db.upsert('g1_progress', put.map(row)); } catch (e) { refused(e); for (const x of put) await db.upsert('g1_progress', row(x)).catch(refused); }
    for (const x of gone) await db.remove(`g1_progress?kind=eq.${x.kind}&ref=eq.${encodeURIComponent(x.ref)}`);
  } catch { clearTimeout(again); again = setTimeout(() => void flush(), 20000); return false; }
  if (currentUser()?.id !== me) return true;
  const sent = new Set(list); data = { ...data, due: (data.due ?? []).filter((k) => { const x = at(k); return !sent.has(k) || data.items[x.kind]?.[x.ref] !== now[x.kind]?.[x.ref]; }) }; save();
  return !data.due!.length || sendDue();
}
const flush = (): Promise<boolean> => { sending ??= sendDue().finally(() => { sending = null; }); return sending; };
const push = (kind: Kind, ref: string) => { if (!currentUser()) return; const k = `${kind}|${ref}`; if (!data.due?.includes(k)) data = { ...data, due: [...(data.due ?? []), k] }; queueMicrotask(() => void flush().then((ok) => { if (ok && data.due?.length) void flush(); })); };
export function put(kind: Kind, ref: string, value: Record<string, unknown> = {}) {
  boot();
  data = { ...data, items: { ...data.items, [kind]: { ...data.items[kind], [ref]: value } } };
  push(kind, ref);
  if (kind !== 'day' && kind !== 'bookmark' && !data.items.day[istDate()]) put('day', istDate());
  else save();
}
export function drop(kind: Kind, ref: string) {
  boot();
  const next = { ...data.items[kind] }; delete next[ref];
  data = { ...data, items: { ...data.items, [kind]: next } }; push(kind, ref); save();
}
export const toggle = (kind: Kind, ref: string) => { boot(); if (data.items[kind][ref]) drop(kind, ref); else put(kind, ref); };
export function toResult(g: Graded, slug: string, title: string, at: string, seconds: number): Result {
  return { slug, title, at, seconds, score: Number(g.score), max: Number(g.max), correct: g.correct, incorrect: g.incorrect, unattempted: g.unattempted,
    picks: Object.fromEntries(g.items.map((i) => [i.id, i.chosen])),
    topics: g.items.map((i) => ({ s: i.subject, t: i.topic, ok: i.chosen === i.correct, done: i.chosen !== null })),
    mistakes: g.items.filter((i) => i.chosen !== null && i.chosen !== i.correct).map((i) => ({ stem: i.stem, answer: i.options[i.correct], why: i.explanation, s: i.subject, o: i.options, c: i.correct })) };
}
export function addResult(r: Result) { boot(); data = { ...data, results: [r, ...data.results].slice(0, 100) }; if (!data.items.day[istDate()]) put('day', istDate()); else save(); }
export function clearDevice() { data = blank(); save(); }
export function streak(days: Record<string, unknown>, today: string) { let n = 0; let d = days[today] ? today : addDays(today, -1); while (days[d]) { n++; d = addDays(d, -1); } return n; }

type Row = { kind: Kind; ref: string; data: Record<string, unknown> };
type AttemptRow = { submitted_at: string; result: Graded; g1_tests: { slug: string; title: string } };
type SavedRow = { ref: string; data: Result };
const near = (a: Result, b: Result) => a.slug === b.slug && Math.abs(Date.parse(a.at) - Date.parse(b.at)) < 180000;
/** Joins what is on this device with what is saved in the account. Changes that never reached the account are sent first. */
async function sync() {
  boot();
  const me = currentUser()!.id;
  // Progress left behind by a different account on a shared phone must not be copied into this one.
  if (data.owner && data.owner !== me) data = blank();
  if (data.owner === me && data.due) { if (!(await flush())) throw new Error('offline'); }
  const known = data.owner === me && !!data.due; // this device was in step before: what is missing in the account was removed on another device
  const before = data;
  const mine: Row[] = known ? [] : (Object.keys(before.items) as Kind[]).flatMap((kind) => Object.entries(before.items[kind]).map(([ref, d]) => ({ kind, ref, data: d })));
  const saved = await db.get<Row[]>('g1_progress?select=kind,ref,data');
  const have = new Set(saved.map((r) => r.kind + r.ref));
  const extra = mine.filter((r) => !have.has(r.kind + r.ref));
  if (extra.length) await db.upsert('g1_progress', extra);
  const [attempts, older] = await Promise.all([db.get<AttemptRow[]>('g1_attempts?select=submitted_at,result,g1_tests(slug,title)&submitted_at=not.is.null&order=submitted_at.desc&limit=100'), db.get<SavedRow[]>('g1_saved?kind=eq.result&select=ref,data')]);
  const server = [...attempts.map((a) => toResult(a.result, a.g1_tests.slug, a.g1_tests.title, a.submitted_at, a.result.seconds ?? 0)), ...older.map((x) => x.data)];
  // Tests taken before signing in are not in the account yet.
  const only = before.results.filter((r) => !server.some((x) => near(x, r)));
  if (only.length) await db.upsert('g1_saved', only.slice(0, 100).map((r) => ({ kind: 'result', ref: `${r.slug.slice(0, 100)}:${r.at}`, data: r })));
  if (currentUser()?.id !== me) return;
  const items = { ...blank().items }; for (const r of [...mine, ...saved]) items[r.kind] = { ...items[r.kind], [r.ref]: r.data };
  // Something done while this was running is newer than the copy from the account.
  for (const k of data.due ?? []) { const n = k.indexOf('|'); const kind = k.slice(0, n) as Kind; const ref = k.slice(n + 1); const v = data.items[kind]?.[ref]; items[kind] = { ...items[kind] }; if (v) items[kind][ref] = v; else delete items[kind][ref]; }
  const fresh = data.results.filter((r) => !server.some((x) => near(x, r)));
  data = { owner: me, items, due: data.due ?? [], results: [...server, ...fresh].sort((a, b) => b.at.localeCompare(a.at)).slice(0, 100) };
  save();
}
/** Where a student lands after signing in: the page with their saved progress. */
/** Where a student lands after signing in: the GATE road map with all progress. */
export const SAVED = '/gate-preparation/';
let started = false; let syncedFor = ''; let joining: Promise<void> | null = null;
let arrival: string | null = null;
/** Why the student landed here from an email link: 'recovery' to choose a new password, 'expired' if the link no longer works. */
export const useArrival = () => useSyncExternalStore((f) => { subs.add(f); return () => { subs.delete(f); }; }, () => arrival, () => null);
let myName = '';
let namedFor = '';
/** The signed-in student's name. It starts as their Google name and they can change it in My Account. */
export const setMyName = (n: string) => { myName = n; emit(); };
export const useMyName = () => useSyncExternalStore(subscribe, () => myName, () => '');
function loadName() {
  const id = currentUser()?.id ?? ''; if (id === namedFor) return; namedFor = id; setMyName('');
  if (id) db.rpc<string>('g1_my_name').then((n) => { if (namedFor === id) setMyName(n ?? ''); }).catch(() => { namedFor = ''; });
}
/** Counts this device once a day with a random number. No name, address or page list is sent. */
function ping() {
  try {
    const mark = `${istDate()}:${currentUser()?.id ?? ''}`; if (localStorage.getItem('bb.ping') === mark) return;
    let v = localStorage.getItem('bb.visitor'); if (!v) { v = crypto.randomUUID(); localStorage.setItem('bb.visitor', v); }
    db.rpc('g1_ping', { p_visitor: v }).then(() => localStorage.setItem('bb.ping', mark)).catch(() => {});
  } catch { /* storage blocked: this visit is not counted */ }
}
export function startAuth() {
  if (started) return; started = true;
  const check = () => { const u = currentUser(); if (u && syncedFor !== u.id) { syncedFor = u.id; joining = sync(); joining.catch(() => { syncedFor = ''; setTimeout(check, 20000); }); } if (!u) syncedFor = ''; if (loaded) ping(); loadName(); };
  let loaded = false; onAuth(check);
  loadSession().then((t) => {
    loaded = true;
    const q = new URLSearchParams(location.search).get('link');
    if ((t === 'recovery' || t === 'expired') && !location.pathname.startsWith('/account')) { location.replace(`/account/?link=${t}`); return; }
    if (currentUser() && !t) try { const next = sessionStorage.getItem('bb.next'); sessionStorage.removeItem('bb.next'); if (next === SAVED && location.pathname.startsWith('/account')) { location.replace(SAVED); return; } } catch { /* ignore */ }
    if (currentUser() && t === 'signup' && location.pathname.startsWith('/account')) { location.replace(SAVED); return; }
    arrival = t ?? (q === 'recovery' || q === 'expired' ? q : null); check(); emit();
  });
}
export const useUser = (): User | null => useSyncExternalStore((f) => { const off = onAuth(f); subs.add(f); return () => { off(); subs.delete(f); }; }, currentUser, () => null);
type Leaving = { flush: () => Promise<boolean>; clear: () => void };
const parts: Leaving[] = [];
/** Lets another part of the site finish saving before the student leaves, and then empty itself. flush says whether everything arrived. */
export const onSignOut = (x: Leaving) => { parts.push(x); };
const soon = (p: Promise<boolean>) => Promise.race([p.catch(() => false), new Promise<boolean>((r) => setTimeout(() => r(false), 6000))]);
/** Saves everything that is still waiting, then signs out and clears this device. If something could not be saved, it asks first. */
export const signOut = async (force = false) => {
  const mine = async () => { await joining; if (syncedFor !== currentUser()?.id) return false; return flush(); };
  if (!force) { const ok = await Promise.all([soon(mine()), ...parts.map((x) => soon(x.flush()))]); if (ok.includes(false) && !window.confirm(t('Some of your latest work has not reached your account yet, because the connection failed. If you sign out now, it will be lost. Sign out anyway?'))) return; }
  await auth.signOut(); clearTimeout(again); clearDevice(); for (const x of parts) x.clear();
};
