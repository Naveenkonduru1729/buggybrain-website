import type { Metadata } from 'next';
import { Today } from '@/gate/views';
export const metadata: Metadata = { title: 'GATE today', description: 'Your next GATE lesson, cards to remember and the question of the day.' };
export default function Page() { return <Today />; }
