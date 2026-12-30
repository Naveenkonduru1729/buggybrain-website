import type { Metadata } from 'next';
import { ExamDates } from '@/views/ExamDates';
export const metadata: Metadata = { title: 'Exam dates' };
export default function Page() { return <ExamDates />; }
