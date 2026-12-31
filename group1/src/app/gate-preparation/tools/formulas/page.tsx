import type { Metadata } from 'next';
import { Formulas } from '@/gate/Tools';
export const metadata: Metadata = { title: 'GATE formulas', description: 'The main rules and short facts of every GATE Computer Science lesson on one page.' };
export default function Page() { return <Formulas />; }
