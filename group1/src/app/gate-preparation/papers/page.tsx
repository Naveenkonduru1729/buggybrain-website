import type { Metadata } from 'next';
import { Choose } from '@/gate/Branches';
export const metadata: Metadata = { title: 'Choose your GATE paper', description: 'All 30 GATE papers: exam details, syllabus, study plan and past papers.' };
export default function Page() { return <Choose />; }
