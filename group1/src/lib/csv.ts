/** Reads CSV text, including quoted fields with commas, quotes and line breaks. */
export function parseCsv(text: string): string[][] {
  const rows: string[][] = []; let row: string[] = []; let cell = ''; let quoted = false; const s = text.replace(/^\uFEFF/, '');
  for (let i = 0; i < s.length; i++) { const c = s[i];
    if (quoted) { if (c === '"') { if (s[i + 1] === '"') { cell += '"'; i++; } else quoted = false; } else cell += c; }
    else if (c === '"') quoted = true; else if (c === ',') { row.push(cell); cell = ''; } else if (c === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; } else if (c !== '\r') cell += c; }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows.filter((r) => r.some((c) => c.trim()));
}
export const COLUMNS = ['subject', 'topic', 'difficulty', 'question', 'option_a', 'option_b', 'option_c', 'option_d', 'correct', 'explanation', 'reference'];
export function questionsFromCsv(text: string) {
  const [head = [], ...body] = parseCsv(text); const h = head.map((x) => x.trim().toLowerCase()); const missing = COLUMNS.filter((c) => !h.includes(c));
  if (missing.length) return { rows: [], errors: [`Missing columns: ${missing.join(', ')}`] };
  const errors: string[] = []; const rows: object[] = []; const seen = new Set<string>();
  body.forEach((r, i) => { const g = (k: string) => (r[h.indexOf(k)] ?? '').trim(); const n = i + 2; const correct = 'ABCD'.indexOf(g('correct').toUpperCase() || '?'); const options = ['a', 'b', 'c', 'd'].map((k) => g(`option_${k}`)); const before = errors.length;
    if (correct < 0 || g('correct').length !== 1) errors.push(`Row ${n}: correct must be A, B, C or D`); if (options.some((o) => !o)) errors.push(`Row ${n}: all four options are needed`); else if (new Set(options).size < 4) errors.push(`Row ${n}: two options are the same`);
    if (!['Easy', 'Medium', 'Hard', 'Expert'].includes(g('difficulty'))) errors.push(`Row ${n}: difficulty must be Easy, Medium, Hard or Expert`); for (const k of ['subject', 'topic', 'question', 'explanation']) if (!g(k)) errors.push(`Row ${n}: ${k} is empty`);
    if (seen.has(g('question'))) errors.push(`Row ${n}: this question appears twice`); seen.add(g('question'));
    if (errors.length === before) rows.push({ subject: g('subject'), topic: g('topic'), difficulty: g('difficulty'), stem: g('question'), options, correct, explanation: g('explanation'), reference: g('reference') }); });
  return { rows, errors };
}
