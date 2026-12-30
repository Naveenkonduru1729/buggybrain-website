import type { Metadata } from 'next';
import { Performance } from '@/views/Performance';
export const metadata: Metadata = { title: 'My Performance' };
export default function Page() { return <Performance />; }
