import type { Easy } from './easy';
const r = String.raw;
export const EASY_GA: Record<string, Easy> = {
english: {
  parts: [
    { h: 'What is tested', p: ['General Aptitude gives 15 of the 100 marks in every GATE paper, and a part of these questions tests English. The questions are short: fill a gap, find the correct sentence, choose a word, put sentences in order.', 'You do not need a large vocabulary for most of them. You need a few rules, and the habit of looking at the structure of a sentence before you decide by feeling.'] },
    { h: 'The verb follows the head of the subject', p: ['The subject of a sentence can be a long group of words. One noun in it is the head, and the other words describe it. In "the quality of these mangoes", the head is quality. The verb agrees with the head: "The quality of these mangoes is good."', 'So cover everything between the head and the verb. Words such as "of the books", "with his friends" or "as well as her brothers" do not change the number: "Meena, as well as her brothers, is here."', 'Each, every, either, neither and one of take the singular: "One of my friends lives in Delhi." With "or" and "nor", the verb follows the nearer noun: "Neither the teacher nor the students were late."'] },
    { h: 'a, an, the', p: ['"An" stands before a vowel sound, and "a" before a consonant sound. The sound decides, not the letter. So it is an hour and an honest man, because the h is silent. And it is a university and a European, because these words begin with the sound of y in "you".', '"The" points to something that the reader can identify: "I bought a book. The book was cheap."'] },
    { h: 'Time and conditions', p: ['"Since" takes a starting point, and "for" takes a length: since 2015, for ten years. With both, English uses "has lived" for something that still goes on: "He has lived here since 2015."', 'If two things happened in the past, "had" can mark the earlier one: "The train had left before we arrived."', 'Conditions come in three forms. Real: "If it rains, we will stay." Imagined now: "If I were you, I would apply." Imagined in the past: "If I had known, I would have come." The two halves must belong to the same form.'], pic: r`   if ...               main part
   it rains             we will stay
   I were you           I would apply
   I had known          I would have come` },
    { h: 'Choosing a word', p: ['First decide what kind of word the gap needs. After "will not" comes a verb, after "its" comes a noun. So: "The rule will not affect them. Its effect is small." Affect is usually the verb, and effect is usually the noun.', 'Then decide whether the word must be positive or negative. "Although he was ill, he gave a ___ speech" needs something good, because "although" announces a contrast. Words such as but, although and however turn the direction. Words such as so, therefore and because keep it.', 'Many prepositions are fixed: good at, afraid of, depend on, different from, interested in. Learn them together with the word.'] },
    { h: 'Words that you do not know', p: ['Parts of a word often help. "in-", "un-" and "dis-" often mean not, "re-" means again, "pre-" before, "mis-" wrongly. But test the meaning in the sentence. "Invaluable" does not mean worthless. It means extremely valuable.', 'An idiom is a group of words with a meaning of its own. "To break the ice" means to end the silence between people who have just met.'] },
    { h: 'Putting sentences in order', p: ['Look for words that point back: he, it, this, there, so, but. Such a sentence cannot be the first one, and what it points to must stand before it. The first sentence usually introduces a person or a thing by name.', 'In the example, only Q introduces Asha and the office. "It was locked" needs the door from S. "So she waited" gives the result of P. The order is Q, S, P, R. Then read the whole text once in this order.'], lang: 'text', code: r`P  It was locked.
Q  Asha reached the office at 8.
R  So she waited outside.
S  She tried the door.` },
  ],
  words: [['head', 'the main noun of the subject'], ['agree', 'verb and subject have the same number'], ['singular', 'the form for one thing'], ['article', 'a, an or the'], ['preposition', 'a small word such as at, of, on'], ['idiom', 'a group of words with a meaning of its own'], ['contrast', 'the second part goes against the first']],
  ask: [['"The list of names ___ on the table." is or are?', 'is. The head of the subject is list.'], ['a or an: ___ useful idea?', 'a. "Useful" begins with the sound of y.'], ['"If I ___ rich, I would travel." am or were?', 'were. The situation is only imagined.']],
},
reading: {
  parts: [
    { h: 'A text is a set of statements', p: ['In these questions you get a short text and some conclusions. The task is not to say what is true in the world. It is to say what the text supports.', 'So treat the text like the given conditions in a proof. You may use them, but you may not add anything from your own knowledge.'] },
    { h: 'What does it mean that something follows?', p: ['A conclusion follows from the text if it must be true whenever the text is true. To show that it does not follow, one counterexample is enough: a situation in which the text is true and the conclusion is false.', 'Text: "All clerks in this office can type. Some people who can type are musicians." Does it follow that some clerks are musicians? Imagine that the musicians who can type all work in other places. Both sentences are still true, but no clerk is a musician. So it does not follow.', '"It could be true" is therefore not enough.'], pic: r`   +-- people who can type -----------+
   |                                  |
   |   (clerks)        (musicians)    |
   |                                  |
   +----------------------------------+
   Both sentences hold. No clerk is a musician.` },
    { h: 'Strong and weak words', p: ['All, every, no, never, only and must are strong. Some, many, often, usually and may are weak. A conclusion must not be stronger than the text. If the text says "often ill", the option "always ill" is wrong.', 'From "all A are B" you get "some A are B", if there is at least one A. From "some" you never get "all". And "some" does not mean "some are not". It says only "at least one".', '"Only members may borrow books" means: whoever borrows is a member. It does not say that every member borrows.'] },
    { h: 'After is not because', p: ['"After the lamp was put up, there were fewer accidents." This shows an order in time, not a cause. Perhaps a new road also took away half of the cars.', 'If two things A and B happen together, there are several explanations. A causes B, or B causes A, or a third thing causes both, or it is chance. Families with many books may also have more time for their children. So books alone need not be the reason for good marks.'] },
    { h: 'Weaken, strengthen, assume', p: ['An argument leads from reasons to a claim. To weaken "X caused Y", show another cause of Y, or a case in which Y happened without X. To strengthen it, show that other causes were absent, or that Y is missing where X is missing.', 'An assumption is a statement that the argument needs but does not say. Test it by denying it. "Visit this office after 3 pm to avoid the crowd." Deny that fewer people come after 3 pm, and the advice becomes useless. So this was an assumption.'] },
    { h: 'Main idea and tone', p: ['The main idea covers the whole text. An option can be true and still be only a detail from one sentence. Say the text in one short sentence of your own, and then compare the options with it.', 'The tone is the attitude of the writer. If the praise does not fit the facts, it is ironic: "I now need four steps for what used to take one. Truly a great success."'] },
    { h: 'A method for the exam', p: ['Read the question first, then the text. For each option, look for the sentence that supports it. Cross out options that bring in something new, that are too strong, or that turn a statement round.', 'If two options are left, compare them word by word. Usually one of them says a little more than the text allows.'] },
  ],
  words: [['conclusion', 'a statement that is drawn from the text'], ['follows', 'must be true if the text is true'], ['counterexample', 'text true, conclusion false'], ['cause', 'the thing that makes another happen'], ['assumption', 'needed by the argument, but not said'], ['weaken', 'make the claim less certain'], ['ironic', 'meaning the opposite of the words']],
  ask: [['"Many students passed." Does it follow that some students failed?', 'No. The sentence is also true if all of them passed.'], ['"Every shop in this street is closed on Sunday. This shop is open today, and it is in this street." What follows?', 'Today is not Sunday.'], ['Sales rose after a new advertisement. What would weaken the claim that the advertisement was the reason?', 'Another reason, for example that the only other shop nearby closed in the same week.']],
},
quantities: {
  parts: [
    { h: 'Percentages are factors', p: ['x% means x/100. An increase by 20% is a multiplication by 1.2, and a decrease by 20% is a multiplication by 0.8. Changes that follow each other are multiplied, not added.', 'Two discounts of 20% and 10% give 0.8 × 0.9 = 0.72. So the price falls by 28%, and not by 30%, because the second discount is taken from a smaller amount.', 'To undo an increase by 25%, divide by 1.25. This is a multiplication by 0.8, so a decrease by 20% is needed.'] },
    { h: 'What is the 100%?', p: ['Change in percent = (new - old) / old. The old value is the base. From 40 to 50 is an increase of 10/40 = 25%. From 50 back to 40 is a decrease of 10/50 = 20%.', 'In each sentence, look for the word after "of" or "than". It usually names the base: "50 is 25% larger than 40".'] },
    { h: 'Ratios and mixtures', p: ['A ratio 2 : 3 : 5 means that the shares are 2k, 3k and 5k. If the sum is 600, 10k = 600 and k = 60. The shares are 120, 180 and 300.', 'In a mixture, follow the amount that you know. How many litres of a 10% salt solution must be added to 40 litres of a 25% solution to get 15%? The salt is 10 + 0.1x, and it must be 0.15 (40 + x). So 10 + 0.1x = 6 + 0.15x, and x = 80.'] },
    { h: 'Work', p: ['Days cannot be added, but work per day can. If A needs 10 days for a job and B needs 15, they do 1/10 and 1/15 of it per day. Together this is 3/30 + 2/30 = 1/6, so they need 6 days.', 'Now A works alone for 4 days, and then B joins. A has done 4/10. The remaining 6/10 need 0.6 / (1/6) = 3.6 days.', 'A pipe that empties a tank is counted with a minus.'] },
    { h: 'Speed', p: ['Average speed = whole distance / whole time. There at 30 km/h and back at 60 km/h: for a distance d, the time is d/30 + d/60 = d/20. So the average is 2d / (d/20) = 40 km/h, and not 45. More time is spent at the lower speed.', 'For two moving objects use the relative speed. Add the speeds if they move towards each other, and subtract them if they go in the same direction. Two trains of 120 m and 180 m meet with 50 km/h and 40 km/h. The relative speed is 90 km/h = 90 / 3.6 = 25 m/s. To pass each other they must cover 120 + 180 = 300 m, so it takes 12 s.'] },
    { h: 'Powers and logarithms', p: ['The last digits of the powers of a number repeat. For 3 they are 3, 9, 7, 1, and then again 3. To find the last digit of 3⁴⁷, compute 47 mod 4 = 3 and take the third digit: 7. If the remainder is 0, take the last of the four.', 'log₁₀ N tells how many digits N has: round down and add 1. For 2⁵⁰ we have 50 × 0.30103 = 15.05, so it has 16 digits.'], code: r`print(3**47 % 10, len(str(2**50)))
x = 0
while (10 + 0.1 * x) / (40 + x) > 0.15 + 1e-12:
    x += 1
print(x, round(1 / (1 / 10 + 1 / 15), 2))`, lang: 'py', out: '7 16\n80 6.0\n' },
    { h: 'Save time', p: ['If only percentages or ratios are given, choose an easy number: 100 for a price, or 60 km for a distance. The result does not depend on it.', 'At the end, test whether the answer can be true. Two workers cannot need more time than the faster one alone. An average speed lies between the lowest and the highest speed.'] },
  ],
  words: [['factor', 'the number by which a value is multiplied'], ['base', 'the value that counts as 100%'], ['ratio', 'a comparison of shares, such as 2 : 3'], ['rate', 'work or distance per unit of time'], ['relative speed', 'the speed at which a distance between two objects changes'], ['log₁₀ N', 'the exponent x with 10ˣ = N']],
  ask: [['A price rises by 10% and then again by 10%. What is the whole increase?', '1.1 × 1.1 = 1.21, so 21%.'], ['A needs 3 days and B needs 6 days. How long do they need together?', '1/3 + 1/6 = 1/2 per day, so 2 days.'], ['What is the last digit of 3²⁰?', '20 mod 4 = 0, so the last of 3, 9, 7, 1: it is 1.']],
},
charts: {
  parts: [
    { h: 'Read the frame before the numbers', p: ['A table or a chart answers only the questions for which it was made. So read the title, the headings, the unit and the note at the bottom first. "In thousands" or "in percent" changes every number.', 'Then read the question, and mark the two or three numbers that you need. Most of the other numbers are there only to cost you time.'] },
    { h: 'Absolute and relative change', p: ['We use one table in the whole guide. It shows how many things a company sold, in thousands.', 'The absolute change is new - old. The relative change is (new - old) / old. Product A grew by 10 and B grew by 15. In percent, A grew by 10/50 = 20% and B by 15/30 = 50%.', 'The two can also point to different products. 20 more on 200 is a larger absolute change than 10 more on 20, but only 10% instead of 50%.'], pic: r`   year      A     B     C    total
   2024     50    30    20     100
   2025     60    45    20     125` },
    { h: 'Share', p: ['Share = part / whole. In 2024 the share of A was 50/100 = 50%, and in 2025 it was 60/125 = 48%. So A sold more, but its share became smaller, because the total grew faster.', 'Therefore you cannot compare shares from two years as if they were amounts. First multiply each share by its own total.', 'From 50% to 48% is a fall of 2 percentage points. In relation to the 50% it is a fall of 4%. Read which of the two is asked.'] },
    { h: 'Pie charts', p: ['The full circle has 360° and stands for the whole. So angle = share × 360°, and 1% is 3.6°. In 2025 B has the share 45/125 = 36%, so its slice has 129.6°.', 'A pie chart does not show the total. Two slices of the same size in two different charts can stand for very different amounts.'] },
    { h: 'Weighted averages', p: ['The products grew by 20%, 50% and 0%. Did the company grow by the mean, 23.3%? No. The total went from 100 to 125, which is 25%. Each product counts with its share at the beginning: 0.5 × 20 + 0.3 × 50 + 0.2 × 0 = 10 + 15 + 0 = 25.', 'This is a weighted average. The same rule holds for a table of marks: multiply each mark by the number of students, add, and divide by the number of all students.'], code: r`old = [50, 30, 20]
new = [60, 45, 20]
growth = [(b - a) * 100 / a for a, b in zip(old, new)]
weighted = sum(a * g for a, g in zip(old, growth)) / sum(old)
print(growth, weighted)
print((sum(new) - sum(old)) * 100 / sum(old))`, lang: 'py', out: '[20.0, 50.0, 0.0] 25.0\n25.0\n' },
    { h: 'Comparing fractions quickly', p: ['For positive numbers, a/b > c/d exactly if a × d > c × b. To compare 7/12 and 11/19: 7 × 19 = 133 and 11 × 12 = 132. So 7/12 is a little larger.', 'If the options are far apart, round the numbers. If they are close, calculate exactly.', 'Profit in percent is usually measured from the cost: (income - cost) / cost. Income 65 and cost 50 give 15/50 = 30%.'] },
    { h: 'Charts that mislead', p: ['In a bar chart, the height shows the value only if the axis begins at 0. If it begins at 90, a bar for 100 looks twice as high as a bar for 95. So read the numbers on the axis and not the heights.', 'A chart shows numbers, not reasons. If two lines rise together, this alone does not prove that one causes the other.'] },
  ],
  words: [['absolute change', 'new - old'], ['relative change', '(new - old) / old'], ['share', 'part / whole'], ['percentage point', 'the difference between two percentages'], ['weighted average', 'each value counts with its size or frequency'], ['axis', 'the line with the scale of a chart']],
  ask: [['A value rises from 80 to 100. What is the relative change?', '20 / 80 = 25%.'], ['A slice of a pie chart has 54°. Which share is this?', '54 / 360 = 15%.'], ['10 students have 6 marks, and 30 have 8 marks. What is the mean?', '(60 + 240) / 40 = 7.5.']],
},
reasoning: {
  parts: [
    { h: 'One certain answer', p: ['A puzzle gives some conditions. Usually several situations satisfy them. A statement is a correct conclusion only if it is true in all of these situations. If it is false in one of them, it does not follow.', 'So the work has two halves: find all situations, and then test each option against them. A drawing or a small table does this more safely than your memory.'] },
    { h: 'All, some, no', p: ['Each word such as "pen" or "tool" stands for a set. "All A are B" means that A is a subset of B. "No A is B" means that the two sets have no common element. "Some A are B" means that at least one element lies in both.', 'Example: all pens are tools, and some tools are red. Are some pens red? The picture shows a case in which both sentences are true and no pen is red. So it does not follow.', '"Only A are B" means: every B is an A. It is the same as "all B are A".'], pic: r`   +-- tools ----------------------+
   |                               |
   |   ( pens )        ( red )     |
   |                               |
   +-------------------------------+` },
    { h: 'If ... then', p: ['"If P then Q" is false only when P is true and Q is false. From it you get the contrapositive: "if not Q then not P". Both say the same.', 'The converse "if Q then P" does not follow. "If it rains, the road is wet." The road can also be wet because somebody washed a car.', 'To test a rule on cards, look only for cases that could break it: those with P, and those without Q. The others can never make it false.', 'The negation of "all lamps are on" is "at least one lamp is not on". The negation of "some lamps are on" is "no lamp is on".'] },
    { h: 'Places in a row', p: ['A, B, C, D and E sit in a row. C sits in the middle. B sits directly to the right of A. D does not sit at an end. Draw five places and enter the certain facts first: C is in place 3.', 'The pair A B needs two places next to each other. Only 1 and 2, or 4 and 5, are free. This gives two cases, and D must take the free place beside C.', 'In both cases E sits at an end. This is certain. But "A sits at the left end" is true in only one of them, so it does not follow.'], pic: r`   place    1   2   3   4   5
   case 1   A   B   C   D   E
   case 2   E   D   C   A   B` },
    { h: 'Who tells the truth?', p: ['Some people always tell the truth, and the others always lie. A says: "B is a liar." B says: "We are of the same kind."', 'Take one case after the other. If A tells the truth, B is a liar. Then the sentence of B must be false, and it is, because they are of different kinds. This case fits. If A lies, B tells the truth. Then they should be of the same kind, but they are not. So this case is impossible. A tells the truth, and B lies.', 'The program tries all four combinations. A sentence must be true exactly if its speaker tells the truth.'], code: r`for A in [True, False]:          # True: tells the truth
    for B in [True, False]:
        says_A = not B
        says_B = (A == B)
        if says_A == A and says_B == B:
            print(A, B)`, lang: 'py', out: 'True False\n' },
    { h: 'Families, codes and days', p: ['In a family puzzle, replace the description step by step, and begin at its end. A woman says: "the only daughter of my father". This is she herself.', 'In a code, write the letters with their numbers, A = 1 to Z = 26, and compare. CAT to DBU is a step of +1 for each letter.', 'For days of the week only the remainder by 7 matters. 1 January 2027 is a Friday. 100 days later, 100 = 14 × 7 + 2, so it is a Sunday.'] },
  ],
  words: [['conclusion', 'a statement that is true in all possible cases'], ['subset', 'every element of A is also in B'], ['contrapositive', 'if not Q then not P, always equal to the rule'], ['converse', 'if Q then P, which does not follow'], ['negation', 'the exact opposite of a statement'], ['case', 'one of the possible situations']],
  ask: [['"If a number ends in 0, it is divisible by 5." 35 is divisible by 5. What follows?', 'Nothing about its last digit. This would be the converse.'], ['What is the negation of "every student passed"?', 'At least one student did not pass.'], ['Today is Tuesday. Which day is it in 50 days?', '50 = 7 × 7 + 1, so Wednesday.']],
},
shapes: {
  parts: [
    { h: 'Thinking in space', p: ['These questions show a figure and ask how it looks after it has been turned, folded or cut. They can be solved without drawing talent. You need to know what each operation keeps and what it changes, and then follow one special point.', 'While you learn, use real paper and scissors.'] },
    { h: 'Turning and mirroring', p: ['A rotation moves a figure around a point. A reflection exchanges the two sides of a line. Both keep all lengths and angles. But a reflection also reverses the orientation: if you read the corners in the same order, left turns become right turns. So a mirrored F can never be turned into a normal F.', 'With coordinates: a rotation by 90° to the left sends (x, y) to (-y, x). A reflection in the y axis sends it to (-x, y).', 'In the exam, choose one corner that is easy to recognise, and follow it. This usually removes most of the options.'] },
    { h: 'Folding paper', p: ['Each fold doubles the number of layers, if the whole sheet is folded in the middle. After 3 folds there are 2³ = 8 layers, and one hole through all of them gives 8 holes.', 'To find the places of the holes, unfold in the opposite order. At each step, reflect all holes in the fold line.'], pic: r`   folded twice     open once      open fully

                    +---+---+      +---+---+
                    |  o|o  |      |  o|o  |
      +---+         +---+---+      +---+---+
      |  o|                        |  o|o  |
      +---+                        +---+---+` },
    { h: 'The painted cube', p: ['A cube is painted outside and cut into n × n × n small cubes. Count by position. The 8 corners have three painted faces. On each of the 12 edges, n - 2 small cubes lie between the corners, with two painted faces. On each of the 6 faces, (n - 2)² lie inside, with one. In the interior there are (n - 2)³ without paint. This holds for n ≥ 2.', 'For n = 5 this gives 8, 36, 54 and 27. The sum must be 5³ = 125. The program counts the same without a formula.'], code: r`n = 5
count = [0, 0, 0, 0]
for x in range(n):
    for y in range(n):
        for z in range(n):
            painted = sum(c in (0, n - 1) for c in (x, y, z))
            count[painted] += 1
print(count, sum(count))      # 0, 1, 2, 3 painted faces`, lang: 'py', out: '[27, 54, 36, 8] 125\n' },
    { h: 'Lengths, areas, volumes', p: ['If every length is multiplied by k, every area is multiplied by k² and every volume by k³. Twice as large in each direction means 8 times the volume.', 'If only some lengths change, go back to the formula. The volume of a cylinder is πr²h. With twice the radius and half the height, it is multiplied by 4 × 1/2 = 2.', 'If solids are glued together, the faces that touch disappear on both sides. Two cubes with the edge 3 have 12 faces, and 10 of them remain: 10 × 9 = 90.'] },
    { h: 'The clock', p: ['The minute hand moves 360° in 60 minutes, so 6° per minute. The hour hand moves 360° in 12 hours, so 30° per hour or 0.5° per minute. At h hours and m minutes the angle between them is |30h - 5.5m|. If it is larger than 180°, subtract it from 360°.', 'At 7:20 this is |210 - 110| = 100°. When do the hands meet between 4 and 5 o\u2019clock? 120 = 5.5m gives m = 21.8 minutes past 4.', 'A mirror turns the time t into 12:00 - t. So 2:20 looks like 9:40.'] },
    { h: 'Nets and dice', p: ['A net is the flat shape that can be folded into a solid. In the net of a cube, two faces in a straight row with exactly one face between them are opposite each other. Opposite faces never touch, so they can never be seen at the same time.', 'With this rule you can often reject three of the four options without folding anything in your head.'] },
  ],
  words: [['rotation', 'turning around a point'], ['reflection', 'exchanging the two sides of a line'], ['orientation', 'the sense of turning, which a mirror reverses'], ['net', 'the flat shape that folds into a solid'], ['layer', 'one sheet of the folded paper'], ['interior', 'the part without contact to the outside']],
  ask: [['A painted cube is cut into 4 × 4 × 4. How many small cubes have no paint?', '(4 - 2)³ = 8.'], ['What is the angle between the hands at 6:00?', '180°.'], ['All edges of a box become 3 times as long. By which factor does its surface grow?', '3² = 9.']],
},
};
