import type { Metadata } from 'next';
import { Charts } from '@/gate/Tools';
export const metadata: Metadata = { title: 'My GATE charts', description: 'See your own GATE progress, subject by subject.' };
export default function Page() { return <Charts />; }
