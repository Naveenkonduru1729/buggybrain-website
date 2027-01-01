import { EASY_ALGO } from './easy-algo';
import { EASY_C } from './easy-c';
import { EASY_CD } from './easy-cd';
import { EASY_CN } from './easy-cn';
import { EASY_COA } from './easy-coa';
import { EASY_DA } from './easy-da';
import { EASY_DB } from './easy-db';
import { EASY_DL } from './easy-dl';
import { EASY_DM } from './easy-dm';
import { EASY_DS } from './easy-ds';
import { EASY_EM } from './easy-em';
import { EASY_GA } from './easy-ga';
import { EASY_NW } from './easy-nw';
import { EASY_OS } from './easy-os';
import { EASY_TOC } from './easy-toc';
/** The easy guide at the top of a lesson. It is written for a student who has finished 12th class and is new to the topic. See EASY-GUIDE.md. */
export type EasyPart = { h: string; p: string[]; /** A small picture made of letters. */ pic?: string; code?: string; /** C if left out. 'text' is for SQL, grammars and the like, which are not run. */ lang?: 'py' | 'text'; /** What the program prints. Checked by running it. */ out?: string };
export type Easy = { parts: EasyPart[]; words: [string, string][]; ask: [string, string][] };
export const EASY: Record<string, Easy | undefined> = { ...EASY_C, ...EASY_DS, ...EASY_DM, ...EASY_ALGO, ...EASY_DL, ...EASY_COA, ...EASY_OS, ...EASY_DB, ...EASY_CN, ...EASY_TOC, ...EASY_CD, ...EASY_EM, ...EASY_GA, ...EASY_DA, ...EASY_NW };
