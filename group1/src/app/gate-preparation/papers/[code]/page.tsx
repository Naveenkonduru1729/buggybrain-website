import type { Metadata } from 'next';
import { BranchPage } from '@/gate/Branches';
import { BRANCHES, branch } from '@/gate/allpapers';
type P = { params: Promise<{ code: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => BRANCHES.filter((b) => b.code !== 'CS').map((b) => ({ code: b.code.toLowerCase() }));
export async function generateMetadata({ params }: P): Promise<Metadata> { const b = branch((await params).code)!; return { title: `GATE ${b.code}: ${b.name}`, description: `GATE ${b.name}: exam details, syllabus, study plan and past papers with answer keys.` }; }
export default async function Page({ params }: P) { return <BranchPage code={(await params).code} />; }
