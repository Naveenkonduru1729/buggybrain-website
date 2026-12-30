import { ARRAYS } from './lesson-arrays';
import { DECISIONS } from './lesson-decisions';
import { FUNCTIONS } from './lesson-functions';
import { LOOPS } from './lesson-loops';
import { POINTERS } from './lesson-pointers';
import { RECURSION } from './lesson-recursion';
import { STRUCTURES } from './lesson-structures';
import { VARIABLES } from './lesson-variables';
import type { Lesson } from './types';
/** In the order to study them. */
export const LESSONS: Lesson[] = [VARIABLES, DECISIONS, LOOPS, FUNCTIONS, POINTERS, ARRAYS, RECURSION, STRUCTURES];
export const QUESTIONS = LESSONS.flatMap((l) => l.practice);
export const CARDS = LESSONS.flatMap((l) => l.cards.map(([front, back], i) => ({ id: `${l.slug}:${i}`, front, back, lesson: l.slug })));
