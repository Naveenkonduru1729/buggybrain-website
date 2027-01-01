// The study streak with three lives. Everything follows from the list of study days, so nothing else has to be saved.
export const LIVES = 3; export const WEEK = 7;
export type Streak = { days: number; lives: number; /** Days in a row towards the next life. */ run: number; today: boolean; /** Yesterday was missed, and a life kept the streak. */ rescued: boolean };
const next = (iso: string, n = 1) => new Date(Date.parse(iso) + n * 864e5).toISOString().slice(0, 10);
/**
 * A missed day costs a life and the streak stays. With no life left, a missed day ends the streak, and the next one starts with three lives.
 * Seven study days in a row bring one life back. Today counts only once something was studied: until midnight it is not a missed day.
 */
export function streakOf(list: Iterable<string>, today: string): Streak {
  const days = new Set([...list].filter((d) => /^\d{4}-\d\d-\d\d$/.test(d) && d <= today)); const first = [...days].sort()[0];
  let n = 0, lives = LIVES, run = 0, rescued = false;
  if (first) for (let d = first; d <= today; d = next(d)) {
    if (days.has(d)) { n++; run = lives < LIVES ? run + 1 : 0; if (run === WEEK) { lives++; run = 0; } if (d !== today) rescued = false; }
    else if (d !== today && n) { run = 0; rescued = lives > 0; if (lives > 0) lives--; else { n = 0; lives = LIVES; } }
    else if (d !== today) rescued = false;
  }
  return { days: n, lives, run, today: days.has(today), rescued };
}
