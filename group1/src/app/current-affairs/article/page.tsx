import type { Metadata } from 'next';
import { LiveArticle } from '@/views/News';
export const metadata: Metadata = { title: 'Article' };
export default function Page() { return <LiveArticle />; }
