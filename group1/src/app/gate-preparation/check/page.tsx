import type { Metadata } from 'next';
import { CheckHome } from '@/gate/Check';
export const metadata: Metadata = { title: 'Check what you know', description: 'Short GATE checks without hints: see which topics you know and which to read again.' };
export default function Page() { return <CheckHome />; }
