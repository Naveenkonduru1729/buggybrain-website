import type { Metadata } from 'next';
import { Group1Board } from '@/views/Tests';
export const metadata: Metadata = { title: 'Group 1 scoreboard', description: 'Ranking of students in the Group 1 tests on BuggyBrain.' };
export default function Page() { return <Group1Board />; }
