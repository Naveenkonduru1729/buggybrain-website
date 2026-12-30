import type { Metadata } from 'next';
import { Admin } from '@/views/Admin';
export const metadata: Metadata = { title: 'Admin' };
export default function Page() { return <Admin />; }
