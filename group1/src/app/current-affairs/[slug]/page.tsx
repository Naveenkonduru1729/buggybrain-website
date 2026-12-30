import type { Metadata } from 'next';
import { ShippedArticle } from '@/views/News';
import { ARTICLES } from '@/content/news';
type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => ARTICLES.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> { const { slug } = await params; return { title: ARTICLES.find((x) => x.slug === slug)?.title }; }
export default async function Page({ params }: P) { return <ShippedArticle slug={(await params).slug} />; }
