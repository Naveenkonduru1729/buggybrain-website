import type { Answer, Q } from './types';
/** The marking rules of one exam year. Change the year here, never inside a page. */
export const EXAM = { year: 2028, rulesFrom: 'GATE 2027', checked: '2026-12-30', announced: false, minutes: 180, questions: 65, marks: 100, wrongMcq: 1 / 3, url: 'https://gate2027.iitm.ac.in/question_paper_pattern', syllabus: 'https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/CS_GATE2027_Syllabus.pdf', papers: 'https://gate2027.iitm.ac.in/download' };
export const blank = (a?: Answer) => a === undefined || a === '' || (Array.isArray(a) && a.length === 0) || (typeof a === 'number' && Number.isNaN(a));
export function isRight(q: Q, a?: Answer): boolean {
  if (blank(a)) return false;
  if (q.kind === 'MCQ') return a === q.key;
  if (q.kind === 'MSQ') return Array.isArray(a) && [...a].sort().join() === [...(q.key as string[])].sort().join();
  const [lo, hi] = q.key as [number, number]; return typeof a === 'number' && a >= lo && a <= hi;
}
export const score = (q: Q, a?: Answer) => blank(a) ? 0 : isRight(q, a) ? q.marks : q.kind === 'MCQ' ? -q.marks * EXAM.wrongMcq : 0;
export const keyText = (q: Q) => q.kind === 'NAT' ? ((q.key as number[])[0] === (q.key as number[])[1] ? String(q.key[0]) : `${q.key[0]} to ${q.key[1]}`) : ([] as string[]).concat(q.key as string | string[]).join(' and ');
/** Reads what a student typed as a number. Returns NaN for anything that is not one. */
export const toNumber = (s: string) => /^\s*[-+]?(\d+\.?\d*|\.\d+)\s*$/.test(s) ? Number(s) : NaN;
