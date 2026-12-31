/** A small calculator: + - × ÷ ^ mod, brackets, √, ln, log, log2, n!, π and e. It never runs the text as code. */
export function calc(text: string): number {
  const s = text.toLowerCase().replace(/\s+/g, '').replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/₂/g, '2').replace(/π/g, 'pi'); let i = 0;
  const eat = (w: string) => { if (!s.startsWith(w, i)) return false; i += w.length; return true; };
  const sum = (): number => { let v = product(); for (;;) { if (eat('+')) v += product(); else if (eat('-')) v -= product(); else return v; } };
  const product = (): number => { let v = sign(); for (;;) { if (eat('*')) v *= sign(); else if (eat('/')) { const d = sign(); v = d === 0 ? NaN : v / d; } else if (eat('mod')) { const d = sign(); v = d === 0 ? NaN : ((v % d) + d) % d; } else if (/^[(√a-z]/.test(s.slice(i)) && i < s.length) v *= power(); else return v; } };
  const sign = (): number => eat('-') ? -sign() : eat('+') ? sign() : power();
  const power = (): number => { const b = after(); return eat('^') ? Math.pow(b, sign()) : b; };
  const after = (): number => { let v = atom(); while (eat('!')) { if (!Number.isInteger(v) || v < 0 || v > 170) return NaN; let f = 1; for (let k = 2; k <= v; k++) f *= k; v = f; } return v; };
  const atom = (): number => {
    if (eat('(')) { const v = sum(); if (!eat(')') && i < s.length) throw new Error('bracket'); return v; }
    if (eat('√') || eat('sqrt')) return Math.sqrt(atom());
    if (eat('ln')) return Math.log(atom());
    if (eat('log2(')) { i--; return Math.log2(atom()); }
    if (eat('log')) return Math.log10(atom());
    if (eat('pi')) return Math.PI;
    if (eat('e')) return Math.E;
    const m = /^(\d+\.?\d*|\.\d+)/.exec(s.slice(i)); if (!m) throw new Error('number'); i += m[0].length; return Number(m[0]);
  };
  try { const v = sum(); return i === s.length && Number.isFinite(v) ? Number(v.toPrecision(12)) : NaN; } catch { return NaN; }
}
