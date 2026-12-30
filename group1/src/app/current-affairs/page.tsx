import type { Metadata } from 'next';
import { CurrentAffairs } from '@/views/News';
export const metadata: Metadata = { title: 'Current Affairs' };
export default function Page() { return <CurrentAffairs />; }
