import type { Metadata } from 'next';
import { Planner } from '@/gate/Tools';
export const metadata: Metadata = { title: 'GATE study planner', description: 'Make a week by week study plan for GATE Computer Science.' };
export default function Page() { return <Planner />; }
