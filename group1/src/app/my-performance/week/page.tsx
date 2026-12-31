import type { Metadata } from 'next';
import { Week } from '@/views/Week';
export const metadata: Metadata = { title: 'Weekly report', description: 'What you studied this week for Group 1 and GATE.' };
export default function Page() { return <Week />; }
