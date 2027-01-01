'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { startAuth, useUser } from '@/lib/store';
import { db } from '@/lib/supabase';
import { startLang, t, useLang } from '@/lib/lang';
import { Welcome } from './Welcome';
import { LanguageSelect, LanguageTabs } from './Language';
import { startGate } from '@/gate/store';
import { startAnswers } from '@/lib/answers';
import { Group1Nav, inGroup1 } from './Group1Nav';
import { StreakButton } from './Streak';
import { Ticker } from './Ticker';
import { Icon } from './icons';

export const TABS = [
  ['/', 'Home', 'home'], ['/daily-updates/', 'Daily Updates', 'news'], ['/current-affairs/', 'Current Affairs', 'globe'], ['/learn-english/', 'Learn English / Vocabulary', 'word'],
  ['/exam-dates/', 'Exam dates', 'calendar'], ['/digital-library/', 'Digital Library', 'book'], ['/my-performance/', 'My Performance', 'chart'], ['/group-1/', 'Group 1 Information', 'info'], ['/account/', 'My Account', 'user'],
] as const;
const BOTTOM = [['/', 'Home', 'home'], ['/gate-preparation/', 'GATE', 'chip'], ['/course/', 'Group 1', 'course'], ['/daily-updates/', 'Updates', 'news']] as const;

/* Matches the phone's top bar to the page. */
const tint = () => document.querySelector('meta[name=theme-color]')?.setAttribute('content', getComputedStyle(document.documentElement).getPropertyValue('--bg').trim());
function flipTheme() {
  const el = document.documentElement; const next = el.dataset.theme === 'dark' ? 'light' : 'dark';
  el.dataset.theme = next; tint(); try { localStorage.setItem('bb.theme', next); } catch { /* ignore */ }
}
const Brand = () => <Link href="/" className="flex items-center gap-2.5 max-[26rem]:gap-1.5 min-w-0 font-bold text-xl max-[26rem]:text-base leading-tight"><img src="/icon.svg" alt="" width={34} height={34} className="shrink-0" /><span className="truncate max-[24rem]:sr-only">BuggyBrain</span></Link>;

export function Shell({ children }: { children: ReactNode }) {
  const path = usePathname() ?? '/';
  const user = useUser(); const lang = useLang();
  const [open, setOpen] = useState(false); const [greet, setGreet] = useState(false);
  const [notes, setNotes] = useState<{ id: string; body: string }[]>([]);
  const menu = useRef<HTMLDialogElement>(null);
  useEffect(() => { tint(); startLang(); startAuth(); startGate(); startAnswers(); db.get<{ id: string; body: string }[]>('g1_announcements?active=eq.true&select=id,body&order=created_at.desc&limit=2').then(setNotes).catch(() => {}); }, []);
  useEffect(() => { if (open) menu.current?.showModal(); else menu.current?.close(); }, [open]);
  const on = (href: string) => href === '/' ? path === '/' : path.startsWith(href.slice(0, -1));
  const course = inGroup1(path) || path.startsWith('/learn/');
  const list = (
    <nav aria-label="Main">
      <Link href="/" aria-current={on('/') ? 'page' : undefined} onClick={() => setOpen(false)} className={`flex items-center gap-3 rounded-xl px-3 min-h-11 mb-0.5 font-semibold ${on('/') ? 'bg-sunk' : 'hover:bg-sunk'}`}><Icon n="home" className="size-5 text-link" />{t('Home')}</Link>
      <Link href="/gate-preparation/" aria-current={on('/gate-preparation/') ? 'page' : undefined} onClick={() => setOpen(false)} className={`flex items-center gap-3 rounded-xl px-3 min-h-11 mb-0.5 font-semibold ${on('/gate-preparation/') ? 'bg-sunk' : 'hover:bg-sunk'}`}><Icon n="chip" className="size-5 text-link" />{t('GATE Preparation')}</Link>
      <Link href="/course/" aria-current={course ? 'page' : undefined} onClick={() => setOpen(false)} className={`flex items-center gap-3 rounded-xl px-3 min-h-11 mb-0.5 font-semibold ${course ? 'bg-sunk' : 'hover:bg-sunk'}`}><Icon n="course" className="size-5 text-link" />{t('Group 1 course')}</Link>
      <ul className="space-y-0.5">{TABS.slice(1).map(([href, label, icon]) => (
        <li key={href} className={href === '/daily-updates/' || href === '/my-performance/' ? 'mt-3! pt-3 border-t border-line' : ''}><Link href={href} onClick={() => setOpen(false)} aria-current={on(href) ? 'page' : undefined}
          className={`flex items-center gap-3 rounded-xl px-3 min-h-11 leading-tight ${on(href) ? 'bg-sunk font-semibold' : 'text-soft hover:text-ink hover:bg-sunk'}`}><Icon n={icon} />{t(label)}</Link></li>))}</ul>
    </nav>);
  const exam = path.startsWith('/mock-tests/take'); const gate = path.startsWith('/gate-preparation');
  return (<>{path === '/' && <Welcome setOpen={setGreet} />}
    <div inert={greet} className="min-h-dvh lg:grid lg:grid-cols-[17rem_minmax(0,1fr)]">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 btn">{t('Skip to content')}</a>
      <aside className="noprint hidden lg:flex flex-col gap-5 sticky top-0 z-30 h-dvh overflow-y-auto border-r border-line p-4">
        <div className="pt-1 px-1 flex items-center justify-between gap-2"><Brand />{!exam && <StreakButton side />}</div>{list}
        <div className="mt-auto"><LanguageTabs /></div>
        <button type="button" onClick={flipTheme} className="-mt-3 flex items-center gap-3 px-3 min-h-11 text-soft hover:text-ink"><Icon n="sun" />{t('Light or dark')}</button>
      </aside>
      <div className="@container min-w-0 flex flex-col">
        <header className="noprint lg:hidden sticky top-0 z-20 flex items-center justify-between border-b border-line bg-panel px-4 h-14">
          <Brand />
          <div className="flex items-center shrink-0">
            {!exam && <StreakButton />}{!exam && <LanguageSelect />}
            <button type="button" onClick={flipTheme} aria-label={t('Switch between light and dark')} className="grid place-items-center h-11 w-11 max-[26rem]:w-10"><Icon n="sun" /></button>
            <Link href="/account/" aria-label={user ? t('My Account') : t('Sign in')} className="grid place-items-center h-11 w-11 max-[26rem]:w-10"><Icon n="user" /></Link>
          </div>
        </header>
        {!exam && !gate && !path.startsWith('/learn') && <Ticker key={`dates-${lang}`} />}
        {notes.length > 0 && !exam && <div className="noprint bg-sunk px-4 py-2 lg:px-8" role="status">{notes.map((n) => <p key={n.id}>{n.body}</p>)}</div>}
        <main id="main" key={`page-${lang}`} className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-9 pb-28 lg:pb-12">{!exam && inGroup1(path) && <Group1Nav path={path} />}{children}</main>
        <footer className="noprint border-t border-line text-soft text-sm px-4 sm:px-6 lg:px-8 py-6 pb-24 lg:pb-6"><p className="max-w-3xl" hidden={gate}>{t('BuggyBrain is an independent study site. It is not connected with TGPSC or any government. Always confirm dates and rules in the official notification.')} <Link className="a" href="/group-1/">{t('Group 1 Information')}</Link></p><div className="mt-5 pt-3 border-t border-line flex flex-wrap items-center justify-between gap-x-6"><span className="py-2 text-[.8125rem]"><span className="whitespace-nowrap">© BuggyBrain</span><span aria-hidden="true" className="mx-2.5 inline-block h-3 w-px bg-line align-middle" /><span className="whitespace-nowrap">{t('Website by Naveen Konduru')}</span></span><span className="flex flex-wrap items-center gap-x-6"><Link className="inline-flex items-center min-h-11 text-soft hover:text-ink hover:underline underline-offset-4" href="/privacy/">{t('Privacy policy')}</Link><Link className="inline-flex items-center min-h-11 text-soft hover:text-ink hover:underline underline-offset-4" href="/terms/">{t('Terms of use')}</Link><Link className="inline-flex items-center gap-2 min-h-11 px-4 rounded-full bg-tangedu text-ontangedu font-semibold hover:underline underline-offset-4 max-sm:order-first max-sm:mb-2" href="/feedback/"><Icon n="news" className="size-5" />{t('Feedback and reports')}</Link></span></div></footer>
      </div>
      {!exam && <nav aria-label="Quick" className="noprint lg:hidden fixed bottom-0 inset-x-0 z-20 grid grid-cols-5 border-t border-line bg-panel pb-[env(safe-area-inset-bottom)]">
        {BOTTOM.map(([href, label, icon]) => { const here = href === '/course/' ? course : on(href); return <Link key={href} href={href} aria-current={here ? 'page' : undefined} className={`flex flex-col items-center justify-center gap-0.5 h-15 text-sm ${here ? 'font-semibold border-t-3 border-tangedu' : 'text-soft border-t-3 border-transparent'}`}><Icon n={icon} />{t(label)}</Link>; })}
        <button type="button" onClick={() => setOpen(true)} className="flex flex-col items-center justify-center gap-0.5 h-15 text-sm text-soft"><Icon n="menu" />{t('All tabs')}</button>
      </nav>}
      <dialog ref={menu} onClose={() => setOpen(false)} onClick={(e) => { if (e.target === menu.current) setOpen(false); }} aria-label={t('All tabs')} className="m-0 mt-auto w-full max-w-none max-h-[90dvh] rounded-t-3xl bg-panel text-ink p-4 pb-8 backdrop:bg-black/50">
        <div className="flex justify-between items-center mb-3"><h2>{t('All tabs')}</h2><button type="button" onClick={() => setOpen(false)} aria-label={t('Close')} className="grid place-items-center size-11"><Icon n="close" /></button></div>{open && <><div className="mb-4"><LanguageTabs /></div>{list}</>}
      </dialog>
    </div></>);
}
