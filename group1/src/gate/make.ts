import type { Q } from './types';
type H = [string, string, string, string]; const NONE: H = ['', '', '', '']; const PRINTS = 'What does this program print?';
/** Short ways to write a question. Test questions leave the hints out. */
export const one = (id: string, marks: 1 | 2, level: number, stem: string, code: string, o: string[], key: string, steps: string[], trap: string, hints: H = NONE, why?: string[]): Q => ({ id, topic: id.split('-')[0], kind: 'MCQ', marks, level, stem: stem || PRINTS, ...(code && { code }), o, key, hints, steps, trap, ...(why && { why }) });
export const many = (id: string, marks: 1 | 2, level: number, stem: string, code: string, o: string[], key: string, steps: string[], trap: string, hints: H = NONE, why?: string[]): Q => ({ ...one(id, marks, level, stem, code, o, '', steps, trap, hints, why), kind: 'MSQ', key: [...key] });
export const num = (id: string, marks: 1 | 2, level: number, stem: string, code: string, key: number, steps: string[], trap: string, hints: H = NONE): Q => ({ id, topic: id.split('-')[0], kind: 'NAT', marks, level, stem: stem || PRINTS, ...(code && { code }), key: [key, key], hints, steps, trap });
const SYL: [string, string] = ['Official GATE 2027 CS syllabus', 'https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/CS_GATE2027_Syllabus.pdf'];
export const SOURCES: [string, string][] = [SYL, ['CS50, Harvard: a free course that starts with C', 'https://cs50.harvard.edu/x/']];
export const DS_SOURCES: [string, string][] = [SYL, ['Open Data Structures, a free textbook', 'https://opendatastructures.org/']];
export const ALGO_SOURCES: [string, string][] = [SYL, ['Algorithms by Jeff Erickson, a free textbook', 'https://jeffe.cs.illinois.edu/teaching/algorithms/']];
export const DM_SOURCES: [string, string][] = [SYL, ['Discrete Mathematics: An Open Introduction, a free textbook', 'https://discrete.openmathbooks.org/']];
export const DL_SOURCES: [string, string][] = [SYL, ['All About Circuits: Digital, a free textbook', 'https://www.allaboutcircuits.com/textbook/digital/']];
export const COA_SOURCES: [string, string][] = [SYL, ['Dive into Systems, a free textbook', 'https://diveintosystems.org/']];
export const OS_SOURCES: [string, string][] = [SYL, ['Operating Systems: Three Easy Pieces, a free textbook', 'https://pages.cs.wisc.edu/~remzi/OSTEP/']];
export const DB_SOURCES: [string, string][] = [SYL, ['Database Design, 2nd edition, a free textbook', 'https://opentextbc.ca/dbdesign01/']];
export const CN_SOURCES: [string, string][] = [SYL, ['Computer Networks: A Systems Approach, a free textbook', 'https://book.systemsapproach.org/']];
export const TOC_SOURCES: [string, string][] = [SYL, ['Introduction to Theory of Computation, a free textbook', 'https://cglab.ca/~michiel/TheoryOfComputation/']];
export const CD_SOURCES: [string, string][] = [SYL, ['Introduction to Compilers and Language Design, a free textbook', 'https://dthain.github.io/books/compiler/']];
export const EM_SOURCES: [string, string][] = [SYL, ['Linear Algebra by Jim Hefferon, a free textbook', 'https://hefferon.net/linearalgebra/'], ['Calculus Volume 1, a free OpenStax textbook', 'https://openstax.org/details/books/calculus-volume-1'], ['Introductory Statistics 2e, a free OpenStax textbook', 'https://openstax.org/details/books/introductory-statistics']];
