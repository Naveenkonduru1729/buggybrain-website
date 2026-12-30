import type { Metadata } from 'next';
import { Feedback } from '@/views/Feedback';
export const metadata: Metadata = { title: 'Feedback and reports' };
export default function Page() { return <Feedback />; }
