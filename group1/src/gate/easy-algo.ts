import type { Easy } from './easy';
const r = String.raw;
export const EASY_ALGO: Record<string, Easy> = {
complexity: {
  parts: [
    { h: 'Two ways to invite friends', p: ['You want to invite your friends to a party. First way: you visit each house. 10 friends mean 10 visits, and 100 friends mean 100 visits.', 'Second way: every friend must also meet every other friend to talk about the gift. With 10 friends that is about 100 meetings. With 100 friends it is about 10,000!', 'Both ways are fine for a few friends. For many friends the second way is hopeless. In this lesson we learn to see this before we start.'] },
    { h: 'We count steps, not seconds', p: ['A new computer is faster than an old one. So seconds do not tell us if a method is good. We count the steps instead.', 'The letter n stands for the size of the job. It can be the number of friends, of names in a list, or of marks to add. We ask: if n grows, how do the steps grow?'] },
    { h: 'Count the steps of a loop', p: ['A loop that goes over n things does about n steps. Put a second loop inside it, and for each of the n rounds there are n more. That makes n × n steps, written n².', 'This program counts for n = 10. The first loop does 10 steps, and the double loop does 100.'], code: r`int n = 10, one = 0, two = 0;
for (int i = 0; i < n; i++) one++;
for (int i = 0; i < n; i++)
  for (int j = 0; j < n; j++) two++;
printf("%d %d", one, two);`, out: '10 100' },
    { h: 'Halving is very quick', p: ['Take a paper strip of length 16. Cut it in half again and again: 16, 8, 4, 2, 1. That is 4 cuts. For a strip of length 32 you need only one cut more.', 'The number of cuts is called log n. It grows very slowly. Even for a million you need only about 20 cuts. A method that halves the job at each step is wonderful.'] },
    { h: 'Only the big part matters', p: ['Suppose a method needs n² + 5n steps. For n = 1000, n² is 1,000,000 and 5n is only 5,000. Nobody notices the small part. So we say: it grows like n².', 'We also drop a fixed number in front. 3n² grows like n² too. If n becomes double, both become 4 times as large. We want to know how it grows, and not the exact number.'] },
    { h: 'The race', p: ['Look at the table. For n = 10 all methods are fine. Now look at the last line, and see how far apart they are.', 'The last column doubles each time n grows by only 1. For n = 20 it is already over a million. A method like that can be used only for very small jobs.'], pic: r`   n   | log n |  n |  n²  | 2 to the n
   ----+-------+----+------+-----------
   4   |   2   |  4 |   16 |        16
   8   |   3   |  8 |   64 |       256
   16  |   4   | 16 |  256 |     65536` },
    { h: 'Three signs: O, Ω and Θ', p: ['You ask how long the bus takes. "At most one hour" is a promise about the top. We write O for "grows at most like this".', '"At least half an hour" is a promise about the bottom. We write Ω, and say omega. If both promises are the same, we know it exactly. We write Θ, and say theta.', 'So a single loop over n things takes Θ(n) steps. It is also correct to say O(n²), because it takes at most that much. But it tells us less.'] },
  ],
  words: [['n', 'the size of the job'], ['n²', 'n times n'], ['log n', 'how often you can halve n until you reach 1'], ['O', 'grows at most like this'], ['Ω', 'grows at least like this'], ['Θ', 'grows exactly like this'], ['extra memory', 'the space a method needs besides the data itself']],
  ask: [['A method needs n² steps. n becomes double. What happens to the steps?', 'They become 4 times as many.'], ['What does 7n + 100 grow like?', 'Like n. The 7 and the 100 do not change the way it grows.'], ['How often can you halve 64 until you reach 1?', '6 times: 32, 16, 8, 4, 2, 1.']],
},
searching: {
  parts: [
    { h: 'Where is my sock?', p: ['One sock is missing in a drawer full of things. You take out one thing after another until you find it. You may be lucky and find it first. Or it may be the very last thing.', 'This is linear search: look at every item, one by one. It always works. But with a million items you may need a million looks.'] },
    { h: 'A dictionary is different', p: ['You look for the word "mango" in a dictionary. You do not read every page from the start. You open it near the middle and see "house". The word mango comes later, so you forget the whole first half.', 'With one look you threw away half of the book! This is possible only because the words are in order. Such a list is called sorted.'] },
    { h: 'Binary search, step by step', p: ['Here are 7 sorted numbers, and we look for 23. The places are 0 to 6. We keep two marks: lo is the first place that is left, and hi is the last one.', 'At first lo = 0 and hi = 6, so the middle is place 3. There we see 12. It is too small. So 23 must be on the right, and lo moves to place 4.', 'Now the middle of 4 and 6 is place 5. There we see 23. Found, with only 2 looks.'], pic: r`   place:   0   1   2   3   4   5   6
            2   5   8  12  16  23  38
   look 1:              ^
   look 2:                      ^` },
    { h: 'The same in C', p: ['mid is the middle place. If the number there is too small, go on right of mid. If it is too large, go on left of mid. When lo is greater than hi, nothing is left, and the number is not in the list.'], code: r`int a[7] = {2, 5, 8, 12, 16, 23, 38};
int key = 23, lo = 0, hi = 6, looks = 0;
while (lo <= hi) {
  int mid = (lo + hi) / 2;
  looks++;
  if (a[mid] == key) { printf("place %d, %d looks", mid, looks); break; }
  if (a[mid] < key) lo = mid + 1;
  else hi = mid - 1;
}`, out: 'place 5, 2 looks' },
    { h: 'Why mid + 1 and not mid?', p: ['We have already looked at mid, and it is not our number. So we leave it out.', 'If you write lo = mid, something bad can happen. Suppose lo = 4 and hi = 5. The middle is 4. Then lo becomes 4 again, and nothing changes. The program runs for ever. GATE likes to hide this mistake.'] },
    { h: 'How many looks are needed?', p: ['Each look throws away the middle and one half. From 7 numbers, 3 are left. From 3, 1 is left. Then one last look. So 7 numbers need at most 3 looks.', '15 numbers need at most 4 looks, and 31 need at most 5. Twice as many numbers cost only one look more. For 1000 numbers 10 looks are enough.'] },
  ],
  words: [['linear search', 'look at the items one by one'], ['binary search', 'look at the middle and keep only one half'], ['sorted', 'in order from small to large'], ['key', 'the thing we look for'], ['mid', 'the place in the middle'], ['worst case', 'when you are most unlucky']],
  ask: [['Can you use binary search on 9, 2, 7, 4?', 'No, the list is not sorted. You would throw away the wrong half.'], ['How many looks does a linear search need at most for 50 items?', '50.'], ['How many looks does a binary search need at most for 15 items?', '4. The items left are 15, 7, 3, 1.']],
},
sorting: {
  parts: [
    { h: 'Why do we sort?', p: ['Your teacher has 40 answer sheets in any order. To find your sheet she has to look through all of them. If the sheets are in order of roll number, she finds it at once.', 'To sort means to put things in order. There are many ways to do it, and GATE wants you to follow each one by hand.'] },
    { h: 'Selection sort: find the smallest', p: ['Look at all the numbers, find the smallest, and swap it with the first one. The first place is now finished. Do the same with the rest.', 'Take 5 2 4 1. The smallest is 1. Swap it with 5: 1 2 4 5. In the rest the smallest is 2, and it is already in its place. Then 4 is in its place too. Finished.'] },
    { h: 'Insertion sort: like playing cards', p: ['You hold sorted cards in your hand. You take a new card, and slide it to the left until it is in the right place.', 'If the numbers are nearly sorted already, this is very quick, because each card slides only a little. If they are in the opposite order, each card has to slide past all the others. That is slow.'], pic: r`   5 | 2 4 1     take 2, slide past 5
   2 5 | 4 1     take 4, slide past 5
   2 4 5 | 1     take 1, slide past all
   1 2 4 5       done` },
    { h: 'Merge sort: two sorted piles', p: ['You have two piles of sheets, and each pile is sorted. To make one sorted pile, look only at the two top sheets. Take the smaller one. Look again, and take the smaller one. This is called merging, and it is easy.', 'But how do we get two sorted piles? Split the big pile into two halves, and sort each half in the same way. If a pile has only one sheet, it is already sorted. This is recursion again.'], pic: r`         5 2 4 1
        /       \
      5 2       4 1       split
     /   \     /   \
    5     2   4     1     one each: sorted
     \   /     \   /
      2 5       1 4       merge
        \       /
         1 2 4 5          merge` },
    { h: 'Quick sort: small ones here, large ones there', p: ['Choose one number. It is called the pivot. Put all smaller numbers on its left and all larger numbers on its right. Now the pivot is in its final place.', 'Then do the same with the left part and with the right part. Usually this is very fast. But if the pivot is always the smallest or the largest number, one side is empty each time. Then it is slow.'] },
    { h: 'Which one is the fastest?', p: ['Selection sort always needs about n² steps. Insertion sort needs about n² steps when it is unlucky. For a million numbers that is a million times a million.', 'Merge sort cuts the pile in half about log n times, and each time it touches all n numbers. So it needs about n × log n steps. For a million numbers that is about 20 million. This is a huge difference.', 'Heap sort also takes about n × log n steps. Quick sort usually does too, but when it is unlucky it needs about n².'] },
    { h: 'What does "stable" mean?', p: ['Two children, Asha and Bala, both have 80 marks, and Asha stands before Bala. You sort by marks. If children with the same marks always keep their old order, the sort is stable.', 'Merge sort and insertion sort can do this. The usual quick sort, heap sort and selection sort may mix up equal items.'] },
  ],
  words: [['sort', 'put in order'], ['swap', 'let two items change places'], ['merge', 'make one sorted list from two sorted lists'], ['pivot', 'the number that quick sort splits by'], ['inversion', 'a larger number that stands before a smaller one'], ['stable', 'equal items keep their old order']],
  ask: [['Do the first step of selection sort on 7 3 9 2.', '2 3 9 7. The smallest is 2, and it is swapped with 7.'], ['Merge 1 6 8 and 2 3 9.', '1 2 3 6 8 9.'], ['When is insertion sort very quick?', 'When the numbers are already nearly in order.']],
},
hashing: {
  parts: [
    { h: 'The cloakroom', p: ['At a wedding 10 hooks are on the wall, with the numbers 0 to 9. The man at the door asks for your phone number and looks at the last digit. If it is 7, your bag goes to hook 7.', 'When you come back, he does not search. He asks for the number, sees the 7, and goes straight to hook 7. This is the idea of hashing: the thing itself tells you where it is.'] },
    { h: 'From a number to a place', p: ['The list of hooks is called a hash table. The thing we store is called a key. The rule that turns a key into a place is called the hash function.', 'With 10 places we take the remainder after dividing by 10. So 47 goes to 47 % 10 = 7. With 7 places we take the remainder after dividing by 7. Then 47 goes to 47 % 7 = 5, because 6 × 7 = 42 and 5 is left.'] },
    { h: 'Two bags, one hook', p: ['Now a guest comes whose number ends in 7 too. Hook 7 is already used. This is called a collision. It is not a mistake. It happens in every hash table, and we need a plan for it.'] },
    { h: 'Plan A: a chain', p: ['Hang a string on each hook, and tie all bags of this hook to the string. In a computer the string is a linked list. This plan is called chaining.', 'With 7 places, 10 goes to place 3, 24 goes to place 3, and 15 goes to place 1. To find 24, go to place 3 and look along the short list.'], pic: r`   place
     0
     1  --> 15
     2
     3  --> 10 --> 24
     4
     5
     6` },
    { h: 'Plan B: take the next free place', p: ['No strings this time. If the hook is used, try the next one, and then the next one. After the last hook go on with hook 0. This is called linear probing.', 'With 7 places we put in 10, 24, 15 and 17. 10 goes to place 3. 24 also wants place 3, so it takes place 4. 15 goes to place 1. 17 wants place 3. Places 3 and 4 are used, so it takes place 5.', 'To find 17 again we do the same walk: 3, 4, 5. If we meet an empty place on the way, we can stop. Then the key is not there.'], code: r`int t[7] = {0}, keys[4] = {10, 24, 15, 17};
for (int i = 0; i < 4; i++) {
  int p = keys[i] % 7;
  while (t[p] != 0) p = (p + 1) % 7;
  t[p] = keys[i];
}
for (int p = 0; p < 7; p++) printf("%d ", t[p]);`, out: '0 15 0 10 24 17 0 ' },
    { h: 'Do not make it too full', p: ['With 70 keys and 100 places, the table is 70/100 = 0.7 full. This number is called the load factor. While there is enough free space, you find a key after only a few looks, even if there are millions of keys.', 'When the table gets nearly full, there are more and more collisions, and it becomes slow. Then we take a larger table and put all the keys in again.'] },
  ],
  words: [['key', 'the thing we store and look for'], ['hash function', 'the rule that turns a key into a place'], ['hash table', 'the row of places'], ['collision', 'two keys want the same place'], ['chaining', 'each place holds a list'], ['linear probing', 'take the next free place'], ['load factor', 'number of keys divided by number of places']],
  ask: [['A table has 10 places. Where does 83 go?', 'To place 3, because 83 % 10 = 3.'], ['A table has 7 places and uses linear probing. Place 6 is used, and place 0 is free. Where does 13 go?', '13 % 7 = 6 is used, so it goes round to place 0.'], ['30 keys are in 60 places. What is the load factor?', '30 / 60 = 0.5.']],
},
greedy: {
  parts: [
    { h: 'Always take the best one now', p: ['There is a plate with pieces of cake. You may take 3 pieces. You take the largest, then the largest of the rest, and again the largest of the rest. This gives you the most cake.', 'A method that always takes what looks best at this moment is called greedy. It never thinks about later, and it never changes a choice.'] },
    { h: 'Sometimes greedy is wrong', p: ['A country has coins of 1, 3 and 4. You must pay 6 with as few coins as you can. Greedy takes the largest coin first: 4. Then 2 are missing: 1 and 1. That is 3 coins.', 'But 3 + 3 is also 6, and that is only 2 coins. So being greedy did not give the best answer. With a greedy method we must always ask: can we be sure that it is right?'] },
    { h: 'Watching the most films', p: ['You are at a film festival with one day. The films start and end at different times. You want to see as many as possible. Which film do you take first?', 'Not the one that starts first, because it may be very long. Take the one that ends first. Then you have the most time left for the others. After that take the next film that starts when you are free, and again the one that ends first.', 'Here we take A, which ends at 3. B has already started by then, so we skip it. C starts at 3 and ends at 5. D starts at 4, so we skip it. E starts at 6. We see 3 films: A, C and E. This greedy rule is always right.'], pic: r`   hour  1  2  3  4  5  6  7  8
   A     =======
   B        ==========
   C           =======
   D              =============
   E                    =======` },
    { h: 'Filling a bag', p: ['You have a bag that can hold 5 kg. There are 4 kg of rice worth 40 rupees per kg, and 3 kg of nuts worth 100 rupees per kg. You may take any part of them.', 'Take the thing with the best price per kg first. So take all 3 kg of nuts: 300 rupees. 2 kg of space are left. Fill them with rice: 80 rupees. Together 380 rupees.', 'This works because you can cut the amounts. With things you cannot cut, such as a radio and a clock, this greedy rule can fail. The lesson on dynamic programming helps there.'] },
    { h: 'Short codes for common letters', p: ['A computer writes letters with 0 and 1. In a text the letter a appears 5 times, b 2 times and c 1 time. If a gets a short code and c a longer one, the whole text becomes shorter.', 'Huffman found a greedy way. Take the two rarest letters and join them: b and c together appear 3 times. Then join this pair with a: 8. Going left means 0, and going right means 1. So a is 0, b is 10 and c is 11.', 'Count the length: 5 × 1 + 2 × 2 + 1 × 2 = 11 signs. There is a quick check. Add the joined numbers: 3 + 8 = 11.'], pic: r`          8
       0 / \ 1
        a   3
        5  0/ \1
           b   c
           2   1` },
  ],
  words: [['greedy', 'always take what looks best now'], ['best answer', 'no other answer is better'], ['knapsack', 'a bag that can hold only a certain weight'], ['code', 'a way to write a letter with 0 and 1'], ['Huffman code', 'common letters get short codes'], ['prefix code', 'no code is the beginning of another code']],
  ask: [['Which film do you take first to see the most films?', 'The one that ends first.'], ['With coins of 1, 3 and 4, how does greedy pay 7?', '4 + 3. That is 2 coins, and here greedy is right.'], ['Letters appear 4, 1 and 1 times. How long is the Huffman text?', '8. Join 1 and 1 to 2, then 2 and 4 to 6. 2 + 6 = 8.']],
},
dp: {
  parts: [
    { h: 'Write it down once', p: ['Your friend asks: what is 23 + 45 + 12? You work it out: 80. Then she asks: and if I add 1 more? You say 81 at once. You do not add everything again, because you remember the 80.', 'Dynamic programming is this habit. Solve a small problem once, write the answer down, and use it again. The name sounds difficult, but the idea is easy.'] },
    { h: 'Why forgetting is expensive', p: ['You climb stairs, with 1 or 2 steps in each move. You reach step 5 from step 4 or from step 3. So ways(5) = ways(4) + ways(3).', 'To find ways(4) you need ways(3) again. If you do not write it down, you work out ways(3) twice, ways(2) three times, and so on. For 50 steps you would repeat the same little sums billions of times.'], pic: r`                 ways(5)
                /       \
           ways(4)      ways(3)
           /    \        /    \
      ways(3) ways(2) ways(2) ways(1)
       /   \
   ways(2) ways(1)` },
    { h: 'Fill a table from the small end', p: ['Start with what you know. There is 1 way to reach step 1, and there are 2 ways to reach step 2. Now fill the table from left to right. Each box is the sum of the two boxes before it.', 'For 50 steps you need only 48 additions. That is the power of writing things down.'], code: r`long long w[51];
w[1] = 1;
w[2] = 2;
for (int n = 3; n <= 50; n++) w[n] = w[n - 1] + w[n - 2];
printf("%lld %lld", w[5], w[50]);`, out: '8 20365011074' },
    { h: 'Packing a bag: take it or leave it', p: ['Your bag holds 5 kg. There are three things, and you cannot cut them: a clock of 2 kg worth 3, a radio of 3 kg worth 4, and a lamp of 4 kg worth 5.', 'For each thing there are only two choices. Leave it: then the best value stays as it was without this thing. Or take it: then you get its value, plus the best you can do with the space that is left. Write down the larger one.', 'In each row of the table one more thing is allowed. Look at the radio with 5 kg. If we leave it, we have 3. If we take it, we get 4, and 2 kg are left. The row above says that 2 kg give 3. So 4 + 3 = 7. The best bag holds the clock and the radio.'], pic: r`   space in kg:   0  1  2  3  4  5
   nothing        0  0  0  0  0  0
   + clock        0  0  3  3  3  3
   + radio        0  0  3  4  4  7
   + lamp         0  0  3  4  5  7` },
    { h: 'How much is the same in two words?', p: ['Cross out some letters of a word, and keep the others in their order. What is left is called a subsequence. CAT is a subsequence of CHART: keep C, A and T.', 'We want the longest one that two words share. Look at the two last letters. If they are equal, keep this letter, and go on with the two shorter words. If not, drop one last letter: first from one word, then from the other, and take the better result.', 'Again the same small questions come back many times. So we write all answers into a table.'] },
    { h: 'When can you use it?', p: ['Ask two questions. Do the same small problems come up again and again? And is the best big answer made of best small answers? If both are true, make a table.', 'The hardest part is the rule for one box. A good trick is to look only at the last step: the last stair, the last thing in the bag, or the last letter.'] },
  ],
  words: [['dynamic programming', 'solve small problems once and keep the answers'], ['table', 'the place where the answers are written'], ['memoization', 'recursion that remembers its answers'], ['0/1 knapsack', 'each thing goes into the bag whole or not at all'], ['subsequence', 'some letters of a word, in the same order'], ['LCS', 'the longest subsequence that two words share']],
  ask: [['ways(3) = 3 and ways(4) = 5. What is ways(6)?', 'ways(5) = 8, so ways(6) = 8 + 5 = 13.'], ['Our bag holds 4 kg. What is the best value?', '5. Take only the lamp. The clock and the radio together weigh 5 kg, which is too much.'], ['What is the longest subsequence that CAT and CUT share?', 'CT, with 2 letters.']],
},
divide: {
  parts: [
    { h: 'Cleaning the school ground', p: ['One child cleans a big ground alone. That is hard work. Now split the ground into two halves and each half into two halves again. Each child gets a small piece, and that is easy.', 'Divide and conquer works like this. Divide: split the big problem into smaller ones. Conquer: solve the small ones. Combine: put the answers together.'] },
    { h: 'Finding the largest number', p: ['We have 3 8 2 6. Split into 3 8 and 2 6. The largest on the left is 8, and on the right it is 6. Now compare the two winners: 8 is the answer.', 'It is like a cup in cricket. Two teams play, and only the winner goes on.'], pic: r`             8
          /     \
         8       6
       /  \    /  \
      3    8  2    6` },
    { h: 'How do we write the time?', p: ['Let T(n) be the time for a problem of size n. Merge sort splits n sheets into two halves. Each half takes the time T(n/2). Then it merges the halves and touches all n sheets.', 'So T(n) = 2 × T(n/2) + n. In words: two half problems, and n steps to split and join. This is a recurrence, as in the lesson about lists of numbers.'] },
    { h: 'Draw the work, row by row', p: ['Let us take n = 8. In the first row there is one pile with 8 sheets: 8 steps. In the second row there are 2 piles with 4 sheets: 8 steps again. In the third row there are 4 piles with 2 sheets: also 8 steps.', 'Every row costs the same, which is n. How many rows are there? As many as you can halve n, and that is log n. So the whole time grows like n × log n.'], pic: r`   row 1:   8                  cost 8
   row 2:   4     4            cost 8
   row 3:   2  2  2  2         cost 8` },
    { h: 'Who wins: the top or the bottom?', p: ['In merge sort all rows cost the same. In other methods they do not. There are three cases.', 'Case 1: the rows get more and more expensive on the way down. Then the bottom row decides. Case 2: all rows cost the same. Then take the cost of one row times the number of rows. Case 3: the rows get much cheaper on the way down. Then the top row decides.', 'This is the whole idea of the master theorem. It looks frightening in books, but it only asks where most of the work is.'] },
    { h: 'Three small examples', p: ['Binary search: one half problem and 1 step to split. T(n) = T(n/2) + 1. Each row costs 1, and there are log n rows. So the time is log n.', 'T(n) = 4 × T(n/2) + n. Row 1 costs n. Row 2 has 4 problems of size n/2, so it costs 2n. Row 3 costs 4n. The rows grow, so the bottom decides. There are 4 × 4 × 4 ... small problems at the bottom, and that makes n². So the time grows like n².', 'T(n) = 2 × T(n/2) + n². Row 1 costs n². Row 2 costs 2 × (n/2)² = n²/2. It gets cheaper, so the top decides: n².'] },
  ],
  words: [['divide', 'split into smaller problems of the same kind'], ['conquer', 'solve the small problems'], ['combine', 'put the small answers together'], ['T(n)', 'the time for a problem of size n'], ['recurrence', 'a rule that gives T(n) from a smaller T'], ['master theorem', 'compares the work at the top with the work at the bottom']],
  ask: [['What does T(n) = 3 × T(n/4) + n say in words?', 'There are three smaller problems, each a quarter of the size, and n steps to split and join.'], ['All rows cost n, and there are log n rows. What is the time?', 'It grows like n × log n.'], ['Use T(1) = 1 and T(n) = 2 × T(n/2) + n. What is T(4)?', 'T(2) = 2 × 1 + 2 = 4, and T(4) = 2 × 4 + 4 = 12.']],
},
traversal: {
  parts: [
    { h: 'Visit everyone once', p: ['You have a message for all houses in a village. Small paths join the houses. You want to reach every house, and you do not want to visit any house twice. So you put a chalk mark on each door where you have been.', 'To visit every point of a graph in this way is called a traversal. There are two famous ways.'] },
    { h: 'BFS: ring by ring', p: ['First go to all houses next to your own. Then go to the houses next to those, and so on. The message spreads like a ring in water. This is breadth-first search, or BFS.', 'BFS uses a queue, which is a fair line. The house that was found first is visited first.', 'Start at A. The neighbours are B and C. From B we find D, and from D we find E. Level 1 holds B and C, level 2 holds D, and level 3 holds E. The level tells you how many paths away a house is.'], pic: r`        A                 level 0
       / \
      B   C               level 1
       \ /
        D                 level 2
        |
        E                 level 3` },
    { h: 'DFS: as far as you can', p: ['The other way is to walk on and on. From A go to B, from B go to D, from D go to C. At C all neighbours have a chalk mark. So step back to D, and go to E. Here we always took the first free neighbour in the alphabet.', 'The order is A, B, D, C, E. This is depth-first search, or DFS. It uses a stack, or recursion, to remember the way back.'] },
    { h: 'How many islands?', p: ['Some villages lie on islands. You start at one house and mark every house you can reach. If some doors still have no mark, they are on another island. Start again there.', 'Count how often you had to start. This is the number of islands. In a graph an island is called a connected component.'] },
    { h: 'What must come first?', p: ['Now the lines are arrows. An arrow from A to B means: do A before B. Socks before shoes. Cut the vegetables before you cook them.', 'We want a list in which every arrow goes forward. This is called a topological order. An easy way to find it: take something with no arrow coming in. Nothing has to wait for it. Write it down, and remove it with its arrows. Do this again until nothing is left.', 'For tea: boil water and get a cup have no arrow coming in, so start with either of them. This is why there can be more than one right answer.'], pic: r`   boil water --> add tea --> pour
                               ^
   get a cup ------------------+` },
    { h: 'When the arrows go round in a circle', p: ['To get a job you need experience. To get experience you need a job. Where can you start? Nowhere!', 'If the arrows make a circle, no right order exists. Our method notices this. At some moment every task that is left still waits for another one. A graph with arrows and without circles is called a DAG.'] },
  ],
  words: [['traversal', 'visit every point once'], ['BFS', 'near ones first, with a queue'], ['DFS', 'as deep as you can, then step back'], ['level', 'how many lines away from the start'], ['component', 'a part in which everybody can reach everybody'], ['topological order', 'a list in which every arrow goes forward'], ['DAG', 'a graph with arrows and without circles']],
  ask: [['Which one visits all neighbours first: BFS or DFS?', 'BFS.'], ['You had to start 3 times until all points were marked. What does this tell you?', 'The graph has 3 separate parts.'], ['In the tea picture, can "pour" come before "get a cup"?', 'No. The arrow says that the cup comes first.']],
},
mst: {
  parts: [
    { h: 'Electricity for the villages', p: ['Four villages need electricity. A cable between two villages costs money, and each cable has its own price. Every village must be joined to the others, directly or through other villages. We want to pay as little as possible.'], pic: r`   A ---4--- B
   |  \      |
   1    3    2
   |      \  |
   C ---5--- D` },
    { h: 'How many cables?', p: ['Begin with one village. Each new cable can bring in one new village. So for 4 villages we need 3 cables, and for 10 villages we need 9. It is always one less than the number of villages.', 'One more cable would only close a circle. Then there would be two ways to the same village, and we would pay for nothing.', 'A set of cables that joins all villages without a circle is called a spanning tree. The cheapest one is the minimum spanning tree, or MST.'] },
    { h: 'Kruskal: the cheapest cable first', p: ['Write the cables in order of price: A-C 1, B-D 2, A-D 3, A-B 4, C-D 5. Go through the list. Take each cable, but not if it closes a circle.', 'Take A-C for 1. Take B-D for 2. Take A-D for 3. Now we have 3 cables, and all 4 villages are joined. Stop. The price is 1 + 2 + 3 = 6.', 'What if we had looked at A-B for 4? A and B are already joined: A, D, B. So this cable would close a circle, and we leave it out.'] },
    { h: 'Prim: let one network grow', p: ['Prim starts in one village, and the network grows from there. Let us start at A. Which cables leave A? They cost 4, 1 and 3. Take the cheapest: A-C for 1.', 'Now look at all cables that lead from A or C to a new village: A-B 4, A-D 3 and C-D 5. Take A-D for 3.', 'B is still missing. The cables to it are A-B 4 and B-D 2. Take B-D for 2. Again the price is 6. The order was different, but the total is the same.'] },
    { h: 'Why may we be greedy here?', p: ['Put the villages into any two groups. Some cable must join the two groups, or they stay apart. It is never wrong to take the cheapest cable between them. If a plan uses a more expensive one, we can exchange it and pay no more.', 'Kruskal and Prim both do exactly this at every step. So they always find the cheapest network.'] },
    { h: 'Do not mix it up with the shortest way', p: ['An MST makes the whole network cheap. It does not make each single trip short.', 'In our network you go from A to B over D, and that costs 3 + 2 = 5. But the direct cable A-B costs only 4. It is shorter for this trip, but the network does not need it.'] },
  ],
  words: [['weight', 'the price of a line'], ['spanning tree', 'joins all points without a circle'], ['MST', 'the spanning tree with the smallest total'], ['Kruskal', 'takes the cheapest lines first and avoids circles'], ['Prim', 'lets one network grow from a start'], ['cut', 'puts the points into two groups']],
  ask: [['How many lines does a spanning tree of 7 points have?', '6.'], ['When does Kruskal leave out a line?', 'When its two ends are already joined, because it would close a circle.'], ['Can Kruskal and Prim find different totals?', 'No. Both always find the smallest total.']],
},
shortestpaths: {
  parts: [
    { h: 'The quickest way to school', p: ['There are many ways to school. One has only two roads, but they are long. Another has three short roads. You want the way with the fewest minutes, and not the one with the fewest roads.', 'In a graph each road has a number, such as its minutes. This number is called the weight. We want the way with the smallest sum.'], pic: r`   A ---4--- B
   |       / |
   1     2   5
   |   /     |
   C ---8--- D` },
    { h: 'Ask a friend: is it shorter through you?', p: ['We start at A. At first we only know that A is 0 minutes away. For all others we write a question mark. It means "not known yet".', 'The road A-B takes 4 minutes, so we write 4 for B. Then we learn that C is 1 minute away, and the road C-B takes 2. So through C we reach B in 1 + 2 = 3 minutes. 3 is better than 4, so we write 3.', 'This small check is called relaxing a road. All methods for shortest ways are made of it.'] },
    { h: 'Dijkstra: always the nearest one next', p: ['Dijkstra\'s method says: take the nearest place that is not finished, finish it, and relax all its roads. You can say the name like "dike-stra".', 'Finish A (0). We write B = 4 and C = 1. The nearest is C. Finish C (1). Now B becomes 3, and D becomes 1 + 8 = 9. The nearest is B. Finish B (3). D becomes 3 + 5 = 8. Finish D (8).', 'So the best way to D takes 8 minutes. It goes A, C, B, D.'], pic: r`   finished   |  A   B   C   D
   -----------+----------------
   start      |  0   ?   ?   ?
   A          |  0   4   1   ?
   C          |  0   3   1   9
   B          |  0   3   1   8
   D          |  0   3   1   8` },
    { h: 'Why is a finished place really finished?', p: ['We finish the nearest place. Could there be a shorter way to it that we have not seen? That way would have to go through another place that is not finished. But all of those are already at least as far away. So it cannot be shorter.', 'This is true only if no road has a negative number.'] },
    { h: 'Roads that give time back', p: ['In some puzzles a road can have a weight such as -3. It is as if someone pays you for using it. Then a way that looks long at first can become the best one. Dijkstra may finish a place too early and give a wrong answer.', 'Here we use the method of Bellman and Ford. It does not try to be clever. It relaxes all roads, and then all roads again. If there are V places, V - 1 rounds are enough, because a best way without a circle has at most V - 1 roads.', 'If a further round still makes something smaller, there is a circle that gives time back every time you walk round it. Then there is no shortest way at all.'] },
    { h: 'From everywhere to everywhere', p: ['Sometimes we want a full table: from each place to every other place. Floyd and Warshall had a neat idea. Take the places one after another as a stop in the middle. For each pair, ask: is it shorter to go over this stop?', 'When every place has had its turn as the stop, the table is ready. In code this is three loops, one inside the other, and the loop for the stop is the outside one.'], code: r`#define N 99
int d[4][4] = {{0,4,1,N},{4,0,2,5},{1,2,0,8},{N,5,8,0}};
for (int k = 0; k < 4; k++)
  for (int i = 0; i < 4; i++)
    for (int j = 0; j < 4; j++)
      if (d[i][k] + d[k][j] < d[i][j]) d[i][j] = d[i][k] + d[k][j];
printf("%d %d %d %d", d[0][0], d[0][1], d[0][2], d[0][3]);`, out: '0 3 1 8' },
  ],
  words: [['weight', 'the number on a road, such as its minutes'], ['distance', 'the smallest sum from the start'], ['relax', 'check if the way through another place is shorter'], ['Dijkstra', 'finishes the nearest place next; no negative weights'], ['Bellman-Ford', 'relaxes all roads again and again; negative weights are allowed'], ['Floyd-Warshall', 'finds the distances between all pairs']],
  ask: [['C is 1 away, and the road from C to B takes 2. We had 4 for B. What do we write now?', '3, because 1 + 2 is smaller than 4.'], ['Which place does Dijkstra finish next?', 'The one with the smallest distance that is not finished yet.'], ['Some roads have negative weights. Which method do you use?', 'Bellman-Ford.']],
},
};
