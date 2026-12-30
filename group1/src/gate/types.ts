export type Answer = string | string[] | number;
export type Q = {
  id: string; topic: string; kind: 'MCQ' | 'MSQ' | 'NAT'; marks: 1 | 2; level: number; stem: string; code?: string; o?: string[];
  /** MCQ: one letter. MSQ: every right letter. NAT: lowest and highest accepted value. */
  key: string | string[] | [number, number];
  hints: [string, string, string, string]; steps: string[]; why?: string[]; trap: string; fast?: string;
};
export type Mode = 'Beginner' | 'Standard' | 'Advanced';
export type Lesson = {
  slug: string; title: string; short: string; names: [string, string]; subject: string; minutes: number; level: string; goals: string[]; before: string;
  wonder: { ask: string; code?: string; o: string[]; a: number; reply: string }; need: string; used: string;
  likeness: string; explain: Record<Mode, string[]>;
  rule: { text: string; reason: string[]; terms: [string, string][] };
  examples: { q: string; code?: string; steps: string[]; answer: string; other?: string }[];
  mistakes: [string, string][]; exam: string[]; quick: string[]; cards: [string, string][];
  sources: [string, string][]; practice: Q[]; test: Q[]; checked: boolean;
};
