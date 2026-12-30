'use client';
import Link from 'next/link';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Err, Head, PasswordField } from '@/components/ui';
import { auth, currentUser, db } from '@/lib/supabase';
import { t } from '@/lib/lang';
import { LanguageTabs } from '@/components/Language';
import { SAVED, clearDevice, signOut, useArrival, useProgress, useUser, setMyName, useMyName } from '@/lib/store';

type Methods = { external: Record<string, boolean>; disable_signup: boolean };
export function Account() { const u = useUser(); return u ? <Profile email={u.email || u.phone || ''} id={u.id} /> : <SignIn />; }
export function SignIn({ welcome = false }: { welcome?: boolean }) {
  const arrival = useArrival();
  const [m, setM] = useState<Methods | null>(null); const [mode, setMode] = useState<'in' | 'up' | 'reset' | 'phone' | 'code'>('in'); const [email, setEmail] = useState(''); const [pw, setPw] = useState(''); const [phone, setPhone] = useState('+91'); const [code, setCode] = useState(''); const [msg, setMsg] = useState(''); const [err, setErr] = useState(''); const [busy, setBusy] = useState(false);
  useEffect(() => { auth.methods().then(setM).catch((e: Error) => setErr(e.message)); }, []);
  const run = async (e: FormEvent) => { e.preventDefault(); setBusy(true); setErr(''); setMsg(''); try {
    if (mode === 'in') await auth.signIn(email, pw); if (mode === 'up' && !(await auth.signUp(email, pw))) setMsg(t('Check your email and open the link to confirm your account.'));
    if (mode === 'reset') { await auth.recover(email); setMsg(t('If that email has an account, a reset link is on its way.')); } if (mode === 'phone') { await auth.sendOtp(phone.replace(/\s/g, '')); setMode('code'); } if (mode === 'code') await auth.verifyOtp(phone.replace(/\s/g, ''), code);
    if (currentUser() && arrival !== 'recovery') { location.assign(SAVED); return; }
  } catch (x) { setErr((x as Error).message); } setBusy(false); };
  const x = m?.external ?? {}; const title = { in: 'Sign in to BuggyBrain', up: 'Create an account', reset: 'Reset your password', phone: 'Sign in with your phone', code: 'Enter the code' }[mode];
  return <div className="max-w-sm mx-auto"><header className="text-center mb-7"><img src="/icon.svg" alt="" width={64} height={64} className="mx-auto mb-5" /><h1 className="wordmark text-[1.75rem]!">{t(title)}</h1><p className="text-soft mt-2">{t('Keep your progress on every device.')}</p></header>
    <div className="space-y-4">{arrival === 'expired' && !msg && <Err>{t('That email link has expired or was already used. Sign in, or choose Forgot password to get a new link.')}</Err>}{err && <Err>{err}</Err>}{msg && <p role="status" className="rounded-lg bg-okbg text-ok px-4 py-3">{msg}</p>}{!m && !err && <p role="status">{t('Checking sign-in options…')}</p>}
      {m && (x.email || mode === 'phone' || mode === 'code') && <form onSubmit={run} className="space-y-4">
        {(mode === 'in' || mode === 'up' || mode === 'reset') && <label className="block">{t('Email')}<input className="field mt-1" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} /></label>}
        {(mode === 'in' || mode === 'up') && <PasswordField key={mode} id="password" label={t('Password')} isNew={mode === 'up'} hint={mode === 'up' ? t('At least 8 characters') : undefined} value={pw} set={setPw} />}
        {mode === 'phone' && <label className="block">{t('Phone number with country code')}<input className="field mt-1" type="tel" required autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} /></label>}{mode === 'code' && <label className="block">Code sent to {phone}<input className="field mt-1" inputMode="numeric" autoComplete="one-time-code" required value={code} onChange={(e) => setCode(e.target.value)} /></label>}
        <button className="btn btn-main w-full" disabled={busy}>{t(busy ? 'Please wait…' : { in: 'Sign in', up: 'Create account', reset: 'Send reset link', phone: 'Send code', code: 'Confirm code' }[mode])}</button></form>}
      {m && (mode === 'in' || mode === 'up') && (x.google || x.phone) && <>{x.email && <p className="flex items-center gap-3 text-soft before:h-px before:flex-1 before:bg-line after:h-px after:flex-1 after:bg-line">{t('or')}</p>}
        {x.google && <button type="button" className="btn w-full" onClick={() => { try { sessionStorage.setItem('bb.next', SAVED); } catch { /* ignore */ } auth.google(); }}><img src="https://www.gstatic.com/images/branding/googleg/1x/googleg_standard_color_48dp.png" alt="" width={20} height={20} referrerPolicy="no-referrer" />{t('Continue with Google')}</button>}{x.phone && <button type="button" className="btn w-full" onClick={() => setMode('phone')}>{t('Use a phone number')}</button>}</>}
      {m && <div className="flex flex-wrap justify-center gap-x-6">{mode !== 'in' && <button type="button" className="a min-h-11" onClick={() => setMode('in')}>{t('Sign in instead')}</button>}{mode === 'in' && !m.disable_signup && <button type="button" className="a min-h-11" onClick={() => setMode('up')}>{t('Create an account')}</button>}{mode === 'in' && x.email && <button type="button" className="a min-h-11" onClick={() => setMode('reset')}>{t('Forgot password')}</button>}</div>}
      {m && !welcome && (!x.google || !x.phone) && <p className="text-soft text-center text-sm">{t('Coming soon')}: {[!x.google && t('Google sign-in'), !x.phone && t('phone code sign-in')].filter(Boolean).join(', ')}</p>}</div>
    {welcome ? mode === 'up' && <Keeps /> : <><Device /><Keeps /></>}</div>;
}
const Keeps = () => <section className="mt-10 border-t border-line pt-5"><h2>{t('What we keep')}</h2><p className="text-soft mt-1">{t('We count visits with a random number for each device, without your name. If you have an account, the BuggyBrain owner can see your name, email, sign-in dates, finished lessons and test scores. We do not sell or share this.')}</p></section>;
function Device() {
  const p = useProgress(); const [sure, setSure] = useState(false); const n = Object.values(p.items).reduce((a, x) => a + Object.keys(x).length, 0) + p.results.length;
  return <section className="mt-10 border-t border-line pt-5"><h2>{t('Progress on this device')}</h2>{n ? <><p className="text-soft mt-1">{t('Lessons, words, bookmarks and test results are stored in this browser.')}</p>{sure ? <div className="flex flex-wrap gap-3 mt-3"><button type="button" className="btn text-bad" onClick={() => { clearDevice(); setSure(false); }}>{t('Yes, clear it')}</button><button type="button" className="btn" onClick={() => setSure(false)}>{t('Keep it')}</button></div> : <button type="button" className="a min-h-11" onClick={() => setSure(true)}>{t('Clear progress from this device')}</button>}</> : <p className="text-soft mt-1">{t('Nothing is stored yet.')}</p>}</section>;
}
function Profile({ email, id }: { email: string; id: string }) {
  const arrival = useArrival();
  const [name, setName] = useState(''); const [msg, setMsg] = useState(''); const [err, setErr] = useState(''); const [pw, setPw] = useState(''); const [word, setWord] = useState(''); const [admin, setAdmin] = useState(false); const dlg = useRef<HTMLDialogElement>(null);
  const saved = useMyName(); useEffect(() => { setName(saved); }, [saved]);
  useEffect(() => { db.rpc<boolean>('g1_is_admin').then(setAdmin).catch(() => {}); }, [id]);
  const run = async (f: () => Promise<unknown>, ok: string) => { setErr(''); setMsg(''); try { await f(); setMsg(ok); } catch (e) { setErr((e as Error).message); } };
  return <div className="max-w-md"><Head title="My Account" te="నా ఖాతా">{t('Signed in as {x}', { x: email })}</Head>{err && <Err>{err}</Err>}{msg && <p role="status" className="rounded-lg bg-okbg text-ok px-4 py-3">{msg}</p>}{admin && <Link className="btn my-4" href="/admin/">{t('Open the admin dashboard')}</Link>}
    <form className="space-y-4 mt-4" onSubmit={(e) => { e.preventDefault(); run(async () => { const n = name.trim(); await db.upsert('g1_profiles', { user_id: id, display_name: n }); setMyName(n); }, t('Profile saved.')); }}><label className="block">{t('Name')}<input className="field mt-1" maxLength={80} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} /><span className="block text-soft text-[.95rem] mt-1">{t('If you use Google, we fill in your Google name. You can change it any time.')}</span></label><button className="btn btn-main">{t('Save profile')}</button></form>
    <section className="mt-10"><h2 className="mb-3">{t('Website language')}</h2><LanguageTabs /></section>
    <form className="mt-10 space-y-3" onSubmit={(e) => { e.preventDefault(); run(() => auth.setPassword(pw), t('Password changed.')).then(() => setPw('')); }}><h2>{t(arrival === 'recovery' ? 'Choose a new password' : 'Change password')}</h2><PasswordField id="new-password" label={t('New password')} isNew hint={t('At least 8 characters')} value={pw} set={setPw} /><button className="btn">{t('Change password')}</button></form>
    <section className="mt-10"><h2>{t('Sign out')}</h2><p className="text-soft mt-1">{t('Signing out also clears progress from this browser. What is saved in your account stays. Tests you took before signing in are only in this browser.')}</p><button type="button" className="btn mt-3" onClick={() => signOut()}>{t('Sign out')}</button></section>
    <Keeps />
    <section className="mt-10 border-t border-line pt-5"><h2>{t('Delete account')}</h2><p className="text-soft mt-1">{t('This permanently removes your BuggyBrain account, results and progress.')}</p><button type="button" className="btn text-bad mt-3" onClick={() => dlg.current?.showModal()}>{t('Delete my account')}</button></section>
    <dialog ref={dlg} aria-labelledby="del" className="m-auto w-[min(26rem,92vw)] rounded-xl bg-panel text-ink p-6 backdrop:bg-black/50"><h2 id="del">{t('Delete your account?')}</h2><p className="mt-2">{t('This cannot be undone. Type DELETE to confirm.')}</p><input className="field mt-3" aria-label="Type DELETE" value={word} onChange={(e) => setWord(e.target.value)} /><div className="flex gap-3 mt-4"><button type="button" className="btn text-bad" disabled={word !== 'DELETE'} onClick={() => run(async () => { await db.rpc('g1_delete_my_account'); await signOut(); }, '').then(() => dlg.current?.close())}>{t('Delete account')}</button><button type="button" className="btn" onClick={() => dlg.current?.close()}>{t('Keep account')}</button></div></dialog></div>;
}
