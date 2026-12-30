import type { Metadata } from 'next';
import { Course } from '@/views/Course';
export const metadata: Metadata = { title: 'Group 1 course' };
export default function Page() { return <Course />; }
