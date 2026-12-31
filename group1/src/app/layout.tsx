import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Shell } from '@/components/Shell';
import './globals.css';
export const metadata: Metadata = { metadataBase: new URL('https://buggybrain.in'), title: { default: 'BuggyBrain: Telangana Group 1 preparation', template: '%s | BuggyBrain' }, authors: [{ name: 'Naveen Konduru' }], description: 'Telangana Group 1 course, current affairs, vocabulary and mock tests in English with Telugu support.', applicationName: 'BuggyBrain', manifest: '/manifest.webmanifest', appleWebApp: { title: 'BuggyBrain' }, icons: { icon: '/icon.svg', apple: '/apple-touch-icon.png' }, openGraph: { siteName: 'BuggyBrain', type: 'website', images: [{ url: '/share.png', width: 1200, height: 630, alt: 'BuggyBrain: Telangana Group 1 and GATE Computer Science' }] }, twitter: { card: 'summary_large_image', images: ['/share.png'] } };
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#eff5f4' };
const theme = `try{var t=localStorage.getItem('bb.theme');document.documentElement.dataset.theme=t||'light';document.documentElement.dataset.read=localStorage.getItem('bb.read')||'1';document.documentElement.dataset.lang=localStorage.getItem('bb.lang')||'en';if(location.pathname==='/'&&!location.hash&&!localStorage.getItem('bb.welcome')&&!localStorage.getItem('bb.session'))document.documentElement.dataset.welcome='1'}catch(e){}`;
export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="en" data-theme="light" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: theme }} /><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" /><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anek+Telugu:wght@400;500;600;700&family=Literata:opsz,wght@7..72,400..700&family=Noto+Serif+Telugu:wght@400..600&display=swap" /></head><body><Shell>{children}</Shell></body></html>;
}
