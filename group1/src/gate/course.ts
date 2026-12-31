import { BRANCHES, branch, type Branch } from './allpapers';
import { DA_OUTLINE, OUTLINE } from './outline';
import type { Gate } from './store';
import { SUBJECTS, type Subject, type Topic } from './syllabus';
/* Which lessons belong to which GATE paper. This file stays light: it must never load the lessons themselves. */
const own: Record<string, string> = {"pybasics": "Python basics", "pyfunctions": "Python functions", "joint": "Joint probability", "sampling": "Confidence intervals", "hypothesis": "Hypothesis tests", "spaces": "Vector spaces", "projections": "Projections", "svd": "SVD", "taylor": "Taylor and optimisation", "transform": "Preparing data", "warehouse": "Data warehouses", "regression": "Linear regression", "logistic": "Logistic regression", "neighbours": "k-NN and naive Bayes", "margins": "LDA and SVM", "dtrees": "Decision trees", "validation": "Model checking", "neural": "Neural networks", "clustering": "Clustering", "pca": "PCA", "aisearch": "Search and A*", "games": "Game search", "bayesnets": "Bayesian networks", "sampleinfer": "Sampling inference"};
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
export const MINE = '~branch';
export const myBranch = (g: Gate) => branch(g.notes[MINE] ?? 'CS') ?? BRANCHES[0];
/** Papers with a full course of our own. */
export const hasCourse = (code: string) => code === 'CS' || code === 'DA';
export const hrefOf = (b: Branch) => hasCourse(b.code) ? '/gate-preparation/' : `/gate-preparation/papers/${b.code.toLowerCase()}/`;
/** The subjects a student of this paper can learn here. Other papers get the subjects they share with Computer Science. */
export const subjectsOf = (code: string): Subject[] => code === 'CS' ? SUBJECTS : code === 'DA' ? DA_SUBJECTS : SUBJECTS.filter((s) => branch(code)?.shared.includes(s.slug));
export const ALL_SUBJECTS: Subject[] = [...SUBJECTS, ...DA_SUBJECTS.filter((x) => !SUBJECTS.some((s) => s.slug === x.slug))];
const LIGHT = new Map([...OUTLINE, ...DA_OUTLINE].map((x) => [x.slug, x]));
export const outlineOf = (code: string) => code === 'CS' ? OUTLINE : subjectsOf(code).flatMap((s) => s.topics).flatMap((t) => LIGHT.get(t.lesson ?? '') ?? []);
/** Timed tests that fit a paper. */
export const testsOf = (code: string): ((slug: string) => boolean) => code === 'CS' ? (x) => !x.startsWith('da-') : code === 'DA' ? (x) => ['da-1', 'em-1', 'ds-1', 'algo-1', 'db-1', 'ga-1'].includes(x) : (x) => !!branch(code)?.shared.some((s) => x === `${s}-1`);
/** The lesson that comes after this one: the next open one, or an open one from the start. Null if all are finished. */
export function nextOf(code: string, slug: string, done: Gate['done']): string | null {
  let list: string[] = outlineOf(code).map((x) => x.slug); if (!list.includes(slug)) list = (DA_OUTLINE.some((x) => x.slug === slug) ? outlineOf('DA') : OUTLINE).map((x) => x.slug);
  const i = list.indexOf(slug); return [...list.slice(i + 1), ...list.slice(0, i)].find((x) => !done[x]) ?? null;
}
