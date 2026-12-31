import type { Metadata } from 'next';
import { Mistakes } from '@/views/Mistakes';
export const metadata: Metadata = { title: 'Mistakes notebook', description: 'Practise the Group 1 questions you got wrong.' };
export default function Page() { return <Mistakes />; }
