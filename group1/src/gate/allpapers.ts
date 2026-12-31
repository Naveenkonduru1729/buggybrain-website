/* The 30 papers of GATE 2027, read on the official site on 30 and 31 December 2026. The exam days are the published timetable, which IIT Madras calls tentative.
   Topics are our short list of the official syllabus. */
const G = 'https://gate2027.iitm.ac.in/static/doc/'; const S = `${G}GATE2027_Syllabus/`; const D = `${G}download/`;
export type Section = { title: string; topics: string[]; /** the optional part it belongs to */ part?: string };
export type Branch = { code: string; name: string; day: string; marks: string; group: string; sections: Section[]; /** how many optional parts one student writes */ choose?: number; /** subjects of our CS course that this paper shares */ shared: string[]; /** paper codes in the archive, with the 2024 session */ files: [string, number][]; note?: string };
const M = 'General Aptitude 15, Engineering Mathematics 13, subject 72'; const P = 'General Aptitude 15, subject 85';
const s = (text: string): Section[] => text.trim().split('\n').map((l) => { const i = l.indexOf(':'); const h = l.slice(0, i).split('|').map((x) => x.trim()); return { title: h[h.length - 1], ...(h[1] ? { part: h[0] } : {}), topics: l.slice(i + 1).split(';').map((x) => x.trim()) }; });
const E = ['ga', 'em'];
export const GROUPS = ['Computers and data', 'Electrical and electronics', 'Mechanical and production', 'Civil and earth', 'Chemical and materials', 'Life sciences', 'Science and mathematics', 'More papers'] as const;
export const BRANCHES: Branch[] = [
  { code: 'CS', name: 'Computer Science and Information Technology', group: GROUPS[0], day: '6 February (two sessions) and 7 February 2027, morning', marks: M, shared: [], sections: [], files: [['CS1', 5], ['CS2', 6]] },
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
Electrical | Electrical part: Analog filters and amplifiers; Converters and power supplies; Microcontrollers; Signals, sampling and transforms; Modelling and feedback; Time and frequency response; Stability; Compensators and PID
Mechanical | Mechanical part: Stress and strain; Beams and shafts; Testing and strain gauges; Mechanisms; Gears; Balancing; Vibrations; Machine elements; CAD, CAM and additive manufacturing`) },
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
  { code: 'AE', name: 'Aerospace Engineering', group: GROUPS[2], day: '14 February 2027, morning', marks: M, shared: E, files: [['AE', 5]], sections: s(`
Engineering mathematics: Linear algebra; Calculus; Differential equations; Numerical methods; Fourier series, complex numbers, probability and statistics
Flight mechanics and space dynamics: Atmosphere; Kinds of aircraft; Flight instruments; Aerodynamic forces; High-lift devices and controls; Aircraft performance; Winds; Static stability; Space dynamics; Equations of motion and orbit transfers
Aerodynamics: Basic fluid mechanics; Viscous flows; Potential flow; Airfoils and wings; Compressible flows; Fanno and Rayleigh flow
Structures: Strength of materials; Flight vehicle structures; Structural dynamics; Two-dimensional elasticity
Propulsion: Thermodynamics; Aircraft engine cycles; Engine performance; Non-rotating parts; Combustors; Turbomachinery; Rockets; Blade cooling and matching`) },
  { code: 'NM', name: 'Naval Architecture and Marine Engineering', group: GROUPS[2], day: '21 February 2027', marks: M, shared: E, files: [['NM', 5]], sections: s(`
Engineering mathematics: Engineering mathematics, as listed in the official syllabus
Applied mechanics and structures: Engineering mechanics; Mechanics of materials; Vibrations; Machine design
Fluid mechanics and marine hydrodynamics: Fluid mechanics; Boundary layer theory
Naval architecture and ocean engineering: Ship geometry; Stability and trim; Resistance and propulsion; Manoeuvring and motions; Ship structures and strength; Physical oceanography; Offshore structures; Ports and harbours
Thermodynamics and marine engineering: Thermodynamics; Marine diesel engines; Marine steam turbines; Marine boilers; Engine dynamics; Auxiliary machinery`) },
  { code: 'CE', name: 'Civil Engineering', group: GROUPS[3], day: '20 February 2027, two sessions', marks: M, shared: E, files: [['CE1', 3], ['CE2', 4]], sections: s(`
Engineering mathematics: Linear algebra; Calculus; Ordinary differential equations; Partial differential equations; Probability and statistics; Numerical methods
Structural engineering: Engineering mechanics; Solid mechanics; Structural analysis; Concrete structures; Steel structures
Geotechnical engineering: Soil properties and classification; Seepage; Effective stress and consolidation; Shear strength; Site investigation; Earth pressure and slopes; Foundations; Ground improvement
Water resources engineering: Fluid mechanics; Hydraulics; Hydrology; Irrigation
Environmental engineering: Water and wastewater; Air pollution; Municipal solid waste
Transportation engineering: Transport infrastructure; Highway pavements; Traffic engineering; Transport planning
Geomatics engineering: Surveying; Photogrammetry
Construction materials and management: Construction materials; Construction management`) },
  { code: 'AR', name: 'Architecture and Planning', group: GROUPS[3], day: '14 February 2027, morning', marks: 'General Aptitude 15, common part 60, one chosen part 25', shared: ['ga'], files: [['AR', 1]], sections: s(`
Design and graphics: Drawing and graphics; Composition and form; Scale and proportion; Space planning; Circulation; Universal design; Codes and bye-laws; Projections and perspective
Environmental planning and landscape: Ecosystems; Sustainability; Pollution control; Climate change; Impact assessment; Site and slope analysis; Landscape design; Historical gardens
Urban design and conservation: Urban design history; Urban elements; Placemaking; Development controls; Transport; Urban renewal; Heritage conservation; Public spaces
Town planning, housing and real estate: Planning principles; Planned cities; Housing types and demand; Neighbourhood design; Affordable and informal housing; Community facilities; Real estate valuation; Project phases
Architecture | History and theory of architecture: World architecture; Modern movements; Indian and oriental architecture; Famous architects; Principles of design
Architecture | Climate-responsive design: Climatic factors; Solar and passive design; Thermal comfort; Energy audits; Renewable energy; Performance rating
Architecture | Construction, materials and structures: Construction methods; Building materials; Structural systems; Steel and RCC design; Long-span structures; Wind and earthquake loads
Architecture | Building services: Ventilation and HVAC; Water supply; Drainage and sewage; Electricity and lighting; Acoustics; Lifts; Fire and security
Architecture | Computer applications: Computational methods; Performance analysis; 3D models and BIM; Parametric design; Digital fabrication; AI for architecture
Architecture | Project management and practice: Construction planning; PERT and CPM; Professional ethics; Estimates and tenders; Arbitration; Building economics; Interior design
Planning | Planning history and techniques: Origins of cities; Planning models; Urban geography; Surveys and sampling; Demography and projections; Planning norms
Planning | Policy and practice: Urbanisation; Legal framework; Types of plans; Land acquisition; Urban governance; Participatory planning
Planning | Infrastructure and utilities: Water supply; Sewerage; Stormwater and floods; Solid waste; Facility standards; Power distribution
Planning | Land use and transport: Land use and transport; Land economics; Transit-oriented development; Travel demand models; Traffic engineering; Roads and parking; Walking and cycling; Intelligent transport
Planning | Data, remote sensing and GIS: Statistics and regression; Decision analysis; Remote sensing; Photogrammetry; GIS; Databases and SQL; Machine learning
Planning | Implementation and finance: Municipal finance; Budgets and bonds; Cost-benefit analysis; Partnership contracts; Monitoring; Asset management`) },
  { code: 'ES', name: 'Environmental Science and Engineering', group: GROUPS[3], day: '6 February 2027, afternoon', marks: M, shared: E, files: [['ES', 1]], sections: s(`
Mathematics foundation: Linear algebra; Calculus; Numerical methods; Probability and statistics
Environmental chemistry: Fundamentals; Water chemistry; Soil chemistry; Atmospheric chemistry
Environmental microbiology: Microorganisms; Cell chemistry and biology; Microbial metabolism; Growth and control; Microbiology and health
Water resources and hydraulics: Global water resources; Surface water; Groundwater; Environmental hydraulics
Water and wastewater treatment: Water and wastewater quality; Water treatment; Wastewater treatment; Industrial effluents; Reactor design
Air and noise pollution: Air pollution basics; Particles; Gases; Air quality management; Noise pollution
Solid and hazardous waste: Integrated solid waste; Municipal solid waste; Hazardous waste; Special waste
Global and regional issues: Global effects of air pollution; Ecology and biodiversity
Management and sustainable development: Management systems; Law and policy; Energy and environment; Sustainable development`) },
  { code: 'GE', name: 'Geomatics Engineering', group: GROUPS[3], day: '7 February 2027, afternoon', marks: 'General Aptitude 15, common part 55, one chosen part 30', shared: ['ga'], files: [['GE', 2]], sections: s(`
Common part: Engineering mathematics; Remote sensing; GNSS; GIS
Surveying and mapping | Surveying and mapping: Maps; Land surveying; Aerial photogrammetry
Image processing | Image processing and analysis: Data quantisation; Digital image processing; Corrections; Image enhancement; Image transformation; Classification and segmentation`) },
  { code: 'GG', name: 'Geology and Geophysics', group: GROUPS[3], day: '7 February 2027, morning', marks: 'General Aptitude 15, common part 25, one chosen part 60', shared: ['ga'], files: [['GG1', 3], ['GG2', 3]], sections: s(`
Common part: Earth and planetary systems; Plate tectonics; Earth surface processes; Basic structural geology; Mineralogy; Common rocks; Stratigraphy and time scale; Remote sensing; Engineering properties of rocks and soils; Elements of hydrogeology
Geology | Geology: Geomorphology; Structural geology; Crystallography and mineralogy; Geochemistry; Igneous petrology; Thermodynamics; Sedimentology; Metamorphic petrology; Palaeontology; Stratigraphy; Resource geology; Engineering geology; Hydrogeology; Remote sensing
Geophysics | Geophysics: Heat flow; Geodesy; Seismology and the inside of the Earth; Earthquake seismology; Potential and time-varying fields; Gravity; Magnetic methods; Electrical methods; Electromagnetic methods; Seismic methods; Reservoir geophysics; Signal processing; Well logging; Inversion`) },
  { code: 'MN', name: 'Mining Engineering', group: GROUPS[3], day: '7 February 2027, afternoon', marks: M, shared: E, files: [['MN', 4]], sections: s(`
Engineering mathematics: Linear algebra; Calculus; Vector calculus; Differential equations; Probability and statistics; Numerical methods
Geology, development and surveying: Mining geology; Mine development; Mine surveying
Geomechanics and ground control: Engineering mechanics; Geomechanics; Ground control
Mining methods and machinery: Mining methods; Mining machinery
Environment, ventilation and hazards: Surface environment; Mine ventilation; Underground hazards
Economics, planning and systems: Mineral economics; Mine planning; Systems engineering`) },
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
  { code: 'MT', name: 'Metallurgical Engineering', group: GROUPS[4], day: '6 February 2027, morning', marks: M, shared: E, files: [['MT', 5]], sections: s(`
Engineering mathematics: Linear algebra; Calculus; Vector calculus; Differential equations; Probability and statistics; Numerical methods
Metallurgical thermodynamics: Laws of thermodynamics; Electrochemistry
Transport phenomena and rate processes: Momentum transfer; Heat transfer; Mass transfer; Dimensional analysis; Chemical kinetics; Electrochemical kinetics
Mineral processing and extraction: Comminution; Size classification; Flotation; Gravity, magnetic and electrostatic separation; Pyro, hydro and electro metallurgy; Ironmaking; Primary steelmaking; Secondary steelmaking; Continuous casting
Physical metallurgy: Characterisation; Crystal imperfections; Diffusion; Phase transformation; Solid-state transformations; Heat treatment; Corrosion
Mechanical behaviour: Elasticity; Dislocations; Strengthening; Fracture; Fatigue; High-temperature deformation
Manufacturing processes: Casting; Hot, warm and cold working; Joining; Powder metallurgy; Non-destructive testing
Materials science and non-metals: Classes of materials; Polymers; Ceramics; Composites; Electronic properties; Magnetic properties`) },
  { code: 'PE', name: 'Petroleum Engineering', group: GROUPS[4], day: '14 February 2027, morning', marks: M, shared: E, files: [['PE', 4]], sections: s(`
Engineering mathematics: Linear algebra; Calculus; Differential equations; Complex variables; Probability and statistics; Numerical methods
Petroleum exploration: Reservoir rocks; Origin and migration; Exploration methods; Resource evaluation
Drilling technology: Well planning; Drilling methods and rigs; Drilling fluids; Cementing; Drill bits; Drill string and casing; Drilling problems; Directional drilling; Advanced drilling
Reservoir engineering: Petrophysics; Coring; Reservoir fluids and phase behaviour; Multiphase flow; Coning; Drive mechanisms; Material balance; Reserves; Field development; Geomechanics; Reservoir simulation
Production operations: Well equipment; Completions; Production problems; Workover; Formation damage; Stimulation; Artificial lift; Field processing; Storage and transport; Production testing; Flow assurance
Offshore practice: Offshore environment; Buoyancy and stability; Platforms; Station keeping; Offshore drilling; Risers; Subsea completion; Deepwater production; Storage and mooring
Formation evaluation: Logging principles; SP and resistivity logs; Radioactive and acoustic logs; Logging while drilling; Cement and casing evaluation; Formation testers; Production logging; Log interpretation
Well testing: Diffusivity equation; Radius of investigation; Superposition; Horner’s approximation; Drill stem testing; Drawdown and build-up; Pressure derivative; Wellbore effects; Interference and pulse testing; Type curves; Gas wells
Health, safety and environment: Health hazards; Safety systems; Gas detection; Fire suppression; Personal protection; Policies; Crisis management; Environmental impact; Oil spills
Enhanced oil recovery: Principles; Screening; Pattern flooding; Displacement efficiency; Chemical flooding; Miscible flooding; Thermal recovery; Microbial recovery; Low salinity flooding
Latest trends: Coalbed methane; Shale gas; Oil shale; Gas hydrates; Heavy oil; Trapping carbon dioxide`) },
  { code: 'BT', name: 'Biotechnology', group: GROUPS[5], day: '21 February 2027', marks: M, shared: E, files: [['BT', 5]], sections: s(`
Engineering mathematics: Linear algebra; Calculus; Differential equations; Probability and statistics; Numerical methods
General biology: Biochemistry; Microbiology; Immunology
Genetics, cell and molecular biology: Genetics and evolution; Cell biology; Molecular biology
Biological engineering: Bioreaction engineering; Upstream and downstream processing; Process control
Plant, animal and microbial biotechnology: Plants; Animals; Microbes
Recombinant DNA and other tools: Recombinant DNA technology; Molecular tools; Analytical tools; Computational tools`) },
  { code: 'BM', name: 'Biomedical Engineering', group: GROUPS[5], day: '7 February 2027, afternoon', marks: M, shared: E, files: [['BM', 3]], sections: s(`
Engineering mathematics: Linear algebra; Calculus; Differential equations; Complex variables; Probability and statistics; Numerical methods
Electrical circuits: Voltage and current sources; Transient analysis; Kirchhoff’s laws and theorems; AC quantities and power; Phasors; Resonance and filters; Bode plot
Signals and systems: Continuous and discrete signals; Sampling theorem; Laplace and Fourier transforms; Impulse response and transfer function; Convolution and correlation; DFT and Z-transform; IIR and FIR filters
Analog and digital electronics: Diode, BJT and MOSFET; Op-amps; Number systems and Boolean algebra; Combinational circuits; ADC and DAC; Microprocessors
Measurements and control systems: SI units and errors; Measuring instruments; Potentiometer and bridges; Basics of control systems
Sensors and bioinstrumentation: Sensors; Signal conditioning; Uses of lasers; Biopotentials; Blood pressure and flow; Medical equipment; Electrical safety
Cell biology, anatomy and physiology: Cells and tissues; Homeostasis; Organ systems
Medical imaging: X-ray; CT; SPECT; PET; MRI; Ultrasound
Biomechanics: Muscles and joints in motion; Joint forces; Gait analysis; Hard tissues; Soft tissues
Biomaterials and tissue engineering: Properties of biomaterials; Implants; Basics of tissue engineering; Characterisation; Making scaffolds; Artificial organs; Organoids`) },
  { code: 'AG', name: 'Agricultural Engineering', group: GROUPS[5], day: '7 February 2027, afternoon', marks: M, shared: E, files: [['AG', 5]], sections: s(`
Engineering mathematics: Linear algebra; Calculus; Vector calculus; Differential equations; Probability and statistics; Numerical methods
Farm machinery: Machine design; Farm machinery
Farm power: Sources of power; Farm power; Tractors and power tillers
Soil and water conservation: Fluid mechanics; Soil mechanics; Hydrology; Surveying and levelling; Soil and water erosion; Watershed management
Irrigation and drainage: Soil, water and plants; Carrying and applying irrigation water; Agricultural drainage; Groundwater; Wells and pumps
Agricultural process engineering: Properties of farm produce; Evaporation and drying; Size reduction and material handling; Processing produce; Storage
Dairy and food engineering: Heat and mass transfer; Unit operations; Food preservation`) },
  { code: 'EY', name: 'Ecology and Evolution', group: GROUPS[5], day: '14 February 2027, morning', marks: P, shared: ['ga'], files: [['EY', 3]], sections: s(`
Ecology: Basic concepts; Population ecology; Interactions; Community ecology; Ecosystems
Evolution: Fundamentals; Diversity of life; Life history theory; Interactions; Population and quantitative genetics; Molecular evolution and phylogenetics; Macroevolution
Mathematics and quantitative ecology: Mathematics and statistics in ecology; Study design and statistical methods
Behavioural ecology: Ethology and sensory ecology; Foraging and reproduction; Social behaviour
Applied ecology and evolution: Biodiversity and conservation; Disease ecology; Global change`) },
  { code: 'XL', name: 'Life Sciences', group: GROUPS[5], day: '13 February 2027, morning', marks: 'General Aptitude 15, chemistry 25, two chosen parts of 30 each', shared: ['ga'], files: [['XL', 6]], choose: 2, sections: s(`
Chemistry: Atomic structure and periodicity; Structure and bonding; s, p and d block elements; Bioinorganic chemistry; Chemical equilibria; Electrochemistry; Reaction kinetics; Thermodynamics; Organic mechanisms; Chemistry of biomolecules
Biochemistry | Biochemistry: Biomolecules; Enzymes and metabolism; Metabolic pathways and disorders; Analytical techniques; Cell structure and function; Gene expression and DNA repair
Botany | Botany: Plant systematics; Plant anatomy; Development; Plant physiology and biochemistry; Genetics and genomics; Plant breeding; Economic and applied botany; Plant pathology; Ecology
Microbiology | Microbiology: History; Methods; Taxonomy and diversity; Prokaryotic cells; Microbial growth; Microbial metabolism; Diseases and host interaction; Control and chemotherapy; Microbial genetics; Microbial ecology
Zoology | Zoology: Animal diversity; Evolution; Genetics; Biochemistry and molecular biology; Cell biology; Gene expression; Anatomy and physiology; Parasitology and immunology; Developmental biology; Ecology; Animal behaviour
Food Technology | Food technology: Food chemistry and nutrition; Food microbiology; Food products; Food engineering`) },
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
  { code: 'PH', name: 'Physics', group: GROUPS[6], day: '21 February 2027', marks: P, shared: ['ga'], files: [['PH', 2]], sections: s(`
Measurements and errors: Units and dimensions; Significant figures; Error analysis; 2- and 4-probe resistance; Grounding; DC power supply; Lock-in amplifiers
Mathematical physics: Vector spaces; Matrices; Differential equations; Complex analysis; Fourier analysis; Tensors
Classical mechanics: Variational principles; Conservation laws; Central force and Kepler problem; Small oscillations; Rigid bodies; Hamiltonian mechanics; Special relativity
Thermodynamics and statistical mechanics: Laws of thermodynamics; Microstates and ensembles; Partition function; Quantum statistics; Black body radiation; Bose-Einstein condensation; Phase transitions
Electromagnetic theory: Electrostatics and magnetostatics; Boundary value methods; Multipole expansion; Maxwell’s equations; Waves in media; Reflection and transmission; Poynting theorem
Optical physics: Wave equation; Interference; Diffraction; Polarisation; Ray-transfer matrices; Lasers
Quantum mechanics: Basic principles; Schrödinger equation; Potentials and oscillators; Angular momentum; Approximation methods; Scattering
Atomic and molecular physics: Atomic spectra; Spin-orbit coupling; Fine and hyperfine structure; Zeeman and Stark effects; Molecular spectra; Raman effect; NMR, ESR, X-ray and Mössbauer spectroscopy
Solid state physics: Crystallography; Diffraction methods; Bonding and lattice vibrations; Band theory; Semiconductors; Junctions; Dielectric and magnetic properties; Superconductivity
Nuclear and particle physics: Nuclear structure and models; Decay; Nuclear reactions; Accelerators and detectors; Elementary particles; Conservation laws and symmetries
Electronics: Semiconductor devices; Feedback and oscillators; Op-amps and filters; Waveform generators; Digital logic; Converters`) },
  { code: 'CY', name: 'Chemistry', group: GROUPS[6], day: '21 February 2027', marks: P, shared: ['ga'], files: [['CY', 1]], sections: s(`
Physical chemistry: Structure; Particle in a box; Harmonic oscillator; Rotational motion; Hydrogen-like atoms; Molecular structure and bonding; Group theory; Spectroscopy; Equilibrium; Solutions; Electrochemistry; Phase equilibria; Statistical thermodynamics; Kinetics; Surfaces and interfaces
Inorganic chemistry: Main group elements; Transition metals; Lanthanides and actinides; Organometallics; Bioinorganic chemistry; Solids; Instrumental methods
Organic chemistry: General concepts; Stereochemistry; Reaction mechanisms; Types of reactions; Organic synthesis; Oxidation; Reduction; Pericyclic reactions and photochemistry; Heterocyclic compounds; Biomolecules; Experimental techniques`) },
  { code: 'ST', name: 'Statistics', group: GROUPS[6], day: '13 February 2027, morning', marks: P, shared: ['ga', 'em'], files: [['ST', 6]], sections: s(`
Calculus: Sequences and series; Functions of one variable; Functions of several variables
Matrix theory: Vector spaces and linear systems; Inner products; Eigenvalues and special matrices; Quadratic forms and SVD
Probability: Axioms and conditioning; Random variables and moments; Inequalities
Standard distributions: Discrete distributions; Continuous distributions
Joint distributions: Joint and marginal; Conditional moments and independence; Order statistics and multinomial; Bivariate normal and sampling distributions
Convergence: Modes of convergence; Laws of large numbers and CLT
Stochastic processes: Markov chains; Poisson and birth-death processes; Brownian motion
Estimation: Sufficiency and completeness; Unbiased and efficient estimators; Maximum likelihood and moments; Interval estimation
Testing of hypotheses: Most powerful tests; Uniformly most powerful tests; Likelihood ratio tests
Non-parametric statistics: Distribution-free tests; Rank tests; Rank correlation
Multivariate analysis: Multivariate normal; Hotelling’s T²; Wishart and correlation
Regression: Linear regression; Fit and inference; Quadratic forms`) },
  { code: 'XE', name: 'Engineering Sciences', group: GROUPS[7], day: '13 February 2027, morning', marks: 'General Aptitude 15, Engineering Mathematics 15, two chosen parts of 35 each', shared: E, files: [['XE', 6], ['TF', 5]], note: 'TF, Textile Engineering, was a paper of its own until 2026. It is now one part of XE.', choose: 2, sections: s(`
Engineering mathematics: Linear algebra; Calculus; Vector calculus; Complex variables; Ordinary differential equations; Partial differential equations; Probability and statistics; Numerical methods
Fluid Mechanics | Fluid mechanics: Kinds of flows; Hydrostatics; Kinematics; Control volume analysis; Differential analysis; Dimensional analysis; Internal flows; Potential flows; External flows
Materials Science | Materials science: Classes and structure; Thermodynamics, kinetics and phase changes; Properties and uses; Characterisation; Processing; Degradation
Solid Mechanics | Solid mechanics: Rigid bodies; Deformable bodies; Vibrations
Thermodynamics | Thermodynamics: Basic concepts; Pure substances; First law; Second law; Entropy; Thermodynamic relations; Cycles; Mixtures of ideal gases
Polymer Science and Engineering | Polymer science: Polymer chemistry; Characterisation; Synthesis and properties; Blends and composites; Additives and compounding; Rheology; Processing; Testing; Recycling and sustainability
Food Technology | Food technology: Food chemistry and nutrition; Food microbiology; Food products; Food engineering
Atmospheric and Oceanic Sciences | Atmospheric and oceanic sciences: Atmospheric science; Ocean sciences
Energy Science | Energy science: Energy resources and conversion; Storage, economics, environment and efficiency
Textile Engineering and Fibre Science | Textile engineering: Textile fibres; Yarn; Fabric; Textile testing; Chemical processing`) },
  { code: 'XH', name: 'Humanities and Social Sciences', group: GROUPS[7], day: '7 February 2027, afternoon', marks: 'General Aptitude 15, reasoning and comprehension 25, one chosen part 60', shared: ['ga'], files: [['XH-C1', 3], ['XH-C2', 3], ['XH-C3', 3], ['XH-C4', 3], ['XH-C5', 3], ['XH-C6', 3]], sections: s(`
Reasoning and comprehension: Reading comprehension; Expression; Analytical reasoning; Logical reasoning
Economics (C1) | Economics: Microeconomics; Macroeconomics; Statistics, econometrics and mathematical economics; International economics; Public economics; Development economics; Indian economy
English (C2) | English: Literary forms and genres; History of English literature; World literatures in English translation; Critical theories; Contemporary literary cultures and research methods
Linguistics (C3) | Linguistics: Basic concepts; Levels of grammar; Historical linguistics; Sociolinguistics; Typology and universals; Methods of analysis; Applied linguistics
Philosophy (C4) | Philosophy: Classical Indian philosophy; Contemporary Indian philosophy; Classical and modern Western philosophy; Contemporary Western philosophy
Psychology (C5) | Psychology: Research methods and statistics; Psychometrics; Biological basis of behaviour; Perception, learning and memory; Cognition; Personality; Motivation, emotion and stress; Social psychology; Life span development; Clinical and organisational psychology; Uses of psychology
Sociology (C6) | Sociology: Sociological theory; Research methods; Sociological concepts; Agrarian sociology; Family, marriage and kinship; Indian society; Social movements; Sociology of development`) },
];
export const branch = (code: string) => BRANCHES.find((b) => b.code === code.toUpperCase());
export const syllabusOf = (b: Branch) => `${S}${b.code}_GATE2027_${/^X/.test(b.code) ? 'CombinedSyllabus' : 'Syllabus'}.pdf`;
/** Question papers and answer keys of the last three years, with the file names of the official download page. */
export const filesOf = (b: Branch) => [2026, 2025, 2024].flatMap((y) => b.files.map(([c, session]) => { const flat = c.replace('-', '');
  return { year: y, code: c, id: `${c.toLowerCase()}-${y}`, paper: y === 2026 ? `${D}2026/QPs/${c}.pdf` : y === 2025 ? `${D}2025/${/^GG/.test(c) ? `GG-${c[2]}_2025` : /^XH/.test(c) ? `${c}-2025` : `${c}2025`}.pdf` : `${D}2024/${flat}24S${session}.pdf`, key: y === 2026 ? `${D}2026/Keys/${flat}_Keys.pdf` : y === 2025 ? `${D}2025_Key/${flat}_Keys.pdf` : `${D}2024/${c}FinalAnswerKey.pdf` }; }));
export const partsOf = (b: Branch) => [...new Set(b.sections.flatMap((x) => (x.part ? [x.part] : [])))];
/** The student's own parts, filled up with the first ones if nothing is chosen. */
export const pickedOf = (b: Branch, saved: string[] = []) => { const all = partsOf(b), n = all.length ? b.choose ?? 1 : 0; return [...new Set([...saved.filter((x) => all.includes(x)), ...all])].slice(0, n); };
export const sectionsOf = (b: Branch, picked: string[]) => b.sections.filter((x) => !x.part || picked.includes(x.part));
export const topicCount = (b: Branch, picked: string[]) => sectionsOf(b, picked).reduce((n, x) => n + x.topics.length, 0);
/** Shares topics evenly over the first three quarters of the weeks. The rest is for revision and past papers. */
export function weekPlan(b: Branch, weeks: number, picked: string[]): { topics: string[]; work: string }[] {
  const all = sectionsOf(b, picked).flatMap((x) => x.topics.map((t) => `${x.title}: ${t}`)); const learn = Math.max(1, Math.floor(weeks * 0.75)); const out: { topics: string[]; work: string }[] = [];
  for (let i = 0; i < weeks; i++) out.push(i < learn ? { topics: all.slice(Math.floor((i * all.length) / learn), Math.floor(((i + 1) * all.length) / learn)), work: i % 4 === 3 ? 'Repeat the last four weeks and solve 20 old questions' : 'General Aptitude, 20 minutes a day' } : { topics: [], work: i === weeks - 1 ? 'Read your notes. Sleep well. Nothing new' : (i - learn) % 2 ? 'Repair weak topics from the last paper' : 'One full past paper with a 3-hour clock, then check every mistake' });
  return out;
}
