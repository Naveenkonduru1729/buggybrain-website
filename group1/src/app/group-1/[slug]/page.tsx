import type { Metadata } from 'next';
import { InfoView } from '@/views/Group1';
import { INFO } from '@/content/group1';
type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => INFO.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> { const { slug } = await params; return { title: INFO.find((x) => x.slug === slug)?.title }; }
export default async function Page({ params }: P) { return <InfoView slug={(await params).slug} />; }
