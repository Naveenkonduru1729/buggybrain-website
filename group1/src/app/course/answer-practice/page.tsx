import type { Metadata } from 'next';
import { WrittenPractice } from '@/views/Written';
export const metadata: Metadata = { title: 'Mains answer practice', description: 'Practise writing Telangana Group 1 Mains answers against the clock, with points to compare.' };
export default function Page() { return <WrittenPractice />; }
