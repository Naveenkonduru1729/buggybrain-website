import type { Result } from './store';
export type Wrong = { key: string; stem: string; o?: string[]; c?: number; answer: string; why: string; s: string; at: string; n: number };
/** A short, stable name for a question text. */
export const hash = (s: string) => { let a = 5381, b = 52711; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = (a * 33) ^ c; b = (b * 33) ^ c; } return (a >>> 0).toString(36) + (b >>> 0).toString(36); };
export const TWICE = 2;
/** Every question the student got wrong and has not yet answered right twice since then. The newest mistakes come first. */
export function openMistakes(results: Result[], read: Record<string, Record<string, unknown>>): Wrong[] {
  const m = new Map<string, Wrong>();
  for (const r of results) for (const x of r.mistakes) { const key = `fix:${hash(x.stem)}`; const old = m.get(key); if (old && old.at >= r.at) continue; const f = read[key] as { n?: number; at?: string } | undefined; m.set(key, { ...x, key, at: r.at, n: f?.at && f.at > r.at ? f.n ?? 0 : 0 }); }
  return [...m.values()].filter((x) => x.n < TWICE).sort((a, b) => b.at.localeCompare(a.at));
}
