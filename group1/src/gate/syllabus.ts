// Order of study. Topics follow the official GATE 2027 CS syllabus, checked on 30 December 2026.
export type Topic = { title: string; lesson?: string };
export type Subject = { slug: string; title: string; needs: string; topics: Topic[] };
const T = (s: string): Topic[] => s.split('; ').map((title) => ({ title }));
export const SUBJECTS: Subject[] = [
  { slug: 'c', title: 'C programming', needs: 'Nothing. Start here.', topics: [{ title: 'Variables and arithmetic', lesson: 'variables' }, { title: 'Decisions', lesson: 'decisions' }, { title: 'Loops', lesson: 'loops' }, { title: 'Functions', lesson: 'functions' }, { title: 'Pointers', lesson: 'pointers' }, { title: 'Arrays and strings', lesson: 'arrays' }, { title: 'Recursion', lesson: 'recursion' }, { title: 'Structures and memory', lesson: 'structures' }] },
  { slug: 'ds', title: 'Data structures', needs: 'C programming', topics: [{ title: 'Linked lists', lesson: 'linkedlists' }, { title: 'Stacks', lesson: 'stacks' }, { title: 'Queues', lesson: 'queues' }, { title: 'Trees and traversals', lesson: 'trees' }, { title: 'Binary search trees', lesson: 'bst' }, { title: 'Binary heaps', lesson: 'heaps' }, { title: 'Graphs', lesson: 'graphs' }] },
  { slug: 'dm', title: 'Discrete mathematics', needs: 'School maths', topics: T('Propositional and first-order logic; Sets, relations and functions; Partial orders and lattices; Monoids and groups; Graph connectivity, matching and colouring; Counting; Recurrences and generating functions') },
  { slug: 'algo', title: 'Algorithms', needs: 'Data structures', topics: T('Time and space; Searching; Sorting; Hashing; Greedy; Dynamic programming; Divide and conquer; Graph traversal; Minimum spanning trees; Shortest paths') },
  { slug: 'dl', title: 'Digital logic', needs: 'School maths', topics: T('Boolean algebra; Minimisation; Combinational circuits; Sequential circuits; Number representation; Computer arithmetic') },
  { slug: 'coa', title: 'Computer organisation', needs: 'Digital logic', topics: T('Instructions and addressing modes; ALU design; Control unit; Memory hierarchy; Cache mapping; Interrupts and DMA; Pipelining and hazards') },
  { slug: 'os', title: 'Operating systems', needs: 'C programming, Computer organisation', topics: T('System calls and processes; Threads and communication; Synchronisation; Deadlock; CPU and I/O scheduling; Memory management; Virtual memory; File systems') },
  { slug: 'db', title: 'Databases', needs: 'Discrete mathematics', topics: T('ER model; Relational algebra and tuple calculus; SQL; Integrity constraints; Normal forms; File organisation; B and B+ trees; Transactions; Concurrency control') },
  { slug: 'cn', title: 'Computer networks', needs: 'Basic probability', topics: T('Layers and switching; Delay and throughput; Error detection; Medium access and Ethernet; Routing; IPv4, CIDR and NAT; Fragmentation; TCP; Sockets; DNS and HTTP') },
  { slug: 'toc', title: 'Theory of computation', needs: 'Discrete mathematics', topics: T('Regular expressions and finite automata; Context-free grammars; Pushdown automata; Pumping lemma; Turing machines; Undecidability') },
  { slug: 'cd', title: 'Compiler design', needs: 'Theory of computation', topics: T('Lexical analysis; Parsing; Syntax-directed translation; Runtime environments; Intermediate code; Local optimisation; Data flow analysis') },
  { slug: 'em', title: 'Linear algebra, calculus and probability', needs: 'School maths', topics: T('Matrices and determinants; Linear systems and LU; Eigenvalues; Limits and continuity; Maxima, minima and mean value theorem; Integration; Probability and Bayes; Distributions; Mean, median and deviation') },
  { slug: 'ga', title: 'General Aptitude', needs: 'Nothing. 20 minutes a day.', topics: T('English; Reading; Numbers; Data interpretation; Logic; Shapes in space') },
];
export const TOPICS = SUBJECTS.reduce((n, s) => n + s.topics.length, 0);
export const READY = SUBJECTS.flatMap((s) => s.topics).filter((x) => x.lesson).length;
