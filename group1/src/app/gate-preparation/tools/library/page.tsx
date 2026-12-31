import type { Metadata } from 'next';
import { GateLibrary } from '@/gate/Tools';
export const metadata: Metadata = { title: 'GATE library', description: 'Free books and courses for GATE Computer Science.' };
export default function Page() { return <GateLibrary />; }
