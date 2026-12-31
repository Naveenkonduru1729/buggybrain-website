import { BRANCHES, branch, type Branch } from './allpapers';
import { DA_OUTLINE, EC_OUTLINE, OUTLINE } from './outline';
import type { Gate } from './store';
import { SUBJECTS, type Subject, type Topic } from './syllabus';
/* Which lessons belong to which GATE paper. This file stays light: it must never load the lessons themselves. */
const own: Record<string, string> = {"powerswitches": "Power switches", "buckconv": "Buck converter", "boostconv": "Boost and buck-boost", "dioderect": "Diode rectifiers", "thyrect": "Controlled rectifiers, one phase", "thyrectthree": "Three-phase converters", "linequality": "Harmonics and power factor", "inverter": "Inverters", "spwm": "Sinusoidal PWM", "generation": "Generation and transmission", "lineparams": "Line parameters", "lineperf": "Line performance", "insulators": "Insulators, cables, distribution", "perunit": "Per unit and Y-bus", "loadflow": "Load flow", "dispatch": "Economic dispatch", "vfcontrol": "Voltage and frequency control", "symcomp": "Symmetrical components", "faults": "Faults", "protection": "Protection", "pstability": "Stability", "threephase": "Three-phase circuits", "transformer": "Single-phase transformers", "transformerthree": "Three-phase and auto-transformers", "energyconv": "Energy conversion", "dcmachine": "DC machines", "dcmotor": "DC motors", "inductionmotor": "Induction motors", "inductionuse": "Starting and speed of induction motors", "syncgen": "Synchronous generators", "syncmotor": "Synchronous motors", "pmsm": "Permanent magnet motors", "partials": "Partial derivatives", "multint": "Multiple integrals", "odefirst": "First-order equations", "odesecond": "Higher-order equations", "pdes": "Partial differential equations", "vectorfields": "Gradient, divergence, curl", "vectorints": "Green, Gauss, Stokes", "analyticfn": "Analytic functions", "residues": "Residues", "numerics": "Numerical methods", "converters": "Data converters", "cmosmemory": "CMOS gates and memories", "randomproc": "Random signals", "ammod": "Amplitude modulation", "fmmod": "Frequency modulation", "infotheory": "Information theory", "pcm": "PCM and multiplexing", "digimod": "Digital modulation", "detection": "Detection and bit errors", "coding": "Error correction", "estatics": "Electrostatics", "mstatics": "Magnetostatics", "maxwell": "Maxwell’s equations", "planewaves": "Plane waves", "txlines": "Transmission lines", "waveguides": "Waveguides and fibres", "antennas": "Antennas", "ctlbasics": "Blocks and flow graphs", "timeresp": "Time response", "steadyerror": "Steady-state error", "routh": "Routh test", "rootlocus": "Root locus", "bodeplot": "Bode plots", "nyquistcrit": "Nyquist and margins", "compensators": "Compensators and PID", "statespace": "State space", "ctlindustry": "Industrial control", "bands": "Bands and carriers", "transport": "Carrier transport", "pnjunction": "p-n junction", "bjt": "BJT", "moscap": "MOS capacitor", "mosfet": "MOSFET", "optodevices": "Light devices", "diodecircuits": "Diode circuits", "biasing": "Biasing", "smallsignal": "Small-signal amplifiers", "ampfreq": "Amplifier bandwidth", "diffamp": "Mirrors and diff amps", "opamps": "Op-amps", "activefilters": "Active filters", "feedbackamps": "Feedback and stability", "oscillators": "Oscillators and timers", "nodemesh": "Node and mesh analysis", "nettheorems": "Circuit theorems", "transients": "RC and RL transients", "rlc": "RLC and Laplace", "phasors": "Phasors and AC power", "twoport": "Two-port networks", "lti": "LTI and convolution", "fourierseries": "Fourier series", "fouriertransform": "Fourier transform", "nyquist": "Sampling theorem", "laplacesys": "Poles and zeros", "ztransform": "z-transform", "dft": "DTFT and DFT", "digitalfilters": "Digital filters", "pybasics": "Python basics", "pyfunctions": "Python functions", "joint": "Joint probability", "sampling": "Confidence intervals", "hypothesis": "Hypothesis tests", "spaces": "Vector spaces", "projections": "Projections", "svd": "SVD", "taylor": "Taylor and optimisation", "transform": "Preparing data", "warehouse": "Data warehouses", "regression": "Linear regression", "logistic": "Logistic regression", "neighbours": "k-NN and naive Bayes", "margins": "LDA and SVM", "dtrees": "Decision trees", "validation": "Model checking", "neural": "Neural networks", "clustering": "Clustering", "pca": "PCA", "aisearch": "Search and A*", "games": "Game search", "bayesnets": "Bayesian networks", "sampleinfer": "Sampling inference"};
const from = (...slugs: string[]): Topic[] => slugs.map((x) => own[x] ? { title: own[x], lesson: x } : SUBJECTS.flatMap((s) => s.topics).find((t) => t.lesson === x)!);
/** The road for Data Science and AI. Topics follow the official GATE 2027 DA syllabus, checked on 31 December 2026. */
export const DA_SUBJECTS: Subject[] = [
  { slug: 'py', title: 'Python', needs: 'Nothing. Start here.', topics: from('pybasics', 'pyfunctions') },
  { slug: 'dam', title: 'Counting, probability and logic', needs: 'School maths', topics: from('counting', 'probability', 'distributions', 'averages', 'logic') },
  { slug: 'st', title: 'Statistics for data', needs: 'Probability', topics: from('joint', 'sampling', 'hypothesis') },
  { slug: 'dal', title: 'Linear algebra', needs: 'School maths', topics: from('matrices', 'systems', 'eigen', 'spaces', 'projections', 'svd') },
  { slug: 'op', title: 'Calculus and optimisation', needs: 'School maths', topics: from('limits', 'maxima', 'taylor') },
  { slug: 'ds', title: 'Data structures', needs: 'Python. The programs in this part are in C, but the ideas are the same.', topics: from('linkedlists', 'stacks', 'queues', 'trees', 'bst', 'graphs') },
  { slug: 'algo', title: 'Algorithms', needs: 'Data structures. Some programs are in C.', topics: from('complexity', 'searching', 'sorting', 'hashing', 'divide', 'traversal', 'shortestpaths') },
  { slug: 'db', title: 'Databases', needs: 'Logic', topics: from('er', 'relalg', 'sql', 'constraints', 'normal', 'fileorg', 'btree') },
  { slug: 'dw', title: 'Data preparation and warehouses', needs: 'Databases', topics: from('transform', 'warehouse') },
  { slug: 'ml', title: 'Machine learning', needs: 'Statistics, linear algebra and optimisation', topics: from('regression', 'logistic', 'neighbours', 'margins', 'dtrees', 'validation', 'neural', 'clustering', 'pca') },
  { slug: 'ai', title: 'Artificial intelligence', needs: 'Algorithms and probability', topics: from('aisearch', 'games', 'bayesnets', 'sampleinfer') },
  { slug: 'ga', title: 'General Aptitude', needs: 'Nothing. 20 minutes a day.', topics: from('english', 'reading', 'quantities', 'charts', 'reasoning', 'shapes') },
];
/** Parts that Electronics, Electrical and Instrumentation have in common. */
const NET: Subject = { slug: 'net', title: 'Electric circuits', needs: 'School physics: V = IR', topics: from('nodemesh', 'nettheorems', 'transients', 'rlc', 'phasors', 'twoport') };
const SIG: Subject = { slug: 'sig', title: 'Signals and systems', needs: 'Electric circuits, integrals and complex numbers', topics: from('lti', 'fourierseries', 'fouriertransform', 'nyquist', 'laplacesys', 'ztransform', 'dft', 'digitalfilters') };
const DEV: Subject = { slug: 'dev', title: 'Electronic devices', needs: 'School physics and logarithms', topics: from('bands', 'transport', 'pnjunction', 'bjt', 'moscap', 'mosfet', 'optodevices') };
/** The three devices that analog circuits need. */
const DEV3: Subject = { ...DEV, title: 'Diodes and transistors', topics: from('pnjunction', 'bjt', 'mosfet') };
const ANA: Subject = { slug: 'ana', title: 'Analog circuits', needs: 'Electric circuits, diodes and transistors', topics: from('diodecircuits', 'biasing', 'smallsignal', 'ampfreq', 'diffamp', 'opamps', 'activefilters', 'feedbackamps', 'oscillators') };
const CTL: Subject = { slug: 'ctl', title: 'Control systems', needs: 'Signals and systems, matrices', topics: from('ctlbasics', 'timeresp', 'steadyerror', 'routh', 'rootlocus', 'bodeplot', 'nyquistcrit', 'compensators', 'statespace') };
const CTLI: Subject = { ...CTL, topics: [...CTL.topics, ...from('ctlindustry')] };
const COM: Subject = { slug: 'com', title: 'Communications', needs: 'Signals and systems, probability', topics: from('randomproc', 'ammod', 'fmmod', 'infotheory', 'pcm', 'digimod', 'detection', 'coding') };
const COM4: Subject = { ...COM, topics: from('ammod', 'fmmod', 'pcm', 'digimod') };
const FLD: Subject = { slug: 'fld', title: 'Electromagnetics', needs: 'School physics, vectors and integrals', topics: from('estatics', 'mstatics', 'maxwell', 'planewaves', 'txlines', 'waveguides', 'antennas') };
const FLD2: Subject = { ...FLD, title: 'Electric and magnetic fields', topics: from('estatics', 'mstatics') };
const FLD3: Subject = { ...FLD2, topics: [...FLD2.topics, ...from('maxwell')] };
const MTH: Subject = { slug: 'mth', title: 'Higher mathematics', needs: 'Linear algebra, calculus and probability', topics: from('partials', 'multint', 'odefirst', 'odesecond', 'pdes', 'vectorfields', 'vectorints', 'analyticfn', 'residues') };
const MTHC: Subject = { ...MTH, topics: [...MTH.topics, ...from('joint')] };
const MTHE: Subject = { ...MTH, topics: [...MTH.topics, ...from('joint', 'regression')] };
const MTHI: Subject = { ...MTH, topics: [...MTHE.topics, ...from('neural', 'numerics')] };
/** What comes after the digital logic that these papers share with Computer Science. */
const DIG: Subject = { slug: 'dig', title: 'Converters, gates and memories', needs: 'Digital logic, MOSFET, op-amps', topics: from('converters', 'cmosmemory') };
const AFTER: Record<string, Subject> = { EC: DIG, IN: DIG, EE: { ...DIG, title: 'Data converters', topics: from('converters') } };
const MCH: Subject = { slug: 'mch', title: 'Electrical machines', needs: 'Electric circuits, magnetic fields', topics: from('threephase', 'transformer', 'transformerthree', 'energyconv', 'dcmachine', 'dcmotor', 'inductionmotor', 'inductionuse', 'syncgen', 'syncmotor') };
const MCHI: Subject = { ...MCH, title: 'Transformers and motors', topics: from('threephase', 'transformer', 'pmsm') };
const PWR: Subject = { slug: 'pwr', title: 'Power systems', needs: 'Three-phase circuits, transformers, synchronous generators', topics: from('generation', 'lineparams', 'lineperf', 'insulators', 'perunit', 'loadflow', 'dispatch', 'vfcontrol', 'symcomp', 'faults', 'protection', 'pstability') };
const PEL: Subject = { slug: 'pel', title: 'Power electronics', needs: 'Diodes and transistors, three-phase circuits', topics: from('powerswitches', 'buckconv', 'boostconv', 'dioderect', 'thyrect', 'thyrectthree', 'linequality', 'inverter', 'spwm') };
const PELI: Subject = { ...PEL, title: 'Converters and PWM', topics: from('powerswitches', 'buckconv', 'boostconv', 'dioderect', 'inverter', 'spwm') };
const EXTRA: Record<string, Subject[]> = { EC: [MTHC, NET, SIG, DEV, ANA, CTL, COM, FLD], EE: [MTHE, NET, SIG, FLD2, MCH, PWR, DEV3, ANA, PEL, CTL], IN: [MTHI, FLD3, NET, MCHI, SIG, DEV3, ANA, PELI, CTLI, COM4] };
/** Lessons that were written for this paper, beside those it shares with Computer Science. */
export const ownLessons = (code: string) => [...(EXTRA[code] ?? []), ...(AFTER[code] ? [AFTER[code]] : [])].reduce((n, s) => n + s.topics.length, 0);
export const MINE = '~branch';
export const myBranch = (g: Gate) => branch(g.notes[MINE] ?? 'CS') ?? BRANCHES[0];
/** Papers with a full course of our own. */
export const hasCourse = (code: string) => code === 'CS' || code === 'DA' || code === 'EC';
/** Papers with at least a part of a course of their own. */
export const started = (code: string) => hasCourse(code) || !!EXTRA[code];
/** Our own notes for a paper: the document and its name. */
export const notesOf = (code: string): [string, string] | null => code === 'CS' ? ['gate-formulas', 'Formula book (PDF)'] : code === 'DA' ? ['notes-da', 'Data Science notes (PDF)'] : EXTRA[code] ? [code === 'EC' ? 'notes-circuits' : `notes-${code.toLowerCase()}`, 'Notes of our own lessons (PDF)'] : null;
export const hrefOf = (b: Branch) => started(b.code) ? '/gate-preparation/' : `/gate-preparation/papers/${b.code.toLowerCase()}/`;
/** The subjects a student of this paper can learn here. Other papers get the subjects they share with Computer Science. */
export const subjectsOf = (code: string): Subject[] => code === 'CS' ? SUBJECTS : code === 'DA' ? DA_SUBJECTS : [...SUBJECTS.filter((s) => s.slug === 'em' && branch(code)?.shared.includes('em')), ...(EXTRA[code] ?? []), ...SUBJECTS.filter((s) => s.slug !== 'em' && branch(code)?.shared.includes(s.slug)).flatMap((s) => s.slug === 'dl' && AFTER[code] ? [s, AFTER[code]] : [s])];
export const ALL_SUBJECTS: Subject[] = [...SUBJECTS, MTH, NET, SIG, DEV, ANA, CTL, COM, FLD, DIG, MCH, PWR, PEL, ...DA_SUBJECTS.filter((x) => !SUBJECTS.some((s) => s.slug === x.slug))];
const LIGHT = new Map([...OUTLINE, ...DA_OUTLINE, ...EC_OUTLINE].map((x) => [x.slug, x]));
export const outlineOf = (code: string) => code === 'CS' ? OUTLINE : subjectsOf(code).flatMap((s) => s.topics).flatMap((t) => LIGHT.get(t.lesson ?? '') ?? []);
/** Timed tests that fit a paper. */
export const testsOf = (code: string): ((slug: string) => boolean) => code === 'CS' ? (x) => !/^(da|mth|mch|pwr|pel|cir|dev|ana|ctl|com|fld)-/.test(x) : code === 'DA' ? (x) => ['da-1', 'em-1', 'ds-1', 'algo-1', 'db-1', 'ga-1'].includes(x) : (x) => (!!EXTRA[code] && (x === 'mth-1' || ((x === 'mch-1' || x === 'pwr-1' || x === 'pel-1') && code === 'EE') || x === 'cir-1' || x === 'ana-1' || x === 'ctl-1' || (['dev-1', 'com-1', 'fld-1'].includes(x) && code === 'EC'))) || !!branch(code)?.shared.some((s) => x === `${s}-1`);
/** The lesson that comes after this one: the next open one, or an open one from the start. Null if all are finished. */
export function nextOf(code: string, slug: string, done: Gate['done']): string | null {
  let list: string[] = outlineOf(code).map((x) => x.slug); if (!list.includes(slug)) list = (DA_OUTLINE.some((x) => x.slug === slug) ? outlineOf('DA') : EC_OUTLINE.some((x) => x.slug === slug) ? outlineOf('EC') : OUTLINE).map((x) => x.slug);
  const i = list.indexOf(slug); return [...list.slice(i + 1), ...list.slice(0, i)].find((x) => !done[x]) ?? null;
}
