import type { Metadata } from 'next';
import { Answers } from '@/views/Tests';
export const metadata: Metadata = { title: 'Answers' };
export default function Page() { return <Answers />; }
