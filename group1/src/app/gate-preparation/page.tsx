import type { Metadata } from 'next';
import { Learn } from '@/gate/views';
export const metadata: Metadata = { title: 'GATE Preparation', description: 'Learn GATE Computer Science from zero: lessons, labs and practice.' };
export default function Page() { return <Learn />; }
