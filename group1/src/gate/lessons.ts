import { ARRAYS } from './lesson-arrays';
import { DECISIONS } from './lesson-decisions';
import { FUNCTIONS } from './lesson-functions';
import { LOOPS } from './lesson-loops';
import { POINTERS } from './lesson-pointers';
import { RECURSION } from './lesson-recursion';
import { STRUCTURES } from './lesson-structures';
import { VARIABLES } from './lesson-variables';
import { LINKEDLISTS } from './lesson-linkedlists';
import { STACKS } from './lesson-stacks';
import { QUEUES } from './lesson-queues';
import { TREES } from './lesson-trees';
import { BST } from './lesson-bst';
import { HEAPS } from './lesson-heaps';
import { GRAPHS } from './lesson-graphs';
import type { Lesson } from './types';
/** In the order to study them. */
export const LESSONS: Lesson[] = [VARIABLES, DECISIONS, LOOPS, FUNCTIONS, POINTERS, ARRAYS, RECURSION, STRUCTURES,
  LINKEDLISTS, STACKS, QUEUES, TREES, BST, HEAPS, GRAPHS];
export const QUESTIONS = LESSONS.flatMap((l) => l.practice);
export const CARDS = LESSONS.flatMap((l) => l.cards.map(([front, back], i) => ({ id: `${l.slug}:${i}`, front, back, lesson: l.slug })));
