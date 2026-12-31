import type { Metadata } from 'next';
import { GateBoard } from '@/gate/Tools';
export const metadata: Metadata = { title: 'GATE scoreboard', description: 'Ranking of students in the GATE tests on BuggyBrain.' };
export default function Page() { return <GateBoard />; }
