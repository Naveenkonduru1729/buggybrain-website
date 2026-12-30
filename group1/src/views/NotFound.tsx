'use client';
import Link from 'next/link';
import { t } from '@/lib/lang';
export const Missing = () => <><h1>{t('Page not found')}</h1><p className="mt-2">{t('The address may have changed. Start again from Home.')}</p><Link className="btn btn-main mt-4" href="/">{t('Go to Home')}</Link></>;
