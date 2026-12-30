import type { Metadata } from 'next';
import { English } from '@/views/English';
export const metadata: Metadata = { title: 'Learn English' };
export default function Page() { return <English />; }
