'use client';
import { useEffect, useState } from 'react';
import { SignIn } from '@/views/Account';
import { t } from '@/lib/lang';
import { useUser } from '@/lib/store';
import { LanguageSelect } from './Language';

/* First screen for a new visitor. The script in layout.tsx sets data-welcome before the page paints, so nothing flashes. */
export function Welcome({ setOpen }: { setOpen: (v: boolean) => void }) {
  const user = useUser(); const [show, setShow] = useState(false);
  useEffect(() => { const on = document.documentElement.dataset.welcome === '1'; setShow(on); setOpen(on); }, [setOpen]);
  const leave = () => { delete document.documentElement.dataset.welcome; try { localStorage.setItem('bb.welcome', '1'); } catch { /* ignore */ } setShow(false); setOpen(false); };
  useEffect(() => { if (user && show) leave(); });
  return <div role="dialog" aria-modal="true" aria-label={t('Sign in to BuggyBrain')} className="welcome fixed inset-0 z-50 overflow-y-auto bg-panel">
    <div className="min-h-dvh flex flex-col px-6 py-4">
      <div className="flex justify-end"><LanguageSelect /></div>
      <div className="flex-1 grid place-items-center py-6"><div className="w-full max-w-sm min-h-104">{show && <SignIn welcome />}
        <p className="text-center mt-5"><button type="button" className="a min-h-11" onClick={leave}>{t('Continue without an account')}</button></p></div></div>
      <p className="text-center text-sm text-soft">{t('Designed and developed by Naveen Konduru')}</p>
    </div></div>;
}
