'use client';
import { t } from '@/lib/lang';
/** Opens WhatsApp with a ready message. The student chooses the contact, and nothing is sent by the site. */
export const shareHref = (text: string) => `https://wa.me/?text=${encodeURIComponent(text)}`;
export const ShareScore = ({ a, b, test, path }: { a: number; b: number; test: string; path: string }) => <a className="btn" href={shareHref(`${t('I scored {a} of {b} in "{x}" on BuggyBrain. Can you beat it?', { a, b, x: test })} https://buggybrain.in${path}`)} target="_blank" rel="noreferrer">{t('Share on WhatsApp')}</a>;
