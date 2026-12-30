'use client';
import { useEffect, useRef, useState } from 'react';
import { isTe, t } from '@/lib/lang';

const FACTS: [string, string][] = [
  ['The builders of the Ramappa temple used very light bricks in its tower, to reduce the load on the foundation.', 'రామప్ప గుడి గోపురంలో చాలా తేలికైన ఇటుకలు వాడారు. దీని వల్ల పునాదిపై బరువు తగ్గింది.'],
  ['The Preamble of our Constitution has been amended only once, in 1976.', 'మన రాజ్యాంగ పీఠికను ఒక్కసారి మాత్రమే సవరించారు, 1976లో.'],
  ['After the great Musi flood of 1908, Hyderabad built Osman Sagar and Himayat Sagar.', '1908 మూసీ వరద తర్వాత హైదరాబాద్‌లో ఉస్మాన్ సాగర్, హిమాయత్ సాగర్ నిర్మించారు.'],
  ['The Kakatiya gateway of Warangal fort appears in the Telangana State emblem adopted in 2014.', '2014లో స్వీకరించిన తెలంగాణ రాష్ట్ర చిహ్నంలో వరంగల్ కోటలోని కాకతీయ తోరణం ఉంది.'],
  ['The National Remote Sensing Centre, which receives and shares satellite images, is in Hyderabad.', 'ఉపగ్రహ చిత్రాలను సేకరించి అందించే జాతీయ రిమోట్ సెన్సింగ్ కేంద్రం హైదరాబాద్‌లో ఉంది.'],
  ['Mission Kakatiya, the tank restoration work begun in 2015, is named after the dynasty that built many of the tanks.', '2015లో మొదలైన చెరువుల పునరుద్ధరణ పథకం మిషన్ కాకతీయకు, ఎన్నో చెరువులు తవ్వించిన కాకతీయుల పేరు పెట్టారు.'],
  ['Study tip: read a new word again after 1, 3, 7 and 16 days. Spaced revision helps you remember it.', 'చదువు చిట్కా: కొత్త పదాన్ని 1, 3, 7, 16 రోజుల తర్వాత మళ్లీ చదవండి. ఇలా చేస్తే బాగా గుర్తుంటుంది.'],
];
/* A row of small facts. It moves on by itself until the reader touches it or presses Pause. */
export function Facts() {
  const row = useRef<HTMLUListElement>(null); const [run, setRun] = useState(false);
  useEffect(() => { setRun(!matchMedia('(prefers-reduced-motion: reduce)').matches); }, []);
  useEffect(() => { if (!run) return; const id = setInterval(() => { const el = row.current; if (!el || document.hidden) return; const step = (el.children[1] as HTMLElement).offsetLeft - (el.children[0] as HTMLElement).offsetLeft; const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8; el.scrollTo({ left: end ? 0 : el.scrollLeft + step, behavior: 'smooth' }); }, 6000); return () => clearInterval(id); }, [run]);
  return <section className="mt-8" aria-label={t('Did you know?')}>
    <div className="flex items-center justify-between px-2 sm:px-4"><h2 className="text-xl!">{t('Did you know?')}</h2><button type="button" className="text-soft hover:text-ink min-h-11 px-2" onClick={() => setRun(!run)}>{run ? t('Pause') : t('Play')}</button></div>
    <ul ref={row} tabIndex={0} aria-label={t('Did you know?')} onPointerDown={() => setRun(false)} onFocus={() => setRun(false)} className="mt-2 flex gap-3 overflow-x-auto snap-x snap-mandatory -mx-4 px-4 scroll-px-4 pb-3 [scrollbar-width:none]">{FACTS.map(([en, te]) => <li key={en} className="snap-start shrink-0 w-[min(19rem,80cqw)] rounded-2xl bg-sunk p-5"><p>{isTe() ? te : en}</p></li>)}</ul>
  </section>;
}
