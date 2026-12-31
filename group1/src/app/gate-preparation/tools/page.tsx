import type { Metadata } from 'next';
import { Tools } from '@/gate/Tools';
export const metadata: Metadata = { title: 'GATE tools', description: 'Formulas, study planner, charts, past papers, free books and a calculator for GATE Computer Science.' };
export default function Page() { return <Tools />; }
