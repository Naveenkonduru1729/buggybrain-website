import type { Metadata } from 'next';
import { Tests } from '@/gate/Tests';
export const metadata: Metadata = { title: 'GATE tests', description: 'Timed GATE Computer Science practice tests with GATE marking and full solutions.' };
export default function Page() { return <Tests />; }
