import { EM_SOURCES, num, one } from './make';
import type { Lesson } from './types';
export const INTEGRATION: Lesson = {
  slug: 'integration', title: 'Integration', short: 'Integration', names: ['Adding up endlessly thin strips', 'The way back from the slope'], subject: 'Linear algebra, calculus and probability', minutes: 50, level: 'Follows Maxima and minima', checked: false,
  goals: ['Integrate powers, eˣ, sin and cos.', 'Use substitution and integration by parts.', 'Find the area between two curves.'], before: 'Derivatives.',
  wonder: { ask: 'You know your speed at each moment of a trip, but not the distance. Can you work out how far you went?', o: ['No', 'Yes, by adding up many small pieces'], a: 1, reply: 'Yes. For each short moment, speed × time gives a short piece of the way. Add all pieces. With endlessly short moments the sum gets exact. This is an integral.' },
  need: 'Areas with curved borders, distances with changing speed, probabilities: they all are sums of endlessly many tiny pieces.', used: 'Physics, statistics, computer graphics. GATE asks for one integral almost every year.',
  likeness: 'Cut a loaf of bread into very thin slices. The volume is the sum of all slices, whatever shape the loaf has.',
  explain: {
    Beginner: ['The integral of f from a to b is the area between the curve and the x axis. Parts below the axis count as negative.', 'Integrating is the way back from the derivative. For xⁿ: xⁿ⁺¹ / (n + 1).', 'To work it out: find F with F\' = f. Then the integral is F(b) - F(a).'],
    Standard: ['Integrals to know: eˣ → eˣ, 1/x → ln|x|, sin x → -cos x, cos x → sin x.', 'Substitution: if the derivative of the inner part stands beside it, call the inner part u. Do not forget to change the limits.', 'By parts: ∫ u v\' = u v - ∫ u\' v. Good for x eˣ or x sin x.', 'Area between two curves: integrate upper minus lower, from one crossing to the next.', 'For |x|, cut at the zero.'],
    Advanced: ['The derivative of ∫ f(t) dt from 0 to x is f(x). This is the fundamental theorem.', 'Around 0: an odd function (f(-x) = -f(x)) gives 0 from -a to a. An even one gives twice the part from 0 to a.', 'A useful trick: ∫ f(x) dx from 0 to a = ∫ f(a - x) dx from 0 to a. Often the two add up to something simple.', 'To infinity: ∫ 1/x² from 1 on is 1. But ∫ 1/x from 1 on has no end.'],
  },
  rule: { text: '∫ f from a to b = F(b) - F(a),  with F\' = f', reason: ['Let F(x) be the area from a up to x.', 'If x grows a tiny bit by h, a strip with the height f(x) and the width h is added.', 'So F grows by about f(x) × h. Its slope is f(x), so F\' = f.', 'All functions with this slope differ only by a constant, and it disappears in F(b) - F(a).'], terms: [['∫', 'a long S for sum'], ['F', 'a function with the slope f'], ['u', 'a new name for the inner part'], ['odd', 'f(-x) = -f(x)']] },
  examples: [
    { q: 'Work out ∫ 2x (x² + 1)³ dx from 0 to 1.', steps: ['The derivative of x² + 1 is 2x. So u = x² + 1.', 'Limits: x = 0 gives u = 1, x = 1 gives u = 2.', '∫ u³ du from 1 to 2 = (16 - 1) / 4.'], answer: '3.75' },
    { q: 'Work out ∫ x eˣ dx from 0 to 1.', steps: ['By parts with u = x and v\' = eˣ.', 'x eˣ from 0 to 1 is e. Minus ∫ eˣ from 0 to 1, which is e - 1.', 'e - (e - 1) = 1.'], answer: '1' },
  ],
  mistakes: [['Keeping the old limits after a substitution.', 'Change them to values of u.'], ['Integrating |x| without cutting.', 'Cut where the inside is 0.'], ['Forgetting the minus for sin.', 'The integral of sin x is -cos x.'], ['Taking lower minus upper for an area.', 'Test one point in between.']],
  exam: ['Look for symmetry first. An odd part from -a to a is simply 0.', 'Is the derivative of the inside standing beside it? Then substitute.', 'Check your F by taking its derivative.'],
  quick: ['xⁿ → xⁿ⁺¹/(n + 1).', 'F(b) - F(a).', 'Substitution: change the limits.', 'By parts: u v - ∫ u\' v.', 'Odd from -a to a: 0.'],
  cards: [['Integral of 1/x?', 'ln|x| + C.'], ['Integral of sin x?', '-cos x + C.'], ['∫ x³ from -2 to 2?', '0.'], ['Derivative of ∫ f(t) dt from 0 to x?', 'f(x).'], ['Which method fits x eˣ?', 'By parts.']],
  sources: EM_SOURCES,
  practice: [
    num('integration-1', 1, 1, 'What is ∫ 3x² dx from 0 to 2?', '', 8, ['F(x) = x³. 8 - 0 = 8.'], 'Giving 12, the value of 3x² at 2.', ['Which function has the slope 3x²?', 'x³.', 'Put 2 in, then 0.', 'Subtract.']),
    num('integration-2', 1, 1, 'What is ∫ sin x dx from 0 to π?', '', 2, ['-cos π + cos 0 = 1 + 1.'], 'Losing a sign and giving 0.', ['Which function has the slope sin x?', '-cos x.', 'cos π = -1, so -cos π = 1.', 'Subtract -cos 0 = -1.']),
    num('integration-3', 1, 2, 'What is ∫ (x³ + 2) dx from -1 to 1?', '', 4, ['x³ is odd: 0. The 2 gives 2 × 2 = 4.'], 'Giving 2.', ['Split it into two integrals.', 'x³ from -1 to 1: what cancels?', 'Everything. So only the 2 is left.', 'Height 2, width 2.']),
    num('integration-4', 2, 2, 'How large is the area between y = 3x and y = x²?', '', 4.5, ['They cross at x = 0 and x = 3.', '∫ (3x - x²) = 13.5 - 9 = 4.5.'], 'Giving 9, only the area under x².', ['Where do the curves cross?', '3x = x²: at 0 and 3.', 'Which one is higher at x = 1? 3x.', 'Integrate 3x - x² from 0 to 3.']),
    num('integration-5', 2, 3, 'What is ∫ 2x (x² + 1)² dx from 0 to 1, multiplied by 3?', '', 7, ['u = x² + 1 from 1 to 2: ∫ u² du = (8 - 1)/3.', 'Times 3: 7.'], 'Keeping the limits 0 and 1 for u and giving 1.', ['What is the derivative of x² + 1?', '2x, and it stands there.', 'So u = x² + 1. What are the new limits?', '1 and 2. Integrate u².']),
    one('integration-6', 1, 1, 'What is ∫ 1/x dx for x > 0?', '', ['-1/x² + C', 'ln x + C', '1 + C', 'x⁰/0'], 'B', ['The derivative of ln x is 1/x.', 'The rule for powers fails here, because n + 1 = 0.'], 'Taking the derivative instead.', ['Try the rule for powers with n = -1.', 'You would divide by 0. So it does not work.', 'Which function has the slope 1/x?', 'It is a logarithm.'], ['This is the derivative of 1/x.', 'Right.', 'Its slope is 0.', 'You cannot divide by 0.']),
  ],
  test: [
    num('integration-t1', 2, 2, 'What is ∫ |x| dx from -2 to 3?', '', 6.5, ['Two triangles: 2 × 2 / 2 = 2 and 3 × 3 / 2 = 4.5.'], 'Giving 2.5, the integral of x.'),
    num('integration-t2', 1, 2, 'F(x) is the integral of t² from 0 to x. What is F\'(3)?', '', 9, ['F\'(x) = x².'], 'Working out F(3), which is also 9 here, but by another way.'),
    num('integration-t3', 2, 3, 'What is ∫ x eˣ dx from 0 to 1?', '', 1, ['x eˣ - eˣ from 0 to 1: (e - e) - (0 - 1) = 1.'], 'Giving e.'),
    num('integration-t4', 2, 4, 'What is ∫ x² / (x² + (10 - x)²) dx from 0 to 10?', '', 5, ['Replace x by 10 - x: the same integral with (10 - x)² above.', 'Both together give ∫ 1 dx = 10. So each is 5.'], 'Trying to find F directly.'),
  ],
};
