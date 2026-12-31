import type { Metadata } from 'next';
import { HowItWorks } from '@/gate/HowItWorks';
export const metadata: Metadata = { title: 'How GATE works', description: 'GATE Computer Science in simple words: what it is for, who can write it, the paper, the marks and the dates.' };
export default function Page() { return <HowItWorks />; }
