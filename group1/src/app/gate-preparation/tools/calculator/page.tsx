import type { Metadata } from 'next';
import { CalculatorPage } from '@/gate/Tools';
export const metadata: Metadata = { title: 'Calculator', description: 'A calculator with powers, roots and logarithms.' };
export default function Page() { return <CalculatorPage />; }
