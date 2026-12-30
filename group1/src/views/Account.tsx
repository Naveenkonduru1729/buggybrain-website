'use client';
import Link from 'next/link';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Err, Head, PasswordField } from '@/components/ui';
import { auth, db } from '@/lib/supabase';
import { clearDevice, signOut, useArrival, useProgress, useUser } from '@/lib/store';

type Methods = { external: Record<string, boolean>; disable_signup: boolean };
export function Account() { const u = useUser(); return u ? <Profile email={u.email || u.phone || ''} id={u.id} /> : <SignIn />; }
function SignIn() {
  const arrival = useArrival();
  const [m, setM] = useState<Methods | null>(null); const [mode, setMode] = useState<'in' | 'up' | 'reset' | 'phone' | 'code'>('in'); const [email, setEmail] = useState(''); const [pw, setPw] = useState(''); const [phone, setPhone] = useState('+91'); const [code, setCode] = useState(''); const [msg, setMsg] = useState(''); const [err, setErr] = useState(''); const [busy, setBusy] = useState(false);
  useEffect(() => { auth.methods().then(setM).catch((e: Error) => setErr(e.message)); }, []);
  const run = async (e: FormEvent) => { e.preventDefault(); setBusy(true); setErr(''); setMsg(''); try {
    if (mode === 'in') await auth.signIn(email, pw); if (mode === 'up' && !(await auth.signUp(email, pw))) setMsg('Check your email and open the link to confirm your account.');
    if (mode === 'reset') { await auth.recover(email); setMsg('If that email has an account, a reset link is on its way.'); } if (mode === 'phone') { await auth.sendOtp(phone.replace(/\s/g, '')); setMode('code'); } if (mode === 'code') await auth.verifyOtp(phone.replace(/\s/g, ''), code);
  } catch (x) { setErr((x as Error).message); } setBusy(false); };
  const x = m?.external ?? {}; const title = { in: 'Sign in', up: 'Create an account', reset: 'Reset your password', phone: 'Sign in with your phone', code: 'Enter the code' }[mode];
  return <div className="max-w-md"><Head title={title}>You can use the whole site without an account. An account keeps your progress on every device.</Head>
    <div className="space-y-4">{arrival === 'expired' && !msg && <Err>That email link has expired or was already used. Sign in, or choose Forgot password to get a new link.</Err>}{err && <Err>{err}</Err>}{msg && <p role="status" className="rounded-lg bg-okbg text-ok px-4 py-3">{msg}</p>}{!m && !err && <p role="status">Checking sign-in options…</p>}
      {m && (mode === 'in' || mode === 'up') && x.google && <button type="button" className="btn w-full" onClick={auth.google}>Continue with Google</button>}{m && (mode === 'in' || mode === 'up') && x.phone && <button type="button" className="btn w-full" onClick={() => setMode('phone')}>Use a phone number</button>}
      {m && (x.email || mode === 'phone' || mode === 'code') && <form onSubmit={run} className="space-y-4">
        {(mode === 'in' || mode === 'up' || mode === 'reset') && <label className="block">Email<input className="field mt-1" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} /></label>}
        {(mode === 'in' || mode === 'up') && <PasswordField key={mode} id="password" label="Password" isNew={mode === 'up'} hint={mode === 'up' ? 'At least 8 characters' : undefined} value={pw} set={setPw} />}
        {mode === 'phone' && <label className="block">Phone number with country code<input className="field mt-1" type="tel" required autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} /></label>}{mode === 'code' && <label className="block">Code sent to {phone}<input className="field mt-1" inputMode="numeric" autoComplete="one-time-code" required value={code} onChange={(e) => setCode(e.target.value)} /></label>}
        <button className="btn btn-main w-full" disabled={busy}>{busy ? 'Please wait…' : { in: 'Sign in', up: 'Create account', reset: 'Send reset link', phone: 'Send code', code: 'Confirm code' }[mode]}</button></form>}
      {m && <div className="flex flex-wrap gap-x-5">{mode !== 'in' && <button type="button" className="a min-h-11" onClick={() => setMode('in')}>Sign in instead</button>}{mode === 'in' && !m.disable_signup && <button type="button" className="a min-h-11" onClick={() => setMode('up')}>Create an account</button>}{mode === 'in' && x.email && <button type="button" className="a min-h-11" onClick={() => setMode('reset')}>Forgot password</button>}</div>}
      {m && (!x.google || !x.phone) && <p className="text-soft">Coming soon: {[!x.google && 'Google sign-in', !x.phone && 'phone code sign-in'].filter(Boolean).join(' and ')}.</p>}</div>
    <Device /></div>;
}
function Device() {
  const p = useProgress(); const [sure, setSure] = useState(false); const n = Object.values(p.items).reduce((a, x) => a + Object.keys(x).length, 0) + p.results.length;
  return <section className="mt-10 border-t border-line pt-5"><h2>Progress on this device</h2>{n ? <><p className="text-soft mt-1">Lessons, words, bookmarks and test results are stored in this browser.</p>{sure ? <div className="flex flex-wrap gap-3 mt-3"><button type="button" className="btn text-bad" onClick={() => { clearDevice(); setSure(false); }}>Yes, clear it</button><button type="button" className="btn" onClick={() => setSure(false)}>Keep it</button></div> : <button type="button" className="a min-h-11" onClick={() => setSure(true)}>Clear progress from this device</button>}</> : <p className="text-soft mt-1">Nothing is stored yet.</p>}</section>;
}
function Profile({ email, id }: { email: string; id: string }) {
  const arrival = useArrival();
  const [name, setName] = useState(''); const [lang, setLang] = useState('en'); const [msg, setMsg] = useState(''); const [err, setErr] = useState(''); const [pw, setPw] = useState(''); const [word, setWord] = useState(''); const [admin, setAdmin] = useState(false); const dlg = useRef<HTMLDialogElement>(null);
  useEffect(() => { db.get<{ display_name: string | null; language: string }[]>('g1_profiles?select=display_name,language').then((r) => { if (r[0]) { setName(r[0].display_name ?? ''); setLang(r[0].language); } else db.upsert('g1_profiles', { user_id: id }).catch(() => {}); }).catch((e: Error) => setErr(e.message)); db.rpc<boolean>('g1_is_admin').then(setAdmin).catch(() => {}); }, [id]);
  const run = async (f: () => Promise<unknown>, ok: string) => { setErr(''); setMsg(''); try { await f(); setMsg(ok); } catch (e) { setErr((e as Error).message); } };
  return <div className="max-w-md"><Head title="My Account" te="నా ఖాతా">Signed in as {email}</Head>{err && <Err>{err}</Err>}{msg && <p role="status" className="rounded-lg bg-okbg text-ok px-4 py-3">{msg}</p>}{admin && <Link className="btn my-4" href="/admin/">Open the admin dashboard</Link>}
    <form className="space-y-4 mt-4" onSubmit={(e) => { e.preventDefault(); run(() => db.upsert('g1_profiles', { user_id: id, display_name: name, language: lang }), 'Profile saved.'); }}><label className="block">Name<input className="field mt-1" maxLength={80} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} /></label><label className="block">Preferred language<select className="field mt-1" value={lang} onChange={(e) => setLang(e.target.value)}><option value="en">English</option><option value="te">తెలుగు</option></select></label><button className="btn btn-main">Save profile</button></form>
    <form className="mt-10 space-y-3" onSubmit={(e) => { e.preventDefault(); run(() => auth.setPassword(pw), 'Password changed.').then(() => setPw('')); }}><h2>{arrival === 'recovery' ? 'Choose a new password' : 'Change password'}</h2><PasswordField id="new-password" label="New password" isNew hint="At least 8 characters" value={pw} set={setPw} /><button className="btn">Change password</button></form>
    <section className="mt-10"><h2>Sign out</h2><p className="text-soft mt-1">Signing out also clears progress from this browser. What is saved in your account stays. Tests you took before signing in are only in this browser.</p><button type="button" className="btn mt-3" onClick={() => signOut()}>Sign out</button></section>
    <section className="mt-10 border-t border-line pt-5"><h2>Delete account</h2><p className="text-soft mt-1">This permanently removes your BuggyBrain account, results and progress.</p><button type="button" className="btn text-bad mt-3" onClick={() => dlg.current?.showModal()}>Delete my account</button></section>
    <dialog ref={dlg} aria-labelledby="del" className="m-auto w-[min(26rem,92vw)] rounded-xl bg-panel text-ink p-6 backdrop:bg-black/50"><h2 id="del">Delete your account?</h2><p className="mt-2">This cannot be undone. Type DELETE to confirm.</p><input className="field mt-3" aria-label="Type DELETE" value={word} onChange={(e) => setWord(e.target.value)} /><div className="flex gap-3 mt-4"><button type="button" className="btn text-bad" disabled={word !== 'DELETE'} onClick={() => run(async () => { await db.rpc('g1_delete_my_account'); await signOut(); }, '').then(() => dlg.current?.close())}>Delete account</button><button type="button" className="btn" onClick={() => dlg.current?.close()}>Keep account</button></div></dialog></div>;
}
