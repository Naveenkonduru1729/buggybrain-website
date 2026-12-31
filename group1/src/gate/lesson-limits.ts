import { EM_SOURCES, many, num, one } from './make';
import type { Lesson } from './types';
export const LIMITS: Lesson = {
  slug: 'limits', title: 'Limits and continuity', short: 'Limits', names: ['Very near, but not there', 'Drawn without lifting the pen'], subject: 'Linear algebra, calculus and probability', minutes: 45, level: 'Follows Eigenvalues', checked: false,
  goals: ['Work out limits of the form 0/0.', 'Compare powers when x grows without end.', 'Test whether a function is continuous or differentiable.'], before: 'Functions and fractions.',
  wonder: { ask: 'What is (x² - 4) / (x - 2) for x = 2? You get 0/0. And what is it for x = 2.001?', o: ['Also nonsense', 'About 4'], a: 1, reply: 'About 4, exactly 4.001. The nearer x comes to 2, the nearer the result comes to 4. The function has a hole at 2, but everybody can see what belongs there. This is the limit.' },
  need: 'Speed at one moment, the slope at one point: both would be 0/0. Limits give such questions a meaning.', used: 'All of calculus stands on it. GATE asks for one limit or one question about continuity almost every year.',
  likeness: 'You walk towards a door, each time half of the way that is left. You never touch it, but there is no doubt where you are going.',
  explain: {
    Beginner: ['The limit of f(x) for x → a is the number that f(x) comes near to, if x comes near to a.', 'What happens exactly at a does not matter.', 'If you get 0/0, first make the fraction simpler, then put a in.'],
    Standard: ['L\'Hôpital: if you get 0/0 or ∞/∞, take the derivative above and below, each on its own, and try again.', 'To know by heart, for x → 0: sin x / x → 1, (eˣ - 1)/x → 1, (1 - cos x)/x² → 1/2, ln(1 + x)/x → 1.', 'For x → ∞, only the highest powers count: divide by the highest one.', 'Continuous at a: the limit from the left, the limit from the right and f(a) are equal.', 'Differentiable at a: the slopes from the left and from the right are equal, and the function is continuous.'],
    Advanced: ['(1 + 1/x)ˣ → e for x → ∞. In general (1 + a/x)ˣ → eᵃ.', 'Differentiable means continuous, but not the other way round. |x| has a corner at 0.', 'For x → ∞: ln x grows more slowly than any power, and eˣ faster than any power.', 'Intermediate value theorem: a continuous function that is negative at a and positive at b has a zero in between.', 'Forms such as 0 × ∞ or 1^∞ must first be turned into a fraction. For powers, take the logarithm.'],
  },
  rule: { text: 'sin(kx) / x → k  for x → 0', reason: ['For small angles, sin u is almost u, so sin u / u → 1.', 'Write sin(kx) / x = k × sin(kx) / (kx).', 'With u = kx, the fraction goes to 1.', 'So the whole goes to k × 1 = k.'], terms: [['x → a', 'x comes near to a'], ['limit', 'where the values are going'], ['continuous', 'no jump and no hole'], ['differentiable', 'one clear slope']] },
  examples: [
    { q: 'What is the limit of (3x² + 5) / (2x² - x) for x → ∞?', steps: ['Divide above and below by x².', '(3 + 5/x²) / (2 - 1/x).', '5/x² and 1/x go to 0.'], answer: '3/2 = 1.5' },
    { q: 'For which k is f continuous? f(x) = x² + k for x < 1, and f(x) = 3x + 2 for x ≥ 1.', steps: ['From the left: 1 + k.', 'From the right, and at 1 itself: 5.', '1 + k = 5.'], answer: 'k = 4' },
  ],
  mistakes: [['Using L\'Hôpital when it is not 0/0 or ∞/∞.', 'Put the value in first and look.'], ['Using the rule for fractions in L\'Hôpital.', 'Above and below are derived separately.'], ['Saying that 0/0 is 0 or 1.', 'It can become anything.'], ['Thinking that continuous means differentiable.', 'A corner is continuous too.']],
  exam: ['Always put the value in first. Often the answer is there at once.', 'If you are unsure, try x = 0.01 with the calculator.', 'For functions in pieces, look only at the places where the pieces meet.'],
  quick: ['0/0: make it simpler, or L\'Hôpital.', 'sin x / x → 1. (1 - cos x)/x² → 1/2.', 'x → ∞: the highest powers decide.', 'Continuous: left = right = value.', 'Differentiable → continuous.'],
  cards: [['sin x / x for x → 0?', '1.'], ['(1 + 1/x)ˣ for x → ∞?', 'e.'], ['When may L\'Hôpital be used?', 'For 0/0 or ∞/∞.'], ['Is |x| differentiable at 0?', 'No, it has a corner.'], ['Is a differentiable function continuous?', 'Yes, always.']],
  sources: EM_SOURCES,
  practice: [
    num('limits-1', 1, 1, 'What is the limit of (x² - 9) / (x - 3) for x → 3?', '', 6, ['(x - 3)(x + 3) / (x - 3) = x + 3 → 6.'], 'Giving 0 because of the zero above.', ['Putting 3 in gives 0/0.', 'Write x² - 9 as a product.', '(x - 3)(x + 3).', 'Cancel, and put 3 in.']),
    num('limits-2', 1, 1, 'What is the limit of sin(4x) / x for x → 0?', '', 4, ['4 × sin(4x)/(4x) → 4 × 1.'], 'Giving 1.', ['sin u / u goes to 1.', 'Here u = 4x.', 'So 4x should stand below.', 'Multiply above and below by 4.']),
    num('limits-3', 1, 2, 'What is the limit of (5x² - 3x) / (2x² + 7) for x → ∞?', '', 2.5, ['Only the highest powers count: 5/2.'], 'Giving ∞, because both parts grow.', ['Which powers are the highest?', 'x² above and below.', 'Divide everything by x².', 'What is left when 3/x and 7/x² are gone?']),
    num('limits-4', 2, 2, 'For which k is f continuous? f(x) = 2x + k for x < 3, and f(x) = x² for x ≥ 3.', '', 3, ['From the left: 6 + k. From the right: 9.'], 'Putting x = 0 in.', ['Where do the pieces meet?', 'At x = 3.', 'What does the left piece give there? 6 + k.', 'And the right one? 9.']),
    num('limits-5', 2, 3, 'What is the limit of (1 - cos x) / x² for x → 0?', '', 0.5, ['0/0. Derivatives: sin x / (2x). This goes to 1/2.'], 'Giving 0 or 1.', ['Put 0 in: 0/0.', 'Take the derivative above and below.', 'sin x / (2x).', 'sin x / x goes to 1.']),
    many('limits-6', 2, 2, 'What is true for f(x) = |x| at x = 0?', '', ['f is continuous there', 'f is differentiable there', 'The slope from the left is -1', 'The slope from the right is 1'], 'ACD', ['There is no jump, but a corner. The two slopes are different, so there is no derivative.'], 'Thinking that continuous is enough for a derivative.', ['Three of them are true.', 'Draw the function. It looks like a V.', 'Do you lift the pen at 0? No.', 'Is there one clear slope at the corner?'], ['True.', 'The slopes differ.', 'True.', 'True.']),
  ],
  test: [
    num('limits-t1', 1, 2, 'What is the limit of (e^(2x) - 1) / x for x → 0?', '', 2, ['0/0. Derivatives: 2 e^(2x) / 1 → 2.'], 'Giving 1 and forgetting the inner factor.'),
    num('limits-t2', 1, 2, 'What is the limit of (x³ - 1) / (x - 1) for x → 1?', '', 3, ['x² + x + 1 → 3, or 3x² / 1 → 3.'], 'Giving 0.'),
    one('limits-t3', 1, 2, 'What is the limit of (1 + 1/x)ˣ for x → ∞?', '', ['1', 'e', '∞', '0'], 'B', ['The number inside goes to 1, but the power grows. Together they go to e, about 2.718.'], 'Looking only at the inside and giving 1.'),
    one('limits-t4', 1, 1, 'Which statement is always true?', '', ['Continuous → differentiable', 'Differentiable → continuous', 'A function with a limit at a has the value f(a) equal to it', 'Every function has a limit everywhere'], 'B', ['If there is a clear slope, there can be no jump.'], 'Exchanging the direction.'),
  ],
};
