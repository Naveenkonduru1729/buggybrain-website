const P: Record<string, string> = {
  home: 'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z', news: 'M4 5h13v14H5a1 1 0 0 1-1-1zM17 9h3v9a1 1 0 0 1-1 1h-2M7 9h7M7 13h7M7 16h4', globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
  word: 'M4 19L9 5h1l5 14M6 14h7M17 11v8M14.500 15.500a2.500 3 0 1 0 5 0 2.500 3 0 1 0-5 0', book: 'M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1zM12 6v14', test: 'M6 4h12v17H6zM9 3h6v3H9zM9 11l1.500 1.500L13 10M9 17h6', chart: 'M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6',
  info: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 11v5M12 8v.1', user: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 21c0-4 4-6 8-6s8 2 8 6', course: 'M3 8l9-4 9 4-9 4zM7 10v5c3 2.500 7 2.500 10 0v-5M21 8v6', menu: 'M4 7h16M4 12h16M4 17h16', close: 'M6 6l12 12M18 6L6 18',
  sun: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500L19 19M19 5l-1.500 1.500M6.500 17.500L5 19', check: 'M5 12.500l4.500 4.500L19 7.500', mark: 'M7 4h10v17l-5-4-5 4z', eye: 'M2 12c3-5 6-7 10-7s7 2 10 7c-3 5-6 7-10 7s-7-2-10-7zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z', eyeOff: 'M4 4l16 16M9.500 5.300A9 9 0 0 1 12 5c4 0 7 2 10 7a18 18 0 0 1-3 3.700M6.300 6.800A15 15 0 0 0 2 12c3 5 6 7 10 7a9 9 0 0 0 4.500-1.200M10 10a3 3 0 0 0 4 4', sound: 'M4 10v4h4l5 4V6L8 10zM16 9c1.500 2 1.500 4 0 6',
};
export function Icon({ n, className = 'size-5', fill = false }: { n: string; className?: string; fill?: boolean }) {
  return <svg viewBox="0 0 24 24" className={`${className} shrink-0`} fill={fill ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={P[n]} /></svg>;
}
