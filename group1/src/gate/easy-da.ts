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
taylor: {
  parts: [
    { h: 'Replacing a curve by a polynomial', p: ['A processor can add and multiply, but it has no direct way to compute eˣ or sin x. Polynomials need only additions and multiplications. So we look for a polynomial that is almost equal to the function near a given point a.', 'The simplest one is the tangent: f(x) ≈ f(a) + f′(a)(x - a). It has the correct value and the correct slope at a. Near a this is a good copy, and far away it can be very wrong.'] },
    { h: 'All derivatives correct', p: ['To get a better copy, we also make the second derivative correct, then the third, and so on. Write f(x) = c₀ + c₁(x - a) + c₂(x - a)² + c₃(x - a)³ + ...', 'Take the derivative n times and put x = a. All terms but one disappear, and n! × cₙ is left. So cₙ = f⁽ⁿ⁾(a) / n!. This is the Taylor series.', 'Example: √x near a = 4. f(4) = 2, f′(4) = 1/4 and f″(4) = -1/32. So √4.4 ≈ 2 + 0.4/4 - 0.16/64 = 2 + 0.1 - 0.0025 = 2.0975. The exact value is 2.09762.'] },
    { h: 'Series to know', p: ['At a = 0: eˣ = 1 + x + x²/2! + x³/3! + ..., sin x = x - x³/3! + x⁵/5! - ..., cos x = 1 - x²/2! + x⁴/4! - ... These hold for every x.', '1/(1 - x) = 1 + x + x² + x³ + ... holds only for |x| < 1.', 'New series come from old ones without any derivative. For e^(-x²), put -x² in place of x: 1 - x² + x⁴/2 - ... So the coefficient of x⁴ is 1/2.'], code: r`from math import exp, factorial
x, total = 1.0, 0.0
for n in range(6):
    total += x ** n / factorial(n)
    print(n, round(total, 4))
print(round(exp(x), 4))`, lang: 'py', out: '0 1.0\n1 2.0\n2 2.5\n3 2.6667\n4 2.7083\n5 2.7167\n2.7183\n' },
    { h: 'Searching for the minimum step by step', p: ['For many functions we cannot solve f′(x) = 0 by hand. Gradient descent walks to a minimum instead. The derivative shows in which direction the function rises, so we go the other way: x_new = x - η f′(x). The number η (eta) > 0 is the step size.', 'Example: f(x) = x² - 4x + 5 with f′(x) = 2x - 4. Start at x = 0 with η = 0.25. The steps give 0, 1, 1.5, 1.75 and so on, closer and closer to the minimum at x = 2.'] },
    { h: 'The step size', p: ['For f(x) = ax² with a > 0 we get x_new = x - 2aηx = (1 - 2aη) x. The distance from the minimum is multiplied by 1 - 2aη in each step. So it goes to 0 only if |1 - 2aη| < 1, that is η < 1/a.', 'For our f, a = 1. With η = 0.25 the factor is 0.5. With η = 1.1 it is -1.2. Then x jumps over the minimum and moves further away in every step.', 'The method of Newton uses the second derivative too: x_new = x - f′(x) / f″(x). It goes to the minimum of the parabola that fits best. If f is itself a parabola, one step is enough: 0 - (-4)/2 = 2.'], code: r`for eta in [0.25, 1.1]:
    x, path = 0.0, []
    for step in range(5):
        path.append(round(x, 2))
        x = x - eta * (2 * x - 4)
    print(eta, path)`, lang: 'py', out: '0.25 [0.0, 1.0, 1.5, 1.75, 1.88]\n1.1 [0.0, 4.4, -0.88, 5.46, -2.15]\n' },
    { h: 'When is a local minimum the lowest of all?', p: ['Gradient descent finds a place with f′ = 0. That could be only a local minimum. For convex functions this problem does not exist.', 'f is convex if every straight line between two points of its graph lies on or above the graph. If f″ exists, this means f″ ≥ 0 everywhere. Then every local minimum is the lowest value of all. x², eˣ and |x| are convex. x³ is not, because 6x < 0 for x < 0.', 'On an interval [a, b] remember the ends: compare f at all points with f′ = 0 and at a and b.'] },
  ],
  words: [['Taylor series', 'a polynomial copy of f near a point'], ['n!', '1 × 2 × ... × n'], ['coefficient', 'the number in front of a power of x'], ['gradient descent', 'small steps against the slope'], ['η', 'the step size'], ['convex', 'bent upwards everywhere, f″ ≥ 0']],
  ask: [['f(1) = 3 and f′(1) = -2. Estimate f(1.1) with the tangent.', '3 - 2 × 0.1 = 2.8.'], ['What is the coefficient of x³ in the series of e^(2x) at 0?', '2³ / 3! = 8/6 = 4/3.'], ['f(x) = x², x = 3 and η = 0.1. What is the next x?', '3 - 0.1 × 6 = 2.4.']],
},
transform: {
  parts: [
    { h: 'Why data must be prepared', p: ['Compare three people by age and income: A (25, 300,000), B (65, 301,000) and C (26, 320,000). Who is most similar to A? The distance in numbers says B, because the income differs by only 1000. But B is 40 years older.', 'The two columns have very different ranges, so the income decides almost alone. Before we compute distances, we must make the columns comparable.'] },
    { h: 'Min-max scaling', p: ['x′ = (x - min) / (max - min). Subtracting min moves the smallest value to 0. Dividing by the range max - min moves the largest to 1. The order and the relations of the distances stay the same.', 'Example: 10, 30, 30, 90. The range is 80, so the new values are 0, 0.25, 0.25 and 1.', 'For another range [a, b] use a + (b - a) x′. In the range from -1 to 1, the value 30 becomes -1 + 2 × 0.25 = -0.5.'] },
    { h: 'The z-score', p: ['z = (x - μ) / σ, where μ is the mean and σ the standard deviation of the column. z says how many standard deviations a value lies above or below the mean. The new column has the mean 0 and the standard deviation 1. Its values are not limited to a fixed range.', 'For 10, 30, 30, 90: μ = 40. The distances are -30, -10, -10 and 50, and their squares add up to 3600. So the variance is 900 and σ = 30. The z-scores are -1, -1/3, -1/3 and 5/3.', 'One extreme value, such as 10,000, would press all other min-max values together near 0. The z-scores are changed as well, but the median and the quartiles are hardly affected.'], code: r`x = [10, 30, 30, 90]
lo, hi = min(x), max(x)
mean = sum(x) / len(x)
sigma = (sum((a - mean) ** 2 for a in x) / len(x)) ** 0.5
print([(a - lo) / (hi - lo) for a in x])
print([round((a - mean) / sigma, 2) for a in x])`, lang: 'py', out: '[0.0, 0.25, 0.25, 1.0]\n[-1.0, -0.33, -0.33, 1.67]\n' },
    { h: 'Bins', p: ['Discretisation replaces numbers by a few groups, called bins. Equal-width bins cover intervals of the same length (max - min) / k. Equal-frequency bins hold the same number of values.', 'Example: 2, 3, 5, 8, 9, 14, 20, 26 in 4 bins. The width is 24/4 = 6, and the intervals begin at 2, 8, 14 and 20. They hold 3, 2, 1 and 2 values. Equal frequency gives (2, 3), (5, 8), (9, 14) and (20, 26).', 'If the data is very uneven, some equal-width bins are almost empty.'], pic: r`   2     8     14    20    26
   |-----|-----|-----|-----|
   2 3 5  8 9    14   20 26
     3     2     1     2       values` },
    { h: 'Taking a sample', p: ['If a table is too large, work with a part of it. In simple random sampling every row has the same chance.', 'But a small group can be missed by accident. If 1% of 10,000 customers live in one state, a sample of 200 contains about 2 of them, and perhaps none. Stratified sampling first divides the rows into groups, called strata, and takes the same share from each. So every group keeps its share.'] },
    { h: 'Compression', p: ['Lossless compression can restore the data exactly. Run-length coding writes AAAAB as 4A1B. It is good for long runs of equal values.', 'Lossy compression restores the data only approximately, but saves much more. Rounding, replacing ages by age groups, and keeping only a few principal components are lossy.'] },
    { h: 'No look at the test data', p: ['A model is tested with data that it has not seen. So min, max, μ and σ must be computed from the training data alone, and then used for the test data too. Otherwise information about the test data gets into the model, and the result looks better than it is. This is called leakage.', 'So first divide the data, and then compute the scaling.'] },
  ],
  words: [['min-max scaling', 'moves all values into the range 0 to 1'], ['z-score', 'the distance from the mean in units of σ'], ['bin', 'an interval that replaces single numbers'], ['stratum', 'a group from which a fixed share is taken'], ['lossless', 'the data can be restored exactly'], ['leakage', 'test data influences the training']],
  ask: [['min = 20 and max = 70. What does 30 become with min-max scaling?', '10 / 50 = 0.2.'], ['μ = 50 and σ = 4. What is the z-score of 44?', '-6 / 4 = -1.5.'], ['Which kind of binning gives the same number of values in each bin?', 'Equal frequency.']],
},
warehouse: {
  parts: [
    { h: 'Two kinds of questions', p: ['A shop uses its database all day for small actions: one sale, one change of an address. This work is called OLTP. For it, tables in a normal form are best, because every fact is stored only once.', 'The manager asks other questions: how did the sales of shoes develop in each state during the last five years? Such a question reads millions of rows and changes nothing. This is OLAP. It would slow down the daily work, and it needs old data from several sources. So the data is copied regularly into a separate database, the data warehouse.'] },
    { h: 'Facts and dimensions', p: ['The warehouse separates numbers from descriptions. The fact table has one row for each event, such as a sale. It holds the numbers to be added, called measures, and foreign keys. Each dimension table describes one point of view: when, where, what.', 'With the fact table in the middle and the dimensions around it, this is a star schema. If the dimensions are normalised into several tables, for example product, brand and maker, it is a snowflake schema. It repeats less data, but needs more joins. Several fact tables that share dimensions form a fact constellation.'], pic: r`      Date                    Shop
      day, month, year        city, state
           \                  /
            Sales (fact table)
            date_id, shop_id, product_id,
            amount, price
                     |
                  Product
                  name, brand` },
    { h: 'Hierarchies and the cube', p: ['The levels of a dimension form a hierarchy: day, month, quarter, year, or city, state, country. Imagine the data as a cube with one axis for each dimension. Each cell holds a number, such as the sales of one product in one city and month.', 'Roll-up goes to a coarser level, for example from month to quarter. Drill-down goes to a finer level. Slice fixes one value of one dimension, such as year = 2026. Dice chooses ranges in several dimensions. Pivot exchanges the axes of the table that you see.'] },
    { h: 'Three kinds of measures', p: ['To save time, a warehouse stores totals for parts. Can the total of a year be computed from the totals of its months?', 'For sum, count, minimum and maximum this works directly. They are called distributive. The average does not work directly, but it can be computed from sum and count. A measure that needs a fixed number of distributive ones is called algebraic.', 'For the median nothing helps: the medians of the months do not give the median of the year. It needs all single values. Such measures are called holistic.'] },
    { h: 'The average of averages', p: ['January has 2 sales with the average 100, and February has 8 sales with the average 50. The mean of 100 and 50 is 75, but this is wrong. The sums are 200 and 400, and there are 10 sales. So the average is 600/10 = 60.', 'The larger group must have more weight. Therefore a warehouse stores the sum and the count, and never only the average.'], code: r`months = [(200, 2), (400, 8)]       # sum, count
total = sum(s for s, c in months)
count = sum(c for s, c in months)
print(total / count)
print(sum(s / c for s, c in months) / len(months))`, lang: 'py', out: '60.0\n75.0\n' },
    { h: 'How many tables of totals?', p: ['A cuboid is the table of totals for one choice of levels, for example month × state. With n dimensions without levels, each dimension is either used or left out. So there are 2ⁿ cuboids.', 'If dimension i has Lᵢ levels, we choose one of them or "all", which means that the dimension is left out. So there are (L₁ + 1)(L₂ + 1) ... (Lₙ + 1) cuboids.', 'Example: time with day, month, quarter, year, place with city, state, country, and product with name, brand: 5 × 4 × 3 = 60. This number grows quickly, so a warehouse usually stores only the most useful ones.'] },
  ],
  words: [['OLTP', 'many small changes, the daily work'], ['OLAP', 'few large questions that only read'], ['fact table', 'the events with their numbers'], ['dimension', 'a point of view: when, where, what'], ['roll-up', 'to a coarser level'], ['distributive', 'the total follows from the totals of the parts'], ['holistic', 'needs all single values, such as the median'], ['cuboid', 'the totals for one choice of levels']],
  ask: [['From state to city: roll-up or drill-down?', 'Drill-down, because a city is finer.'], ['How many cuboids has a cube with 4 dimensions without levels?', '2⁴ = 16.'], ['Is the maximum distributive?', 'Yes. The maximum of the monthly maxima is the maximum of the year.']],
},
regression: {
  parts: [
    { h: 'Predicting a number', p: ['We know the size and the price of some houses and want to predict the price for another size. The points do not lie exactly on a line, but a line may describe them well enough.', 'The model is ŷ = w₀ + w₁x. ŷ is the predicted value, w₁ is the slope, and w₀ is the value at x = 0. We must choose w₀ and w₁ from the data. This is what "learning" means here.'] },
    { h: 'What is the best line?', p: ['For each point, the error is y - ŷ, measured vertically. If we added the errors, positive and negative ones would cancel. So we square them first. The best line is the one with the smallest sum of squares, S = Σ(y - w₀ - w₁x)².', 'At the minimum both derivatives are 0. The derivative with respect to w₀ gives Σ(y - ŷ) = 0. So the errors add up to 0, and ȳ = w₀ + w₁x̄. The line goes through the point of the two means.', 'The derivative with respect to w₁ then gives w₁ = Σ(x - x̄)(y - ȳ) / Σ(x - x̄)². This is the covariance of x and y divided by the variance of x.'] },
    { h: 'An example by hand', p: ['The points are (0, 1), (2, 4), (4, 4) and (6, 9). The means are 3 and 4.5.', 'Σ(x - x̄)(y - ȳ) = (-3)(-3.5) + (-1)(-0.5) + (1)(-0.5) + (3)(4.5) = 10.5 + 0.5 - 0.5 + 13.5 = 24. Σ(x - x̄)² = 9 + 1 + 1 + 9 = 20.', 'So w₁ = 24/20 = 1.2 and w₀ = 4.5 - 1.2 × 3 = 0.9. For x = 5 the line predicts 0.9 + 6 = 6.9.'], code: r`X, Y = [0, 2, 4, 6], [1, 4, 4, 9]
mx, my = sum(X) / 4, sum(Y) / 4
sxy = sum((x - mx) * (y - my) for x, y in zip(X, Y))
sxx = sum((x - mx) ** 2 for x in X)
w1 = sxy / sxx
w0 = my - w1 * mx
sse = sum((y - w0 - w1 * x) ** 2 for x, y in zip(X, Y))
sst = sum((y - my) ** 2 for y in Y)
print(round(w0, 3), w1, round(sse, 3), sst)
print(round(1 - sse / sst, 3))`, lang: 'py', out: '0.9 1.2 4.2 33.0\n0.873\n' },
    { h: 'How good is it? R²', p: ['Without x, the best single prediction would be ȳ. Its sum of squares is Σ(y - ȳ)² = 33. Our line leaves 4.2. So R² = 1 - 4.2/33 = 0.873: the line explains about 87% of the variation of y.', 'R² = 1 means that all points lie on the line, and 0 means that the line is no better than ȳ. With one input and w₀, R² is the square of the correlation.', 'On the training data R² never falls when another input is added. So a large R² there does not prove a good model.'] },
    { h: 'Several inputs', p: ['Put the data into a matrix X with one row for each example and one column for each input. A column of 1s takes care of w₀. Then ŷ = Xw.', 'ŷ always lies in the column space of X. The nearest point to y in this space is the projection, so the error y - Xw is orthogonal to all columns: Xᵀ(y - Xw) = 0. This gives the normal equations XᵀXw = Xᵀy.', 'If the columns are independent, w = (XᵀX)⁻¹Xᵀy.'] },
    { h: 'Ridge regression', p: ['If two columns are nearly equal, such as the size in square metres and in square feet, XᵀX has almost no inverse. The weights become huge, and a small change of the data changes them completely.', 'Ridge regression makes large weights expensive. It minimises |y - Xw|² + λ|w|² with λ > 0. The solution is w = (XᵀX + λI)⁻¹Xᵀy. This inverse always exists, because λ is added to every eigenvalue of XᵀX, and these are never negative.', 'For ŷ = wx without w₀ this is w = Σxy / (Σx² + λ). With Σxy = 14 and Σx² = 5, λ = 0 gives 2.8 and λ = 2 gives 2.'] },
    { h: 'What λ changes', p: ['A larger λ makes the weights smaller, but usually not exactly 0. The line fits the training data a little worse. In return it depends less on the single points of the sample. This means more bias and less variance.', 'The best λ is found with data that was not used for training. And since the penalty depends on the units, scale the inputs first.'] },
  ],
  words: [['ŷ', 'the predicted value'], ['weights', 'the numbers w that are learned'], ['least squares', 'the smallest sum of squared errors'], ['R²', 'the part of the variation that is explained'], ['normal equations', 'XᵀXw = Xᵀy'], ['ridge', 'least squares with a penalty for large weights'], ['λ', 'the strength of the penalty']],
  ask: [['x̄ = 2, ȳ = 7 and w₁ = 3. What is w₀?', '7 - 3 × 2 = 1.'], ['The errors have the sum of squares 5, and Σ(y - ȳ)² = 20. What is R²?', '1 - 5/20 = 0.75.'], ['Model ŷ = wx with Σxy = 24, Σx² = 6 and λ = 2. What is w?', '24 / 8 = 3.']],
},
logistic: {
  parts: [
    { h: 'Predicting yes or no', p: ['Will a customer pay back a loan? The answer y is 1 for yes and 0 for no. A straight line would also give values such as 1.7 or -0.3, which make no sense.', 'So we predict the probability p of the answer 1. First compute a score z = w₀ + w₁x₁ + w₂x₂ + ..., as in linear regression. Then turn z, which can be any number, into a number between 0 and 1.'] },
    { h: 'The sigmoid', p: ['The sigmoid does this: p = σ(z) = 1 / (1 + e⁻ᶻ). For z = 0 it is 1/2. For large z it comes close to 1, and for very negative z close to 0. Also σ(-z) = 1 - σ(z).', 'Its derivative is σ′ = σ(1 - σ). It is largest at z = 0, where it is 0.25.'], pic: r`   z      -4     -2     0      2      4
   p     0.02   0.12   0.5   0.88   0.98` },
    { h: 'Odds', p: ['The odds are p / (1 - p). p = 0.8 means odds of 4, or 4 to 1. From p = 1 / (1 + e⁻ᶻ) follows 1 - p = e⁻ᶻ / (1 + e⁻ᶻ), so the odds are eᶻ and ln(odds) = z.', 'This gives the weights a meaning. If x₁ grows by 1, z grows by w₁, and the odds are multiplied by e^(w₁). The probability itself does not grow by a fixed amount.', 'Example: the odds are 0.5 at x = 0 and double with each step. At x = 3 they are 0.5 × 8 = 4, so p = 4 / (1 + 4) = 0.8.'] },
    { h: 'The border', p: ['We predict class 1 if p > 0.5, and this means z > 0. So the border between the two classes is w₀ + w₁x₁ + w₂x₂ = 0. This is a straight line, although the sigmoid is curved.', 'With z = -4 + 2x the border is x = 2. At x = 3 we get z = 2, so p = 0.88.'] },
    { h: 'The log loss', p: ['Good weights give a high probability to what really happened. For one point this probability is p if y = 1, and 1 - p if y = 0. For independent points the probabilities are multiplied. We take the logarithm, which turns the product into a sum, and change the sign.', 'The result is the log loss: the sum of -[y ln p + (1 - y) ln(1 - p)]. For y = 1, p = 0.5 costs 0.693 and p = 0.99 only 0.01. But p = 0.01 costs 4.6. The model pays most when it is sure and wrong.'] },
    { h: 'Learning step by step', p: ['There is no formula for the best w, as in least squares. But the log loss is convex in w, so gradient descent can find the minimum if it exists.', 'For one point the derivative with respect to wⱼ is (p - y)xⱼ. Example: x = 2, y = 1, w = 0, so p = 0.5. The gradient is -0.5 × 2 = -1. With η = 0.1 the new w is 0.1.', 'The program learns from six points. The border comes out at x = 3.5, in the middle of the region where both answers occur.'], code: r`from math import exp
X, Y = [1, 2, 3, 4, 5, 6], [0, 0, 1, 0, 1, 1]
w0 = w1 = 0.0
for step in range(20000):
    g0 = g1 = 0.0
    for x, y in zip(X, Y):
        p = 1 / (1 + exp(-(w0 + w1 * x)))
        g0 += p - y
        g1 += (p - y) * x
    w0 -= 0.05 * g0
    w1 -= 0.05 * g1
print(round(w0, 2), round(w1, 2), round(-w0 / w1, 2))`, lang: 'py', out: '-4.25 1.21 3.5\n' },
    { h: 'Two extensions', p: ['If a line separates the two classes perfectly, larger weights always make the loss a little smaller. So the weights grow without end. A penalty λ|w|², as in ridge regression, stops this.', 'For more than two classes, each class gets its own score zᵢ. Softmax turns the scores into probabilities: pᵢ = e^(zᵢ) / Σ e^(zⱼ). They add up to 1. For two classes this is the sigmoid of the difference z₁ - z₂.'] },
  ],
  words: [['score z', 'the linear part w₀ + w₁x₁ + ...'], ['sigmoid', 'turns a score into a probability'], ['odds', 'p / (1 - p)'], ['border', 'where z = 0 and p = 0.5'], ['log loss', '-ln of the probability given to the true answer'], ['softmax', 'the sigmoid for more than two classes']],
  ask: [['z = 6 - 2x. For which x is p = 0.5?', '6 - 2x = 0, so x = 3.'], ['p = 0.9. What are the odds?', '0.9 / 0.1 = 9.'], ['One point has x = 3, y = 0 and p = 0.4. What is the derivative with respect to w₁?', '(0.4 - 0) × 3 = 1.2.']],
},
neighbours: {
  parts: [
    { h: 'Two simple ways to classify', p: ['We have examples whose class is known, and we want the class of a new one. This lesson shows two methods that need no long training. They are often used as a first test: a more complicated model must be better than they are.', 'The first method compares the new example with the old ones. The second computes with probabilities.'] },
    { h: 'k-nearest neighbours', p: ['Store all training points. For a new point, compute the distance to each of them, take the k nearest, and choose the class that appears most often among them. For a number instead of a class, take the mean of the k values.', 'The Euclidean distance is √Σ(aᵢ - bᵢ)². The Manhattan distance is Σ|aᵢ - bᵢ|. To find the nearest points, the squared Euclidean distance is enough, because the root does not change the order.', 'Example: class A has (1, 1), (2, 2), (1, 3), and class B has (4, 3), (6, 3), (5, 5). The new point is (3, 3). The squared distances are 8, 2, 4 for A and 1, 9, 8 for B. With k = 1 the nearest is (4, 3), so B. With k = 3 we have one B and two A, so A.'], pic: r`   5 |             B
   4 |
   3 | A     ?  B     B
   2 |    A
   1 | A
     +-------------------
       1  2  3  4  5  6` },
    { h: 'Choosing k, and scaling', p: ['With k = 1 every training point, also a wrong one, decides its surroundings alone. The border is very irregular: low bias, high variance. With a large k single points matter less and the border becomes smooth: higher bias, lower variance. If k is the number of all points, always the most frequent class wins.', 'All columns go into the distance, so they must be scaled first. And with very many columns all distances become nearly equal. Then "near" loses its meaning. This is called the curse of dimensionality.', 'Training costs almost nothing, but each question needs the distances to all points.'] },
    { h: 'Bayes for classes', p: ['Now the second method. For a mail with the features x₁, x₂, ... we want P(c | x₁, x₂, ...) for each class c. By the theorem of Bayes it is P(c) P(x₁, x₂, ... | c) / P(x₁, x₂, ...). The lower part is the same for all classes. So it is enough to compare the upper parts.', 'But P(x₁, x₂, ... | c) needs the probability of every combination. With 20 words these are 2²⁰, about a million. No training set is large enough for that.'] },
    { h: 'The naive step', p: ['Naive Bayes assumes that inside each class the features are independent. Then P(x₁, x₂, ... | c) = P(x₁ | c) P(x₂ | c) ... Now one number for each word and class is enough.', 'The assumption is rarely true. But we only need to know which class has the largest value, and this is often still correct.', 'So the score of a class is P(c) times the product of all P(xᵢ | c). To get real probabilities, divide each score by the sum of all scores.'] },
    { h: 'Example with counts', p: ['There are 10 mails, 4 of them spam. The word "win" is in 3 spam mails and in 1 good one. The word "free" is in 2 spam mails and in 1 good one. A new mail contains both words.', 'If a word never appeared in one class, its probability would be 0 and would make the whole product 0. Laplace smoothing avoids this: (count + 1) / (total + number of values). Here a feature has two values, yes or no.', 'Spam: 4/10 × 4/6 × 3/6 = 0.133. Good: 6/10 × 2/8 × 2/8 = 0.0375. So P(spam | both words) = 0.133 / 0.171 = 0.78.'], code: r`def smooth(count, total):
    return (count + 1) / (total + 2)
spam = 0.4 * smooth(3, 4) * smooth(2, 4)
good = 0.6 * smooth(1, 6) * smooth(1, 6)
print(round(spam, 4), round(good, 4))
print(round(spam / (spam + good), 2))`, lang: 'py', out: '0.1333 0.0375\n0.78\n' },
  ],
  words: [['k', 'the number of neighbours that vote'], ['Euclidean distance', 'the length of the straight connection'], ['Manhattan distance', 'the sum of the absolute differences'], ['prior P(c)', 'the probability of the class before we see the features'], ['naive', 'features are taken as independent inside a class'], ['Laplace smoothing', 'adds 1 to each count, so that no probability is 0']],
  ask: [['What is the Manhattan distance of (1, 5) and (4, 1)?', '3 + 4 = 7.'], ['Which has the higher variance, k = 1 or k = 15?', 'k = 1.'], ['A word is in 0 of 6 mails of a class. What is its smoothed probability (values yes and no)?', '(0 + 1) / (6 + 2) = 1/8.']],
},
margins: {
  parts: [
    { h: 'Which line is the best?', p: ['If two groups of points can be separated by a line, they can usually be separated by infinitely many. Some of them pass very close to a point. A new point of the same group could easily fall on the wrong side.', 'The support vector machine, SVM, chooses the line with the largest distance to both groups. Linear discriminant analysis, LDA, asks another question: along which direction do the two groups look most separated?'] },
    { h: 'Distance from a line', p: ['Write the border as w·x + b = 0. The vector w is perpendicular to it, and b moves it. The distance of a point x from the border is |w·x + b| / |w|, and the sign of w·x + b tells the side.', 'Example: w = (3, 4), b = -10 and the point (4, 2): 12 + 8 - 10 = 10, and |w| = 5. The distance is 2.'] },
    { h: 'The widest street', p: ['Let the classes be y = 1 and y = -1. w and b may be multiplied by any positive number without moving the border. We choose this number so that the nearest points satisfy w·x + b = 1 and -1. These two lines are the edges of an empty street.', 'Each edge is 1/|w| away from the border, so the width is 2/|w|. The widest street has the smallest |w|. So the task is: minimise |w|²/2 under the condition yᵢ(w·xᵢ + b) ≥ 1 for all points.', 'The points on the edges are called support vectors. They alone fix the border. If you remove a point further away, nothing changes.'], pic: r`      y = -1        street        y = 1

      o        |      :      |       x
          o    o      :      |    x
      o        |      :      x
               |      :      |   x
           w·x+b=-1   0     +1` },
    { h: 'A small example', p: ['Let (0, 0) have the class -1 and (2, 2) the class 1, and let all other points be further away. The widest street is perpendicular to the connection of the two points. So w = k(1, 1).', 'At (0, 0): b = -1. At (2, 2): 4k - 1 = 1, so k = 0.5. The border is 0.5x₁ + 0.5x₂ - 1 = 0, or x₁ + x₂ = 2.', '|w| = √0.5, so the width is 2/√0.5 = 2.83. This is exactly the distance between the two points, as it must be.'] },
    { h: 'If the groups overlap', p: ['Then no street is empty. We allow points to break the rule but make them pay. The hinge loss of a point is max(0, 1 - y(w·x + b)). It is 0 outside the street on the right side. Inside the street it lies between 0 and 1, and on the wrong side of the border it is larger than 1.', 'The task becomes: minimise |w|²/2 + C × (sum of the hinge losses). A large C makes mistakes expensive, so the street becomes narrow. A small C allows more mistakes and gives a wider street.'], code: r`def hinge(y, f):
    return max(0, 1 - y * f)
for f in [2.0, 1.0, 0.5, -1.0]:
    print(f, hinge(1, f))`, lang: 'py', out: '2.0 0\n1.0 0\n0.5 0.5\n-1.0 2.0\n' },
    { h: 'Curved borders: the kernel', p: ['Sometimes a curve is needed. We can add new columns such as x₁², x₂² and x₁x₂, and look for a flat border in this larger space. Seen in the old space, it is curved.', 'The solution of the SVM needs the points only in dot products. K(x, z) = (x·z)² is the dot product of (x₁², √2x₁x₂, x₂²) and the same for z. So we can use K instead of the dot product and never compute the new columns. This is the kernel trick.'] },
    { h: 'LDA', p: ['LDA projects all points on a direction w. It wants the projected class means to be far apart, and each class to be narrow. For two classes the best direction is w ∝ S_W⁻¹(μ₁ - μ₂). S_W is the scatter matrix inside the classes, and ∝ means "up to a factor".', 'Example: S_W has the rows 4 2 and 2 3, and μ₁ - μ₂ = (4, 2). S_W⁻¹ is 1/8 times the matrix with the rows 3 -2 and -2 4. This gives (12 - 4, -8 + 8) / 8 = (1, 0). So the best direction is not the connection of the means.', 'LDA uses the classes, while PCA does not. With c classes it gives at most c - 1 directions.'] },
  ],
  words: [['margin', 'the empty street between the classes'], ['support vector', 'a point that holds the edge of the street'], ['hinge loss', 'max(0, 1 - y(w·x + b))'], ['C', 'the price for breaking the rule'], ['kernel', 'a dot product in a larger space, computed directly'], ['S_W', 'the scatter inside the classes'], ['LDA', 'finds the direction that separates the classes best']],
  ask: [['w = (0, 4). How wide is the street?', '2 / 4 = 0.5.'], ['y = -1 and w·x + b = -3. What is the hinge loss?', 'max(0, 1 - 3) = 0.'], ['How many LDA directions are possible for 3 classes, at most?', '2.']],
},
dtrees: {
  parts: [
    { h: 'A model that can be read', p: ['A decision tree is a list of questions, such as "is the income below 20,000?". Each answer leads to the next question or to a result. Everybody can follow why a loan was refused. That is its great advantage.', 'To build it from data, we need to know which question should come first. A good question divides the examples into groups that are almost pure, which means that nearly all members have the same class.'] },
    { h: 'Entropy', p: ['We need a number that says how mixed a group is. With the shares pᵢ of the classes, the entropy is H = -Σ pᵢ log₂ pᵢ. It counts the average number of yes/no questions that are needed to find the class.', 'A pure group has H = 0. Two equal classes give 1 bit, and 8 equal classes give log₂ 8 = 3 bits. For a share of 1/4 we get -(1/4)log₂(1/4) - (3/4)log₂(3/4) = 0.5 + 0.311 = 0.811.', 'If p = 0, its part counts as 0, because p log p → 0.'] },
    { h: 'Information gain', p: ['After a question there are several groups. Weight the entropy of each with its share of the examples. The gain is H(before) - Σ (nᵢ/n) H(groupᵢ). We take the question with the largest gain and repeat this in each group.', 'Example: 6 yes and 6 no, so H = 1. Question P gives the groups (4 yes, 0 no) and (2 yes, 6 no). The second has H(1/4) = 0.811 and the weight 8/12. So 0.541 is left, and the gain is 0.459.', 'Question Q gives (4, 2) and (2, 4), both with H(1/3) = 0.918. The gain is only 0.082. So P is better.'], code: r`from math import log2
def H(a, b):
    return -sum(x / (a + b) * log2(x / (a + b))
                for x in (a, b) if x > 0)
def gain(groups):
    yes = sum(a for a, b in groups)
    no = sum(b for a, b in groups)
    rest = sum((a + b) * H(a, b) for a, b in groups)
    return H(yes, no) - rest / (yes + no)
print(round(gain([(4, 0), (2, 6)]), 3))
print(round(gain([(4, 2), (2, 4)]), 3))`, lang: 'py', out: '0.459\n0.082\n' },
    { h: 'The Gini value', p: ['Many programs use 1 - Σ pᵢ² instead. It is the probability that two examples, drawn at random with putting back, have different classes. A pure group has 0, and two equal classes have 0.5.', 'For question P the second group has 1 - (1/16 + 9/16) = 0.375. The weighted value is 8/12 × 0.375 = 0.25. For Q it is 1 - (4/9 + 1/9) = 0.444. The smaller value wins, so again P.'] },
    { h: 'Columns with numbers', p: ['For a column such as age, sort the values and test a limit in the middle between two neighbours. Only limits between different classes need to be tested.', 'Example: 2, 5, 6, 9, 11 with the classes A, A, B, B, B. The limit 5.5 gives two pure groups.', 'Only the order of the values matters. So trees do not need scaling.'] },
    { h: 'Weak points', p: ['The method is greedy. It takes the best question now and does not look ahead. So the tree need not be the smallest possible one.', 'The gain prefers columns with many values. The roll number puts every student into a pure group of one, but it says nothing about new students. The gain ratio corrects this. It divides the gain by the entropy of the division itself.', 'A full tree also learns accidental details of the training data. It has a low bias but a high variance. So stop early, or cut off weak branches afterwards, which is called pruning.'] },
    { h: 'Many trees together', p: ['A random forest builds many trees. Each one gets a random sample of the rows, and at each question only some random columns may be used. At the end the trees vote.', 'Their accidental errors are different and partly cancel each other, as in the mean of many measurements. So the variance falls. But the forest can no longer be read as easily as one tree.'] },
  ],
  words: [['pure group', 'all members have the same class'], ['entropy', 'how mixed a group is, in bits'], ['information gain', 'how much entropy a question removes'], ['Gini value', '1 - Σ p²'], ['greedy', 'takes the best step now, without looking ahead'], ['pruning', 'cutting off weak branches'], ['random forest', 'many different trees that vote']],
  ask: [['What is the entropy of a group with 5 yes and 5 no?', '1 bit.'], ['What is the Gini value of a group with the shares 0.8 and 0.2?', '1 - (0.64 + 0.04) = 0.32.'], ['A question divides 10 examples into two pure groups. What is the entropy afterwards?', '0.']],
},
validation: {
  parts: [
    { h: 'Learning or memorising', p: ['A student who has learned the answers of one paper by heart gets 100% on this paper. It says nothing about the next one. A model can also memorise its training data.', 'We want a model that works on new data. So we always test it with examples that were not used for training.'] },
    { h: 'Underfitting and overfitting', p: ['If a model is too simple, it cannot describe the pattern. It is bad on the training data and on new data. This is underfitting.', 'If a model is too flexible, it also learns the noise, the accidental part of the data. It is very good on the training data but bad on new data. This is overfitting.', 'So compare the two errors. Both high: underfitting. Training error low and test error high: overfitting.'], pic: r`   error
    | *                         *  new data
    |  *                     *
    |    *                *
    | o     *         *
    |    o      *  *
    |        o
    |            o    o    o    o  training
    +-------------------------------> flexible
     underfitting        overfitting` },
    { h: 'Bias and variance', p: ['Imagine that we train the same kind of model on many different samples. The bias is the difference between the average prediction and the truth. The variance says how much the predictions differ from sample to sample.', 'For the squared error: expected error = bias² + variance + noise. Write the error as noise + (truth - average) + (average - prediction), square it and take the mean. The mixed terms vanish, because noise and deviations have the mean 0 and are independent of each other.', 'More flexibility lowers the bias and raises the variance. So the best model lies in between. More training data lowers the variance, but it cannot repair a model that is too simple.'] },
    { h: 'Cross-validation', p: ['If we set aside one part for testing, we lose data, and the result depends on which part it was. k-fold cross-validation uses all data. Divide it into k parts. Train k times, each time with another part as the test, and take the mean of the k errors.', 'With k = n every example is the test part once. This is called leave-one-out. It needs n trainings.', 'To compare 6 settings with 10 folds, 60 trainings are needed, and one more for the final model with all data.'] },
    { h: 'Three parts of the data', p: ['If you try many settings and choose the one that is best on the test data, this result is too good, because it was partly luck. So divide into three parts: training data for the weights, validation data for settings such as λ or k, and test data that is used only once, at the very end.', 'Cross-validation can take the place of the validation data. Scaling and the choice of columns must be done inside each fold, only with its training part.'] },
    { h: 'Accuracy can deceive', p: ['Of 1000 people 20 are ill. A test finds 15 of them (true positives, TP) and misses 5 (false negatives, FN). It gives a false alarm for 30 healthy people (FP), and 950 are correctly called healthy (TN).', 'The accuracy is 965/1000 = 96.5%. But a model that calls everybody healthy has 98%, and it is useless.', 'Precision asks: how many of the alarms are right? TP / (TP + FP) = 15/45 = 0.33. Recall asks: how many of the ill are found? TP / (TP + FN) = 15/20 = 0.75. F1 = 2PR / (P + R) = 0.46 is their harmonic mean. It is low if one of the two is low.'], code: r`TP, FN, FP, TN = 15, 5, 30, 950
n = TP + FN + FP + TN
P, R = TP / (TP + FP), TP / (TP + FN)
print((TP + TN) / n, (TN + FP) / n)   # test, "all healthy"
print(round(P, 2), R, round(2 * P * R / (P + R), 2))`, lang: 'py', out: '0.965 0.98\n0.33 0.75 0.46\n' },
  ],
  words: [['overfitting', 'the model has also learned the noise'], ['bias', 'the error of the average prediction'], ['variance', 'how much predictions change with the sample'], ['k-fold', 'k trainings, each with another test part'], ['leave-one-out', 'k-fold with k = n'], ['precision', 'the share of the alarms that are right'], ['recall', 'the share of the real cases that are found']],
  ask: [['The training error is 20% and the test error 21%, but 5% should be possible. What is this?', 'Underfitting. Both errors are high.'], ['How many trainings does 5-fold cross-validation need for 3 settings?', '15, and 1 more for the final model.'], ['TP = 8, FP = 2 and FN = 8. What are precision and recall?', '0.8 and 0.5.']],
},
neural: {
  parts: [
    { h: 'From one neuron to a network', p: ['Logistic regression can draw only a straight border. For pictures and speech this is not enough. The idea of a neural network is to connect many such simple units, so that together they can describe complicated functions.', 'A neuron computes z = w₁x₁ + w₂x₂ + ... + b and then a = g(z). The w are weights, b is the bias, and g is the activation function. Usual choices are the sigmoid, tanh with values from -1 to 1, and ReLU, which is max(0, z).'] },
    { h: 'Layers', p: ['Neurons are arranged in layers. Each neuron of a layer receives all outputs of the layer before. In matrix form this is z = Wx + b and a = g(z). Layers between input and output are called hidden.', 'A layer with n inputs and m neurons has n × m weights and m biases, so (n + 1)m numbers. A network with 4 inputs, 5 hidden neurons and 3 outputs has 5 × 5 + 6 × 3 = 43. The inputs themselves are no neurons and have no weights.'], pic: r`   inputs      hidden        output

     x1  ------ (h1) \
         \  /         \
          \/           (y) ---> prediction
          /\          /
         /  \        /
     x2  ------ (h2)` },
    { h: 'Why the activation must be curved', p: ['If g(z) = z, two layers give W₂(W₁x) = (W₂W₁)x. The product is only one matrix, so the whole network is as weak as one layer.', 'XOR shows the difference. Its value is 1 if exactly one of x₁ and x₂ is 1. No straight line separates (0, 0) and (1, 1) from (0, 1) and (1, 0). But one hidden layer with ReLU is enough: h₁ = ReLU(x₁ + x₂), h₂ = ReLU(x₁ + x₂ - 1) and y = h₁ - 2h₂.'], code: r`def relu(z):
    return max(0, z)
for x1, x2 in [(0, 0), (0, 1), (1, 0), (1, 1)]:
    h1 = relu(x1 + x2)
    h2 = relu(x1 + x2 - 1)
    print(x1, x2, h1 - 2 * h2)`, lang: 'py', out: '0 0 0\n0 1 1\n1 0 1\n1 1 0\n' },
    { h: 'Learning: whose fault is it?', p: ['The network makes a prediction, and the loss L measures the error. For gradient descent we need the derivative of L with respect to every weight. Backpropagation computes all of them in one pass from the output back to the input. It is the chain rule, used in a clever order.', 'For each neuron let δ be the derivative of L with respect to its z. Then the derivative for a weight is δ of the neuron at its end × output of the neuron at its start.'] },
    { h: 'An example with numbers', p: ['Let h = ReLU(w₁x + b₁), ŷ = w₂h + b₂ and L = ½(ŷ - y)². The numbers are x = 2, w₁ = 1.5, b₁ = -1, w₂ = 2, b₂ = 1 and y = 3.', 'Forward: z = 2, h = 2, ŷ = 5 and L = 2. Backward: the derivative with respect to ŷ is ŷ - y = 2. For w₂ multiply by h: 4. For z multiply by w₂ and by the slope of ReLU, which is 1 for z > 0: 4. For w₁ multiply by x: 8.', 'The program changes w₁ a little in both directions and measures the slope. This test finds most mistakes in a backpropagation.'], code: r`def loss(w1, b1=-1, w2=2, b2=1, x=2, y=3):
    h = max(0, w1 * x + b1)
    return 0.5 * (w2 * h + b2 - y) ** 2
e = 0.001
print(loss(1.5))
print(round((loss(1.5 + e) - loss(1.5 - e)) / (2 * e), 4))`, lang: 'py', out: '2.0\n8.0\n' },
    { h: 'Difficulties in training', p: ['The slope of the sigmoid is at most 0.25. Going back through many layers multiplies many such small numbers, and the first layers hardly learn. This is the vanishing gradient. ReLU helps, because its slope is 1 for z > 0.', 'If all weights start with the same value, all neurons of a layer receive the same gradients and stay equal. So start with small random numbers.'] },
    { h: 'Batches and epochs', p: ['Computing the gradient from all examples for every step is slow. So the data is divided into batches, and each batch gives one step. One pass through all examples is called an epoch.', 'With 930 examples and a batch size of 64, one epoch has 930/64 = 14.5, rounded up, so 15 steps. Three epochs have 45 steps.'] },
  ],
  words: [['weight, bias', 'the numbers that are learned'], ['activation function', 'the curved function after the sum'], ['ReLU', 'max(0, z)'], ['hidden layer', 'a layer between input and output'], ['backpropagation', 'the chain rule from the output back to the input'], ['vanishing gradient', 'the derivatives become too small in the first layers'], ['epoch', 'one pass through all training examples'], ['batch', 'the examples that are used for one step']],
  ask: [['A network has 3 inputs, 4 hidden neurons and 1 output, all with biases. How many numbers are learned?', '(3 + 1) × 4 + (4 + 1) × 1 = 21.'], ['ReLU neuron with w = (1, -2) and b = 1. What is the output for (3, 1)?', '3 - 2 + 1 = 2.'], ['Why is a network with g(z) = z no better than one layer?', 'The product of the matrices is again one matrix.']],
},
clustering: {
  parts: [
    { h: 'Groups without given classes', p: ['Until now every training example had a known answer. Often there is none. A shop knows what its customers buy, but nobody has told it which kinds of customers exist. Clustering looks for groups whose members are similar to each other. It is called unsupervised, because no correct answers are given.', 'Similar means: a small distance. So scale the columns first, as for k-NN.'] },
    { h: 'k-means', p: ['Choose the number of groups k and k starting centres. Then repeat two steps. First, each point goes to its nearest centre. Second, each centre moves to the mean of its points. Stop when nothing changes.', 'Example: 1, 2, 4, 9, 10, 15 with k = 2 and the starting centres 1 and 2. In the first round, only 1 goes to the first centre. All others go to the second, whose mean is 40/5 = 8.', 'In the second round 4 is nearer to 1 (distance 3) than to 8 (distance 4). The groups are 1, 2, 4 and 9, 10, 15, with the means 2.33 and 11.33. After that nothing changes.'], code: r`x = [1, 2, 4, 9, 10, 15]
c = [1, 2]
while True:
    groups = [[], []]
    for p in x:
        near = 0 if abs(p - c[0]) <= abs(p - c[1]) else 1
        groups[near].append(p)
    new = [round(sum(g) / len(g), 2) for g in groups]
    print(groups, new)
    if new == c: break
    c = new`, lang: 'py', out: '[[1], [2, 4, 9, 10, 15]] [1.0, 8.0]\n[[1, 2, 4], [9, 10, 15]] [2.33, 11.33]\n[[1, 2, 4], [9, 10, 15]] [2.33, 11.33]\n' },
    { h: 'Why it always stops', p: ['Let S be the sum of the squared distances of all points to their centres. In the first step each point chooses the nearest centre, so S cannot grow. In the second step the centre moves to the mean, and the mean is the point with the smallest sum of squared distances. So again S cannot grow.', 'There are only finitely many ways to divide the points, so the method must stop.', 'But it can stop at a poor division. Take the corners (0, 0), (0, 1), (4, 0) and (4, 1) of a rectangle and the centres (2, 0) and (2, 1). Each centre keeps its two points, and S = 4 × 2² = 16. The better division left and right has S = 4 × 0.5² = 1. So start several times and keep the best result.'] },
    { h: 'Choosing k, and the limits', p: ['S becomes smaller with every additional centre, and it is 0 if every point has its own. So the smallest S does not tell the right k. Draw S against k and look for the bend, after which S falls only slowly. This is called the elbow.', 'k-means divides space by straight borders between the centres. So it works for compact groups of similar size. It cannot find a ring around another group.'] },
    { h: 'k-medoids', p: ['The mean is pulled strongly by an extreme value. k-medoids uses a data point as the centre: the one with the smallest sum of distances to the others in its group.', 'For 1, 2, 3, 50 the mean is 14, far from all points. The sums of the distances are 52, 50, 50 and 144. So 2 or 3 is the medoid. Since no mean is needed, any kind of distance can be used.'] },
    { h: 'Hierarchical clustering', p: ['Here k is not needed at the beginning. Bottom-up: every point starts as its own group, and in each step the two nearest groups are joined. After n - 1 joins one group is left. The tree of the joins is called a dendrogram. Cut it at any height to get the groups. Top-down works the other way, by splitting.', 'What is the distance of two groups? Single linkage takes the nearest pair, complete linkage the farthest pair, and average linkage the mean over all pairs.', 'Example: 0, 3, 5, 10. Both methods first join 3 and 5 at the distance 2. Single: 0 joins at 3, then 10 at 5. Complete: 0 to {3, 5} is 5 and 10 to {3, 5} is 7, so 0 joins at 5. The last join is at 10 - 0 = 10.'], pic: r`   single                complete
   5 |    +-------+      10 |   +------+
   3 | +--+--+    |       5 | +-+--+   |
   2 | |   +-+-+  |       2 | |  +-+-+ |
     | 0   3   5  10        | 0  3   5 10` },
    { h: 'Which linkage?', p: ['Single linkage needs only one near pair. So a thin chain of points can connect two groups that are really separate. Complete linkage looks at the farthest pair and prefers compact groups.', 'In the exam, write a table of distances. After each join, the row of the new group is the minimum of the two old rows for single linkage, and the maximum for complete linkage.'] },
  ],
  words: [['unsupervised', 'learning without given answers'], ['centre', 'the mean of a group in k-means'], ['medoid', 'the data point with the smallest sum of distances'], ['elbow', 'the bend in the curve of S against k'], ['dendrogram', 'the tree of the joins'], ['single linkage', 'the distance of the nearest pair'], ['complete linkage', 'the distance of the farthest pair']],
  ask: [['A group has the points 2, 4 and 9. Where is its centre in k-means?', 'At 15/3 = 5.'], ['The groups are {1, 2} and {6, 9}. What are the single and the complete linkage distance?', '4 and 8.'], ['How many joins lead from 12 points to 3 groups?', '12 - 3 = 9.']],
},
pca: {
  parts: [
    { h: 'Too many columns', p: ['A table with 50 columns cannot be drawn, and many models become slow and unreliable with it. But columns often repeat each other. Height in cm and height in inches contain the same information.', 'Principal component analysis, PCA, builds new columns from mixtures of the old ones. A few of them often keep most of the information. Here "information" means variance: a column in which all values are nearly equal tells us little.'] },
    { h: 'The direction with the largest variance', p: ['First subtract the mean from each column, so that the centre of the data is 0. Let w be a direction with |w| = 1. The coordinate of a point x along w is the dot product w·x.', 'If S is the covariance matrix, the variance of these coordinates is wᵀSw. We know from the quadratic forms that on |w| = 1 its largest value is the largest eigenvalue of S, and that it is reached at the eigenvector.', 'So the first principal component is the eigenvector for the largest eigenvalue, and this eigenvalue is the variance along it. The second component is the eigenvector for the next eigenvalue. S is symmetric, so the components are perpendicular to each other.'] },
    { h: 'Example', p: ['Let S have the rows 5 2 and 2 2. Its trace is 7 and its determinant is 6, so the eigenvalues are 6 and 1. For 6: -x + 2y = 0, so the direction is (2, 1), and with the length 1 it is (2, 1)/√5 = (0.894, 0.447).', 'The program finds the same without solving an equation. It multiplies a vector by S again and again, and each time makes its length 1. The part along the largest eigenvalue wins. This is called power iteration.'], code: r`S = [[5, 2], [2, 2]]
v = [1.0, 0.0]
for step in range(50):
    v = [S[0][0] * v[0] + S[0][1] * v[1],
         S[1][0] * v[0] + S[1][1] * v[1]]
    size = (v[0] ** 2 + v[1] ** 2) ** 0.5
    v = [a / size for a in v]
print([round(a, 3) for a in v], round(size, 3))`, lang: 'py', out: '[0.894, 0.447] 6.0\n' },
    { h: 'How much is kept?', p: ['The total variance is the sum of the variances of all columns. This is the trace of S, and so also the sum of all eigenvalues. The first k components keep the share (λ₁ + ... + λₖ) / (λ₁ + ... + λ_d).', 'In the example the first component keeps 6/7 = 86%. To answer such a question you need only the eigenvalues, or the trace and the largest eigenvalue.'] },
    { h: 'New coordinates and back', p: ['Let the mean be (4, 3) and take the point (9, 8). Centred it is (5, 5). Its new coordinate is (5, 5)·(2, 1)/√5 = 15/√5 = 6.71. We store one number instead of two.', 'To go back, multiply by the direction: 15/√5 × (2, 1)/√5 = 3 × (2, 1) = (6, 3). Add the mean: (10, 6). The point has moved by (1, -2). This is the error, and it is perpendicular to the component.', 'Of all directions, the first component has the smallest mean squared error. The total variance is fixed, so the largest variance kept means the smallest loss.'], pic: r`   (9, 8)                    original
     |  subtract the mean
   (5, 5)
     |  dot product with w
    6.71                     stored
     |  times w, add the mean
   (10, 6)                   nearly the original` },
    { h: 'The connection with the SVD', p: ['Let X be the centred table with n rows. Then S = XᵀX / (n - 1). So the components are the columns of V in X = UΣVᵀ, and λᵢ = σᵢ² / (n - 1). In practice PCA is usually computed in this way.'] },
    { h: 'What to be careful about', p: ['Variance depends on the unit. If one column is measured in grams instead of kilograms, its variance grows by a million, and it alone forms the first component. With different units, scale each column to the standard deviation 1 first.', 'PCA does not know the classes. The direction that separates two classes best may have a small variance and be dropped. If classes are given, LDA looks for the separating direction.', 'The new columns are uncorrelated, but each one is a mixture of all old columns. So it is often hard to say what it means.'] },
  ],
  words: [['covariance matrix S', 'variances on the diagonal, covariances beside it'], ['principal component', 'an eigenvector of S'], ['explained share', 'eigenvalues kept / all eigenvalues'], ['trace', 'the total variance'], ['centred', 'the mean has been subtracted'], ['uncorrelated', 'the covariance is 0']],
  ask: [['The eigenvalues are 7, 2 and 1. Which share do the first two components keep?', '9 / 10 = 90%.'], ['S has the rows 6 2 and 2 6. What is the variance along the first component?', 'The eigenvalues are 8 and 4, so 8.'], ['Why must columns with different units be scaled first?', 'Otherwise the column with the largest numbers decides almost alone.']],
},
aisearch: {
  parts: [
    { h: 'A problem as a path', p: ['Many tasks have the same form. There is a start state, there are steps with costs that lead to other states, and there is a goal. Planning a journey, solving a puzzle and moving a robot arm are examples. The solution is a path from the start to the goal.', 'The states and steps form a graph, often much too large to store. A search method explores only a part of it. The methods differ in one point: which of the known, not yet opened nodes comes next?'] },
    { h: 'Search without a hint', p: ['Breadth-first search opens the nodes level by level. It finds the path with the fewest steps. But it must store a whole level: with b branches and the goal at depth d, time and space are O(bᵈ).', 'Depth-first search follows one branch to its end. It needs only the nodes of one path and their neighbours, O(bm) for the largest depth m. But it can follow an endless branch, and its path need not be short.', 'Uniform cost search always opens the node with the smallest cost g(n) from the start. This is the method of Dijkstra, and it finds the cheapest path.'] },
    { h: 'Iterative deepening', p: ['Run depth-first search with the limit 0, then 1, then 2, and so on, until the goal is found. This needs little space and still finds the fewest steps.', 'It seems wasteful to repeat the upper levels. But most nodes are in the last level. For b = 10 and d = 5, breadth-first search creates 111,111 nodes, and iterative deepening 123,456, only 11% more.'] },
    { h: 'A hint: the heuristic', p: ['A heuristic h(n) is an estimate of the cost from n to the goal. For a journey, take the straight-line distance. Greedy search opens the node with the smallest h. It is often quick, but it ignores what has already been paid.', 'A* uses both: f(n) = g(n) + h(n). g is the real cost so far, and h is the estimate of the rest. So f estimates the cost of the whole path through n. A* always opens the node with the smallest f, and it stops when the goal is opened, not when it is first seen.'] },
    { h: 'Example', p: ['In the graph below, the program prints each opened node with its g and f. A* opens S, A, B, C, G and finds the cost 8. Note that B is first seen with g = 4, and then a cheaper way through A gives g = 3.', 'Greedy search would go from S to B (h = 4) and directly to G, with the cost 4 + 7 = 11.'], code: r`import heapq
graph = {'S': {'A': 1, 'B': 4}, 'A': {'B': 2, 'C': 6},
         'B': {'C': 2, 'G': 7}, 'C': {'G': 3}, 'G': {}}
h = {'S': 7, 'A': 6, 'B': 4, 'C': 2, 'G': 0}
todo, closed = [(h['S'], 0, 'S')], set()
while todo:
    f, g, n = heapq.heappop(todo)
    if n in closed: continue
    closed.add(n)
    print(n, g, f)
    if n == 'G': break
    for m, cost in graph[n].items():
        heapq.heappush(todo, (g + cost + h[m], g + cost, m))`, lang: 'py', out: 'S 0 7\nA 1 7\nB 3 7\nC 5 7\nG 8 8\n' },
    { h: 'When is A* right?', p: ['h is admissible if it is never larger than the true remaining cost. Then A* on a search tree finds the cheapest path. The reason: on the cheapest path, with the cost C, there is always an open node with f = g + h ≤ C. A more expensive goal has f > C. So it is not opened before.', 'h is consistent if h(n) ≤ c(n, m) + h(m) for every step from n to m. Then f never falls along a path, and no node has to be opened twice. Consistent with h(goal) = 0 implies admissible.', 'In the example the true remaining costs are 8, 7, 5, 3 and 0. All values of h are smaller or equal.'] },
    { h: 'Good heuristics', p: ['h = 0 is admissible, but then A* is only uniform cost search. The larger an admissible h is, the fewer nodes are opened. If h₁ and h₂ are admissible, max(h₁, h₂) is admissible too and at least as good. The sum can be too large.', 'A heuristic is often found by making the problem easier. If streets are replaced by straight lines, the cost can only fall, so the result is admissible.'] },
  ],
  words: [['state', 'one situation of the problem'], ['g(n)', 'the cost from the start to n'], ['h(n)', 'the estimated cost from n to the goal'], ['A*', 'opens the node with the smallest g + h'], ['admissible', 'h is never too large'], ['consistent', 'h(n) ≤ c(n, m) + h(m) for every step'], ['iterative deepening', 'depth-first search with growing limits']],
  ask: [['Which method is A* with h = 0?', 'Uniform cost search.'], ['The true remaining cost from n is 6. May h(n) be 6, and may it be 7?', '6 is admissible, 7 is not.'], ['A step from n to m costs 2, h(n) = 9 and h(m) = 5. Is h consistent?', 'No, because 9 > 2 + 5.']],
},
games: {
  parts: [
    { h: 'An opponent who thinks', p: ['In a normal search problem only we decide. In a game for two, every second move belongs to the opponent, who wants the opposite. A plan that works only if he makes a mistake is not a good plan.', 'So we look for the best result that we can get against the best play. We consider games in which both see everything and one wins what the other loses.'] },
    { h: 'Minimax', p: ['Call the players MAX and MIN. MAX wants a large result, and MIN a small one. Draw the tree of all moves. Each leaf has a number, the result of the game.', 'Work from the leaves up to the root. At a node where MAX moves, take the largest value of the children. At a node where MIN moves, take the smallest. The value of the root is the result if both play perfectly.', 'In the tree below, the MIN nodes have the values 5, 4 and 6. So MAX chooses the third move, and the root has the value 6.'], pic: r`                     MAX 6
              /        |        \
        MIN 5        MIN 4        MIN 6
       / | \        / | \        / | \
      5  8  6      4  9  7      6  7  9` },
    { h: 'The cost', p: ['With b moves at each node and m moves in all, the tree has bᵐ leaves. Depth-first search needs only the space O(bm), but it must visit all leaves.', 'In chess b is about 35. So the full tree is impossible. Programs stop at some depth and estimate the position with an evaluation function, for example from the pieces that are left.'] },
    { h: 'What need not be seen', p: ['Go through the tree from left to right. After the first MIN node, MAX is sure of 5. Now the second MIN node shows a 4. MIN will take 4 or something smaller there. So MAX will never choose this move, whatever the other leaves are. We can skip 9 and 7.', 'This is alpha-beta pruning. Alpha is the value of which MAX is already sure on the way to this node, and beta the value of which MIN is already sure. As soon as alpha ≥ beta, the rest of the node is skipped.', 'The value of the root is always the same as without pruning.'] },
    { h: 'A program', p: ['The program counts the leaves it looks at. With the order of the picture it needs 7 of 9. If the best move comes first, 5 are enough.'], code: r`def value(node, alpha, beta, is_max):
    if isinstance(node, int):
        seen.append(node)
        return node
    for child in node:
        v = value(child, alpha, beta, not is_max)
        if is_max: alpha = max(alpha, v)
        else:      beta = min(beta, v)
        if alpha >= beta: break
    return alpha if is_max else beta

a, b, c = [5, 8, 6], [4, 9, 7], [6, 7, 9]
for tree in [[a, b, c], [c, a, b]]:
    seen = []
    print(value(tree, -99, 99, True), len(seen), seen)`, lang: 'py', out: '6 7 [5, 8, 6, 4, 6, 7, 9]\n6 5 [6, 7, 9, 5, 4]\n' },
    { h: 'How much is saved?', p: ['It depends on the order. In the worst order nothing is skipped. In the best order, alpha-beta looks at b^⌈m/2⌉ + b^⌊m/2⌋ - 1 leaves. For b = 3 and m = 2 this is 3 + 3 - 1 = 5, as in the program.', 'This is about b^(m/2), the root of bᵐ. So in the same time a program can look about twice as deep. That is why good programs first try the moves that look best.'] },
    { h: 'Dice in the game', p: ['If chance decides at some nodes, the value of such a node is the expected value: each child multiplied by its probability. MAX and MIN nodes stay as before.', 'Example: a move leads to 10 or 0 with the probability 1/2 each, so it is worth 5. Another leads to 4 with 0.75 and to 12 with 0.25. It is worth 3 + 3 = 6 and is better on average.'] },
  ],
  words: [['MAX, MIN', 'the players who want a large and a small result'], ['minimax value', 'the result if both play perfectly'], ['alpha', 'the value MAX is already sure of'], ['beta', 'the value MIN is already sure of'], ['pruning', 'skipping branches that cannot matter'], ['evaluation function', 'an estimate for a position that is not finished'], ['chance node', 'its value is the expected value']],
  ask: [['A MIN node has the children 7, 3 and 5. What is its value?', '3.'], ['Alpha is 8, and the first child of a MIN node has the value 6. What happens?', 'The other children are skipped, because beta = 6 ≤ alpha.'], ['Can pruning change the value of the root?', 'No, never.']],
},
bayesnets: {
  parts: [
    { h: 'A table that is too large', p: ['20 yes/no variables have 2²⁰ combinations, more than a million. Nobody can measure a probability for each of them. But most variables influence each other only indirectly.', 'A Bayesian network draws these influences as a graph. Each variable is a node, and an arrow A → B says that B depends directly on A. A is then called a parent of B. There are no cycles.'] },
    { h: 'The joint probability as a product', p: ['Each node has a table with its probabilities for every combination of values of its parents. Then P(x₁, ..., xₙ) is the product of P(xᵢ | parents of xᵢ) over all nodes.', 'This follows from the general chain rule P(x₁) P(x₂ | x₁) P(x₃ | x₁, x₂) ... In an order with parents first, the other earlier variables do not matter once the parents are known.', 'A yes/no node with k parents needs 2ᵏ numbers. Example: rain R and sprinkler S have no parents, and wet grass W has both. This needs 1 + 1 + 4 = 6 numbers instead of 7 for the full table. With many variables the difference becomes enormous.'], pic: r`   R (rain)      S (sprinkler)
   P(r) = 0.2    P(s) = 0.1
         \        /
          v      v
          W (wet)
   P(w | r, s) = 0.99    P(w | r, no s) = 0.9
   P(w | no r, s) = 0.8  P(w | no r, no s) = 0` },
    { h: 'Exact inference: summing out', p: ['We see that the grass is wet and ask for P(r | w) = P(r, w) / P(w). The sprinkler was not observed, so it is a hidden variable. Add up over both of its values.', 'P(r, w) = 0.2 × 0.1 × 0.99 + 0.2 × 0.9 × 0.9 = 0.0198 + 0.162 = 0.1818. P(no r, w) = 0.8 × 0.1 × 0.8 + 0 = 0.064. So P(w) = 0.2458 and P(r | w) = 0.74.'], code: r`pr, ps = 0.2, 0.1
pw = {(1, 1): 0.99, (1, 0): 0.9, (0, 1): 0.8, (0, 0): 0.0}
def joint(r, s):                    # with w = true
    return ((pr if r else 1 - pr) *
            (ps if s else 1 - ps) * pw[r, s])
wet = sum(joint(r, s) for r in (0, 1) for s in (0, 1))
print(round((joint(1, 0) + joint(1, 1)) / wet, 3))
print(round(joint(1, 1) / (joint(0, 1) + joint(1, 1)), 3))`, lang: 'py', out: '0.74\n0.236\n' },
    { h: 'Explaining away', p: ['Now we also learn that the sprinkler was on. P(r | w, s) = 0.0198 / (0.0198 + 0.064) = 0.236. The probability of rain falls from 0.74 to 0.236. The sprinkler already explains the wet grass.', 'Before we knew anything about the grass, rain and sprinkler were independent. Knowing their common effect makes them dependent.'] },
    { h: 'Reading independence from the arrows', p: ['There are three patterns with a middle node B. Chain A → B → C: A and C are dependent, but if B is known, they are independent. Fork A ← B → C: the same. B is a common cause.', 'Collider A → B ← C: it is the other way round. A and C are independent, but become dependent if B, or something below B, is known.', 'In a larger network check every path between two nodes. They are surely independent if each path is blocked by at least one of its middle nodes. This is called d-separation.'], pic: r`                     B unknown    B known
   A -> B -> C       dependent    independent
   A <- B -> C       dependent    independent
   A -> B <- C       independent  dependent` },
    { h: 'Variable elimination', p: ['In a large network, do not write out the whole joint table. Remove the hidden variables one after the other. Multiply only the tables that contain the variable, sum over its values, and continue with the new, smaller table.', 'Example: A → B → C with P(a) = 0.5, P(b | a) = 0.6, P(b | no a) = 0.2, P(c | b) = 0.9 and P(c | no b) = 0.1. Remove A: P(b) = 0.3 + 0.1 = 0.4. Remove B: P(c) = 0.4 × 0.9 + 0.6 × 0.1 = 0.42.', 'The order changes the amount of work but not the result. In general exact inference is NP-hard, but in tree-shaped networks it is fast.'] },
    { h: 'The Markov blanket', p: ['The Markov blanket of a node contains its parents, its children, and the other parents of its children. If all these are known, the node is independent of all other variables in the network.', 'The other parents belong to it because of explaining away. For R in our network the blanket is W and S.'] },
  ],
  words: [['parent', 'a node from which an arrow leads to this one'], ['evidence', 'the variables whose values we have seen'], ['hidden variable', 'neither asked for nor observed, it is summed out'], ['collider', 'two arrows meet at the node'], ['explaining away', 'one known cause makes the other less likely'], ['d-separation', 'every path between two nodes is blocked'], ['Markov blanket', 'parents, children and the other parents of the children']],
  ask: [['How many numbers does a yes/no node with 4 yes/no parents need?', '2⁴ = 16.'], ['A → B → C, and B is known. Does A still tell something about C?', 'No.'], ['A → B ← C, and nothing is known. Are A and C independent?', 'Yes.']],
},
sampleinfer: {
  parts: [
    { h: 'Estimating instead of calculating', p: ['In a large Bayesian network the exact sums can take far too long. But we can use the network to invent cases, and then count. If we invent 10,000 cases and it rains in 2030 of them, P(rain) is about 0.203.', 'Such an invented case is called a sample. We lose exactness but gain speed.'] },
    { h: 'Prior sampling', p: ['Go through the nodes in an order with parents before children. At each node, take the line of its table that fits the values of its parents, and draw a value with this probability. One pass gives one complete sample.', 'In the exam, random numbers between 0 and 1 are given. Usually a variable is true if the random number is smaller than its probability.', 'Example: R → W with P(r) = 0.2, P(w | r) = 0.9 and P(w | no r) = 0.1. The numbers 0.35 and 0.07 give: 0.35 > 0.2, so no rain. Then the line for no rain: 0.07 < 0.1, so wet.'] },
    { h: 'Rejection sampling', p: ['We want P(r | w). Draw many samples, throw away those in which w is false, and count r among the rest.', 'This is correct but wasteful. Only the share P(w) is kept. Here it is 0.2 × 0.9 + 0.8 × 0.1 = 0.26. With rare evidence, such as P = 0.001, only about 10 of 10,000 samples can be used.'] },
    { h: 'Likelihood weighting', p: ['Do not draw the evidence. Fix it at its observed value, and draw only the other variables. But then we have ignored how well each sample fits the evidence. We correct this with a weight: the product of P(evidence | its parents) in this sample.', 'The reason: the true probability of the sample is the product of all tables. The sample was drawn with the product of all tables except those of the evidence. The weight is exactly the missing factor.', 'Estimate = sum of the weights with r true / sum of all weights. If 10 samples contain r twice, this gives 2 × 0.9 / (2 × 0.9 + 8 × 0.1) = 1.8/2.6 = 0.69. The exact value is 0.18/0.26, also 0.69.'], code: r`import random
random.seed(1)
with_r = all_w = 0.0
for i in range(100000):
    r = random.random() < 0.2
    weight = 0.9 if r else 0.1    # P(w | r), w is fixed
    all_w += weight
    if r: with_r += weight
print(round(with_r / all_w, 2))`, lang: 'py', out: '0.69\n' },
    { h: 'A weakness of the weights', p: ['The nodes above the evidence are drawn without knowing it. If the evidence is very unlikely for most samples, nearly all weights are tiny, and a few large ones decide everything. Then many samples give only a poor estimate.'] },
    { h: 'Gibbs sampling', p: ['Gibbs sampling does not start anew each time. Begin with any values for the hidden variables and keep the evidence fixed. Then repeat: choose one hidden variable and draw it again, given the present values of all the others. For this only its Markov blanket is needed.', 'After many steps, the states appear with the correct probabilities given the evidence, if every state can be reached. The first rounds are dropped, because they still depend on the start.', 'This is one of the methods called Markov chain Monte Carlo.'] },
    { h: 'How exact is the estimate?', p: ['As in statistics, the typical error falls with 1/√N, where N is the number of independent samples. For half the error you need four times as many samples.', 'In rejection sampling only the kept samples count. In Gibbs sampling neighbouring samples are similar, so more of them are needed.'] },
  ],
  words: [['sample', 'one invented case with a value for every variable'], ['evidence', 'the observed values'], ['rejection', 'throwing away samples that do not fit'], ['weight', 'the product of P(evidence | parents)'], ['Gibbs sampling', 'draws one variable at a time again'], ['Markov chain', 'each state depends only on the one before']],
  ask: [['300 samples fit the evidence, and in 120 of them the query is true. What is the estimate?', '120 / 300 = 0.4.'], ['What happens to the evidence in likelihood weighting?', 'It is fixed and not drawn.'], ['N is multiplied by 9. What happens to the typical error?', 'It becomes 3 times smaller.']],
},
};
