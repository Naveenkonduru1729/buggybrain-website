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
import { COMPLEXITY } from './lesson-complexity';
import { SEARCHING } from './lesson-searching';
import { SORTING } from './lesson-sorting';
import { HASHING } from './lesson-hashing';
import { GREEDY } from './lesson-greedy';
import { DP } from './lesson-dp';
import { DIVIDE } from './lesson-divide';
import { TRAVERSAL } from './lesson-traversal';
import { MST } from './lesson-mst';
import { SHORTESTPATHS } from './lesson-shortestpaths';
import type { Lesson } from './types';
/** In the order to study them. */
export const LESSONS: Lesson[] = [VARIABLES, DECISIONS, LOOPS, FUNCTIONS, POINTERS, ARRAYS, RECURSION, STRUCTURES,
  LINKEDLISTS, STACKS, QUEUES, TREES, BST, HEAPS, GRAPHS,
  COMPLEXITY, SEARCHING, SORTING, HASHING, GREEDY, DP, DIVIDE, TRAVERSAL, MST, SHORTESTPATHS];
export const QUESTIONS = LESSONS.flatMap((l) => l.practice);
export const CARDS = LESSONS.flatMap((l) => l.cards.map(([front, back], i) => ({ id: `${l.slug}:${i}`, front, back, lesson: l.slug })));
