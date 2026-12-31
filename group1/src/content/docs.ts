import { NOTIFICATION } from './group1';
import { PAPERS as COURSE } from './syllabus';
import { PAPERS } from '@/gate/papers';
import { BRANCHES, filesOf, syllabusOf } from '@/gate/allpapers';

/* own: our own notes, kept on this site. official: the owner's file. We found no permission to copy it, and IIT Madras and TGPSC block showing it inside other sites (tested 31 December 2026). So it opens from the student's own download. */
export type Doc = { /** the GATE paper it belongs to, if it is not Computer Science */ branch?: string; id: string; title: string; te?: string; by: string; url: string; kind: 'own' | 'official'; exam: 'gate' | 'group1' };
const IITM = 'IIT Madras'; const S = 'https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/';
export const DOCS: Doc[] = [
  { id: 'gate-formulas', title: 'GATE Computer Science: formula book', by: 'BuggyBrain', url: '/pdf/gate-formulas.pdf', kind: 'own', exam: 'gate' },
  ...COURSE.map((p): Doc => ({ id: `notes-${p.slug}`, title: `${p.code === p.title ? p.title : `${p.code}, ${p.title}`}: revision notes`, te: `${p.te}: పునశ్చరణ నోట్స్`, by: 'BuggyBrain', url: `/pdf/notes-${p.slug}.pdf`, kind: 'own', exam: 'group1' })),
  ...PAPERS.flatMap((p): Doc[] => [{ id: `gate-${p.id}`, title: `${p.name}: question paper`, by: IITM, url: p.paper, kind: 'official', exam: 'gate' }, { id: `gate-${p.id}-key`, title: `${p.name}: answer key`, by: IITM, url: p.key, kind: 'official', exam: 'gate' }]),
  { id: 'gate-syllabus', title: 'GATE 2027 Computer Science syllabus', by: IITM, url: `${S}CS_GATE2027_Syllabus.pdf`, kind: 'official', exam: 'gate' },
  { id: 'gate-aptitude-syllabus', title: 'GATE 2027 General Aptitude syllabus', by: IITM, url: `${S}GA_GATE2027_Syllabus.pdf`, kind: 'official', exam: 'gate' },
  { id: 'notification', title: 'Group 1 Notification 02/2024', te: 'గ్రూప్ 1 నోటిఫికేషన్ 02/2024', by: 'TGPSC', url: NOTIFICATION.url, kind: 'official', exam: 'group1' },
  { id: 'outlook-2023', title: 'Telangana Socio Economic Outlook 2023', by: 'Government of Telangana', url: 'https://static.investindia.gov.in/s3fs-public/2023-03/Telangana-Socio-Economic-Outlook-2023.pdf', kind: 'official', exam: 'group1' },
  { id: 'social-10', title: 'Social Studies, Class X', by: 'SCERT Telangana', url: 'https://scert.telangana.gov.in/pdf/publication/ebooks2019/10th%20social%20em.pdf', kind: 'official', exam: 'group1' },
  { id: 'notes-circuits', exam: 'gate', branch: 'EC', title: 'GATE EC: notes of our own lessons', by: 'BuggyBrain', url: '/pdf/notes-circuits.pdf', kind: 'own' },
  { id: 'notes-ee', exam: 'gate', branch: 'EE', title: 'GATE EE: notes of our own lessons', by: 'BuggyBrain', url: '/pdf/notes-ee.pdf', kind: 'own' },
  { id: 'notes-in', exam: 'gate', branch: 'IN', title: 'GATE IN: notes of our own lessons', by: 'BuggyBrain', url: '/pdf/notes-in.pdf', kind: 'own' },
  { id: 'notes-me', exam: 'gate', branch: 'ME', title: 'GATE ME: notes of our own lessons', by: 'BuggyBrain', url: '/pdf/notes-me.pdf', kind: 'own' },
  { id: 'notes-ce', exam: 'gate', branch: 'CE', title: 'GATE CE: notes of our own lessons', by: 'BuggyBrain', url: '/pdf/notes-ce.pdf', kind: 'own' },
  { id: 'notes-da', exam: 'gate', branch: 'DA', title: 'GATE DA: notes of all lessons', by: 'BuggyBrain', url: '/pdf/notes-da.pdf', kind: 'own' },
  ...BRANCHES.filter((b) => b.code !== 'CS').flatMap((b): Doc[] => { const c = b.code.toLowerCase(); const x = { exam: 'gate' as const, branch: b.code }; return [
    ...[{ ...x, id: `guide-${c}`, title: `GATE ${b.code}, ${b.name}: our guide`, by: 'BuggyBrain', url: `/pdf/guide-${c}.pdf`, kind: 'own' as const }],
    { ...x, id: `syllabus-${c}`, title: `GATE 2027 syllabus: ${b.name}`, by: IITM, url: syllabusOf(b), kind: 'official' as const },
    ...filesOf(b).flatMap((f) => [{ ...x, id: `q-${f.id}`, title: `GATE ${f.year}, ${f.code}: question paper`, by: IITM, url: f.paper, kind: 'official' as const }, { ...x, id: `k-${f.id}`, title: `GATE ${f.year}, ${f.code}: answer key`, by: IITM, url: f.key, kind: 'official' as const }])]; }),
];
export const readHref = (id: string) => `/read/?doc=${id}`;
/** Where a link to a PDF should go: our reader when we know the file. */
export const inReader = (url: string) => { const d = DOCS.find((x) => x.url === url); return d ? readHref(d.id) : null; };
