import type { Metadata } from 'next';
import { Tests } from '@/views/Tests';
export const metadata: Metadata = { title: 'Mock Tests' };
export default function Page() { return <Tests />; }
