// Checks the easy guides. Run in group1:  node scripts/easy-check.mjs
// It lists the lessons that still need a guide, in the order to write them, and runs every sample program.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
const dir = mkdtempSync(join(tmpdir(), 'easy-'));
writeFileSync(join(dir, 'in.ts'), `export { EASY } from '${resolve('src/gate/easy')}';\nexport { ALL } from '${resolve('src/gate/lessons')}';\n`);
execFileSync('npx', ['--yes', 'esbuild', join(dir, 'in.ts'), '--bundle', '--platform=node', '--format=esm', `--outfile=${join(dir, 'out.mjs')}`, '--log-level=error'], { stdio: 'inherit' });
const { EASY, ALL } = await import(pathToFileURL(join(dir, 'out.mjs')).href);
let bad = 0, ran = 0; const fail = (m) => { bad++; console.log('BAD  ' + m); };
const slugs = new Set(ALL.map((l) => l.slug));
for (const [slug, e] of Object.entries(EASY)) {
  if (!slugs.has(slug)) fail(`${slug}: there is no such lesson`);
  const words = e.parts.flatMap((x) => x.p).join(' ').split(/\s+/).length;
  if (e.parts.length < 5 || words < 300 || e.words.length < 4 || e.ask.length < 3) fail(`${slug}: too short (${e.parts.length} parts, ${words} words)`);
  if (new Set(e.parts.map((x) => x.h)).size !== e.parts.length) fail(`${slug}: two parts have the same heading`);
  for (const x of e.parts) {
    if (new Set(x.p).size !== x.p.length) fail(`${slug}: a paragraph is repeated in "${x.h}"`);
    if (x.pic?.split('\n').some((l) => l.length > 52)) fail(`${slug}: the picture in "${x.h}" is wider than 52 signs`);
    if (x.pic?.split('\n').some((l) => l.trim() && !l.startsWith('   '))) fail(`${slug}: every line of the picture in "${x.h}" must begin with 3 spaces, because the page removes them`);
    if (x.out === undefined) continue;
    if (x.lang === 'text') continue;
    const py = x.lang === 'py'; const file = join(dir, py ? 't.py' : 't.c'); ran++;
    writeFileSync(file, py || x.code.includes('main(') ? x.code : `#include <stdio.h>\nint main(void) {\n${x.code}\nreturn 0; }`);
    try {
      if (!py) execFileSync('gcc', ['-w', '-std=c99', '-o', join(dir, 't'), file, '-lm']);
      const o = py ? execFileSync('python3', ['-I', file]) : execFileSync(join(dir, 't'), { timeout: 5000 });
      if (o.toString().trimEnd() !== x.out.trimEnd()) fail(`${slug}, "${x.h}": shows ${JSON.stringify(o.toString())}, the guide says ${JSON.stringify(x.out)}`);
    } catch (err) { fail(`${slug}, "${x.h}": ${String(err.message).slice(0, 300)}`); }
  }
}
const todo = ALL.filter((l) => !EASY[l.slug]);
console.log(`${ALL.length - todo.length} of ${ALL.length} lessons have an easy guide. ${ran} programs run. ${bad} problems.`);
console.log('Next: ' + todo.slice(0, 14).map((l) => `${l.slug} (${l.subject})`).join(', '));
process.exit(bad ? 1 : 0);
