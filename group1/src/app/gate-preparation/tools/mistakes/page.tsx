import type { Metadata } from 'next';
import { GateMistakes } from '@/gate/Mistakes';
export const metadata: Metadata = { title: 'GATE mistakes notebook', description: 'Practise the GATE questions you got wrong.' };
export default function Page() { return <GateMistakes />; }
