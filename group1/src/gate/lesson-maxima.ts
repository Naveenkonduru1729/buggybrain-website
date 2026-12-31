import { EM_SOURCES, num, one } from './make';
import type { Lesson } from './types';
export const MAXIMA: Lesson = {
  slug: 'maxima', title: 'Maxima, minima and the mean value theorem', short: 'Maxima and minima', names: ['Where the slope is zero', 'The average speed was reached'], subject: 'Linear algebra, calculus and probability', minutes: 50, level: 'Follows Limits', checked: false,
  goals: ['Find local maxima and minima.', 'Find the largest value on an interval.', 'Use the mean value theorem.'], before: 'Derivatives of powers.',
  wonder: { ask: 'You drive 100 km in exactly one hour. Was there a moment at which your speed was exactly 100 km/h?', o: ['Not necessarily', 'Yes, for sure'], a: 1, reply: 'Yes, for sure. If you had always been slower, you would have needed longer. If you had always been faster, less time. So at some moment it was exactly 100. This is the mean value theorem.' },
  need: 'We always look for the best: least cost, most profit, shortest time. At the best point, small changes bring nothing more. There the slope is 0.', used: 'Machine learning is one long search for a minimum. GATE asks for the largest or smallest value of a function very often.',
  likeness: 'On the top of a hill the ground is flat for a moment. At the bottom of a valley too.',
  explain: {
    Beginner: ['The derivative f\'(x) is the slope at x. For xⁿ it is n × xⁿ⁻¹.', 'Positive: the function goes up. Negative: it goes down.', 'At the top of a hill and at the bottom of a valley the slope is 0 (if there is no corner).'],
    Standard: ['1. Solve f\'(x) = 0. 2. Look at f\'\'(x) there: negative means local maximum, positive means local minimum. 0 decides nothing.', 'The largest value on an interval [a, b]: compare the values at all places with f\' = 0 (or without a derivative), and at the two ends.', 'Mean value theorem: f continuous on [a, b] and differentiable inside. Then there is a c between a and b with f\'(c) = (f(b) - f(a)) / (b - a).', 'Rolle: if f(a) = f(b), then somewhere in between f\'(c) = 0.'],
    Advanced: ['If f\'\' = 0, look at the sign of f\' on both sides. x³ goes on rising at 0: neither maximum nor minimum. x⁴ has a minimum there.', 'A point where the bend changes its direction is an inflection point: f\'\' changes its sign.', 'Taylor: f(x) ≈ f(a) + f\'(a)(x - a) + f\'\'(a)(x - a)²/2. That is why f\'\' decides.', 'For positive numbers: x + k/x is smallest at x = √k, with the value 2√k.'],
  },
  rule: { text: 'f\'(c) = 0 and f\'\'(c) < 0  →  local maximum', reason: ['f\'\' is the slope of the slope. f\'\' < 0 means that the slope is getting smaller.', 'At c the slope is 0. So just before it was positive, and just after it is negative.', 'The function goes up before c, and down after c.', 'So c is the top of a hill. With f\'\' > 0 all is the other way round.'], terms: [['f\'', 'the slope'], ['f\'\'', 'how the slope changes'], ['local', 'only compared with the neighbours'], ['[a, b]', 'from a to b, ends included']] },
  examples: [
    { q: 'What is the largest value of f(x) = x³ - 3x + 1 on [0, 3]?', steps: ['f\'(x) = 3x² - 3 = 0: x = 1 or x = -1. Only 1 is in the interval.', 'f(1) = -1. The ends: f(0) = 1 and f(3) = 27 - 9 + 1 = 19.', 'The largest is 19.'], answer: '19, at the end x = 3' },
    { q: 'f(x) = x² on [1, 5]. Which c does the mean value theorem give?', steps: ['(25 - 1) / (5 - 1) = 6.', '2c = 6.'], answer: 'c = 3' },
  ],
  mistakes: [['Forgetting the ends of the interval.', 'The largest value is often there.'], ['Giving the place instead of the value.', 'Read whether x or f(x) is asked.'], ['Thinking that f\' = 0 is always a maximum or minimum.', 'x³ at 0 is neither.'], ['Taking places outside the interval.', 'Cross them out first.']],
  exam: ['Make a small table: x and f(x) for all candidates.', 'For x² + bx + c the lowest point is at x = -b/2.', 'For word problems, write everything with one unknown.'],
  quick: ['f\' = 0: candidates.', 'f\'\' < 0 maximum, f\'\' > 0 minimum.', 'Interval: compare candidates and ends.', 'Mean value: some slope equals the average slope.', 'Rolle: same height, so somewhere flat.'],
  cards: [['What does f\'\'(c) > 0 with f\'(c) = 0 mean?', 'A local minimum.'], ['Where can the largest value on [a, b] be?', 'At f\' = 0, at a corner, or at an end.'], ['Derivative of x⁴?', '4x³.'], ['What does Rolle say?', 'Same value at both ends: somewhere the slope is 0.'], ['What is x³ at 0?', 'Neither maximum nor minimum.']],
  sources: EM_SOURCES,
  practice: [
    num('maxima-1', 1, 1, 'What is the smallest value of x² - 6x + 11?', '', 2, ['2x - 6 = 0, so x = 3.', '9 - 18 + 11 = 2.'], 'Giving 3, the place.', ['Take the derivative.', '2x - 6. Where is it 0?', 'At x = 3.', 'Put 3 into the function itself.']),
    num('maxima-2', 2, 2, 'What is the largest value of x³ - 12x + 5 on the interval [0, 4]?', '', 21, ['3x² - 12 = 0: x = 2 (−2 is outside). f(2) = -11.', 'Ends: f(0) = 5, f(4) = 64 - 48 + 5 = 21.'], 'Forgetting the end x = 4.', ['Where is the derivative 0?', 'At 2 and -2. Which one is in the interval?', 'Work out f(2).', 'Compare it with f(0) and f(4).']),
    one('maxima-3', 1, 1, 'f\'(c) = 0 and f\'\'(c) = -4. What is at c?', '', ['A local minimum', 'A local maximum', 'An inflection point', 'It cannot be said'], 'B', ['The slope is getting smaller: first up, then down.'], 'Taking negative for low.', ['What does f\'\' < 0 say about the slope?', 'It is getting smaller.', 'At c it is 0. What was it just before?', 'Positive. And just after? Negative.'], ['This would need f\'\' > 0.', 'Right.', 'There f\'\' would be 0.', 'f\'\' is not 0, so it can.']),
    num('maxima-4', 1, 2, 'f(x) = x² + x on [2, 6]. Which c does the mean value theorem give?', '', 4, ['(42 - 6) / 4 = 9.', '2c + 1 = 9, so c = 4.'], 'Giving 9, the slope.', ['Work out f(6) and f(2).', '42 and 6. What is the average slope?', '36 / 4 = 9.', 'Where is 2x + 1 equal to 9?']),
    num('maxima-5', 2, 2, 'What is the value of f(x) = x³ - 12x at its local maximum?', '', 16, ['3x² = 12: x = 2 or -2. f\'\' = 6x is negative at -2.', 'f(-2) = -8 + 24 = 16.'], 'Using x = 2, the local minimum.', ['Where is the slope 0?', 'At 2 and -2.', 'f\'\' = 6x. Where is it negative?', 'At -2. Put it in.']),
    num('maxima-6', 2, 3, 'A rectangle has the perimeter 20. What is its largest possible area?', '', 25, ['Sides x and 10 - x. Area 10x - x².', '10 - 2x = 0: x = 5. Area 25.'], 'Using 20 - x for the second side.', ['Two sides next to each other have the sum 10.', 'So the area is x(10 - x).', 'Where is its slope 0?', 'At x = 5.']),
  ],
  test: [
    num('maxima-t1', 1, 2, 'What is the derivative of x × eˣ at x = 0?', '', 1, ['Product rule: eˣ + x eˣ = 1 + 0.'], 'Giving 0.'),
    one('maxima-t2', 1, 2, 'What does f(x) = x³ have at x = 0?', '', ['A local maximum', 'A local minimum', 'Neither of the two', 'A corner'], 'C', ['The slope is 0 there, but the function rises before and after.'], 'Seeing f\' = 0 and stopping.'),
    num('maxima-t3', 2, 3, 'What is the smallest value of x + 9/x for x > 0?', '', 6, ['1 - 9/x² = 0: x = 3. Value 3 + 3 = 6.'], 'Giving 3, the place.'),
    num('maxima-t4', 1, 2, 'f(x) = x² - 4x has the same value at 0 and at 4. Which c with f\'(c) = 0 does the theorem of Rolle give?', '', 2, ['2c - 4 = 0.'], 'Giving -4, the value at this place.'),
  ],
};
