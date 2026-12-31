import { EM_SOURCES, many, num, one } from './make';
import type { Lesson } from './types';
export const AVERAGES: Lesson = {
  slug: 'averages', title: 'Mean, median and deviation', short: 'Mean and deviation', names: ['The middle, in three ways', 'How far things are spread'], subject: 'Linear algebra, calculus and probability', minutes: 40, level: 'The last lesson of the maths part', checked: false,
  goals: ['Find mean, median and mode.', 'Work out variance and standard deviation.', 'Say how they change when the data changes.'], before: 'Adding, dividing and roots.',
  wonder: { ask: 'Nine people in a room earn 20,000 each. Then a film star with 10 million comes in. What describes the people in the room better: mean or median?', o: ['The mean', 'The median'], a: 1, reply: 'The median. It is still 20,000. The mean jumps to more than a million, although nobody but the star earns so much. One single value can pull the mean anywhere.' },
  need: 'Nobody can look at a thousand numbers. We want two or three that say most: where is the middle, and how far do they spread?', used: 'Marks, prices, medicine, every news report. GATE asks for such numbers, often in one of the first questions.',
  likeness: 'The mean is the point at which a ruler with weights on it is in balance. The median is the person in the middle of a row sorted by height.',
  explain: {
    Beginner: ['Mean: add all and divide by how many there are.', 'Median: sort the numbers and take the one in the middle. With an even number of them, take the mean of the two in the middle.', 'Mode: the number that appears most often.'],
    Standard: ['Variance: take the distance of each number from the mean, square it, and take the mean of these squares.', 'Short way: mean of the squares - square of the mean.', 'Standard deviation: the root of the variance. It has the same unit as the numbers.', 'Add k to all numbers: the mean grows by k, and the deviation stays. Multiply all by k: both are multiplied by k (the deviation by |k|), the variance by k².'],
    Advanced: ['If the numbers are only a sample of something larger, the variance is often divided by n - 1 instead of n. Read the question.', 'Joining groups: add the sums, not the means. (n₁m₁ + n₂m₂) / (n₁ + n₂).', 'With a long tail to the right, usually mode < median < mean.', 'The mean makes the sum of the squared distances smallest, the median the sum of the distances.'],
  },
  rule: { text: 'variance = mean of the squares - (mean)²', reason: ['The variance is the mean of (x - m)², where m is the mean.', '(x - m)² = x² - 2mx + m².', 'Take the mean of each part: mean of x² - 2m × m + m².', 'This is mean of x² - m².'], terms: [['mean', 'sum / how many'], ['median', 'the one in the middle'], ['mode', 'the most frequent one'], ['σ', 'standard deviation']] },
  examples: [
    { q: 'Find mean, median and variance of 1, 3, 5, 7.', steps: ['Mean: 16 / 4 = 4.', 'Median: (3 + 5) / 2 = 4.', 'Squares of the distances: 9, 1, 1, 9. Their mean: 20 / 4 = 5.'], answer: '4, 4 and 5' },
    { q: '20 students have the mean 60, and 30 others the mean 70. What is the mean of all?', steps: ['Sums: 20 × 60 = 1200 and 30 × 70 = 2100.', '3300 / 50 = 66.'], answer: '66, nearer to the larger group' },
  ],
  mistakes: [['Taking the middle without sorting.', 'Sort first.'], ['Taking the mean of two means.', 'Weigh them by the size of the groups.'], ['Forgetting the root for the standard deviation.', 'Variance is σ².'], ['Thinking that adding 5 to all changes the deviation.', 'The distances stay the same.']],
  exam: ['Think in sums: sum = mean × number.', 'Move all numbers near to 0 first. The variance does not change.', 'Check whether n or n - 1 is meant.'],
  quick: ['Mean = sum / n.', 'Median: sort, middle.', 'Variance: mean of squares - square of mean.', 'Add k: σ stays. Times k: σ × |k|.', 'One extreme value moves the mean, not the median.'],
  cards: [['Median of an even number of values?', 'The mean of the two in the middle.'], ['What does adding 10 to all values do to σ?', 'Nothing.'], ['Variance in the short way?', 'Mean of the squares minus square of the mean.'], ['Which is more robust, mean or median?', 'The median.'], ['Sum of 10 numbers with the mean 12?', '120.']],
  sources: EM_SOURCES,
  practice: [
    num('averages-1', 1, 1, 'What is the mean of 4, 8, 6, 5 and 7?', '', 6, ['30 / 5 = 6.'], 'Giving the middle one without sorting, which is 6 here by chance.', ['Add all numbers.', '30.', 'How many are there?', '5.']),
    num('averages-2', 1, 1, 'What is the median of 3, 9, 1, 7, 5 and 11?', '', 6, ['Sorted: 1, 3, 5, 7, 9, 11. (5 + 7) / 2.'], 'Taking 1 and 7 from the unsorted row.', ['Sort the numbers.', '1, 3, 5, 7, 9, 11.', 'There are 6. Which two are in the middle?', '5 and 7.']),
    num('averages-3', 2, 2, 'What is the variance of 2, 4, 6, 8 and 10? Divide by the number of values.', '', 8, ['Mean 6. Squares of the distances: 16, 4, 0, 4, 16. 40 / 5.'], 'Dividing by 4 and giving 10.', ['What is the mean?', '6.', 'Square the distances from 6, and add them.', '40. Divide by 5.']),
    num('averages-4', 1, 2, 'The mean of 10 numbers is 12. The number 30 is taken out. What is the mean of the other 9?', '', 10, ['Sum 120. 120 - 30 = 90. 90 / 9.'], 'Subtracting 3 and giving 9.', ['What is the sum of all 10?', '120.', 'And without the 30?', '90. Divide by 9.']),
    one('averages-5', 1, 1, 'A teacher adds 5 marks to every result. What happens to the standard deviation?', '', ['It grows by 5', 'It stays the same', 'It is multiplied by 5', 'It grows by 25'], 'B', ['All distances from the mean stay the same.'], 'Treating it like the mean.', ['What happens to the mean?', 'It grows by 5.', 'And to each single result?', 'Also 5. So what about the distance between them?'], ['This is what the mean does.', 'Right.', 'Nothing was multiplied.', 'Nothing was multiplied.']),
    many('averages-6', 2, 2, 'In the numbers 1, 2, 3, 4, 5, the 5 is replaced by 100. What changes?', '', ['The mean', 'The median', 'The standard deviation', 'The smallest value'], 'AC', ['The middle one is still 3, and the smallest is still 1.', 'The mean jumps from 3 to 22, and the spread grows.'], 'Adding the median.', ['Two of them change.', 'Sort the new numbers: 1, 2, 3, 4, 100.', 'Which one is in the middle?', 'Still 3.'], ['It jumps to 22.', 'It is still 3.', 'It grows a lot.', 'It is still 1.']),
  ],
  test: [
    num('averages-t1', 1, 1, 'What is the mode of 2, 3, 3, 5, 7, 3, 5?', '', 3, ['3 appears three times.'], 'Giving the median, which is also 3 here.'),
    num('averages-t2', 1, 2, 'A class of 30 has the mean 50, and a class of 20 has the mean 60. What is the mean of both together?', '', 54, ['1500 + 1200 = 2700. 2700 / 50.'], 'Giving 55.'),
    num('averages-t3', 1, 2, 'The standard deviation of some numbers is 4. Each number is multiplied by 3. What is the new standard deviation?', '', 12, ['All distances are three times as long.'], 'Giving 36, the factor of the variance.'),
    num('averages-t4', 1, 2, 'The mean of some numbers is 5, and the mean of their squares is 29. What is the variance?', '', 4, ['29 - 5² = 4.'], 'Giving 24.'),
  ],
};
