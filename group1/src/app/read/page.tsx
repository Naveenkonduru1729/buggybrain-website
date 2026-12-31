import type { Metadata } from 'next';
import { Reader } from '@/views/Reader';
export const metadata: Metadata = { title: 'PDF reader', description: 'Read notes, papers and your own PDF files inside BuggyBrain.' };
export default function Page() { return <Reader />; }
