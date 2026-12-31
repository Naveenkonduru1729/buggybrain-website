import { ARRAYS } from './lesson-arrays';
import { DECISIONS } from './lesson-decisions';
import { FUNCTIONS } from './lesson-functions';
import { LOOPS } from './lesson-loops';
import { POINTERS } from './lesson-pointers';
import { RECURSION } from './lesson-recursion';
import { STRUCTURES } from './lesson-structures';
import { VARIABLES } from './lesson-variables';
import { LINKEDLISTS } from './lesson-linkedlists';
import { STACKS } from './lesson-stacks';
import { QUEUES } from './lesson-queues';
import { TREES } from './lesson-trees';
import { BST } from './lesson-bst';
import { HEAPS } from './lesson-heaps';
import { GRAPHS } from './lesson-graphs';
import { COMPLEXITY } from './lesson-complexity';
import { SEARCHING } from './lesson-searching';
import { SORTING } from './lesson-sorting';
import { HASHING } from './lesson-hashing';
import { GREEDY } from './lesson-greedy';
import { DP } from './lesson-dp';
import { DIVIDE } from './lesson-divide';
import { TRAVERSAL } from './lesson-traversal';
import { MST } from './lesson-mst';
import { SHORTESTPATHS } from './lesson-shortestpaths';
import { LOGIC } from './lesson-logic';
import { SETS } from './lesson-sets';
import { ORDERS } from './lesson-orders';
import { GROUPS } from './lesson-groups';
import { COLOURING } from './lesson-colouring';
import { COUNTING } from './lesson-counting';
import { RECURRENCES } from './lesson-recurrences';
import { BOOLEAN } from './lesson-boolean';
import { MINIMISE } from './lesson-minimise';
import { COMBINATIONAL } from './lesson-combinational';
import { SEQUENTIAL } from './lesson-sequential';
import { NUMBERS } from './lesson-numbers';
import { ARITHMETIC } from './lesson-arithmetic';
import { ADDRESSING } from './lesson-addressing';
import { ALU } from './lesson-alu';
import { CONTROL } from './lesson-control';
import { MEMORY } from './lesson-memory';
import { CACHE } from './lesson-cache';
import { IO } from './lesson-io';
import { PIPELINE } from './lesson-pipeline';
import { PROCESSES } from './lesson-processes';
import { THREADS } from './lesson-threads';
import { SYNC } from './lesson-sync';
import { DEADLOCK } from './lesson-deadlock';
import { SCHEDULING } from './lesson-scheduling';
import { PAGING } from './lesson-paging';
import { VIRTUAL } from './lesson-virtual';
import { FILES } from './lesson-files';
import { ER } from './lesson-er';
import { RELALG } from './lesson-relalg';
import { SQL } from './lesson-sql';
import { CONSTRAINTS } from './lesson-constraints';
import { NORMAL } from './lesson-normal';
import { FILEORG } from './lesson-fileorg';
import { BTREE } from './lesson-btree';
import { TRANSACTIONS } from './lesson-transactions';
import { CONCURRENCY } from './lesson-concurrency';
import { LAYERS } from './lesson-layers';
import { DELAY } from './lesson-delay';
import { ERRORS } from './lesson-errors';
import { MEDIUM } from './lesson-medium';
import { ROUTING } from './lesson-routing';
import { IPV4 } from './lesson-ipv4';
import { FRAGMENTATION } from './lesson-fragmentation';
import { TCP } from './lesson-tcp';
import { SOCKETS } from './lesson-sockets';
import { WEB } from './lesson-web';
import { AUTOMATA } from './lesson-automata';
import { GRAMMARS } from './lesson-grammars';
import { PUSHDOWN } from './lesson-pushdown';
import { PUMPING } from './lesson-pumping';
import { TURING } from './lesson-turing';
import { UNDECIDABLE } from './lesson-undecidable';
import { LEXER } from './lesson-lexer';
import { PARSING } from './lesson-parsing';
import { SDT } from './lesson-sdt';
import { RUNTIME } from './lesson-runtime';
import { THREEADDRESS } from './lesson-threeaddress';
import { LOCALOPT } from './lesson-localopt';
import { DATAFLOW } from './lesson-dataflow';
import { MATRICES } from './lesson-matrices';
import { SYSTEMS } from './lesson-systems';
import { EIGEN } from './lesson-eigen';
import { LIMITS } from './lesson-limits';
import { MAXIMA } from './lesson-maxima';
import { INTEGRATION } from './lesson-integration';
import { PROBABILITY } from './lesson-probability';
import { DISTRIBUTIONS } from './lesson-distributions';
import { AVERAGES } from './lesson-averages';
import { ENGLISH } from './lesson-english';
import { READING } from './lesson-reading';
import { QUANTITIES } from './lesson-quantities';
import { CHARTS } from './lesson-charts';
import { REASONING } from './lesson-reasoning';
import { SHAPES } from './lesson-shapes';
import { outlineOf } from './course';
import { DA_BASE } from './da-base';
import { DA_ML } from './da-ml';
import { EC_ANALOG } from './ec-analog';
import { EC_COMMS } from './ec-comms';
import { EC_MATHS } from './ec-maths';
import { EC_DIGITAL } from './ec-digital';
import { ME_MECHANICS } from './me-mechanics';
import { ME_FLUIDS } from './me-fluids';
import { ME_HEAT } from './me-heat';
import { ME_THERMO } from './me-thermo';
import { ME_MAKING } from './me-making';
import { CE_STRUCTURES } from './ce-structures';
import { CE_SOIL } from './ce-soil';
import { ME_DESIGN } from './me-design';
import { IN_SENSORS } from './in-sensors';
import { EE_MEASURE } from './ee-measure';
import { EE_ELECTRONICS } from './ee-electronics';
import { EE_POWER } from './ee-power';
import { EE_MACHINES } from './ee-machines';
import { EC_FIELDS } from './ec-fields';
import { EC_CONTROL } from './ec-control';
import { EC_DEVICES } from './ec-devices';
import { EC_CIRCUITS } from './ec-circuits';
import { EC_SIGNALS } from './ec-signals';
import type { Lesson } from './types';
/** In the order to study them. */
export const LESSONS: Lesson[] = [VARIABLES, DECISIONS, LOOPS, FUNCTIONS, POINTERS, ARRAYS, RECURSION, STRUCTURES,
  LINKEDLISTS, STACKS, QUEUES, TREES, BST, HEAPS, GRAPHS,
  LOGIC, SETS, ORDERS, GROUPS, COLOURING, COUNTING, RECURRENCES,
  COMPLEXITY, SEARCHING, SORTING, HASHING, GREEDY, DP, DIVIDE, TRAVERSAL, MST, SHORTESTPATHS,
  BOOLEAN, MINIMISE, COMBINATIONAL, SEQUENTIAL, NUMBERS, ARITHMETIC,
  ADDRESSING, ALU, CONTROL, MEMORY, CACHE, IO, PIPELINE,
  PROCESSES, THREADS, SYNC, DEADLOCK, SCHEDULING, PAGING, VIRTUAL, FILES,
  ER, RELALG, SQL, CONSTRAINTS, NORMAL, FILEORG, BTREE, TRANSACTIONS, CONCURRENCY,
  LAYERS, DELAY, ERRORS, MEDIUM, ROUTING, IPV4, FRAGMENTATION, TCP, SOCKETS, WEB,
  AUTOMATA, GRAMMARS, PUSHDOWN, PUMPING, TURING, UNDECIDABLE,
  LEXER, PARSING, SDT, RUNTIME, THREEADDRESS, LOCALOPT, DATAFLOW,
  MATRICES, SYSTEMS, EIGEN, LIMITS, MAXIMA, INTEGRATION, PROBABILITY, DISTRIBUTIONS, AVERAGES,
  ENGLISH, READING, QUANTITIES, CHARTS, REASONING, SHAPES];
/** Every lesson of every paper. */
export const ALL: Lesson[] = [...LESSONS, ...DA_BASE, ...DA_ML, ...EC_CIRCUITS, ...EC_SIGNALS, ...EC_DEVICES, ...EC_ANALOG, ...EC_CONTROL, ...EC_COMMS, ...EC_FIELDS, ...EC_MATHS, ...EC_DIGITAL, ...EE_MACHINES, ...EE_POWER, ...EE_ELECTRONICS, ...EE_MEASURE, ...IN_SENSORS, ...ME_MECHANICS, ...ME_DESIGN, ...ME_FLUIDS, ...ME_HEAT, ...ME_THERMO, ...ME_MAKING, ...CE_STRUCTURES, ...CE_SOIL];
export const lessonsOf = (code: string): Lesson[] => code === 'CS' ? LESSONS : outlineOf(code).map((x) => ALL.find((l) => l.slug === x.slug)!);
export const QUESTIONS = ALL.flatMap((l) => l.practice);
export const CARDS = ALL.flatMap((l) => l.cards.map(([front, back], i) => ({ id: `${l.slug}:${i}`, front, back, lesson: l.slug })));
