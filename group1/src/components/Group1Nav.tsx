'use client';
import Link from 'next/link';
import { t } from '@/lib/lang';
const PARTS = [['/course/', 'Course'], ['/mock-tests/', 'Mock Tests'], ['/group-1/papers/', 'Previous papers']] as const;
export const inGroup1 = (path: string) => PARTS.some(([href]) => path.startsWith(href.slice(0, -1)));
/** The parts of Group 1, shown above each of them. */
export const Group1Nav = ({ path }: { path: string }) => <nav aria-label={t('Group 1')} className="noprint flex border-b border-line mb-7">{PARTS.map(([href, label]) => { const on = path.startsWith(href.slice(0, -1)); return <Link key={href} href={href} aria-current={on ? 'page' : undefined} className={`inline-flex items-center min-h-12 px-3 sm:px-3.5 border-b-3 -mb-px ${on ? 'border-tangedu font-semibold' : 'border-transparent text-soft hover:text-ink'}`}>{t(label)}</Link>; })}</nav>;
