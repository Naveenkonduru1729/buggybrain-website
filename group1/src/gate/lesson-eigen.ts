import { EM_SOURCES, many, num, one } from './make';
import type { Lesson } from './types';
export const EIGEN: Lesson = {
  slug: 'eigen', title: 'Eigenvalues', short: 'Eigenvalues', names: ['Directions that stay', 'Trace and determinant as a short cut'], subject: 'Linear algebra, calculus and probability', minutes: 50, level: 'Follows Linear systems', checked: false,
  goals: ['Find the eigenvalues of a 2 × 2 matrix.', 'Find an eigenvector.', 'Use trace and determinant as a check.'], before: 'Determinants, and quadratic equations.',
  wonder: { ask: 'You stretch a rubber sheet to twice its width. Most arrows drawn on it change their direction. Do some keep it?', o: ['No, none', 'Yes, some do'], a: 1, reply: 'Yes. Arrows that point exactly sideways only get longer, twice as long. Arrows that point straight up stay as they are. These are eigenvectors, and 2 and 1 are their eigenvalues.' },
  need: 'If you apply a matrix a hundred times, it is hard to follow. Along its own directions it is easy: just multiply by a number each time.', used: 'Search engines, vibrations of bridges, face recognition. GATE asks for eigenvalues almost every year.',
  likeness: 'A spinning globe moves every point, but the axis stays where it is.',
  explain: {
    Beginner: ['A x = λ x means: the matrix A only makes x longer or shorter. x is an eigenvector (not 0), and λ (lambda) its eigenvalue.', 'To find λ, solve det(A - λI) = 0. Subtract λ on the diagonal and take the determinant.', 'For 2 × 2 this is a quadratic equation, so there are at most two eigenvalues.'],
    Standard: ['For 2 × 2: λ² - (trace) λ + det = 0. The trace is the sum of the diagonal.', 'For every size: sum of the eigenvalues = trace. Product of the eigenvalues = determinant. Count repeated ones as often as they appear.', 'For a triangular matrix the eigenvalues stand on the diagonal.', 'The eigenvector: put λ in, and solve (A - λI) x = 0. Any multiple of it is one too.'],
    Advanced: ['If A has the eigenvalue λ, then A² has λ², A⁻¹ has 1/λ, and A + kI has λ + k. The eigenvectors stay.', '0 is an eigenvalue exactly if det A = 0.', 'A symmetric matrix with real numbers has only real eigenvalues, and eigenvectors of different eigenvalues are at right angles.', 'Cayley-Hamilton: a matrix fulfils its own equation: A² - (trace) A + det × I = 0.', 'A and Aᵀ have the same eigenvalues, but usually different eigenvectors.'],
  },
  rule: { text: 'λ² - trace × λ + det = 0', reason: ['A x = λ x means (A - λI) x = 0, with x not 0.', 'Such a system has a solution other than 0 only if det(A - λI) = 0.', 'For a b / c d this is (a - λ)(d - λ) - bc = 0.', 'Multiply out: λ² - (a + d) λ + (ad - bc) = 0. These are trace and determinant.'], terms: [['λ', 'the eigenvalue'], ['trace', 'the sum of the diagonal'], ['I', '1s on the diagonal, else 0'], ['symmetric', 'A = Aᵀ']] },
  examples: [
    { q: 'Find the eigenvalues.', code: '4 1\n2 3', steps: ['Trace 7, determinant 12 - 2 = 10.', 'λ² - 7λ + 10 = 0.', '(λ - 5)(λ - 2) = 0.'], answer: '5 and 2' },
    { q: 'Find an eigenvector of this matrix for λ = 5.', code: '4 1\n2 3', steps: ['A - 5I has the rows -1 1 and 2 -2.', '-x + y = 0, so y = x.'], answer: '(1, 1). Check: A (1, 1) = (5, 5) = 5 × (1, 1)' },
  ],
  mistakes: [['Subtracting λ from every number.', 'Only on the diagonal.'], ['Calling 0 an eigenvector.', 'The zero vector does not count. But 0 can be an eigenvalue.'], ['Reading the eigenvalues from the diagonal of any matrix.', 'This works only for triangular ones.'], ['Adding the eigenvalues of A and B to get those of A + B.', 'In general this is wrong.']],
  exam: ['Use trace and determinant, and guess two numbers with this sum and product.', 'Check a given eigenvector by simply multiplying.', 'If one eigenvalue is known, the trace gives the other.'],
  quick: ['det(A - λI) = 0.', 'Sum = trace, product = det.', 'Triangular: the diagonal.', 'A²: λ². A⁻¹: 1/λ. A + kI: λ + k.', 'Symmetric: all real.'],
  cards: [['Sum of all eigenvalues?', 'The trace.'], ['Product of all eigenvalues?', 'The determinant.'], ['A has the eigenvalue 3. What has A²?', '9.'], ['When is 0 an eigenvalue?', 'When det A = 0.'], ['What is special about symmetric matrices?', 'Their eigenvalues are real.']],
  sources: EM_SOURCES,
  practice: [
    num('eigen-1', 1, 1, 'A 2 × 2 matrix has the trace 7, and one eigenvalue is 3. What is the other one?', '', 4, ['The sum is the trace: 7 - 3 = 4.'], 'Dividing instead of subtracting.', ['What is the sum of the eigenvalues?', 'The trace, 7.', 'One of them is 3.', 'What is missing?']),
    num('eigen-2', 2, 2, 'What is the larger eigenvalue?', '5 4\n1 2', 6, ['Trace 7, determinant 10 - 4 = 6.', 'λ² - 7λ + 6 = 0: 6 and 1.'], 'Reading 5 from the diagonal.', ['Find the trace and the determinant.', '7 and 6.', 'Which two numbers have the sum 7 and the product 6?', '6 and 1.']),
    one('eigen-3', 2, 2, 'Which vector is an eigenvector of this matrix for the eigenvalue 2?', '4 1\n2 3', ['(1, 1)', '(1, -2)', '(2, 1)', '(1, 0)'], 'B', ['4 × 1 + 1 × (-2) = 2 and 2 × 1 + 3 × (-2) = -4.', '(2, -4) = 2 × (1, -2).'], 'Choosing (1, 1), which belongs to the eigenvalue 5.', ['Multiply the matrix by each vector.', 'The result must be twice the vector.', '(1, 1) gives (5, 5). That is 5 times.', 'Try (1, -2).'], ['It belongs to 5.', 'Right.', 'It gives (9, 7).', 'It gives (4, 2).']),
    num('eigen-4', 2, 2, 'A is a 2 × 2 matrix with the eigenvalues 2 and 3. What is the trace of A²?', '', 13, ['A² has the eigenvalues 4 and 9. Their sum is 13.'], 'Squaring the trace of A and giving 25.', ['Which eigenvalues has A²?', 'The squares.', '4 and 9.', 'The trace is their sum.']),
    many('eigen-5', 1, 1, 'Which numbers are eigenvalues of this matrix?', '2 5\n0 3', ['2', '3', '5', '0'], 'AB', ['The matrix is triangular. The eigenvalues stand on the diagonal.'], 'Adding the 5.', ['What is below the diagonal?', 'A zero. So the matrix is triangular.', 'Where are the eigenvalues then?', 'On the diagonal.'], ['Yes.', 'Yes.', 'It is not on the diagonal.', 'The determinant is 6, not 0.']),
    num('eigen-6', 2, 4, 'For this matrix, A² = 7A + kI. What is k?', '4 1\n2 3', -10, ['Cayley-Hamilton: A² - 7A + 10I = 0.', 'So A² = 7A - 10I.'], 'Giving +10 with the wrong sign.', ['A matrix fulfils its own equation.', 'What is it for this matrix?', 'λ² - 7λ + 10 = 0.', 'Put A in place of λ, and bring everything but A² to the right.']),
  ],
  test: [
    num('eigen-t1', 1, 2, 'A 3 × 3 matrix has the determinant 12. Two of its eigenvalues are 1 and 2. What is the third one?', '', 6, ['1 × 2 × x = 12.'], 'Subtracting and giving 9.'),
    one('eigen-t2', 1, 1, 'A has the eigenvalue 0. What follows?', '', ['A is the zero matrix', 'det A = 0', 'A has an inverse', 'The trace of A is 0'], 'B', ['The determinant is the product of all eigenvalues.'], 'Thinking that all entries must be 0.'),
    num('eigen-t3', 1, 2, 'A has the eigenvalues 2 and 5. What is the smaller eigenvalue of A + 3I?', '', 5, ['Each eigenvalue grows by 3: 5 and 8.'], 'Giving 2.'),
    one('eigen-t4', 1, 2, 'What is always true for a symmetric matrix with real entries?', '', ['All eigenvalues are real', 'All eigenvalues are positive', 'All eigenvalues are different', 'The determinant is 1'], 'A', ['They can be negative, zero or equal, but never complex.'], 'Thinking that symmetric means positive.'),
  ],
};
