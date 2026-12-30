import type { Lesson } from './types';
import { VARIABLES } from './lesson-variables';
export const LESSONS: Lesson[] = [VARIABLES];
export const QUESTIONS = LESSONS.flatMap((l) => l.practice);
export const CARDS = LESSONS.flatMap((l) => l.cards.map(([front, back], i) => ({ id: `${l.slug}:${i}`, front, back, lesson: l.slug })));
