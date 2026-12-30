import type { Metadata } from 'next';
import { Tests } from '@/views/Tests';
export const metadata: Metadata = { title: 'Group 1 mock tests' };
export default function Page() { return <Tests />; }
