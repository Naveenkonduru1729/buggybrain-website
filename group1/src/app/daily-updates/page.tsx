import type { Metadata } from 'next';
import { DailyUpdates } from '@/views/News';
export const metadata: Metadata = { title: 'Daily Updates' };
export default function Page() { return <DailyUpdates />; }
