import type { Metadata } from 'next';
import { Account } from '@/views/Account';
export const metadata: Metadata = { title: 'My Account' };
export default function Page() { return <Account />; }
