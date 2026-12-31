'use client';
import { useMemo } from 'react';
import { myBranch, subjectsOf } from './course';
import { lessonsOf } from './lessons';
import { useGate } from './store';
/** The lessons, questions and cards of the paper that the student has chosen. */
export function useCourse() {
  const b = myBranch(useGate());
  return useMemo(() => { const lessons = lessonsOf(b.code); const has = new Set(lessons.map((l) => l.slug)); return { b, lessons, has, subjects: subjectsOf(b.code), questions: lessons.flatMap((l) => l.practice) }; }, [b]);
}
