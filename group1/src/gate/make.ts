import type { Q } from './types';
type H = [string, string, string, string]; const NONE: H = ['', '', '', '']; const PRINTS = 'What does this program print?';
/** Short ways to write a question. Test questions leave the hints out. */
export const one = (id: string, marks: 1 | 2, level: number, stem: string, code: string, o: string[], key: string, steps: string[], trap: string, hints: H = NONE, why?: string[]): Q => ({ id, topic: id.split('-')[0], kind: 'MCQ', marks, level, stem: stem || PRINTS, ...(code && { code }), o, key, hints, steps, trap, ...(why && { why }) });
export const many = (id: string, marks: 1 | 2, level: number, stem: string, code: string, o: string[], key: string, steps: string[], trap: string, hints: H = NONE, why?: string[]): Q => ({ ...one(id, marks, level, stem, code, o, '', steps, trap, hints, why), kind: 'MSQ', key: [...key] });
export const num = (id: string, marks: 1 | 2, level: number, stem: string, code: string, key: number, steps: string[], trap: string, hints: H = NONE): Q => ({ id, topic: id.split('-')[0], kind: 'NAT', marks, level, stem: stem || PRINTS, ...(code && { code }), key: [key, key], hints, steps, trap });
const SYL: [string, string] = ['Official GATE 2027 CS syllabus', 'https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/CS_GATE2027_Syllabus.pdf'];
export const SOURCES: [string, string][] = [SYL, ['CS50, Harvard: a free course that starts with C', 'https://cs50.harvard.edu/x/']];
export const DS_SOURCES: [string, string][] = [SYL, ['Open Data Structures, a free textbook', 'https://opendatastructures.org/']];
export const ALGO_SOURCES: [string, string][] = [SYL, ['Algorithms by Jeff Erickson, a free textbook', 'https://jeffe.cs.illinois.edu/teaching/algorithms/']];
export const DM_SOURCES: [string, string][] = [SYL, ['Discrete Mathematics: An Open Introduction, a free textbook', 'https://discrete.openmathbooks.org/']];
export const DL_SOURCES: [string, string][] = [SYL, ['All About Circuits: Digital, a free textbook', 'https://www.allaboutcircuits.com/textbook/digital/']];
export const COA_SOURCES: [string, string][] = [SYL, ['Dive into Systems, a free textbook', 'https://diveintosystems.org/']];
export const OS_SOURCES: [string, string][] = [SYL, ['Operating Systems: Three Easy Pieces, a free textbook', 'https://pages.cs.wisc.edu/~remzi/OSTEP/']];
export const DB_SOURCES: [string, string][] = [SYL, ['Database Design, 2nd edition, a free textbook', 'https://opentextbc.ca/dbdesign01/']];
export const CN_SOURCES: [string, string][] = [SYL, ['Computer Networks: A Systems Approach, a free textbook', 'https://book.systemsapproach.org/']];
export const TOC_SOURCES: [string, string][] = [SYL, ['Introduction to Theory of Computation, a free textbook', 'https://cglab.ca/~michiel/TheoryOfComputation/']];
export const CD_SOURCES: [string, string][] = [SYL, ['Introduction to Compilers and Language Design, a free textbook', 'https://dthain.github.io/books/compiler/']];
export const EM_SOURCES: [string, string][] = [SYL, ['Linear Algebra by Jim Hefferon, a free textbook', 'https://hefferon.net/linearalgebra/'], ['Calculus Volume 1, a free OpenStax textbook', 'https://openstax.org/details/books/calculus-volume-1'], ['Introductory Statistics 2e, a free OpenStax textbook', 'https://openstax.org/details/books/introductory-statistics']];
export const GA_SOURCES: [string, string][] = [['Official GATE 2027 General Aptitude syllabus', 'https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/GA_GATE2027_Syllabus.pdf'], ['Contemporary Mathematics, a free OpenStax textbook', 'https://openstax.org/details/books/contemporary-mathematics']];
/** A number question that accepts a small range, for rounded answers. */
export const near = (id: string, marks: 1 | 2, level: number, stem: string, code: string, key: [number, number], steps: string[], trap: string, hints: H = NONE): Q => ({ ...num(id, marks, level, stem, code, 0, steps, trap, hints), key });
const DASYL: [string, string] = ['Official GATE 2027 DA syllabus', 'https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/DA_GATE2027_Syllabus.pdf'];
export const DA = {
  py: [DASYL, ['The official Python tutorial', 'https://docs.python.org/3/tutorial/']] as [string, string][],
  st: [DASYL, ['Introductory Statistics 2e, a free OpenStax textbook', 'https://openstax.org/details/books/introductory-statistics']] as [string, string][],
  la: [DASYL, ['Linear Algebra by Jim Hefferon, a free textbook', 'https://hefferon.net/linearalgebra/']] as [string, string][],
  op: [DASYL, ['Calculus Volume 2, a free OpenStax textbook', 'https://openstax.org/details/books/calculus-volume-2']] as [string, string][],
  dw: [DASYL, ['Mining of Massive Datasets, a free textbook', 'http://www.mmds.org/']] as [string, string][],
  ml: [DASYL, ['An Introduction to Statistical Learning, a free textbook', 'https://www.statlearning.com/']] as [string, string][],
  nn: [DASYL, ['Dive into Deep Learning, a free textbook', 'https://d2l.ai/']] as [string, string][],
  ai: [DASYL, ['Artificial Intelligence: Foundations of Computational Agents, free online', 'https://artint.info/']] as [string, string][],
};
const ECSYL: [string, string] = ['Official GATE 2027 EC syllabus', 'https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/EC_GATE2027_Syllabus.pdf'];
export const EC = {
  dg: [ECSYL, ['All About Circuits: Digital, a free textbook', 'https://www.allaboutcircuits.com/textbook/digital/']] as [string, string][],
  mv: [ECSYL, ['Calculus Volume 3, a free OpenStax textbook', 'https://openstax.org/details/books/calculus-volume-3']] as [string, string][],
  de: [ECSYL, ['Notes on Diffy Qs by Jiří Lebl, a free textbook', 'https://www.jirka.org/diffyqs/']] as [string, string][],
  cx: [ECSYL, ['A First Course in Complex Analysis, a free textbook', 'https://matthbeck.github.io/complex.html']] as [string, string][],
  nm: [['Official GATE 2027 IN syllabus', 'https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/IN_GATE2027_Syllabus.pdf'], ['Calculus Volume 2, a free OpenStax textbook', 'https://openstax.org/details/books/calculus-volume-2']] as [string, string][],
  co: [ECSYL, ['Principles of Digital Communications, a free MIT course', 'https://ocw.mit.edu/courses/6-450-principles-of-digital-communications-i-fall-2006/']] as [string, string][],
  em: [ECSYL, ['Electromagnetics by Steven Ellingson, a free textbook', 'https://doi.org/10.21061/electromagnetics-vol-1']] as [string, string][],
  ct: [ECSYL, ['Feedback Systems by Åström and Murray, a free textbook', 'https://www.cds.caltech.edu/~murray/amwiki/']] as [string, string][],
  dev: [ECSYL, ['Principles of Semiconductor Devices, a free textbook', 'https://truenano.com/PSD20/contents/welcome.htm']] as [string, string][],
  an: [ECSYL, ['All About Circuits: Semiconductors, a free textbook', 'https://www.allaboutcircuits.com/textbook/semiconductors/']] as [string, string][],
  dc: [ECSYL, ['All About Circuits: Direct Current, a free textbook', 'https://www.allaboutcircuits.com/textbook/direct-current/']] as [string, string][],
  ac: [ECSYL, ['All About Circuits: Alternating Current, a free textbook', 'https://www.allaboutcircuits.com/textbook/alternating-current/']] as [string, string][],
  ss: [ECSYL, ['Signals and Systems, a free MIT course', 'https://ocw.mit.edu/courses/6-003-signals-and-systems-fall-2011/']] as [string, string][],
  ds: [ECSYL, ['The Scientist and Engineer’s Guide to Digital Signal Processing, a free textbook', 'https://www.dspguide.com/']] as [string, string][],
};
const EESYL: [string, string] = ['Official GATE 2027 EE syllabus', 'https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/EE_GATE2027_Syllabus.pdf'];
const POWER: [string, string] = ['Introduction to Electric Power Systems, a free MIT course', 'https://ocw.mit.edu/courses/6-061-introduction-to-electric-power-systems-spring-2011/'];
export const EE = {
  ms: [EESYL, ['Lessons in Electric Circuits by Tony Kuphaldt: DC metering circuits, a free textbook', 'https://ibiblio.org/kuphaldt/electricCircuits/DC/DC_8.html']] as [string, string][],
  pe: [EESYL, ['Power Electronics, a free MIT course with lecture notes', 'https://ocw.mit.edu/courses/6-334-power-electronics-spring-2007/']] as [string, string][],
  mc: [EESYL, POWER] as [string, string][],
  pm: [['Official GATE 2027 IN syllabus', 'https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/IN_GATE2027_Syllabus.pdf'], POWER] as [string, string][],
};
const INSYL: [string, string] = ['Official GATE 2027 IN syllabus', 'https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/IN_GATE2027_Syllabus.pdf'];
export const IN = {
  se: [INSYL, ['Lessons in Industrial Instrumentation by Tony Kuphaldt, a free textbook', 'https://ibiblio.org/kuphaldt/socratic/sinst/doc/liii.html']] as [string, string][],
  op: [INSYL, ['University Physics Volume 3, a free OpenStax textbook', 'https://openstax.org/details/books/university-physics-volume-3']] as [string, string][],
  sp: [INSYL, ['Instrumental Analysis by David Harvey, a free LibreTexts textbook', 'https://chem.libretexts.org/Bookshelves/Analytical_Chemistry/Instrumental_Analysis_(LibreTexts)']] as [string, string][],
};
const MESYL: [string, string] = ['Official GATE 2027 ME syllabus', 'https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/ME_GATE2027_Syllabus.pdf'];
export const ME = {
  ma: [MESYL, ['DoITPoMS, free learning pages on materials from the University of Cambridge', 'https://www.doitpoms.ac.uk/tlplib/phase-diagrams/']] as [string, string][],
  mk: [MESYL, ['Design and Manufacturing II, a free MIT course', 'https://ocw.mit.edu/courses/2-008-design-and-manufacturing-ii-spring-2025/']] as [string, string][],
  mc: [MESYL, ['Manufacturing Processes 4-5 by LamNgeun Virasak, a free textbook', 'https://openoregon.pressbooks.pub/manufacturingprocesses45/']] as [string, string][],
  or: [MESYL, ['Optimization Methods in Management Science, a free MIT course', 'https://ocw.mit.edu/courses/15-053-optimization-methods-in-management-science-spring-2013/']] as [string, string][],
  th: [MESYL, ['Introduction to Engineering Thermodynamics by Claire Yu Yan, a free textbook', 'https://pressbooks.bccampus.ca/thermo1/']] as [string, string][],
  pr: [MESYL, ['Thermodynamics and Propulsion, free lecture notes from MIT', 'https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node3.html']] as [string, string][],
  fl: [MESYL, ['Basics of Fluid Mechanics by Genick Bar-Meir, a free textbook', 'https://open.umn.edu/opentextbooks/textbooks/basics-of-fluid-mechanics']] as [string, string][],
  gd: [MESYL, ['Fundamentals of Compressible Flow Mechanics by Genick Bar-Meir, a free textbook', 'https://open.umn.edu/opentextbooks/textbooks/fundamentals-of-compressible-flow-mechanics']] as [string, string][],
  ht: [MESYL, ['A Heat Transfer Textbook by Lienhard and Lienhard, free to download', 'https://ahtt.mit.edu/']] as [string, string][],
  st: [MESYL, ['Mechanics Map, a free textbook for statics and dynamics', 'https://mechanicsmap.psu.edu/']] as [string, string][],
  mm: [MESYL, ['Engineering Mechanics for Structures by Louis Bucciarelli, a free MIT textbook', 'https://ocw.mit.edu/courses/1-050-solid-mechanics-fall-2004/resources/mit1_050_f24_coursetextbook_pdf/']] as [string, string][],
  vb: [MESYL, ['Engineering Dynamics, a free MIT course', 'https://ocw.mit.edu/courses/2-003sc-engineering-dynamics-fall-2011/']] as [string, string][],
  ds: [MESYL, ['Elements of Mechanical Design, a free MIT course', 'https://ocw.mit.edu/courses/2-72-elements-of-mechanical-design-spring-2009/']] as [string, string][],
};
const CESYL: [string, string] = ['Official GATE 2027 CE syllabus', 'https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/CE_GATE2027_Syllabus.pdf'];
export const CE = {
  so: [CESYL, ['Soil Mechanics, a free NPTEL course from IIT Kharagpur', 'https://onlinecourses.nptel.ac.in/noc20_ce38/preview'], ['Foundation Engineering, a free NPTEL course from IIT Kharagpur', 'https://onlinecourses.nptel.ac.in/noc21_ce01/preview']] as [string, string][],
  sa: [CESYL, ['Structural Analysis by Felix Udoeyo, a free textbook', 'https://temple.manifoldapp.org/projects/structural-analysis']] as [string, string][],
  rc: [CESYL, ['Design of Reinforced Concrete Structures, a free NPTEL course from IIT Kharagpur', 'https://nptel.ac.in/courses/105105105']] as [string, string][],
  st: [CESYL, ['Design of Steel Structures, a free NPTEL course from IIT Kharagpur', 'https://onlinecourses.nptel.ac.in/noc20_ce37/preview']] as [string, string][],
  cm: [CESYL] as [string, string][],
};
