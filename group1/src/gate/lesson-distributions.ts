import { EM_SOURCES, num, one } from './make';
import type { Lesson } from './types';
export const DISTRIBUTIONS: Lesson = {
  slug: 'distributions', title: 'Distributions', short: 'Distributions', names: ['How chance spreads out', 'Five shapes to know'], subject: 'Linear algebra, calculus and probability', minutes: 60, level: 'Follows Probability', checked: false,
  goals: ['Work out expected value and variance.', 'Use the binomial and the Poisson distribution.', 'Use the uniform, exponential and normal distribution.'], before: 'Probability, and integrals.',
  wonder: { ask: 'You throw a fair coin 4 times. Is it more likely than not that you get exactly 2 heads?', o: ['Yes', 'No'], a: 1, reply: 'No. There are 16 equally likely rows, and only 6 of them have exactly 2 heads: 37.5%. It is the most likely number, but still less likely than all others together.' },
  need: 'Many different stories follow the same few patterns. If you recognise the pattern, the formula is ready.', used: 'Waiting times, faults, heights, network traffic. GATE asks for expected values and simple probabilities almost every year.',
  likeness: 'Clothes come in a few cuts. You need not design each shirt anew, you only choose the cut and the size.',
  explain: {
    Beginner: ['A random variable X is a number that depends on chance, such as the points of a die.', 'Expected value E(X): each value times its probability, all added. It is the average over very many tries.', 'For a die: (1 + 2 + 3 + 4 + 5 + 6) / 6 = 3.5.'],
    Standard: ['Variance: Var(X) = E(X²) - E(X)². It says how far the values spread. Its root is the standard deviation σ.', 'Binomial: n independent tries, each with the chance p. P(k hits) = C(n, k) pᵏ (1 - p)ⁿ⁻ᵏ. E = np, Var = np(1 - p).', 'Poisson: the number of rare events in some time, on average λ. P(k) = λᵏ e^(-λ) / k!. E = Var = λ.', 'Uniform on [a, b]: every place is equally likely. E = (a + b)/2, Var = (b - a)²/12.', 'Exponential with the rate λ: waiting time until the next event. E = 1/λ, P(X > t) = e^(-λt).', 'Normal: the bell. About 68% lie within 1σ of the mean, 95% within 2σ, 99.7% within 3σ.'],
    Advanced: ['For a density f, the probability is an area: P(a < X < b) = ∫ f from a to b. The whole area must be 1.', 'E(aX + b) = a E(X) + b. Var(aX + b) = a² Var(X).', 'E(X + Y) = E(X) + E(Y) always. Var(X + Y) = Var(X) + Var(Y) only if they are uncorrelated, for example independent.', 'The exponential distribution has no memory: having waited already changes nothing.', 'Many small independent influences together give almost a normal distribution (central limit theorem).'],
  },
  rule: { text: 'E = n × p for the binomial distribution', reason: ['Look at a single try. It gives 1 with the chance p, and 0 otherwise.', 'Its expected value is 1 × p + 0 × (1 - p) = p.', 'The number of hits is the sum of n such tries.', 'Expected values may always be added: n × p.'], terms: [['E(X)', 'the average in the long run'], ['Var(X)', 'how far the values spread'], ['σ', 'the root of the variance'], ['density', 'its area is the probability']] },
  examples: [
    { q: 'A coin is thrown 4 times. How likely are exactly 2 heads?', steps: ['C(4, 2) = 6 ways to place the 2 heads.', 'Each row has the probability 1/16.', '6/16.'], answer: '0.375' },
    { q: 'The density is f(x) = kx on [0, 2], and 0 elsewhere. What is k, and what is P(X < 1)?', steps: ['The whole area: k × 2²/2 = 2k = 1, so k = 0.5.', 'P(X < 1) = 0.5 × 1²/2 = 0.25.'], answer: 'k = 0.5 and 0.25' },
  ],
  mistakes: [['Forgetting the number of ways C(n, k).', 'The hits can stand at different places.'], ['Writing Var(3X) = 3 Var(X).', 'It is 9 Var(X).'], ['Mixing up rate and mean in the exponential distribution.', 'The mean is 1/λ.'], ['Mixing up variance and standard deviation.', 'σ is the root.']],
  exam: ['Find the pattern first: tries with yes or no, events in a time, waiting, equally likely.', 'Write down E and Var from memory before you begin.', 'For a density, use whole area = 1 to find k.'],
  quick: ['Binomial: np and np(1 - p).', 'Poisson: λ and λ.', 'Uniform: (a + b)/2 and (b - a)²/12.', 'Exponential: 1/λ and 1/λ².', 'Normal: 68, 95, 99.7.'],
  cards: [['Which distribution has mean = variance?', 'Poisson.'], ['Var(aX + b)?', 'a² Var(X).'], ['Mean of the exponential distribution with rate λ?', '1/λ.'], ['How many percent lie within 2σ (normal)?', 'About 95%.'], ['What must the whole area under a density be?', '1.']],
  sources: EM_SOURCES,
  practice: [
    num('distributions-1', 1, 1, 'A test has 20 questions. A student guesses, and each guess is right with the probability 0.25. How many right answers can be expected?', '', 5, ['20 × 0.25 = 5.'], 'Giving 4 from 1/0.25.', ['Which pattern is this?', 'n tries, yes or no: binomial.', 'The expected value is n × p.', '20 × 0.25.']),
    num('distributions-2', 1, 2, 'X is binomial with n = 20 and p = 0.3. What is the variance of X?', '', 4.2, ['20 × 0.3 × 0.7 = 4.2.'], 'Giving 6, the expected value.', ['Which formula gives the variance?', 'n × p × (1 - p).', '1 - p = 0.7.', '6 × 0.7.']),
    num('distributions-3', 2, 2, 'A fair coin is thrown 5 times. What is the probability of exactly 4 heads?', '', 0.15625, ['C(5, 4) = 5 ways, each 1/32.', '5/32 = 0.15625.'], 'Forgetting the 5 ways and giving 1/32.', ['In how many places can the one tail stand?', '5.', 'How likely is each single row?', '1/32.']),
    num('distributions-4', 1, 1, 'X is uniform on [2, 12]. What is P(X < 5)?', '', 0.3, ['The good part has the length 3, and the whole has 10.'], 'Giving 5/12.', ['How long is the whole interval?', '10.', 'How long is the part below 5?', 'From 2 to 5.']),
    one('distributions-5', 1, 1, 'For which distribution are expected value and variance always equal?', '', ['Binomial', 'Poisson', 'Uniform', 'Normal'], 'B', ['Both are λ.'], 'Choosing the binomial one. There the variance is smaller by the factor 1 - p.', ['Which distribution has only one parameter that is used for both?', 'It counts rare events.', 'Its parameter is λ.', 'E = Var = λ.'], ['np and np(1 - p) differ.', 'Right.', 'They depend on a and b in different ways.', 'Both can be chosen freely.']),
    num('distributions-6', 2, 3, 'Heights are normally distributed with the mean 160 cm and σ = 10 cm. Use 68% for the part within 1σ. What is the probability of being taller than 170 cm?', '', 0.16, ['32% are outside of 150 to 170. Half of them are above: 16%.'], 'Giving 0.32 for both sides together.', ['How far is 170 from the mean?', '1σ.', 'How many are outside of 1σ?', '32%, on both sides together.']),
  ],
  test: [
    num('distributions-t1', 1, 2, 'Var(X) = 2. What is Var(3X + 2)?', '', 18, ['9 × 2. The + 2 only moves everything.'], 'Giving 8 or 6.'),
    num('distributions-t2', 1, 2, 'X is uniform on [0, 12]. What is the variance of X?', '', 12, ['12² / 12 = 12.'], 'Giving 6, the expected value.'),
    one('distributions-t3', 1, 2, 'On average 3 calls come in an hour (Poisson). What is the probability that no call comes in an hour?', '', ['0', '1/3', 'e⁻³', '3e⁻³'], 'C', ['3⁰ e⁻³ / 0! = e⁻³.'], 'Giving 3e⁻³, the probability of exactly one call.'),
    num('distributions-t4', 2, 3, 'The density of X is f(x) = kx² on [0, 1], and 0 elsewhere. What is k?', '', 3, ['∫ kx² from 0 to 1 = k/3 = 1.'], 'Giving 1/3.'),
  ],
};
