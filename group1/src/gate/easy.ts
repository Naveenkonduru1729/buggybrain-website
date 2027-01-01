import { EASY_ALGO } from './easy-algo';
import { EASY_C } from './easy-c';
import { EASY_COA } from './easy-coa';
import { EASY_DB } from './easy-db';
import { EASY_DL } from './easy-dl';
import { EASY_DM } from './easy-dm';
import { EASY_DS } from './easy-ds';
import { EASY_OS } from './easy-os';
/** The easy guide at the top of a lesson. It is written so that a child of 11 can follow it. */
export type EasyPart = { h: string; p: string[]; /** A small picture made of letters. */ pic?: string; code?: string; /** C if left out. 'text' is for SQL, grammars and the like, which are not run. */ lang?: 'py' | 'text'; /** What the program prints. Checked by running it. */ out?: string };
export type Easy = { parts: EasyPart[]; words: [string, string][]; ask: [string, string][] };
export const EASY: Record<string, Easy | undefined> = { ...EASY_C, ...EASY_DS, ...EASY_DM, ...EASY_ALGO, ...EASY_DL, ...EASY_COA, ...EASY_OS, ...EASY_DB };
