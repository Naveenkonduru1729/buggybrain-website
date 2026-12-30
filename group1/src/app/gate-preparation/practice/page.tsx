import type { Metadata } from 'next';
import { Practice } from '@/gate/views';
export const metadata: Metadata = { title: 'GATE practice', description: 'Learn GATE Computer Science from zero: lessons, labs and practice.' };
export default function Page() { return <Practice />; }
