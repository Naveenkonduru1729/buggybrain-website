import { EM_SOURCES, many, num, one } from './make';
import type { Lesson } from './types';
export const MATRICES: Lesson = {
  slug: 'matrices', title: 'Matrices and determinants', short: 'Matrices', names: ['Tables you can calculate with', 'One number that tells a lot'], subject: 'Linear algebra, calculus and probability', minutes: 50, level: 'The first lesson of the maths part', checked: false,
  goals: ['Multiply matrices and know when it is possible.', 'Work out determinants of size 2 and 3.', 'Find the rank of a matrix.'], before: 'Adding and multiplying.',
  wonder: { ask: 'For numbers, 3 × 5 = 5 × 3. Is A × B = B × A also true for matrices?', o: ['Yes, always', 'No, usually not'], a: 1, reply: 'Usually not. A matrix is like an action, such as "turn left" or "step forward". Turn and then step, or step and then turn: you end up in different places.' },
  need: 'Many problems have dozens of numbers that belong together. A matrix lets you treat them as one thing.', used: 'Pictures, search engines, games and machine learning. GATE asks for determinants and ranks almost every year.',
  likeness: 'A matrix is a machine: a list of numbers goes in, another list comes out. Multiplying two matrices means placing one machine behind the other.',
  explain: {
    Beginner: ['A matrix is a table of numbers with rows and columns. 2 × 3 means 2 rows and 3 columns.', 'To multiply: row times column. Multiply the numbers in pairs, and add.', 'The determinant of the square table a b / c d is a × d - b × c.'],
    Standard: ['A of size m × n times B of size n × p gives m × p. The two inner numbers must be equal.', 'Determinant of size 3: go along the first row. Multiply each number by the determinant that is left when you cross out its row and column. The signs are +, -, +.', 'det(AB) = det A × det B. det(Aᵀ) = det A. For size n: det(kA) = kⁿ × det A.', 'A has an inverse exactly if det A is not 0.', 'Rank: the number of rows that are really independent. Make zeros by row steps, and count the rows that are not all zero.'],
    Advanced: ['Row steps and the determinant: swapping two rows changes the sign. Multiplying a row by k multiplies it by k. Adding a multiple of one row to another changes nothing.', 'For a triangular matrix, the determinant is the product of the diagonal.', '(AB)⁻¹ = B⁻¹A⁻¹ and (AB)ᵀ = BᵀAᵀ. The order turns round.', 'The rank is at most the smaller of the number of rows and columns. Rank of rows = rank of columns.', 'The determinant tells by how much areas or volumes grow.'],
  },
  rule: { text: 'det(kA) = kⁿ × det A', reason: ['A has n rows. kA means that every row is multiplied by k.', 'Each time one row is multiplied by k, the determinant is multiplied by k.', 'This happens n times.', 'So the determinant is multiplied by k × k × ... = kⁿ.'], terms: [['det', 'the determinant'], ['rank', 'the number of independent rows'], ['Aᵀ', 'rows and columns exchanged'], ['A⁻¹', 'the inverse: undoes A']] },
  examples: [
    { q: 'Work out this determinant.', code: '2 0 1\n1 3 2\n0 1 4', steps: ['2 × (3 × 4 - 2 × 1) = 2 × 10 = 20.', '- 0 × (1 × 4 - 2 × 0) = 0.', '+ 1 × (1 × 1 - 3 × 0) = 1.', '20 + 1 = 21.'], answer: '21' },
    { q: 'What is the rank?', code: '1 2 3\n2 4 6\n1 0 1', steps: ['Row 2 is twice row 1. Subtract: it becomes 0 0 0.', 'Row 3 minus row 1: 0 -2 -2.', 'Two rows are not zero.'], answer: '2' },
  ],
  mistakes: [['Forgetting the minus in the middle of a determinant.', 'The signs are +, -, +.'], ['Writing det(2A) = 2 det A.', 'For size 3 it is 8 det A.'], ['Exchanging the order in a product.', 'AB and BA are different.'], ['Writing (AB)⁻¹ = A⁻¹B⁻¹.', 'It is B⁻¹A⁻¹. Shoes off first, then socks.']],
  exam: ['Choose the row or column with the most zeros.', 'Look first whether one row is a multiple or a sum of others. Then the determinant is 0.', 'Check sizes before you multiply.'],
  quick: ['(m × n)(n × p) = m × p.', 'ad - bc.', 'det(AB) = det A × det B.', 'det(kA) = kⁿ det A.', 'det = 0: no inverse, rank less than n.'],
  cards: [['When can A × B be worked out?', 'If A has as many columns as B has rows.'], ['Determinant of a triangular matrix?', 'The product of the diagonal.'], ['When does a matrix have an inverse?', 'When its determinant is not 0.'], ['What does swapping two rows do to the determinant?', 'It changes the sign.'], ['(AB)ᵀ = ?', 'BᵀAᵀ.']],
  sources: EM_SOURCES,
  practice: [
    num('matrices-1', 1, 1, 'What is the determinant?', '4 7\n2 6', 10, ['4 × 6 - 7 × 2 = 24 - 14 = 10.'], 'Adding instead of subtracting and giving 38.', ['Multiply the main diagonal.', '4 × 6 = 24.', 'Multiply the other diagonal.', '7 × 2 = 14. Subtract.']),
    num('matrices-2', 2, 2, 'What is the determinant?', '1 2 0\n3 1 4\n2 0 5', -9, ['1 × (1 × 5 - 4 × 0) = 5.', '- 2 × (3 × 5 - 4 × 2) = -2 × 7 = -14.', '5 - 14 = -9.'], 'Forgetting the minus in the middle and giving 19.', ['Go along the first row.', 'The first part is 1 × 5.', 'The second part gets a minus.', '3 × 5 - 4 × 2 = 7.']),
    num('matrices-3', 1, 2, 'A has 3 rows and 3 columns, and det A = 5. What is det(2A)?', '', 40, ['2³ × 5 = 40.'], 'Giving 10.', ['How many rows are multiplied by 2?', '3.', 'Each one doubles the determinant.', '5 × 2 × 2 × 2.']),
    num('matrices-4', 2, 2, 'What is the rank?', '1 2 1\n2 4 2\n3 6 3', 1, ['Rows 2 and 3 are multiples of row 1. Only one is independent.'], 'Giving 3, because there are 3 rows.', ['Compare row 2 with row 1.', 'It is twice row 1.', 'And row 3?', 'How many rows are left if you subtract the multiples?']),
    one('matrices-5', 1, 1, 'A is a 2 × 3 matrix, and B is a 3 × 4 matrix. What size has AB?', '', ['3 × 3', '2 × 4', '4 × 2', 'It is not possible'], 'B', ['The inner numbers are both 3. The outer ones stay: 2 × 4.'], 'Keeping the inner numbers.', ['Write the sizes side by side: 2 × 3 and 3 × 4.', 'Do the inner numbers fit?', 'Yes, 3 and 3.', 'They disappear. What is left?'], ['These are the inner numbers.', 'Right.', 'The order is wrong.', '3 and 3 fit.']),
    many('matrices-6', 2, 3, 'A and B are square matrices of the same size, and both have an inverse. Which statements are always true?', '', ['(AB)⁻¹ = B⁻¹A⁻¹', 'det(AB) = det A × det B', 'AB = BA', '(AB)ᵀ = BᵀAᵀ'], 'ABD', ['C is false for most pairs.', 'In A and D the order turns round.'], 'Accepting C, which holds for numbers.', ['Three of them are true.', 'Think of socks and shoes for A.', 'Which one would say that the order never matters?', 'This one is wrong.'], ['True.', 'True.', 'Usually wrong.', 'True.']),
  ],
  test: [
    num('matrices-t1', 1, 1, 'det A = 4. What is det(A⁻¹)?', '', 0.25, ['det A × det(A⁻¹) = 1. So it is 1/4.'], 'Giving -4.'),
    num('matrices-t2', 1, 1, 'What is the determinant?', '2 5 7\n0 3 1\n0 0 4', 24, ['The matrix is triangular: 2 × 3 × 4.'], 'Working out everything by hand, which costs time.'),
    one('matrices-t3', 1, 2, 'Two rows of a square matrix are swapped. What happens to the determinant?', '', ['Nothing', 'It changes its sign', 'It becomes 0', 'It doubles'], 'B', ['Try it with a b / c d: ad - bc becomes cb - da.'], 'Mixing it up with adding a row to another, which changes nothing.'),
    num('matrices-t4', 1, 2, 'What is the largest rank that a matrix with 4 rows and 6 columns can have?', '', 4, ['The rank is at most the smaller number.'], 'Giving 6.'),
  ],
};
