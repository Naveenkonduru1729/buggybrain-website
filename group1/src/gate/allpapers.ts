/* The 30 papers of GATE 2027, read on the official site on 30 and 31 December 2026. The exam days are the published timetable, which IIT Madras calls tentative.
   Topics are our short list of the official syllabus. Papers without a list show only the official file, until we have read that file too. */
const G = 'https://gate2027.iitm.ac.in/static/doc/'; const S = `${G}GATE2027_Syllabus/`; const D = `${G}download/`;
export type Section = { title: string; topics: string[] };
export type Branch = { code: string; name: string; day: string; marks: string; group: string; sections?: Section[]; parts?: string[]; /** subjects of our CS course that this paper shares */ shared: string[]; /** paper codes in the archive, with the 2024 session */ files: [string, number][]; note?: string };
const M = 'General Aptitude 15, Engineering Mathematics 13, subject 72'; const P = 'General Aptitude 15, subject 85';
const s = (text: string): Section[] => text.trim().split('\n').map((l) => { const i = l.indexOf(':'); return { title: l.slice(0, i).trim(), topics: l.slice(i + 1).split(';').map((x) => x.trim()) }; });
const E = ['ga', 'em'];
export const GROUPS = ['Computers and data', 'Electrical and electronics', 'Mechanical and production', 'Civil and earth', 'Chemical and materials', 'Life sciences', 'Science and mathematics', 'More papers'] as const;
export const BRANCHES: Branch[] = [
  { code: 'CS', name: 'Computer Science and Information Technology', group: GROUPS[0], day: '6 February (two sessions) and 7 February 2027, morning', marks: M, shared: [], files: [['CS1', 5], ['CS2', 6]] },
  { code: 'DA', name: 'Data Science and Artificial Intelligence', group: GROUPS[0], day: '14 February 2027, two sessions', marks: P, shared: ['ga', 'em', 'dm', 'ds', 'algo', 'db'], files: [['DA', 1]], sections: s(`
Probability and statistics: Counting; Probability axioms and events; Conditional probability and Bayes; Random variables; Common distributions; Central limit theorem; Hypothesis tests
Linear algebra: Vector spaces; Matrices and projections; Quadratic forms; Linear systems; Eigenvalues and eigenvectors; Determinant and rank; LU and SVD
Calculus and optimisation: Functions of one variable; Limits and continuity; Taylor series; Maxima and minima
Programming, data structures and algorithms: Python; Basic data structures; Searching; Sorting; Divide and conquer; Graph algorithms
Databases and warehousing: ER and relational model; SQL; Integrity and normal forms; File organisation and indexing; Data transformation; Warehouse models
Machine learning: Supervised learning; Model evaluation and cross-validation; Neural networks; Unsupervised learning; Fewer dimensions (PCA)
Artificial intelligence: Search; Logic; Reasoning under uncertainty`) },
  { code: 'EC', name: 'Electronics and Communication Engineering', group: GROUPS[1], day: '13 February 2027, two sessions', marks: M, shared: [...E, 'dl', 'coa'], files: [['EC', 7]], sections: s(`
Engineering mathematics: Linear algebra; Calculus; Differential equations; Vector analysis; Complex analysis; Probability and statistics
Networks, signals and systems: Circuit analysis; Time and frequency domain; LTI systems; Continuous-time signals; Discrete-time signals
Electronic devices: Energy bands; Carrier transport; P-N junction and other devices
Analog circuits: Diode circuits; BJT and MOSFET amplifiers; Op-amp circuits
Digital circuits: Number representation; Combinational and sequential circuits; Data converters; Semiconductor memories; Computer organisation
Control systems: Feedback; Transfer function and block diagrams; Stability; Bode and root-locus plots; Compensators and PID; State variables
Communications: Random processes; Analog communications; Information theory; Digital communications
Electromagnetics: Maxwell’s equations; Plane waves; Transmission lines; Waveguides, optical fibres and antennas`) },
  { code: 'EE', name: 'Electrical Engineering', group: GROUPS[1], day: '7 February 2027, afternoon', marks: M, shared: [...E, 'dl'], files: [['EE', 8]], sections: s(`
Engineering mathematics: Linear algebra; Calculus; Differential equations; Complex variables; Probability and statistics
Electric circuits: Network elements; Solution methods; Network theorems; Transient and sinusoidal analysis; Resonance; Two-port networks; Three-phase circuits; Power in AC circuits
Electromagnetic fields: Electrostatics; Gauss’s law; Potential and fields; Dielectrics and capacitance; Magnetostatics; Faraday’s law; Inductance; Magnetic circuits
Signals and systems: Representing signals; LTI and causal systems; Fourier series; Sampling theorem; Fourier transform; Laplace and Z transforms; RMS and average values
Electrical machines: Single-phase transformers; Three-phase transformers; Auto-transformers; Energy conversion; DC machines; Three-phase induction machines; Single-phase induction motors; Synchronous machines; Losses and efficiency
Power systems: Generation; AC and DC transmission; Lines and cables; Economic load dispatch; Compensation; Insulators; Distribution; Per-unit quantities; Bus admittance matrix; Load flow; Voltage and frequency control; Power factor correction; Symmetrical components; Fault analysis; Protection; Circuit breakers; Stability
Control systems: Mathematical models; Feedback; Block diagrams and signal flow graphs; Time and steady-state analysis; Stability; Bode plots; Root loci; Compensators; P, PI and PID controllers; State space
Measurements: Bridges and potentiometers; Measuring electrical quantities; Instrument transformers; Digital instruments; Phase, time and frequency; Oscilloscopes; Errors
Analog and digital electronics: Diode circuits; Amplifiers; Oscillators and feedback amplifiers; Op-amps; Active filters; VCOs and timers; Logic circuits; Schmitt triggers; Sample and hold; A/D and D/A converters
Power electronics: Thyristor, MOSFET and IGBT; DC to DC converters; Uncontrolled rectifiers; Commutated converters; Two-way AC to DC converters; Line current harmonics; Power and distortion factor; Inverters and PWM`) },
  { code: 'IN', name: 'Instrumentation Engineering', group: GROUPS[1], day: '14 February 2027, morning', marks: M, shared: [...E, 'dl'], files: [['IN', 4]], sections: s(`
Engineering mathematics: Linear algebra; Calculus; Differential equations; Complex variables; Probability and statistics; Numerical methods
Electricity and magnetism: Electrostatics; Magnetism; Electromagnetic induction; Maxwell’s equations
Electrical circuits and machines: Circuits; Network theorems; AC circuits; Two-port networks; Machines
Signals and systems: Types of signals; Sampling; Transforms; Systems and filters
Control systems: Feedback; Time and frequency response; Stability; State space; Actuators and controllers; Industrial control
Analog electronics: Diodes and transistors; Op-amps; Noise and interference; Choosing components
Digital electronics: Number systems; Logic circuits; IC families; Sequential circuits; Analog front end; Data converters; Embedded systems; AI in instrumentation
Measurements: SI units and standards; Errors and uncertainty; Regression; Bridges; Electrical measurements; Instruments
Sensors and industrial instrumentation: Sensors; Industrial transducers; Process measurements
Communication and optical instrumentation: Modulation; Digital modulation; Instrument networks; Optical sources and detectors; Optical sensing and spectroscopy`) },
  { code: 'RA', name: 'Robotics and Automation', group: GROUPS[1], day: '7 February 2027, morning', marks: 'General Aptitude 15, common part 60, one chosen part 25', shared: [...E, 'c', 'ds', 'dl'], files: [], note: 'This paper is new in GATE 2027, so there are no past papers. You choose one of the two last parts: electrical or mechanical.', sections: s(`
Engineering mathematics: Linear algebra; Calculus; Differential equations; Probability and statistics; Numerical methods
Basics of mechatronics: Network elements; Digital circuits; Sensors; Actuators; Engineering mechanics; Programming; Data structures
Principles of robotics and automation: Kinds of robots and kinematics; Uses of robots; Computer-integrated manufacturing
Electrical part (choice): Analog filters and amplifiers; Converters and power supplies; Microcontrollers; Signals, sampling and transforms; Modelling and feedback; Time and frequency response; Stability; Compensators and PID
Mechanical part (choice): Stress and strain; Beams and shafts; Testing and strain gauges; Mechanisms; Gears; Balancing; Vibrations; Machine elements; CAD, CAM and additive manufacturing`) },
  { code: 'ME', name: 'Mechanical Engineering', group: GROUPS[2], day: '13 February 2027, afternoon', marks: M, shared: E, files: [['ME', 2]], sections: s(`
Engineering mathematics: Linear algebra; Calculus; Differential equations; Complex variables; Probability and statistics; Numerical methods
Applied mechanics and design: Engineering mechanics; Mechanics of materials; Theory of machines; Vibrations; Machine design
Fluid mechanics and thermal sciences: Fluid mechanics; Heat transfer; Thermodynamics; Power, refrigeration and other uses
Materials, manufacturing and industrial engineering: Engineering materials; Casting, forming and joining; Machining and machine tools; Additive manufacturing; Metrology and inspection; Computer-aided manufacturing; Production planning and control; Operations research`) },
  { code: 'PI', name: 'Production and Industrial Engineering', group: GROUPS[2], day: '14 February 2027, afternoon', marks: M, shared: E, files: [['PI', 1]], sections: s(`
Engineering mathematics: Linear algebra; Calculus; Differential equations; Probability and statistics; Numerical methods
General engineering: Engineering materials; Applied mechanics; Theory of machines and design; Thermal and fluids engineering
Manufacturing processes I: Casting; Metal forming; Joining; Powder processing; Polymers and composites
Manufacturing processes II: Machining; Machine tools; Advanced manufacturing; Computer-integrated manufacturing
Quality and reliability: Metrology and inspection; Quality management; Reliability and maintenance
Industrial engineering: Product design; Work system design; Facility design
Operations research and management: Operations research; Engineering economy and costing; Production control; Project management`) },
  { code: 'AE', name: 'Aerospace Engineering', group: GROUPS[2], day: '14 February 2027, morning', marks: M, shared: E, files: [['AE', 5]] },
  { code: 'NM', name: 'Naval Architecture and Marine Engineering', group: GROUPS[2], day: '21 February 2027', marks: M, shared: E, files: [['NM', 5]] },
  { code: 'CE', name: 'Civil Engineering', group: GROUPS[3], day: '20 February 2027, two sessions', marks: M, shared: E, files: [['CE1', 3], ['CE2', 4]], sections: s(`
Engineering mathematics: Linear algebra; Calculus; Ordinary differential equations; Partial differential equations; Probability and statistics; Numerical methods
Structural engineering: Engineering mechanics; Solid mechanics; Structural analysis; Concrete structures; Steel structures
Geotechnical engineering: Soil properties and classification; Seepage; Effective stress and consolidation; Shear strength; Site investigation; Earth pressure and slopes; Foundations; Ground improvement
Water resources engineering: Fluid mechanics; Hydraulics; Hydrology; Irrigation
Environmental engineering: Water and wastewater; Air pollution; Municipal solid waste
Transportation engineering: Transport infrastructure; Highway pavements; Traffic engineering; Transport planning
Geomatics engineering: Surveying; Photogrammetry
Construction materials and management: Construction materials; Construction management`) },
  { code: 'AR', name: 'Architecture and Planning', group: GROUPS[3], day: '14 February 2027, morning', marks: 'General Aptitude 15, common part 60, one chosen part 25', shared: ['ga'], files: [['AR', 1]] },
  { code: 'ES', name: 'Environmental Science and Engineering', group: GROUPS[3], day: '6 February 2027, afternoon', marks: M, shared: E, files: [['ES', 1]] },
  { code: 'GE', name: 'Geomatics Engineering', group: GROUPS[3], day: '7 February 2027, afternoon', marks: 'General Aptitude 15, common part 55, one chosen part 30', shared: ['ga'], files: [['GE', 2]] },
  { code: 'GG', name: 'Geology and Geophysics', group: GROUPS[3], day: '7 February 2027, morning', marks: 'General Aptitude 15, common part 25, one chosen part 60', shared: ['ga'], files: [['GG1', 3], ['GG2', 3]] },
  { code: 'MN', name: 'Mining Engineering', group: GROUPS[3], day: '7 February 2027, afternoon', marks: M, shared: E, files: [['MN', 4]] },
  { code: 'CH', name: 'Chemical Engineering', group: GROUPS[4], day: '14 February 2027, afternoon', marks: M, shared: E, files: [['CH', 3]], sections: s(`
Engineering mathematics: Linear algebra; Calculus; Differential equations; Complex variables; Probability and statistics; Basics of AI and machine learning; Numerical methods
Process calculations: Mass and energy balances; Recycle, bypass and purge; Phase rule and degrees of freedom
Thermodynamics: Laws of thermodynamics; Entropy and chemical potential; Pure substances; Mixtures; Phase equilibria; Chemical reaction equilibrium
Fluid mechanics and mechanical operations: Fluid statics; Conservation equations; Dimensional analysis; Pipe flow and pumps; Turbulent flow; Boundary layers; Particle technology; Mechanical separations
Heat transfer: Equation of energy; Conduction, convection and radiation; Heat transfer coefficients; Boiling, condensation and evaporation; Heat exchangers
Mass transfer: Fick’s laws; Mass transfer coefficients; Analogies; Stage-wise and continuous contact; Mass transfer operations
Chemical reaction engineering: Reaction rates; Homogeneous kinetics; Ideal reactors; Enzyme kinetics; Non-ideal reactors; Catalysis; Catalyst deactivation
Instrumentation and process control: Process measurement; Process models; Transfer functions; Controller modes; Control valves; Closed loops
Plant design and economics: Process economics; Cost estimation; Sizing equipment; Batch scheduling
Chemical technology: Inorganic chemicals; Fertilisers; Natural products; Petroleum refining and petrochemicals; Polymers`) },
  { code: 'MT', name: 'Metallurgical Engineering', group: GROUPS[4], day: '6 February 2027, morning', marks: M, shared: E, files: [['MT', 5]] },
  { code: 'PE', name: 'Petroleum Engineering', group: GROUPS[4], day: '14 February 2027, morning', marks: M, shared: E, files: [['PE', 4]] },
  { code: 'BT', name: 'Biotechnology', group: GROUPS[5], day: '21 February 2027', marks: M, shared: E, files: [['BT', 5]], sections: s(`
Engineering mathematics: Linear algebra; Calculus; Differential equations; Probability and statistics; Numerical methods
General biology: Biochemistry; Microbiology; Immunology
Genetics, cell and molecular biology: Genetics and evolution; Cell biology; Molecular biology
Biological engineering: Bioreaction engineering; Upstream and downstream processing; Process control
Plant, animal and microbial biotechnology: Plants; Animals; Microbes
Recombinant DNA and other tools: Recombinant DNA technology; Molecular tools; Analytical tools; Computational tools`) },
  { code: 'BM', name: 'Biomedical Engineering', group: GROUPS[5], day: '7 February 2027, afternoon', marks: M, shared: E, files: [['BM', 3]] },
  { code: 'AG', name: 'Agricultural Engineering', group: GROUPS[5], day: '7 February 2027, afternoon', marks: M, shared: E, files: [['AG', 5]] },
  { code: 'EY', name: 'Ecology and Evolution', group: GROUPS[5], day: '14 February 2027, morning', marks: P, shared: ['ga'], files: [['EY', 3]] },
  { code: 'XL', name: 'Life Sciences', group: GROUPS[5], day: '13 February 2027, morning', marks: 'General Aptitude 15, chemistry 25, two chosen parts of 30 each', shared: ['ga'], files: [['XL', 6]], parts: ['Chemistry (everybody)', 'Biochemistry', 'Botany', 'Microbiology', 'Zoology', 'Food Technology'] },
  { code: 'MA', name: 'Mathematics', group: GROUPS[6], day: '21 February 2027', marks: P, shared: ['ga'], files: [['MA', 4]], sections: s(`
Calculus: Functions of several variables; Partial and directional derivatives; Maxima, minima and Lagrange multipliers; Multiple integrals; Vector calculus
Linear algebra: Vector spaces and linear maps; Eigenvalues and diagonalisation; Inner products and special matrices; Canonical and quadratic forms
Real analysis: Metric spaces; Continuity and convergence; Differentiation in several variables; Lebesgue measure and integration
Complex analysis: Analytic functions; Complex integration; Series and singularities; Residues; Conformal maps
Ordinary differential equations: First-order and linear equations; Laplace transforms; Series solutions; Systems and stability
Algebra: Groups; Rings and ideals; Fields and extensions
Functional analysis: Normed and Banach spaces; Operators; Hilbert spaces and spectral theorem
Numerical analysis: Linear systems; Finding roots; Interpolation; Numerical differentiation and integration; Solving ODEs
Partial differential equations: First-order PDEs; Classification; Heat, wave and Laplace equations; Transform methods
Topology: Topological spaces and bases; Compactness and connectedness; Separation axioms
Linear programming: Simplex method; Duality; Transportation and assignment`) },
  { code: 'PH', name: 'Physics', group: GROUPS[6], day: '21 February 2027', marks: P, shared: ['ga'], files: [['PH', 2]] },
  { code: 'CY', name: 'Chemistry', group: GROUPS[6], day: '21 February 2027', marks: P, shared: ['ga'], files: [['CY', 1]] },
  { code: 'ST', name: 'Statistics', group: GROUPS[6], day: '13 February 2027, morning', marks: P, shared: ['ga', 'em'], files: [['ST', 6]] },
  { code: 'XE', name: 'Engineering Sciences', group: GROUPS[7], day: '13 February 2027, morning', marks: 'General Aptitude 15, Engineering Mathematics 15, two chosen parts of 35 each', shared: E, files: [['XE', 6], ['TF', 5]], note: 'TF, Textile Engineering, was a paper of its own until 2026. It is now one part of XE.', parts: ['Engineering Mathematics (everybody)', 'Fluid Mechanics', 'Materials Science', 'Solid Mechanics', 'Thermodynamics', 'Polymer Science and Engineering', 'Food Technology', 'Atmospheric and Oceanic Sciences', 'Energy Science', 'Textile Engineering and Fibre Science'] },
  { code: 'XH', name: 'Humanities and Social Sciences', group: GROUPS[7], day: '7 February 2027, afternoon', marks: 'General Aptitude 15, reasoning and comprehension 25, one chosen part 60', shared: ['ga'], files: [['XH-C1', 3], ['XH-C2', 3], ['XH-C3', 3], ['XH-C4', 3], ['XH-C5', 3], ['XH-C6', 3]], parts: ['Reasoning and Comprehension (everybody)', 'Economics (C1)', 'English (C2)', 'Linguistics (C3)', 'Philosophy (C4)', 'Psychology (C5)', 'Sociology (C6)'] },
];
export const branch = (code: string) => BRANCHES.find((b) => b.code === code.toUpperCase());
export const syllabusOf = (b: Branch) => `${S}${b.code}_GATE2027_${/^X/.test(b.code) ? 'CombinedSyllabus' : 'Syllabus'}.pdf`;
/** Question papers and answer keys of the last three years, with the file names of the official download page. */
export const filesOf = (b: Branch) => [2026, 2025, 2024].flatMap((y) => b.files.map(([c, session]) => { const flat = c.replace('-', '');
  return { year: y, code: c, id: `${c.toLowerCase()}-${y}`, paper: y === 2026 ? `${D}2026/QPs/${c}.pdf` : y === 2025 ? `${D}2025/${/^GG/.test(c) ? `GG-${c[2]}_2025` : /^XH/.test(c) ? `${c}-2025` : `${c}2025`}.pdf` : `${D}2024/${flat}24S${session}.pdf`, key: y === 2026 ? `${D}2026/Keys/${flat}_Keys.pdf` : y === 2025 ? `${D}2025_Key/${flat}_Keys.pdf` : `${D}2024/${c}FinalAnswerKey.pdf` }; }));
export const topicCount = (b: Branch) => (b.sections ?? []).reduce((n, x) => n + x.topics.length, 0);
/** Shares topics evenly over the first three quarters of the weeks. The rest is for revision and past papers. */
export function weekPlan(b: Branch, weeks: number): { topics: string[]; work: string }[] {
  const all = (b.sections ?? []).filter((x) => !/\(choice\)/.test(x.title) || /Electrical/.test(x.title)).flatMap((x) => x.topics.map((t) => `${x.title}: ${t}`)); const learn = Math.max(1, Math.floor(weeks * 0.75)); const out: { topics: string[]; work: string }[] = [];
  for (let i = 0; i < weeks; i++) out.push(i < learn ? { topics: all.slice(Math.floor((i * all.length) / learn), Math.floor(((i + 1) * all.length) / learn)), work: i % 4 === 3 ? 'Repeat the last four weeks and solve 20 old questions' : 'General Aptitude, 20 minutes a day' } : { topics: [], work: i === weeks - 1 ? 'Read your notes. Sleep well. Nothing new' : (i - learn) % 2 ? 'Repair weak topics from the last paper' : 'One full past paper with a 3-hour clock, then check every mistake' });
  return out;
}
