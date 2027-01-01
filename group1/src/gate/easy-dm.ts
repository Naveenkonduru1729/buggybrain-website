import type { Easy } from './easy';
const r = String.raw;
export const EASY_DM: Record<string, Easy> = {
logic: {
  parts: [
    { h: 'A sentence that is true or false', p: ['"Hyderabad is in India" is true. "A cow has six legs" is false. Sentences like these are called statements. A statement is always one of the two, never both.', '"Close the door!" is an order, and "What is your name?" is a question. They are not true or false, so they are not statements.', 'To write less, we give a statement a letter, such as p. We write 1 for true and 0 for false.'] },
    { h: 'Not, and, or', p: ['Let p be "I have a pen" and q be "I have a book". The sign ¬ means "not". So ¬p says "I do not have a pen". It turns true into false, and false into true.', 'The sign ∧ means "and". p ∧ q is true only if I have both things. The sign ∨ means "or". p ∨ q is true if I have at least one of them. If I have both, it is still true.', 'We can write all cases in a table. This is called a truth table. Two statements give 4 rows, because each one can be 0 or 1.'], pic: r`   p  q | p and q | p or q
   -----+---------+-------
   0  0 |    0    |   0
   0  1 |    0    |   1
   1  0 |    0    |   1
   1  1 |    1    |   1` },
    { h: 'If ... then is a promise', p: ['Father says: "If you pass, then I will buy you a cycle." When has he broken his promise? Only in one case: you passed, and there is no cycle.', 'What if you did not pass? Then he may buy a cycle or not. He has not broken his word, because he only spoke about passing.', 'We write p → q. It is false only when p is true and q is false. In the other three rows it is true.'], pic: r`   p  q | p -> q
   -----+-------
   0  0 |   1
   0  1 |   1
   1  0 |   0    <- promise broken
   1  1 |   1` },
    { h: 'Do not turn the promise round', p: ['"If it rains, the road gets wet." Now you see a wet road. Did it rain? You cannot be sure. Someone may have washed a car there.', 'So p → q does not tell you q → p. This mistake is very common.', 'But one thing is safe. If the road is dry, then it did not rain. In signs: p → q says the same as ¬q → ¬p. Turn both parts round and put "not" in front of each.'] },
    { h: 'The opposite of "and" and "or"', p: ['Mother says: "You cleaned your room and did your homework." You say: "That is not true." What do you mean? At least one of the two was not done.', 'So "not (p and q)" means "not p, or not q". In the same way "not (p or q)" means "not p, and not q". The "not" goes to each part, and "and" and "or" change places. These are called the laws of De Morgan.'] },
    { h: 'All and some', p: ['The sign ∀ means "for all". The sign ∃ means "there is at least one".', 'Someone says: "All children in this class like mangoes." How can you show that this is false? You do not have to ask everybody. One child who does not like mangoes is enough.', 'So the opposite of "all like it" is not "nobody likes it". It is "at least one does not like it".'] },
    { h: 'Let a computer fill in the table', p: ['This small Python program goes through the four rows. It checks that p → q and "not p, or q" always give the same answer. Each line shows p, q and the result.'], code: r`for p in (0, 1):
    for q in (0, 1):
        promise = 0 if (p == 1 and q == 0) else 1
        other = int((not p) or q)
        print(p, q, promise, other)`, lang: 'py', out: '0 0 1 1\n0 1 1 1\n1 0 0 0\n1 1 1 1' },
  ],
  words: [['statement', 'a sentence that is either true or false'], ['truth table', 'a list of all cases with the result of each'], ['p → q', 'if p, then q'], ['converse', 'the promise turned round: q → p. It is a different promise'], ['contrapositive', '¬q → ¬p. It says the same as p → q'], ['tautology', 'something that is true in every row']],
  ask: [['"If I am hungry, I eat." I am not hungry, but I eat. Did I break the promise?', 'No. It is broken only if I am hungry and do not eat.'], ['What is the opposite of "all lamps are on"?', 'At least one lamp is not on.'], ['How many rows does a truth table with 3 statements have?', '8, because 2 × 2 × 2 = 8.']],
},
sets: {
  parts: [
    { h: 'A guest list', p: ['You make a guest list for your birthday: Ravi, Sita and John. Each person is on the list or not on it. If you write Ravi twice, still only one Ravi comes. The order of the names does not matter either.', 'Such a list is called a set. We write it in curly brackets: {Ravi, Sita, John}. The things in it are called its elements. A list with nobody on it is the empty set, written ∅.'] },
    { h: 'Two lists together', p: ['A is the list of children who play cricket: {Ravi, Sita, John}. B is the list of children who play chess: {Sita, Meena}.', 'Who plays at least one game? Ravi, Sita, John and Meena. This is the union, written A ∪ B. Who plays both? Only Sita. This is the intersection, written A ∩ B.', 'Who plays cricket but not chess? Ravi and John. We write A - B.'], pic: r`        cricket          chess
     +-----------------+
     | Ravi     +------+-------+
     | John     | Sita | Meena |
     +----------+------+       |
                +--------------+` },
    { h: 'Why do we subtract?', p: ['In a class, 20 children play cricket and 15 play chess. 5 of them play both. How many children play something?', '20 + 15 is 35. But this is too many. The 5 children who play both were counted in cricket, and then counted again in chess. So take them away once: 35 - 5 = 30.', 'The rule is: add the two lists, then subtract what is in both.'] },
    { h: 'How many small lists can you make?', p: ['You have an apple, a banana and a mango. You may take some, all, or none. For each fruit you answer yes or no. That gives 2 × 2 × 2 = 8 choices.', 'Each choice is called a subset. The empty choice counts too. A set with n elements has 2 × 2 × ... × 2 subsets, with n twos. We write this as 2ⁿ.'] },
    { h: 'A relation: who is connected with whom', p: ['"Has the same birthday month as" connects children with each other. Such a connection is called a relation. Let us test it with three questions.', 'Is everyone connected with himself? Yes. This is called reflexive. If Ravi has the same month as Sita, does Sita have the same month as Ravi? Yes. This is called symmetric.', 'Ravi has the same month as Sita, and Sita the same as John. Then does Ravi have the same as John? Yes. This is called transitive.', 'If all three answers are yes, the relation cuts the class into clean groups. Here the groups are the months. It is called an equivalence relation.'] },
    { h: 'A function: each child gets one seat', p: ['A function gives each element of the first set exactly one element of the second set. Think of a teacher who gives each child one seat.', 'If no two children share a seat, the function is one-to-one. If no seat stays empty, it is onto. If both are true, the children and the seats fit together perfectly. That is called a bijection.'], pic: r`   child        seat
   Ravi  -----> 1
   Sita  -----> 2
   John  -----> 3
                4    (empty, so it is not onto)` },
  ],
  words: [['set', 'a collection in which order and repeats do not matter'], ['element', 'one thing in the set'], ['union ∪', 'everything that is in at least one of them'], ['intersection ∩', 'only what is in both'], ['subset', 'a smaller choice from the set; it can also be empty, or everything'], ['relation', 'says which things are connected'], ['function', 'gives each element exactly one partner']],
  ask: [['10 children like tea, 8 like milk, and 3 like both. How many like at least one?', '10 + 8 - 3 = 15.'], ['How many subsets does a set with 4 elements have?', '16, because 2 × 2 × 2 × 2 = 16.'], ['Is "is taller than" symmetric?', 'No. If Ravi is taller than Sita, Sita is not taller than Ravi.']],
},
orders: {
  parts: [
    { h: 'Getting dressed', p: ['In the morning you put on socks before shoes. You put on a shirt before a tie. But socks and shirt? You may do them in any order. Nobody cares which one is first.', 'So some things have an order, and some do not. This is called a partial order. "Partial" means: not for every pair.'], pic: r`   shoes      tie
     |         |
   socks     shirt` },
    { h: 'The three rules', p: ['Let us take the relation "divides". 2 divides 6, because 6 / 2 has no remainder. 4 does not divide 6.', 'Rule 1: everything is related to itself. 6 divides 6. This is called reflexive.', 'Rule 2: two different things are never related both ways. 2 divides 6, but 6 does not divide 2. This is called antisymmetric.', 'Rule 3: steps can be joined. 2 divides 6, and 6 divides 12, so 2 divides 12. This is called transitive. A relation with these three rules is a partial order.'] },
    { h: 'A clean picture', p: ['We can draw the order of 1, 2, 3, 4, 6 and 12 with "divides". A smaller thing stands lower, and a line goes up to the next one.', 'We draw only direct steps. 2 divides 12, but we do not draw this line, because we can already go 2, 4, 12. Such a picture is called a Hasse diagram.', 'To see whether a comes before b, look for a way that goes only upwards from a to b.'], pic: r`          12
         /  \
        4    6
        |  / |
        | /  |
        2    3
         \  /
          1` },
    { h: 'Top of the picture: maximal or greatest?', p: ['In our picture 12 is above everything. It is the greatest element.', 'Now take 12 away. Nothing is above 4, and nothing is above 6. Both are called maximal. But neither of them is the greatest, because 4 is not above 6, and 6 is not above 4.', 'Think of two schools. Each has its own headmaster. Nobody in the school is above him, but he is not above the children of the other school.'] },
    { h: 'The nearest common boss', p: ['Two workers from different departments have a problem. They go to the lowest boss who is above both of them. In an order, this is called the join.', 'In our picture, what is above both 2 and 3? 6 and 12. The lowest is 6. So the join of 2 and 3 is 6. This is the smallest number that both 2 and 3 divide. In school you call it the LCM.', 'Now look down. What is below both 4 and 6? 1 and 2. The highest is 2. This is called the meet. In school you call it the HCF or GCD.'] },
    { h: 'A lattice', p: ['If every two elements have a join and a meet, the order is called a lattice. Our picture with 1, 2, 3, 4, 6 and 12 is a lattice.', 'Without the 12 it is not. Then 4 and 6 have nobody above both of them, so they have no join. To test an order, look for one pair without a join or a meet. One bad pair is enough.'] },
  ],
  words: [['partial order', 'an order in which some pairs cannot be compared'], ['antisymmetric', 'two different things are never related both ways'], ['Hasse diagram', 'a picture of an order that shows only direct steps'], ['maximal', 'nothing is above it'], ['greatest', 'it is above everything else'], ['join', 'the lowest one above both'], ['meet', 'the highest one below both'], ['lattice', 'every pair has a join and a meet']],
  ask: [['With "divides", can you compare 4 and 6?', 'No. 4 does not divide 6, and 6 does not divide 4.'], ['What is the join of 4 and 6 in our picture?', '12. It is the lowest number above both.'], ['Can there be two greatest elements?', 'No. Each would have to be above the other, and rule 2 forbids that.']],
},
groups: {
  parts: [
    { h: 'A clock with 5 hours', p: ['Imagine a clock with the numbers 0, 1, 2, 3 and 4. After 4 comes 0 again. It is at 3, and we go 4 steps on: 4, 0, 1, 2. So on this clock 3 + 4 = 2.', 'There is a quick way. 3 + 4 = 7. Divide by 5 and keep the remainder: 2. In C this is (3 + 4) % 5.', 'We call this clock Z₅. Z stands for whole numbers, and 5 is the number of hours.'], pic: r`          0
       4     1
        3   2` },
    { h: 'You never leave the clock', p: ['Add any two numbers of the clock. The answer is always on the clock again. We say the clock is closed.', 'Not everything is closed. Take only the numbers 1, 2 and 3 with normal adding. 2 + 3 = 5, and 5 is not in our small set.'] },
    { h: 'Doing nothing, and going back', p: ['If you go 0 steps, nothing changes. The element that changes nothing is called the identity. On the clock it is 0. For multiplying numbers it is 1, because 7 × 1 = 7.', 'Can you undo a move? You went 2 steps. Go 3 more steps, and you have made 5 steps in all. You are back. So 3 undoes 2. We say that 3 is the inverse of 2 on this clock.'] },
    { h: 'What is a group?', p: ['A group is a set with one way of joining two elements, and with four good habits. First: it is closed. Second: brackets do not matter, so (a + b) + c is the same as a + (b + c). Third: there is an identity. Fourth: every element has an inverse.', 'The clock has all four, so it is a group. If only the fourth is missing, it is called a monoid. An example is 0, 1, 2, 3, ... with adding. You can add 5, but nothing in this set takes you back, because -5 is not in it.'] },
    { h: 'How long until you are home?', p: ['Take a clock with 6 hours, and always jump 2 steps. You see 2, 4, 0. You are home after 3 jumps. We say that 2 has order 3.', 'Now jump 5 steps each time: 5, 4, 3, 2, 1, 0. That takes 6 jumps, and you have visited every hour. We say that 5 generates the whole clock.', 'This program counts the jumps for each step on the clock with 6 hours.'], code: r`for step in range(6):
    place = step
    jumps = 1
    while place != 0:
        place = (place + step) % 6
        jumps = jumps + 1
    print(step, jumps)`, lang: 'py', out: '0 1\n1 6\n2 3\n3 2\n4 3\n5 6' },
    { h: 'A beautiful rule', p: ['Look at the numbers of jumps: 1, 6, 3, 2, 3, 6. Each of them divides 6, the size of the clock. This is not by chance. In every finite group, the order of an element divides the size of the group.', 'It is also true for a smaller group inside a big one. Its size always divides the size of the big one. This is the theorem of Lagrange. So a group with 10 elements can never have a smaller group with 4 elements inside.'] },
  ],
  words: [['closed', 'the result is always in the set again'], ['identity', 'the element that changes nothing'], ['inverse', 'the element that brings you back'], ['monoid', 'like a group, but some elements may have no inverse'], ['group', 'closed, brackets do not matter, with identity and inverses'], ['order of an element', 'how many times you take it until you are back at the identity'], ['Zₙ', 'a clock with the n numbers 0 to n - 1']],
  ask: [['What is 4 + 4 on the clock with 5 hours?', '3, because 8 % 5 is 3.'], ['What undoes 1 on the clock with 5 hours?', '4, because 1 + 4 = 5, and that is 0 on the clock.'], ['Can a group with 12 elements have a smaller group with 5 elements inside?', 'No. 5 does not divide 12.']],
},
colouring: {
  parts: [
    { h: 'Colouring a map', p: ['You colour a map of states. Two states that touch must have different colours, or you cannot see the border. How few crayons are enough?', 'We turn the map into a graph. Each state is a point. If two states touch, we draw a line between the points. Now the rule is: the two ends of a line must have different colours.', 'The smallest number of colours is called the chromatic number. "Chroma" is an old Greek word for colour.'] },
    { h: 'Triangles and circles', p: ['Three points, all joined with each other, need 3 colours. Four points, all joined, need 4. When everybody is joined with everybody, everybody needs a different colour.', 'Now take a circle of points. With 4 points you can go red, blue, red, blue. It fits. With 5 points you go red, blue, red, blue, and the last point stands between blue and red. It needs a third colour.', 'So a circle with an even number of points needs 2 colours, and one with an odd number needs 3.'], pic: r`   even circle        odd circle

   R ---- B           R ---- B
   |      |           |      |
   B ---- R           G      R
                       \    /
                         B` },
    { h: 'Exams are colours too', p: ['A school plans exams. If a child takes both maths and music, the two exams cannot be at the same time. Draw a point for each exam, and a line where two exams clash.', 'A colour is now a time. The fewest colours are the fewest time slots. This is why colouring is useful: one idea solves many different problems.'] },
    { h: 'Making pairs', p: ['Children sit on benches for two, but only friends may share a bench. A line joins two friends. Choose lines so that no child is used twice. These lines are called a matching.', 'If every child has a partner, the matching is perfect. With 5 children this can never happen, because one is always left over.'] },
    { h: 'Drawing without lifting the pencil', p: ['You know this game. Draw a figure in one go, without lifting the pencil, and use no line twice. When is it possible?', 'Think of one point in the middle of your trip. Each time you come in on a line, you must go out on another line. So the lines at this point are used in pairs, and their number must be even.', 'If all points have an even number of lines, and the figure is in one piece, you can do it and end where you started. This is an Euler circuit. If exactly two points are odd, you must start at one of them and end at the other.'] },
    { h: 'Roads that never cross', p: ['Some graphs can be drawn so that no lines cross. They are called planar. The lines then cut the paper into areas called faces. The big area outside is counted as a face too.', 'Take a square with one line from corner to corner. Points: 4. Lines: 5. Faces: two triangles and the outside, so 3. Now work out points - lines + faces: 4 - 5 + 3 = 2.', 'Try any other drawing in one piece without crossings. You will always get 2! Euler found this rule.'], pic: r`   A ------ B
   |  1   / |
   |    /   |      outside = face 3
   |  /   2 |
   C ------ D` },
  ],
  words: [['chromatic number', 'the fewest colours that are enough'], ['bipartite', '2 colours are enough'], ['matching', 'lines that do not share any point'], ['perfect matching', 'every point has a partner'], ['Euler circuit', 'a round trip that uses every line exactly once'], ['planar', 'can be drawn without crossing lines'], ['face', 'an area between the lines; the outside is one as well']],
  ask: [['How many colours does a circle of 7 points need?', '3, because 7 is odd.'], ['A figure has exactly two points with an odd number of lines. Where do you start drawing?', 'At one of these two points. You end at the other one.'], ['A drawing in one piece has 6 points and 7 lines, and no lines cross. How many faces are there?', '3, because 6 - 7 + 3 = 2.']],
},
counting: {
  parts: [
    { h: 'Shirts and trousers', p: ['You have 3 shirts and 2 pairs of trousers. How many different outfits can you wear? With the first shirt you can wear 2 trousers. With the second shirt 2, and with the third shirt 2. That is 2 + 2 + 2, or 3 × 2 = 6.', 'The rule is: if you do one thing and then another thing, multiply.'], pic: r`   shirt 1 --- trousers A
           \-- trousers B
   shirt 2 --- trousers A
           \-- trousers B
   shirt 3 --- trousers A
           \-- trousers B       6 ways` },
    { h: 'When do we add?', p: ['A shop has 4 kinds of ice cream and 3 kinds of juice. You may take one thing only. You have 4 + 3 = 7 choices.', 'So ask yourself: do I do both things, or only one of them? Both: multiply. Only one: add.'] },
    { h: 'Standing in a line', p: ['Three children, A, B and C, stand in a line for a photo. For the first place there are 3 children. For the second place 2 are left. For the last place only 1 is left. So there are 3 × 2 × 1 = 6 ways.', 'We write 3 × 2 × 1 as 3! and say "3 factorial". With 5 children it is 5! = 5 × 4 × 3 × 2 × 1 = 120.'] },
    { h: 'Does the order matter?', p: ['There are 5 children. First question: we need a captain and a helper. For the captain there are 5 choices, and for the helper 4. That makes 5 × 4 = 20. Here the order matters: "A captain, B helper" is not the same as "B captain, A helper".', 'Second question: two children shall clean the board. Now "A and B" is the same pair as "B and A". In our 20 ways each pair was counted twice. So there are 20 / 2 = 10 pairs.', 'This is the whole secret. Count as if the order matters. Then divide by the number of orders that mean the same. For groups of 3 you divide by 3! = 6.'], code: r`from itertools import combinations, permutations
children = 'ABCDE'
print(len(list(permutations(children, 2))))
print(len(list(combinations(children, 2))))
print(len(list(combinations(children, 3))))`, lang: 'py', out: '20\n10\n10' },
    { h: 'Letters that look the same', p: ['How many words can you make from the letters of LEVEL? They do not need a meaning. Five letters can stand in 5! = 120 ways.', 'But there are two Ls and two Es. If you swap the two Ls, the word looks the same. So divide by 2 for the Ls, and by 2 for the Es: 120 / 4 = 30.'] },
    { h: 'Count what you do not want', p: ['You throw a coin 3 times. In how many ways do you get at least one head? You could count one head, two heads and three heads. There is an easier way.', 'There are 2 × 2 × 2 = 8 results in all. Only one of them has no head: tail, tail, tail. So 8 - 1 = 7 results have at least one head. When you read "at least one", think: all minus none.'] },
    { h: 'Pigeons and boxes', p: ['10 pigeons fly into 9 boxes. Then some box must have at least 2 pigeons. There is no other way, because 9 boxes with one pigeon each hold only 9.', 'This is called the pigeonhole principle. It sounds like nothing, but it is strong. Among 13 people, two must have their birthday in the same month, because there are only 12 months.'] },
  ],
  words: [['factorial, n!', 'multiply all whole numbers from n down to 1'], ['permutation', 'a choice in which the order matters'], ['combination', 'a choice in which the order does not matter'], ['C(n, k)', 'in how many ways you can choose a group of k from n things'], ['at least one', 'one or more'], ['pigeonhole principle', 'more things than boxes: some box has two']],
  ask: [['You have 4 caps and 3 scarves. In how many ways can you wear one of each?', '4 × 3 = 12.'], ['6 friends shake hands, each pair once. How many handshakes?', '6 × 5 / 2 = 15.'], ['How many people do you need to be sure that two were born on the same day of the week?', '8, because there are 7 days.']],
},
recurrences: {
  parts: [
    { h: 'Each step comes from the step before', p: ['Your grandfather gives you 10 rupees today. He says: each day I will give you 5 rupees more than the day before. So you get 10, 15, 20, 25 and so on.', 'To know the money of one day, you only need the day before, and you add 5. Such a rule is called a recurrence. You also need a start. Without the 10 on the first day, the rule does not help you.'] },
    { h: 'How we write it', p: ['We call the numbers of a list a₀, a₁, a₂ and so on. The small number tells us the place in the list. We begin to count at 0. So aₙ is the number at place n, and aₙ₋₁ is the one just before it.', 'The rule of the grandfather is aₙ = aₙ₋₁ + 5, with a₀ = 10. Read it slowly: "the new number is the old number plus 5".', 'Another example: aₙ = 3 × aₙ₋₁ + 1 with a₀ = 2. The next numbers are 3 × 2 + 1 = 7, then 3 × 7 + 1 = 22, then 3 × 22 + 1 = 67.'] },
    { h: 'Climbing stairs', p: ['You climb stairs, and with each move you take 1 step or 2 steps. In how many ways can you reach step 4?', 'Look at the last move. You came from step 3 with one step, or from step 2 with two steps. There is no other way. So ways(4) = ways(3) + ways(2).', 'There is 1 way to reach step 1, and there are 2 ways to reach step 2. So ways(3) = 2 + 1 = 3, and ways(4) = 3 + 2 = 5. Many counting questions can be solved like this: look only at the last move.'], code: r`int a = 1, b = 2;
printf("%d %d ", a, b);
for (int step = 3; step <= 6; step++) {
  int c = a + b;
  printf("%d ", c);
  a = b;
  b = c;
}`, out: '1 2 3 5 8 13 ' },
    { h: 'A short cut', p: ['What is the money of day 100? You do not want to add 5 a hundred times. Look: a₀ = 10, a₁ = 10 + 5, a₂ = 10 + 5 + 5. For a₁₀₀ we add 5 exactly 100 times. So a₁₀₀ = 10 + 100 × 5 = 510.', 'A rule that gives the answer at once is called a closed formula. Here it is aₙ = 10 + 5n. To "solve" a recurrence means to find its closed formula.', 'If we double each time and begin with 1, the numbers are 1, 2, 4, 8. The closed formula is 2ⁿ.'] },
    { h: 'When two old numbers are needed', p: ['Take aₙ = 5aₙ₋₁ - 6aₙ₋₂ with a₀ = 2 and a₁ = 5. Doubling gave powers of 2, so let us guess that powers help here too. We put rⁿ for aₙ and divide by the smallest power. We get r × r = 5 × r - 6.', 'Which numbers fit? Try 2: 4 = 10 - 6. Yes! Try 3: 9 = 15 - 6. Yes! So the answer is made of 2ⁿ and 3ⁿ.', 'Now look at the start. 2⁰ + 3⁰ = 1 + 1 = 2, and 2 + 3 = 5. Both fit. So aₙ = 2ⁿ + 3ⁿ. Check it with a₂: the rule gives 5 × 5 - 6 × 2 = 13, and the formula gives 4 + 9 = 13.'] },
    { h: 'Numbers on a clothes line', p: ['Here is a clever trick. Hang the numbers of a list on a line with pegs. The pegs are called 1, x, x², x³ and so on. The list 2, 5, 13 becomes 2 + 5x + 13x². This is called a generating function.', 'Why is this useful? You have 2 kinds of sweets, and at most 2 of each kind. Write (1 + x + x²) for each kind: take none, one or two. Multiply the two: 1 + 2x + 3x² + 2x³ + x⁴.', 'Now read the number in front of x². It is 3. So there are 3 ways to take 2 sweets: two of the first kind, two of the second, or one of each.'] },
  ],
  words: [['recurrence', 'a rule that makes each number from the ones before it'], ['aₙ', 'the number at place n in the list'], ['first values', 'the numbers you must know to start'], ['closed formula', 'gives the number at once, without the ones before it'], ['characteristic equation', 'the equation for r that we get when we try powers'], ['generating function', 'a list of numbers hung on the powers of x'], ['coefficient', 'the number in front of a power of x']],
  ask: [['aₙ = 2aₙ₋₁ + 1 and a₀ = 1. What is a₃?', '15. The numbers are 1, 3, 7, 15.'], ['You climb stairs with moves of 1 or 2 steps. In how many ways can you reach step 5?', '8, because 5 + 3 = 8.'], ['What is the closed formula for 3, 7, 11, 15, ... if the first number is a₀?', 'aₙ = 3 + 4n.']],
},
};
