import { GA_SOURCES, many, num } from './make';
import type { Lesson } from './types';
export const QUANTITIES: Lesson = {
  slug: 'quantities', title: 'Numbers: percent, ratio, work and speed', short: 'Numbers', names: ['Percent of what?', 'Work per day'], subject: 'General Aptitude', minutes: 50, level: 'School maths, used well', checked: false,
  goals: ['Work with percentages that follow each other.', 'Share an amount in a ratio.', 'Solve questions about work, speed and powers.'], before: 'Fractions.',
  wonder: { ask: 'A price goes up by 20%, and then down by 20%. Is it the old price again?', o: ['Yes', 'No, it is lower', 'No, it is higher'], a: 1, reply: '100 becomes 120. Then 20% of 120 is 24, and 96 is left. The second 20% is taken from a larger amount.' },
  need: 'Number questions in the aptitude part need only school maths. The difficulty is in reading them correctly.', used: 'Discounts, salaries, travel times, mixing. In GATE: short questions where you type a number.',
  likeness: 'A percentage is like the word "half": half of what? Always ask for the thing that is 100%.',
  explain: {
    Beginner: ['25% means 25 of 100, so 0.25. 25% of 80 is 0.25 × 80 = 20.', '20% more: multiply by 1.2. 20% less: multiply by 0.8.', 'Speed = distance / time. 120 km in 2 hours: 60 km/h.'],
    Standard: ['Changes that follow each other: multiply the factors. +20% and then -20%: 1.2 × 0.8 = 0.96.', 'Change in percent = (new - old) / old. The old value is the 100%.', 'Ratio 2 : 3 : 5 has 10 parts. Find one part first.', 'Work: someone who needs 6 days does 1/6 per day. Add what is done per day.', 'Average speed = whole distance / whole time. Never take the mean of the speeds without thinking.', '1 m/s = 3.6 km/h. So km/h to m/s: divide by 3.6.'],
    Advanced: ['Same distance there and back with speeds a and b: average 2ab / (a + b).', 'A train passes a platform when it has travelled its own length plus the length of the platform.', 'Last digit of a power: the last digits repeat. For 7: 7, 9, 3, 1. Take the exponent mod 4.', 'Logarithm: log₂ 8 = 3, because 2³ = 8. log(ab) = log a + log b. log(aⁿ) = n log a.', 'Mixing: follow the part that does not change. If you add water to salt water, the salt stays.'],
  },
  rule: { text: 'days together = 1 / (1/a + 1/b)', reason: ['The first person needs a days. So each day 1/a of the work gets done.', 'The second one does 1/b per day.', 'Together they do 1/a + 1/b per day.', 'The number of days is the whole work, 1, divided by the work per day.'], terms: [['1/a', 'work per day'], ['ratio', 'how amounts compare'], ['factor', '1.2 stands for 20% more'], ['log₂ x', '2 to which power gives x?']] },
  examples: [
    { q: 'A price of 800 rupees goes up by 25% and then down by 10%. What is it now?', steps: ['Factors: 1.25 and 0.9.', '800 × 1.25 = 1000.', '1000 × 0.9 = 900.'], answer: '900 rupees' },
    { q: 'A train is 150 m long and travels at 54 km/h. How long does it take to pass a platform of 150 m?', steps: ['54 / 3.6 = 15 m/s.', 'Distance: 150 + 150 = 300 m.', '300 / 15 = 20.'], answer: '20 seconds' },
  ],
  mistakes: [['Adding percentages that follow each other.', 'Multiply the factors.'], ['Dividing by the new value for a change in percent.', 'Divide by the old one.'], ['Taking the mean of two speeds.', 'Whole distance / whole time.'], ['Adding days: 6 days and 12 days make 18 days.', 'Together they are faster than each one alone.']],
  exam: ['Start with an easy number: take 100 for the price, or 60 km for the distance.', 'Write the unit next to each number.', 'Ask at the end: can this be true? Two workers cannot need longer than one.'],
  quick: ['+20%: × 1.2. -20%: × 0.8.', '(new - old) / old.', 'Work per day: add it.', 'Whole distance / whole time.', 'km/h / 3.6 = m/s.', 'log(ab) = log a + log b.'],
  cards: [['30% less. Which factor?', '0.7.'], ['A needs 4 days for a job. How much is done in one day?', '1/4.'], ['72 km/h in m/s?', '20.'], ['log₂ 32 = ?', '5.'], ['Change in percent = ?', '(new - old) / old.']],
  sources: GA_SOURCES,
  practice: [
    num('quantities-1', 1, 1, 'A phone costs 500 dollars. The price goes up by 20%, and later down by 20%. What does it cost now?', '', 480, ['500 × 1.2 = 600.', '600 × 0.8 = 480.'], 'Giving 500, as if both changes cancel.', ['Which factor stands for 20% more?', '1.2. So the price becomes 600.', '20% less is the factor 0.8.', '600 × 0.8.']),
    num('quantities-2', 1, 1, '600 rupees are shared in the ratio 2 : 3 : 5. How many rupees are in the largest share?', '', 300, ['2 + 3 + 5 = 10 parts. One part is 60.', '5 × 60 = 300.'], 'Giving 60, which is only one part.', ['How many parts are there?', '10.', 'How much is one part?', '60. The largest share has 5 parts.']),
    num('quantities-3', 1, 2, 'A needs 6 days for a job, and B needs 12 days. How many days do they need together?', '', 4, ['Per day: 1/6 + 1/12 = 3/12 = 1/4.', 'So 4 days.'], 'Giving 9, the mean.', ['How much does A do in one day?', '1/6. And B does 1/12.', 'Add: 2/12 + 1/12.', 'They do 1/4 of the job per day.']),
    num('quantities-4', 2, 2, 'A car goes from X to Y at 30 km/h, and comes back on the same road at 60 km/h. What is the average speed in km/h?', '', 40, ['Take 60 km for one way: 2 hours there, 1 hour back.', '120 km in 3 hours: 40 km/h.'], 'Giving 45, the mean of the two speeds.', ['Choose an easy distance, such as 60 km.', 'How long does it take there?', '2 hours. And back, 1 hour.', '120 km in 3 hours.']),
    num('quantities-5', 1, 2, 'log₂ x + log₂ 4 = 5. What is x?', '', 8, ['log₂ 4 = 2. So log₂ x = 3, and x = 2³ = 8.'], 'Giving 3 and stopping one step early.', ['What is log₂ 4?', '2, because 2² = 4.', 'So log₂ x = 3.', '2 to the power of 3.']),
    num('quantities-6', 2, 3, 'What is the last digit of 7²³?', '', 3, ['The last digits of the powers of 7 repeat: 7, 9, 3, 1.', '23 = 4 × 5 + 3. Take the third one: 3.'], 'Trying to work out the whole number.', ['Write the last digits of 7, 49, 343 and 2401.', '7, 9, 3, 1. Then it starts again.', 'What is 23 mod 4?', '3. So take the third digit in the list.']),
    many('quantities-7', 2, 3, 'A number gives the remainder 3 when divided by 5, and the remainder 1 when divided by 2. Which numbers are possible?', '', ['13', '18', '23', '33'], 'ACD', ['It ends in 3 or 8 because of the 5. It must be odd, so it ends in 3.'], 'Forgetting the second condition and accepting 18.', ['Which last digits give the remainder 3 when divided by 5?', '3 and 8.', 'The remainder 1 when divided by 2 means odd.', 'So which last digit is left?'], ['Right.', '18 is even.', 'Right.', 'Right.']),
  ],
  test: [
    num('quantities-t1', 1, 1, 'By how many percent is 50 larger than 40?', '', 25, ['(50 - 40) / 40 = 0.25.'], 'Dividing by 50 and giving 20.'),
    num('quantities-t2', 2, 3, '20 litres of salt water contain 10% salt. How many litres of water must be added so that it contains 8% salt? (Treat 10% as 2 litres of salt.)', '', 5, ['The salt stays: 2 litres.', '2 is 8% of 25. So 25 - 20 = 5 litres.'], 'Giving 25, the new total.'),
    num('quantities-t3', 1, 2, 'Which number comes next: 2, 6, 12, 20, 30, ... ?', '', 42, ['The steps are 4, 6, 8, 10. The next step is 12.'], 'Adding 10 again and giving 40.'),
    num('quantities-t4', 2, 2, 'A pipe fills a tank in 4 hours. Another pipe empties the full tank in 6 hours. The tank is empty, and both are open. After how many hours is it full?', '', 12, ['Per hour: 1/4 - 1/6 = 1/12.'], 'Adding both instead of subtracting.'),
  ],
};
