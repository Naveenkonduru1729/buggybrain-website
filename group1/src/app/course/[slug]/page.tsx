import type { Metadata } from 'next';
import { PaperView } from '@/views/Course';
import { PAPERS } from '@/content/syllabus';
type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => PAPERS.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> { const { slug } = await params; return { title: PAPERS.find((x) => x.slug === slug)?.title }; }
export default async function Page({ params }: P) { return <PaperView slug={(await params).slug} />; }
