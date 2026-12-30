'use client';
import { useEffect, useState, type FormEvent } from 'react';
import { Chips, Err, Head } from '@/components/ui';
import { t } from '@/lib/lang';
import { useUser } from '@/lib/store';
import { db } from '@/lib/supabase';

export const MAIL = 'naveenkonduru@buggybrain.in';
const KINDS = ['Mistake', 'Problem', 'Idea', 'Other'] as const;
export function Feedback() {
  const user = useUser(); const [kind, setKind] = useState<(typeof KINDS)[number]>('Mistake'); const [about, setAbout] = useState(''); const [text, setText] = useState(''); const [reply, setReply] = useState(''); const [busy, setBusy] = useState(false); const [sent, setSent] = useState(false); const [err, setErr] = useState('');
  useEffect(() => { setAbout((new URLSearchParams(location.search).get('about') ?? '').slice(0, 300)); }, []);
  useEffect(() => { if (user?.email) setReply((r) => r || user.email!); }, [user]);
  const send = async (e: FormEvent) => { e.preventDefault(); setBusy(true); setErr(''); try { await db.rpc('g1_send_feedback', { p_kind: kind, p_message: text, p_about: about, p_reply_to: reply }); setSent(true); setText(''); scrollTo(0, 0); } catch (x) { setErr((x as Error).message); } setBusy(false); };
  const mail = `mailto:${MAIL}?subject=${encodeURIComponent(`BuggyBrain: ${kind}`)}&body=${encodeURIComponent(`${text}${about ? `\n\n${about}` : ''}`)}`;
  return <div className="max-w-xl"><Head title="Feedback and reports">{t('Found a mistake, or have an idea? Tell us. You do not need an account.')}</Head>
    {sent ? <div className="panel p-6" role="status"><h2>{t('Thank you. We have your message.')}</h2><p className="text-soft mt-1">{t('We read every message.')}</p><button type="button" className="btn mt-4" onClick={() => { setSent(false); setAbout(''); }}>{t('Send another')}</button></div> :
      <form onSubmit={send} className="space-y-5">{err && <Err>{err}</Err>}
        <Chips label="What is it about?" options={KINDS} value={kind} set={setKind} />
        {about && <p className="rounded-xl bg-sunk px-4 py-3 break-words">{t('About')}: {about}</p>}
        <label className="block">{t('Your message')}<textarea className="field mt-1" rows={6} required minLength={5} maxLength={2000} value={text} onChange={(e) => setText(e.target.value)} /></label>
        <label className="block">{t('Your email, if you want a reply (optional)')}<input className="field mt-1" type="email" maxLength={200} autoComplete="email" value={reply} onChange={(e) => setReply(e.target.value)} /></label>
        <button className="btn btn-main w-full sm:w-auto" disabled={busy}>{t(busy ? 'Sending…' : 'Send message')}</button></form>}
    <section className="mt-10 border-t border-line pt-5"><h2>{t('Or write to us by email')}</h2><p className="mt-1"><a className="a inline-flex items-center min-h-11 break-all" href={mail}>{MAIL}</a></p></section></div>;
}
