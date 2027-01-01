import type { Easy } from './easy';
const r = String.raw;
export const EASY_DA: Record<string, Easy> = {
pybasics: {
  parts: [
    { h: 'How a Python program looks', p: ['Python is the language of the programs in the DA paper. You must be able to read short programs without a computer, line by line.', 'A program is a row of lines. No type is written: x = 5 gives the name x to the value 5. After a line that ends with a colon, the lines that belong to it stand further to the right. Python uses these spaces instead of the brackets { } of C.', '# begins a comment, which the computer ignores.'], code: r`total = 0
for i in [3, 5, 8]:
    if i > 4:
        total = total + i
print(total)          # 5 + 8`, lang: 'py', out: '13\n' },
    { h: 'Calculating', p: ['/ is the exact division and always gives a number with a point: 6 / 2 is 3.0. // divides and rounds down to a whole number. % gives the remainder, and ** is the power.', 'Rounding down matters for negative numbers. -7 / 2 is -3.5, and the whole number below it is -4. So -7 // 2 is -4. The remainder must satisfy a = (a // b) × b + a % b. So -7 % 2 is -7 - (-8) = 1.', 'In C the result would be -3 with the remainder -1. This difference is often asked.'], code: r`print(7 // 2, 7 % 2, 2 ** 3)
print(-7 // 2, -7 % 2)`, lang: 'py', out: '3 1 8\n-4 1\n' },
    { h: 'Lists and slices', p: ['A list holds values in order. The places are counted from 0, and -1 means the last one.', 'a[i:j] takes the places i, i + 1, up to j - 1. Place j is not included. So the slice has j - i items, if both places exist and i ≤ j. Without i it begins at the start, and without j it goes to the end. A third number gives the step: a[::-1] is the whole list backwards.', 'Strings work in the same way, but they cannot be changed.', 'range(a, b, s) gives a, a + s, and so on, and also stops before b.'], code: r`a = [10, 20, 30, 40, 50]
print(a[1:4], a[-1], a[::-1][:2])
print("datascience"[4:7], list(range(2, 10, 3)))`, lang: 'py', out: '[20, 30, 40] 50 [50, 40]\nsci [2, 5, 8]\n' },
    { h: 'Names are labels', p: ['A name does not contain a list. It refers to a list that lies somewhere in memory. b = a makes a second name for the same list. If the list is changed through b, a shows the change too.', 'To get a new list, write b = a[:] or a.copy(). But if the list contains other lists, these inner lists are still shared.', 'The same trap is in [[0] * 2] * 3. It contains the same inner list three times.'], pic: r`   a ----+
         +----> [1, 2, 3, 4]
   b ----+

   c ---------> [1, 2, 3]     c = a[:] before`, code: r`a = [1, 2, 3]
b = a
c = a[:]
b.append(4)
m = [[0] * 2] * 3
m[0][1] = 5
print(a, c, m)`, lang: 'py', out: '[1, 2, 3, 4] [1, 2, 3] [[0, 5], [0, 5], [0, 5]]\n' },
    { h: 'Dictionaries and sets', p: ['A dictionary stores pairs of key and value. d["ram"] looks up a value, and d["ram"] = 7 writes one. Each key exists only once, so a second write replaces the first. d.get(k, 0) gives 0 instead of an error if k is missing. This is useful for counting.', 'A set contains each value only once. Sets and dictionaries use hashing. So the test "x in s" takes O(1) on average, while in a list it must look at every item, O(n).'], code: r`d = {}
for letter in "banana":
    d[letter] = d.get(letter, 0) + 1
print(d, len(set("banana")))`, lang: 'py', out: "{'b': 1, 'a': 3, 'n': 2} 3\n" },
    { h: 'Tracing a program', p: ['Write a table with one column for each name, and go through the program line by line. Mark which names refer to the same list. At every range and slice, write down the last value that is really taken.', 'In a loop, continue jumps to the next round, and break leaves the loop.', 'x = 0 or 5 gives 5, because or returns the first value that counts as true. 0, "", an empty list and None count as false.'] },
  ],
  words: [['list', 'values in order, which can be changed'], ['slice', 'a[i:j], the places from i to j - 1'], ['tuple', 'like a list, but it cannot be changed'], ['dictionary', 'pairs of key and value'], ['set', 'each value only once'], ['//', 'division rounded down'], ['None', 'the value that means "nothing"']],
  ask: [['What is [4, 5, 6, 7][1:3]?', '[5, 6].'], ['What is -9 // 4?', '-9 / 4 = -2.25, rounded down: -3.'], ['a = [1]; b = a; b.append(2). What is a?', '[1, 2], because both names mean the same list.']],
},
pyfunctions: {
  parts: [
    { h: 'Functions', p: ['def defines a function, and return gives a value back. A function without return gives None. The names inside belong to the call and disappear at its end.', 'The questions of the exam usually depend on one point: does a function change something outside, or not? For this we must know what happens to an argument.'] },
    { h: 'What a function can change', p: ['When f(a) is called, the parameter x becomes a second label for the same object. There are two different things the function can do.', 'x.append(9) or x[0] = 9 changes the object itself. The caller sees this. But x = x + [9] builds a new list and moves the label x to it. The label a outside still refers to the old list.', 'Numbers, strings and tuples cannot be changed. So a function can never change them for the caller.'], code: r`def f(x):
    x.append(9)        # changes the object
def g(x):
    x = x + [9]        # only moves the label x
a, b = [1], [1]
f(a)
g(b)
print(a, b)`, lang: 'py', out: '[1, 9] [1]\n' },
    { h: 'Default values', p: ['def f(x, a=[]) allows the call f(1) without a second argument. The default list is made only once, when Python reads the line with def. If the function changes this list, the change is still there at the next call.', 'So in the program the list grows from call to call.'], code: r`def f(x, a=[]):
    a.append(x)
    return sum(a)
print(f(1), f(2), f(3))`, lang: 'py', out: '1 3 6\n' },
    { h: 'Comprehensions', p: ['[f(x) for x in a if c(x)] builds a list. It means the same as a loop: go through a from left to right, keep x only if c(x) is true, and append f(x). Read it in this order: for, if, and then the front part.', 'With { } the result is a set. The order of a list stays the same.', 'zip puts two lists together pair by pair and stops at the end of the shorter one.'], code: r`print([x * x for x in range(6) if x % 2 == 1])
print({x % 3 for x in range(10)})
print([p + q for p, q in zip([1, 2, 3], [10, 20])])`, lang: 'py', out: '[1, 9, 25]\n{0, 1, 2}\n[11, 22]\n' },
    { h: 'Functions as values', p: ['lambda t: t[1] is a small function without a name. It takes t and gives t[1]. Such functions are often passed to other functions.', 'sorted(a, key=g) returns a new list, sorted by the values g(x). The old list stays as it was. In contrast, a.sort() changes a itself and returns None. So b = a.sort() gives b the value None.'], code: r`p = [("x", 3), ("y", 1), ("z", 2)]
q = sorted(p, key=lambda t: t[1])
print([t[0] for t in q], p[0])`, lang: 'py', out: "['y', 'z', 'x'] ('x', 3)\n" },
    { h: 'Recursion', p: ['Each call has its own names, as in C. To trace a recursive function, write a table that begins with the smallest values.', 'Let h(n) = n for n < 2, and h(n) = h(n - 1) + 2 h(n - 2) otherwise. Then h(0) = 0, h(1) = 1, h(2) = 1, h(3) = 1 + 2 = 3, h(4) = 3 + 2 = 5 and h(5) = 5 + 6 = 11. This is much faster than following every single call.'] },
    { h: 'Classes', p: ['A class describes a kind of object. C(4) makes a new object and calls __init__. self is this object, and self.x belongs to it alone.', 'A name that is written directly in the class, such as n below, belongs to the class. C.n += x changes this one common value. So after two objects it is 4 + 3 = 7, while each object keeps its own x.'], code: r`class C:
    n = 0
    def __init__(self, x):
        C.n += x
        self.x = x
p = C(4)
q = C(3)
print(C.n, p.x, q.x)`, lang: 'py', out: '7 4 3\n' },
  ],
  words: [['parameter', 'the name inside the function for an argument'], ['return', 'gives a value back to the caller'], ['default value', 'used if no argument is given, and made only once'], ['comprehension', 'a list, set or dictionary built in one line'], ['lambda', 'a small function without a name'], ['class', 'the description of a kind of object'], ['self', 'the object whose method is running']],
  ask: [['def f(x): x[0] = 5. a = [1, 2]; f(a). What is a?', '[5, 2]. The function changes the object itself.'], ['What does a.sort() return?', 'None. The list a has been sorted.'], ['What is [x for x in [1, 2, 3, 4] if x > 2]?', '[3, 4].']],
},
joint: {
  parts: [
    { h: 'Two numbers from one experiment', p: ['A row of a data table contains several values, such as the height and the weight of one person. We want to know how they are connected. Does one value tell us something about the other?', 'For two random variables X and Y, the joint distribution gives P(X = x, Y = y) for each pair. These probabilities add up to 1. We use the table below in the whole guide.', 'The sums of the rows and columns are called marginal probabilities, because they stand at the margin. Here P(X = 1) = 0.1 + 0.5 = 0.6.'], pic: r`              Y = 0   Y = 1   sum
   X = 0       0.2     0.2    0.4
   X = 1       0.1     0.5    0.6
   sum         0.3     0.7    1` },
    { h: 'Conditional probability', p: ['If we know that X = 1, only the row X = 1 is left. Its sum is 0.6, so we divide by it: P(Y = 1 | X = 1) = 0.5 / 0.6 = 5/6. In the other row P(Y = 1 | X = 0) = 0.2 / 0.4 = 1/2.', 'The conditional expectation is the mean of Y in one row. Since Y is 0 or 1, E(Y | X = 1) = 5/6 and E(Y | X = 0) = 1/2.', 'Weight these means with the probabilities of the rows: 0.4 × 1/2 + 0.6 × 5/6 = 0.2 + 0.5 = 0.7 = E(Y). This always works: E(Y) = E(E(Y | X)). Use it whenever chance acts in two steps.'] },
    { h: 'Independent', p: ['X and Y are independent if P(x, y) = P(x) P(y) for every cell. Then every row has the same conditional distribution.', 'In our table P(1, 1) = 0.5, but 0.6 × 0.7 = 0.42. One cell that does not fit is enough: X and Y are dependent.'] },
    { h: 'Covariance', p: ['Let μ = E(X) and ν = E(Y). The covariance is Cov(X, Y) = E((X - μ)(Y - ν)). The product is positive if both values are above their means or both are below. So a positive covariance means that large values tend to come together.', 'Multiply out, and you get the short form Cov(X, Y) = E(XY) - E(X) E(Y).', 'In the table XY is 1 only in the last cell, so E(XY) = 0.5. Cov = 0.5 - 0.6 × 0.7 = 0.08.'], code: r`P = {(0,0): 0.2, (0,1): 0.2, (1,0): 0.1, (1,1): 0.5}
def E(g):
    return sum(p * g(x, y) for (x, y), p in P.items())
EX, EY = E(lambda x, y: x), E(lambda x, y: y)
cov = E(lambda x, y: x * y) - EX * EY
vx = E(lambda x, y: x * x) - EX ** 2
vy = E(lambda x, y: y * y) - EY ** 2
print(round(cov, 2), round(cov / (vx * vy) ** 0.5, 3))`, lang: 'py', out: '0.08 0.356\n' },
    { h: 'Correlation', p: ['The covariance depends on the units. If a height is measured in cm instead of m, it becomes 100 times as large. So divide by both standard deviations: ρ = Cov(X, Y) / (σX σY). ρ has no unit and always lies between -1 and 1. The values 1 and -1 occur only if all points lie on a straight line.', 'In the table Var(X) = 0.6 × 0.4 = 0.24 and Var(Y) = 0.7 × 0.3 = 0.21, so ρ = 0.08 / √0.0504 = 0.356.', 'A factor or a shift does not change the size of ρ. Only a negative factor changes its sign.'] },
    { h: 'Covariance 0 is not enough', p: ['If X and Y are independent, E(XY) = E(X) E(Y), so the covariance is 0. The opposite is false.', 'Let X be -1, 0 or 1 with equal probability, and Y = X². Then E(X) = 0 and E(XY) = E(X³) = 0, so Cov = 0. But Y is completely determined by X. The correlation sees only connections that are like a straight line.', 'And a correlation does not prove a cause. A third thing may act on both.'] },
    { h: 'The variance of a sum', p: ['Square X - μ + Y - ν and take the mean: Var(X + Y) = Var(X) + Var(Y) + 2 Cov(X, Y). For the difference, Var(X - Y) = Var(X) + Var(Y) - 2 Cov(X, Y). The variances are added in both cases.', 'Example: Var(X) = 4, Var(Y) = 9 and Cov = -2 give Var(X - Y) = 4 + 9 + 4 = 17.', 'For continuous variables, replace sums by integrals. The marginal density of X is ∫ f(x, y) dy. For f(x, y) = x + y on the unit square, it is x + 1/2.'] },
  ],
  words: [['joint probability', 'both values at the same time'], ['marginal probability', 'the sum of a row or a column'], ['conditional expectation', 'the mean of Y if X is known'], ['covariance', 'E(XY) - E(X) E(Y)'], ['correlation ρ', 'covariance divided by both standard deviations'], ['independent', 'every cell is the product of its marginals']],
  ask: [['In the table, what is P(X = 1 | Y = 0)?', '0.1 / 0.3 = 1/3.'], ['Cov(X, Y) = 6, σX = 3 and σY = 4. What is ρ?', '6 / 12 = 0.5.'], ['Var(X) = Var(Y) = 5, and X and Y are independent. What is Var(X - Y)?', '5 + 5 = 10.']],
},
sampling: {
  parts: [
    { h: 'From a part to the whole', p: ['We want to know the mean income of all families in a state. Nobody can ask all of them. So we ask some and use their mean. The group of all families is called the population, and the families that were asked are the sample.', 'Another sample would give another mean. So one number is not enough. We also need to say how far it may be from the truth.'] },
    { h: 'The standard error', p: ['Let the values X₁ to Xₙ be independent, each with the mean μ and the standard deviation σ. The sample mean x̄ is their sum divided by n.', 'The expected value of x̄ is μ, so there is no systematic error. The variance of the sum is nσ², because variances of independent values add up. Dividing by n divides the variance by n², so Var(x̄) = σ²/n.', 'The standard deviation of x̄ is therefore σ/√n. It is called the standard error. Since n is under a root, four times as many values only halve the error.'] },
    { h: 'The central limit theorem', p: ['For large n, x̄ has almost a normal distribution with the mean μ and the deviation σ/√n. The single values may have almost any distribution, as long as its variance is finite. The data itself does not become normal. Only its mean does.', 'So z = (x̄ - μ) / (σ/√n) has almost the standard normal distribution, and we can work with its table.', 'Example: weights have μ = 70 and σ = 10. How likely is a mean above 72 in a sample of 100? The standard error is 1, so z = 2, and the probability is about 0.023.'] },
    { h: 'A confidence interval', p: ['A standard normal value lies between -1.96 and 1.96 with the probability 95%. So in 95% of all samples, x̄ is at most 1.96 standard errors away from μ. Turn this round: in 95% of all samples, the interval x̄ ± 1.96 σ/√n contains μ.', 'Example: σ = 15, n = 100 and x̄ = 82. The standard error is 1.5, and 1.96 × 1.5 = 2.94. The interval goes from 79.06 to 84.94.', 'For 90% use 1.645, and for 99% use 2.576. More confidence makes the interval wider.'], pic: r`                 x̄ = 82
   79.06 |---------+---------| 84.94
           1.96 x 1.5 = 2.94` },
    { h: 'How to read it', p: ['μ is a fixed number, and the interval depends on chance. So 95% describes the method: of 100 samples, about 95 give an interval that contains μ. For one finished interval we do not know whether it is one of them.', 'How large must n be if the error should be at most 1, with σ = 15 and 95%? 1.96 × 15 / √n ≤ 1 gives √n ≥ 29.4 and n ≥ 864.36. So 865 values are needed. Here you always round up.'] },
    { h: 'When σ is not known', p: ['Usually σ must be estimated from the sample too. s² = Σ(xᵢ - x̄)² / (n - 1). We divide by n - 1, because the distances are measured from x̄, which lies in the middle of the sample itself. They are on average a little too small, and n - 1 corrects this exactly.', 's is uncertain as well. So for small n, the value 1.96 must be replaced by a larger one from the t-distribution with n - 1 degrees of freedom. This assumes that the data is nearly normal. For large n the t-distribution becomes the normal one.', 'Example: 10, 12, 14, 16. Here x̄ = 13 and s² = 20/3. For 3 degrees of freedom and 95% the table gives 3.182. So the interval is 13 ± 4.11.'], code: r`x = [10, 12, 14, 16]
n = len(x)
mean = sum(x) / n
s2 = sum((a - mean) ** 2 for a in x) / (n - 1)
error = (s2 / n) ** 0.5
print(mean, round(s2, 3), round(error, 3))
print(round(3.182 * error, 2))`, lang: 'py', out: '13.0 6.667 1.291\n4.11\n' },
    { h: 'Shares and chi-squared', p: ['A share, such as 20% of the voters, is a mean too: each person counts as 1 or 0. One such value has the variance p(1 - p). So the standard error is √(p(1 - p)/n). For p = 0.2 and n = 400 it is √(0.16/400) = 0.02.', 'Add the squares of k independent standard normal values. The sum follows the chi-squared distribution with k degrees of freedom. Its mean is k, and its variance is 2k. The next lesson uses it for counts.'] },
  ],
  words: [['population', 'everything that we want to know about'], ['sample', 'the part that we look at'], ['x̄', 'the mean of the sample'], ['standard error', 'σ/√n, the standard deviation of x̄'], ['central limit theorem', 'the mean of many values is nearly normal'], ['confidence interval', 'contains μ in 95% of all samples, for example'], ['degrees of freedom', 'n - 1 for one sample'], ['t-distribution', 'like the normal one, but with thicker tails']],
  ask: [['σ = 8 and n = 16. What is the standard error?', '8 / 4 = 2.'], ['The error should become three times smaller. How many times more data is needed?', '9 times.'], ['Does a 95% interval or a 99% interval from the same data have the larger width?', 'The 99% interval.']],
},
hypothesis: {
  parts: [
    { h: 'Real difference or chance?', p: ['A firm says that its lamps last 1000 hours. In a sample of 64 lamps the mean is 988 hours. Is the claim wrong, or is the sample only a little unlucky? Means of samples always vary, so a difference alone proves nothing.', 'A test decides by a fixed rule. We assume that the claim is true, and compute how unusual our data would then be. If it is very unusual, we give up the claim.'] },
    { h: 'The two hypotheses', p: ['H₀, the null hypothesis, is the claim that nothing special is going on, here μ = 1000. H₁ is the alternative, here μ ≠ 1000.', 'Before we look at the data, we choose a level α, often 5%. This is the probability of rejecting H₀ although it is true.', 'The two possible results are "H₀ is rejected" and "H₀ cannot be rejected". The second one does not prove H₀. Perhaps the sample was only too small.'] },
    { h: 'The z-test', p: ['Let σ = 40 be known. Under H₀, x̄ varies around 1000 with the standard error 40/√64 = 5. So z = (988 - 1000) / 5 = -2.4. Our mean lies 2.4 standard errors below the claim.', 'If H₀ is true, |z| is larger than 1.96 in only 5% of all samples. 2.4 > 1.96, so we reject H₀ at the level 5%. At 1% the limit is 2.576, and H₀ would not be rejected.', 'This test is two-sided, because both directions count. If H₁ says μ < 1000, only one side counts, and the limit at 5% is -1.645.'], pic: r`   reject        keep H0        reject
   --------|-----------------|--------> z
         -1.96       0      1.96
        ^
      -2.4` },
    { h: 'The p-value', p: ['The p-value is the probability, if H₀ is true, of data at least as far from H₀ as ours. Here it is P(|Z| ≥ 2.4) = 0.016. If p < α, reject H₀.', 'It is not the probability that H₀ is true. It says something about the data under the condition H₀, and not about H₀ under the condition of the data. This is the same difference as between P(A | B) and P(B | A).'], code: r`from math import erf, sqrt
def below(z):                 # P(Z < z)
    return (1 + erf(z / sqrt(2))) / 2
z = (988 - 1000) / (40 / sqrt(64))
p = 2 * below(-abs(z))
print(z, round(p, 3))`, lang: 'py', out: '-2.4 0.016\n' },
    { h: 'The t-test', p: ['If σ is unknown, use s from the sample: t = (x̄ - μ₀) / (s/√n). The limits come from the t-distribution with n - 1 degrees of freedom, and for small n they are larger than 1.96.', 'Example: 4, 6, 8, 10 and H₀: μ = 5. x̄ = 7 and s² = 20/3. s²/n = 5/3, so t = 2 / √(5/3) = 1.55. For 3 degrees of freedom the two-sided limit at 5% is 3.182. So H₀ is not rejected.'] },
    { h: 'Chi-squared: a test for counts', p: ['Now the data is a list of counts. O is the observed count, and E is the count that is expected under H₀. χ² = Σ (O - E)² / E. Large values speak against H₀.', 'With k classes there are k - 1 degrees of freedom. In a table with r rows and c columns, H₀ says that row and column are independent. Then E = row sum × column sum / total, and there are (r - 1)(c - 1) degrees of freedom.', 'Example: of 50 patients with a medicine 30 got better, and of 50 without it 20. In each of the four cells 25 is expected, and each differs by 5. χ² = 4 × 25/25 = 4, with 1 degree of freedom. The limit at 5% is 3.84, so H₀ is rejected.'] },
    { h: 'Two kinds of error', p: ['Type I: H₀ is true but is rejected, a false alarm. Its probability is α. Type II: H₀ is false but is not rejected, a miss. Its probability is β. The power 1 - β is the probability of finding a real difference.', 'If n stays the same, a smaller α makes β larger, because the limits move outwards. Only more data makes both small.'], pic: r`                  H0 is true     H0 is false
   reject H0      type I, α      right, 1 - β
   keep H0        right, 1 - α   type II, β` },
  ],
  words: [['H₀', 'the null hypothesis, which is tested'], ['H₁', 'the alternative'], ['level α', 'the allowed probability of a false alarm'], ['p-value', 'how unusual the data is if H₀ is true'], ['χ²', 'measures the distance between observed and expected counts'], ['type I error', 'rejecting a true H₀'], ['type II error', 'keeping a false H₀'], ['power', '1 - β, the chance to find a real difference']],
  ask: [['H₀: μ = 20, σ = 6, n = 9 and x̄ = 23. What is z?', '(23 - 20) / (6/3) = 1.5.'], ['p = 0.04 and α = 0.01. Is H₀ rejected?', 'No, because 0.04 is larger than 0.01.'], ['How many degrees of freedom has the test of independence for a 2 × 5 table?', '1 × 4 = 4.']],
},
spaces: {
  parts: [
    { h: 'How much information is really there?', p: ['A table of data may have a column for the price in rupees, one for the tax and one for the sum. The third column tells nothing new, because it is the sum of the other two. Linear algebra gives exact words for this: independent, dimension and rank.'] },
    { h: 'Combinations and independence', p: ['A linear combination of v₁, ..., vₖ is c₁v₁ + ... + cₖvₖ with any numbers c. The set of all combinations is called the span.', 'The vectors are linearly independent if only c₁ = ... = cₖ = 0 gives the zero vector. This means that none of them is a combination of the others.', 'In n dimensions at most n vectors can be independent. For exactly n vectors, write them as a square matrix. They are independent exactly if its determinant is not 0.'] },
    { h: 'Subspaces, basis and dimension', p: ['A subspace is a set of vectors that is closed: sums and multiples of its vectors stay inside. So it always contains the zero vector. A line or a plane through the origin is a subspace. The line x + y = 1 is not, because (0, 0) is not on it.', 'Containing zero is not enough. The set of all (x, y) with xy = 0 contains (1, 0) and (0, 1), but not their sum (1, 1).', 'A basis is a set of independent vectors whose span is the whole space. All bases of a space have the same number of vectors. This number is the dimension.'] },
    { h: 'The rank', p: ['The column space of A is the span of its columns. Its dimension is the rank. It is also the number of independent rows, and the number of pivots after elimination.', 'In the example, subtract 2 times and 3 times row 1. Rows 2 and 3 become equal, so one of them vanishes. Two pivots are left, in columns 1 and 3, and the rank is 2.'], pic: r`   1 2 0 1        1 2 0 1        1 2 0 1
   2 4 1 4   ->   0 0 1 2   ->   0 0 1 2
   3 6 1 5        0 0 1 2        0 0 0 0` },
    { h: 'The null space', p: ['The null space of A contains all x with Ax = 0. It is a subspace, because Ax = 0 and Ay = 0 give A(x + y) = 0. Its dimension is the nullity.', 'In the example, columns 2 and 4 have no pivot, so x₂ and x₄ can be chosen freely. The rows give x₃ = -2x₄ and x₁ = -2x₂ - x₄. Choose x₂ = 1 and x₄ = 0: (-2, 1, 0, 0). Choose x₂ = 0 and x₄ = 1: (-1, 0, -2, 1). These two vectors are a basis, and the nullity is 2.'], code: r`A = [[1, 2, 0, 1], [2, 4, 1, 4], [3, 6, 1, 5]]
for x in [(-2, 1, 0, 0), (-1, 0, -2, 1)]:
    print([sum(a * b for a, b in zip(row, x)) for row in A])`, lang: 'py', out: '[0, 0, 0]\n[0, 0, 0]\n' },
    { h: 'Rank + nullity = number of columns', p: ['Every column either has a pivot or belongs to a free unknown. The first kind is counted by the rank and the second by the nullity. So together they give n, the number of columns. Here 2 + 2 = 4.', 'Example: a 3 × 5 matrix has at most the rank 3. So its nullity is at least 2, and Ax = 0 always has infinitely many solutions.', 'Ax = b can be solved exactly if b lies in the column space. If x₀ is one solution, all solutions are x₀ plus the vectors of the null space.'] },
    { h: 'Rules for the rank of products', p: ['Every column of AB is a combination of the columns of A, so rank(AB) ≤ rank(A). In the same way rank(AB) ≤ rank(B).', 'If u and v are columns that are not zero, every column of uvᵀ is a multiple of u. So its rank is 1.', 'rank(AᵀA) = rank(A). If AᵀAx = 0, then xᵀAᵀAx = |Ax|² = 0, and so Ax = 0. Both matrices have the same null space and the same number of columns, so they have the same rank. Regression needs this fact.'] },
  ],
  words: [['span', 'the set of all linear combinations'], ['independent', 'no vector is a combination of the others'], ['subspace', 'sums and multiples stay inside'], ['basis', 'independent vectors that span the space'], ['dimension', 'the number of vectors in a basis'], ['rank', 'the dimension of the column space'], ['null space', 'all x with Ax = 0'], ['nullity', 'the dimension of the null space']],
  ask: [['A has 6 columns and the nullity 2. What is its rank?', '6 - 2 = 4.'], ['Are (1, 2) and (3, 6) independent?', 'No. The second one is 3 times the first.'], ['Is the set of all (x, y) with y = x² a subspace?', 'No. (1, 1) is in it, but 2 × (1, 1) = (2, 2) is not.']],
},
projections: {
  parts: [
    { h: 'The nearest point', p: ['Given a line and a point b that is not on it, which point p of the line is nearest to b? From geometry we know that the connection from b to p must be perpendicular to the line. p is called the projection of b.', 'This question appears whenever data does not fit a model exactly. Then we look for the nearest thing that the model can produce.'] },
    { h: 'The formula', p: ['The dot product a·b = a₁b₁ + ... + aₙbₙ is 0 exactly if a and b are perpendicular. Such vectors are called orthogonal. Also a·a = |a|².', 'Let the line go through 0 in the direction a. Then p = ka. The rest b - ka must be orthogonal to a: a·(b - ka) = 0. So k = a·b / a·a, and p = (a·b / a·a) a.', 'Example: b = (3, 5, 1) and a = (1, 1, 1). a·b = 9 and a·a = 3, so k = 3 and p = (3, 3, 3). The rest is (0, 2, -2), and its dot product with a is 0. Note that 3 is the mean of 3, 5 and 1. So the mean is a projection.'], pic: r`              b
             /|
        b  /  |
         /    |  b - p
       /      |
     0 -------p-------> a` },
    { h: 'Several directions: least squares', p: ['Let the columns of A span a subspace. We look for the combination Ax that is nearest to b. The rest b - Ax must be orthogonal to every column: Aᵀ(b - Ax) = 0. This gives the normal equations AᵀAx = Aᵀb.', 'Example: fit the line y = c + mx to the points (0, 1), (1, 2) and (2, 6). The columns of A are (1, 1, 1) and (0, 1, 2). The normal equations are 3c + 3m = 9 and 3c + 5m = 14. So m = 2.5 and c = 0.5.', 'The values on the line are 0.5, 3 and 5.5. The rests 0.5, -1 and 0.5 add up to 0, as they must.'], code: r`X, Y = [0, 1, 2], [1, 2, 6]
n = len(X)
sx, sy = sum(X), sum(Y)
sxx = sum(x * x for x in X)
sxy = sum(x * y for x, y in zip(X, Y))
m = (n * sxy - sx * sy) / (n * sxx - sx * sx)
c = (sy - m * sx) / n
print(m, c, [y - c - m * x for x, y in zip(X, Y)])`, lang: 'py', out: '2.5 0.5 [0.5, -1.0, 0.5]\n' },
    { h: 'The projection matrix', p: ['If the columns of A are independent, x = (AᵀA)⁻¹Aᵀb and p = Ax. So p = Pb with P = A(AᵀA)⁻¹Aᵀ. For one vector a this is P = aaᵀ / (aᵀa).', 'If you project twice, the second step changes nothing, because p is already in the subspace. So P² = P. Such a matrix is called idempotent.', 'If Px = λx, then λ²x = P²x = Px = λx, so λ is 0 or 1. The trace is the sum of the eigenvalues. So for a projection the trace counts the ones, and this is the rank.'] },
    { h: 'Orthogonal matrices', p: ['A square matrix Q is orthogonal if its columns have the length 1 and are perpendicular to each other. This is exactly QᵀQ = I, so Q⁻¹ = Qᵀ.', 'It keeps lengths: |Qx|² = xᵀQᵀQx = xᵀx = |x|². Rotations and reflections are examples. The determinant is 1 or -1, because det(Q)² = det(QᵀQ) = 1.', 'Do not mix up the two kinds. An orthogonal matrix moves vectors without loss, and a projection usually loses a part.'] },
    { h: 'Quadratic forms', p: ['2x² + 4xy + 5y² can be written as xᵀAx with a symmetric matrix A. The numbers of x² and y² stand on the diagonal. The number of xy is divided equally between the two other places. So A has the rows 2 2 and 2 5.', 'A is positive definite if xᵀAx > 0 for every x except 0. Then the surface is a bowl with its lowest point at 0. Test the leading minors: 2 > 0 and 2 × 5 - 2 × 2 = 6 > 0, so our form is positive definite. An equal test is that all eigenvalues are positive. Here they are 1 and 6.', 'If the eigenvalues have different signs, the form is indefinite, and the surface is a saddle.'] },
    { h: 'Largest and smallest value', p: ['Let A be symmetric. On all x with |x| = 1, xᵀAx lies between the smallest and the largest eigenvalue, and both values are reached at the eigenvectors: if Ax = λx, then xᵀAx = λ xᵀx = λ.', 'So on the circle x² + y² = 1, our form lies between 1 and 6. This will be needed again for the singular values and for PCA.'] },
  ],
  words: [['orthogonal vectors', 'their dot product is 0'], ['projection', 'the nearest point in a subspace'], ['normal equations', 'AᵀAx = Aᵀb'], ['idempotent', 'P² = P'], ['orthogonal matrix', 'QᵀQ = I'], ['quadratic form', 'xᵀAx with a symmetric A'], ['positive definite', 'xᵀAx > 0 for every x except 0'], ['leading minors', 'the determinants of the upper left corners']],
  ask: [['b = (2, 4) is projected on a = (1, 1). What is p?', 'k = 6/2 = 3, so p = (3, 3).'], ['A projection matrix of size 5 has the trace 2. What is its rank?', '2.'], ['Which matrix belongs to x² + 8xy + 3y²?', 'The rows are 1 4 and 4 3.']],
},
svd: {
  parts: [
    { h: 'What eigenvalues cannot do', p: ['Eigenvalues exist only for square matrices, and even then a matrix may have too few eigenvectors. But tables of data are usually not square: 1000 customers and 20 columns.', 'The singular value decomposition, SVD, exists for every matrix. It says that every matrix acts in three steps: turn, stretch along perpendicular axes, turn again. The turns may include a reflection.'] },
    { h: 'The form A = UΣVᵀ', p: ['Let A have m rows and n columns. V is an orthogonal n × n matrix, U is an orthogonal m × m matrix, and Σ is an m × n matrix with zeros outside its diagonal. On the diagonal stand the singular values σ₁ ≥ σ₂ ≥ ... ≥ 0.', 'Column by column this means Avᵢ = σᵢuᵢ. The perpendicular directions vᵢ are sent to the perpendicular directions uᵢ, and σᵢ is the stretch.'], pic: r`     A     =    U       Σ        V^T
   (m x n)   (m x m) (m x n)   (n x n)

     x  ->  turn  ->  stretch  ->  turn  ->  Ax
            V^T         Σ           U` },
    { h: 'How to find them', p: ['AᵀA = VΣᵀUᵀUΣVᵀ = V(ΣᵀΣ)Vᵀ, because UᵀU = I. This is the eigenvalue form of the symmetric matrix AᵀA. So the vᵢ are its eigenvectors, and its eigenvalues are σᵢ². Therefore σᵢ is the root of an eigenvalue of AᵀA.', 'Example: A has the rows 3 0 and 4 5. AᵀA has the rows 25 20 and 20 25. Its trace is 50 and its determinant is 625 - 400 = 225. λ² - 50λ + 225 = (λ - 45)(λ - 5). So σ₁ = √45 = 6.71 and σ₂ = √5 = 2.24.', 'The eigenvectors are (1, 1) and (1, -1), each divided by √2. Then u₁ = Av₁ / σ₁, which is (1, 3) / √10.'] },
    { h: 'Checks that save time', p: ['The sum of all σᵢ² is the trace of AᵀA. This is the sum of the squares of all entries: 9 + 0 + 16 + 25 = 50 = 45 + 5.', 'For a square matrix the product of the singular values is |det A|, because orthogonal matrices have the determinant 1 or -1: √45 × √5 = 15 = 3 × 5.', 'For a symmetric matrix the singular values are the absolute values of the eigenvalues. Eigenvalues 5 and -7 give the singular values 7 and 5.'] },
    { h: 'Rank and the largest stretch', p: ['U and V are invertible, so they do not change the rank. So the rank of A is the number of singular values that are not 0. On a computer, very small singular values show that a matrix is almost of lower rank. Elimination shows this less clearly.', 'No vector is stretched by more than σ₁: |Ax| ≤ σ₁|x|, and for v₁ both sides are equal.'] },
    { h: 'Layers', p: ['Multiplied out, A = σ₁u₁v₁ᵀ + σ₂u₂v₂ᵀ + ... Each part is a matrix of rank 1, a layer. The first layers are the most important ones.', 'If you keep only the first k layers, you get the best matrix of rank k. Best means that the sum of the squared differences is as small as possible. This error is the sum of the σᵢ² that were left out.', 'In the example, the first layer has the rows 1.5 1.5 and 4.5 4.5. The differences to A are 1.5, -1.5, -0.5 and 0.5. Their squares add up to 5 = σ₂². So one layer keeps 45/50 = 90% of the size.'], code: r`from math import sqrt
A = [[3, 0], [4, 5]]
s1 = sqrt(45)
v = [1 / sqrt(2), 1 / sqrt(2)]
u = [sum(a * b for a, b in zip(row, v)) / s1 for row in A]
layer = [[s1 * ui * vj for vj in v] for ui in u]
print([[round(x, 6) for x in row] for row in layer])
error = sum((A[i][j] - layer[i][j]) ** 2
            for i in range(2) for j in range(2))
print(round(error, 6))`, lang: 'py', out: '[[1.5, 1.5], [4.5, 4.5]]\n5.0\n' },
    { h: 'Saving space', p: ['One layer of an m × n matrix needs m numbers for u, n numbers for v and one for σ, so m + n + 1. A picture with 1000 × 1000 numbers has a million of them. 50 layers need 50 × 2001 = 100,050, about a tenth. If the later singular values are small, hardly anybody sees a difference.', 'The same idea is used in PCA to describe data with fewer columns.'] },
  ],
  words: [['singular value σ', 'a stretch factor of the matrix, never negative'], ['U, V', 'orthogonal matrices, the two turns'], ['Σ', 'the matrix with the singular values on its diagonal'], ['AᵀA', 'symmetric, its eigenvalues are the σ²'], ['layer', 'σuvᵀ, a matrix of rank 1'], ['best rank k matrix', 'the sum of the first k layers']],
  ask: [['The eigenvalues of AᵀA are 36 and 4. What are the singular values of A?', '6 and 2.'], ['The singular values are 5, 2 and 0. What is the rank?', '2.'], ['The singular values are 4, 2 and 1. What is the squared error if only one layer is kept?', '2² + 1² = 5.']],
},
};
