import type { Metadata } from 'next';
import { LessonView } from '@/gate/views';
import { ALL as LESSONS } from '@/gate/lessons';
type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => LESSONS.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> { const { slug } = await params; return { title: LESSONS.find((x) => x.slug === slug)?.title }; }
export default async function Page({ params }: P) { return <LessonView slug={(await params).slug} />; }
