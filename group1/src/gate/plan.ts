/** Shares the lessons that are left over the weeks. One fifth of the time is kept for cards, questions and tests. */
export type Item = { slug: string; title: string; minutes: number };
export type Week = { from: string; items: Item[]; minutes: number };
const add = (iso: string, days: number) => new Date(Date.parse(iso + 'T00:00:00Z') + days * 864e5).toISOString().slice(0, 10);
export function plan(left: Item[], perDay: number, days: number, today: string): { weeks: Week[]; end: string } {
  const room = Math.max(1, perDay * days * 0.8); const weeks: Week[] = []; let budget = 0;
  for (const x of left) { let w = weeks[weeks.length - 1]; if (!w || (w.items.length && budget < x.minutes)) { budget = Math.min(budget, room) + room; w = { from: add(today, 7 * weeks.length), items: [], minutes: 0 }; weeks.push(w); while (budget < x.minutes) { budget += room; w = { from: add(today, 7 * weeks.length), items: [], minutes: 0 }; weeks.push(w); } } w.items.push(x); w.minutes += x.minutes; budget -= x.minutes; }
  return { weeks, end: add(today, 7 * weeks.length - 1) };
}
/** Minutes a day that are needed to finish by a date. */
export const need = (left: Item[], days: number, today: string, target: string) => { const weeks = Math.floor((Date.parse(target) - Date.parse(today)) / 864e5) / 7; return weeks <= 0 ? null : Math.ceil(left.reduce((n, x) => n + x.minutes, 0) / 0.8 / (weeks * days)); };
