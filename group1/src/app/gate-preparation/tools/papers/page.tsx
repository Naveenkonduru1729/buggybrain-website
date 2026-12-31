import type { Metadata } from 'next';
import { Papers } from '@/gate/Tools';
export const metadata: Metadata = { title: 'GATE past papers', description: 'Links to the official GATE Computer Science papers and answer keys.' };
export default function Page() { return <Papers />; }
