'use client';
import { useMemo } from 'react';
import { Quiz } from './ui';
import { LESSONS } from '@/content/lessons';
import { dayNumber, put, useToday } from '@/lib/store';

export function DailyQuiz() {
  const today = useToday(); const n = today ? dayNumber(today) : 0;
  const items = useMemo(() => { const all = LESSONS.flatMap((l) => l.mcqs); return [0, 1, 2, 3, 4].map((i) => all[(n * 5 + i * 7) % all.length]); }, [n]);
  return today ? <Quiz key={today} items={items} tag="dq" onDone={() => put('read', `quiz:${today}`)} /> : null;
}
