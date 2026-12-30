import type { Metadata } from 'next';
import { TakeTest } from '@/views/Tests';
export const metadata: Metadata = { title: 'Take a test' };
export default function Page() { return <TakeTest />; }
