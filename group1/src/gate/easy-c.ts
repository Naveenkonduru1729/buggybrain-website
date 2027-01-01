import type { Easy } from './easy';
const r = String.raw;
export const EASY_C: Record<string, Easy> = {
variables: {
  parts: [
    { h: 'What is a program?', p: ['A computer is very fast, but it cannot think for itself. It only does what we tell it. A program is a list of orders for the computer.', 'It is like a recipe for tea. Boil water. Add tea. Add milk. The cook starts at the first line and goes down, one line at a time. The computer does the same.', 'We must write the orders in a language that can be turned into orders for the computer. C is one such language. GATE asks questions about programs in C.'] },
    { h: 'A variable is a box with a name', p: ['Suppose you play a game and your score is 17. The computer must remember 17. It keeps the number in a small box in its memory. We give the box a name, so that we can find it again.', 'This line makes a box called a, and puts 17 in it. The word int is short for integer, which means a whole number, such as 5, 0 or -3. The sign ; ends the order, like a full stop.'], code: 'int a = 17;', pic: r`      a
   +------+
   |  17  |
   +------+` },
    { h: 'Changing what is in the box', p: ['A box holds only one number. If you put in a new number, the old one is gone.', 'Look at a = a + 1. In maths class this looks wrong, because 17 is not 18. But in C the sign = does not mean "is equal to". It means "put into".', 'So do the right side first: take 17, add 1, get 18. Then put 18 into the box a.'], pic: r`   before:  a = 17
   right side:  17 + 1 = 18
   after:   a = 18` },
    { h: 'Your first full program', p: ['Every C program starts at main. The word printf means "show this on the screen". The sign %d means "show a whole number here". The number comes from the name after the comma.'], code: r`#include <stdio.h>
int main(void) {
  int a = 17;
  a = a + 1;
  printf("%d", a);
}`, out: '18' },
    { h: 'Sharing sweets: the signs / and %', p: ['In C, * means multiply and / means divide. There is one surprise. When both numbers are whole, the answer is whole too.', 'You have 17 sweets and 5 children. Give each child the same number, and do not cut any sweet. Each child gets 3. That uses 15 sweets, and 2 are left over.', 'The sign / tells you how many each child gets: 17 / 5 is 3. The sign % tells you how many are left: 17 % 5 is 2. Here % has nothing to do with percent.'], code: r`printf("%d %d", 17 / 5, 17 % 5);`, out: '3 2' },
    { h: 'Which sum comes first?', p: ['You know this rule from school: multiply and divide before you add and subtract. C has the same rule, and % belongs with multiply and divide.', 'So in 2 + 3 * 4 we do 3 * 4 = 12 first, and then 2 + 12 = 14. If you want the adding first, use brackets: (2 + 3) * 4 is 20.'] },
    { h: 'Adding one: x++ and ++x', p: ['We add 1 so often that C has a short way to write it. Both x++ and ++x make x one bigger. The difference is which number you get at that moment.', 'x++ means: give me the number first, then add 1. ++x means: add 1 first, then give me the number.', 'Here x is 5. So y gets the old number 5, and after that x becomes 6.'], code: r`int x = 5;
int y = x++;
printf("%d %d", x, y);`, out: '6 5' },
  ],
  words: [['program', 'a list of orders for the computer'], ['variable', 'a box in memory with a name'], ['int', 'a whole number, without a decimal point'], ['store', 'put a value into a box'], ['remainder', 'what is left over after sharing equally'], ['operator', 'a sign that does something, such as + or %']],
  ask: [['a is 4. What is a after a = a + 3;?', '7. First 4 + 3 = 7, and then 7 goes into the box.'], ['What is 20 / 6?', '3. Three sixes make 18, and a fourth six does not fit.'], ['What is 20 % 6?', '2. That is what is left after 18.']],
},
decisions: {
  parts: [
    { h: 'Choosing what to do', p: ['You make choices every day. If it is raining, take an umbrella. If it is not, leave it at home. A program can choose in the same way.', 'The choice always starts with a question whose answer is yes or no. We call this question a condition.'], pic: r`        Is it raining?
         /        \
       yes         no
        |           |
   take umbrella   leave it` },
    { h: 'if and else', p: ['The word if asks the question. When the answer is yes, the part in the first { } runs. The word else means "if not". When the answer is no, the part after else runs. Only one of the two parts runs, never both.', 'Here the marks are 40 and you need 35 to pass. Is 40 at least 35? Yes. So the program shows Pass.'], code: r`int marks = 40;
if (marks >= 35) {
  printf("Pass");
} else {
  printf("Try again");
}`, out: 'Pass' },
    { h: 'The signs for asking', p: ['> means "is greater than" and < means "is less than". >= means "greater or equal" and <= means "less or equal". != means "is not equal".', 'To ask whether two numbers are equal, write two signs: ==. This is very important. One = puts a number into a box. Two == ask a question.'] },
    { h: 'How C says yes and no', p: ['C has an easy trick. It uses numbers for yes and no. The number 0 means no. Every other number means yes.', 'When C checks 5 > 3, the answer is yes, and C writes it as 1. When it checks 3 > 5, the answer is no, and C writes 0.'], code: r`printf("%d %d", 5 > 3, 3 > 5);`, out: '1 0' },
    { h: 'The famous trap', p: ['Look closely at the next program. It has one = where there should be two. So it does not ask if x is 5. It puts 5 into x. Then C looks at the 5. It is not 0, so it means yes.', 'The program says Five, although x was 2. GATE loves this trap. So always look for a single = inside an if.'], code: r`int x = 2;
if (x = 5) printf("Five");`, out: 'Five' },
    { h: 'Asking two things at once', p: ['You may go out to play if your homework is done AND it is not dark. Both must be true. In C, "and" is written &&.', 'You may eat fruit if you have an apple OR a mango. One is enough. In C, "or" is written ||. The sign ! means "not". It turns yes into no.', 'C is lazy in a clever way. In "A and B", if A is no, the whole answer is already no. So C does not even look at B.'] },
    { h: 'Many choices: switch', p: ['A switch is like the buttons in a lift. You press 2 and go to floor 2. C jumps to the case with the right number.', 'But be careful. After that it keeps going down through the next cases, until it meets the word break. Here we forgot break after case 2, so case 3 runs as well.'], code: r`int floor = 2;
switch (floor) {
  case 1: printf("A");
  case 2: printf("B");
  case 3: printf("C"); break;
  case 4: printf("D");
}`, out: 'BC' },
  ],
  words: [['condition', 'a question with the answer yes or no'], ['true', 'yes; in C any number except 0'], ['false', 'no; in C the number 0'], ['&&', 'and: both must be true'], ['||', 'or: at least one must be true'], ['break', 'stop here and leave the switch']],
  ask: [['marks is 30. What does our first program show?', 'Try again, because 30 is not at least 35.'], ['What is the difference between = and ==?', '= puts a value into a box. == asks if two values are equal.'], ['Is -3 yes or no in C?', 'Yes. Only 0 means no.']],
},
loops: {
  parts: [
    { h: 'Doing the same thing many times', p: ['Your teacher says: run around the ground 5 times. She does not say "run" five times. She says it once, and adds how many rounds.', 'A loop does this for a computer. You write the work once, and the loop repeats it. One trip through the loop is called a round.'] },
    { h: 'The for loop', p: ['A for loop has three small parts in its brackets. Start: where do we begin? Check: may we do another round? Change: what do we do after each round?', 'In this loop we begin with i = 1. We go on while i is at most 5. After each round, i++ adds 1 to i.'], code: r`for (int i = 1; i <= 5; i++) {
  printf("%d ", i);
}`, out: '1 2 3 4 5 ', pic: r`   start: i = 1
        |
        v
   +-> i <= 5 ?  -- no --> leave the loop
   |    | yes
   |    v
   |   do the work
   |    |
   +-- i++` },
    { h: 'Follow it with a table', p: ['The best way to understand a loop is a table. Draw one column for each box, and write one line for each round. This program adds the numbers 1, 2 and 3.', 'In the table you can see that sum grows: 1, then 3, then 6. When i becomes 4, the check says no, and the loop ends.'], code: r`int sum = 0;
for (int i = 1; i <= 3; i++) sum = sum + i;
printf("%d", sum);`, out: '6', pic: r`   round | i | sum
   ------+---+-----
     1   | 1 |  1
     2   | 2 |  3
     3   | 3 |  6` },
    { h: 'The while loop', p: ['Sometimes you do not know how many rounds you need. You eat while you are hungry. You do not count the bites first.', 'while (question) asks before each round. If the answer is yes, it does a round and asks again. Here we halve 20 until nothing is left. Remember that whole numbers drop the fraction, so 5 / 2 is 2.'], code: r`int n = 20;
while (n > 0) {
  printf("%d ", n);
  n = n / 2;
}`, out: '20 10 5 2 1 ' },
    { h: 'The do-while loop', p: ['You taste the soup first, and then ask: does it need more salt? The do-while loop works like this. It does one round first and asks afterwards. So it always does at least one round.'], code: r`int n = 0;
do {
  printf("Hello");
} while (n > 0);`, out: 'Hello' },
    { h: 'Leaving early, or skipping one round', p: ['break means "stop the loop now". continue means "skip the rest of this round, and go to the next one".', 'Here the round with i = 2 is skipped. When i is 4, the loop stops. So only 1 and 3 are shown.'], code: r`for (int i = 1; i <= 5; i++) {
  if (i == 2) continue;
  if (i == 4) break;
  printf("%d ", i);
}`, out: '1 3 ' },
    { h: 'A loop inside a loop', p: ['Think of a clock. While the hour hand moves one step, the minute hand goes all the way round. The inside loop is the minute hand. It does all its rounds for each single round of the outside loop.', 'Here the outside loop does 3 rounds, and the inside loop does 4 rounds each time. So we get 3 × 4 = 12 stars.'], code: r`for (int i = 1; i <= 3; i++) {
  for (int j = 1; j <= 4; j++) printf("*");
  printf("\n");
}`, out: '****\n****\n****\n' },
  ],
  words: [['loop', 'a part of a program that repeats'], ['round', 'one trip through the loop'], ['body', 'the work inside the loop'], ['counter', 'the box that counts the rounds, often called i'], ['break', 'leave the loop now'], ['continue', 'go on to the next round']],
  ask: [['How many rounds does for (i = 0; i < 4; i++) do?', '4 rounds, with i = 0, 1, 2 and 3.'], ['What is i when that loop has ended?', '4. This is the first number for which the check says no.'], ['Which loop always does at least one round?', 'The do-while loop.']],
},
functions: {
  parts: [
    { h: 'A small machine', p: ['Think of a juice machine. You put in an orange, the machine works, and juice comes out. You do not need to know what happens inside.', 'A function is a small machine in a program. You give it something, it works, and it gives you something back. You build it once and use it as often as you like.'], pic: r`   3  -->  [ twice ]  -->  6` },
    { h: 'Building a function', p: ['This function is called twice. It takes one whole number. Inside the function that number is called n. The word return means "give this back".', 'When main says twice(3), the computer goes into the function with n = 3. It works out 6 and comes back with 6. Using a function in this way is called calling it.'], code: r`#include <stdio.h>
int twice(int n) {
  return 2 * n;
}
int main(void) {
  printf("%d", twice(3));
}`, out: '6' },
    { h: 'The function gets a photocopy', p: ['This is the most important idea here. Suppose you give your friend a photocopy of your drawing. She paints on the copy. Your own drawing stays clean.', 'C does the same. A function gets a copy of your number. Here change puts 100 into its own copy. The box a in main still holds 5.'], code: r`#include <stdio.h>
void change(int n) {
  n = 100;
}
int main(void) {
  int a = 5;
  change(a);
  printf("%d", a);
}`, out: '5', pic: r`   main: a = 5   --copy-->   change: n = 5
                             change: n = 100
   main: a = 5   (the same as before)` },
    { h: 'Boxes that disappear', p: ['A box made inside a function is called a local variable. It is like a rough sheet that you use for one sum and then throw away. When the function ends, the box is gone.', 'The next call gets a new, fresh box.'] },
    { h: 'A box that remembers: static', p: ['Put the word static in front, and the box is not thrown away. It is like the counter at a stadium gate. It does not go back to 0 for each new person.', 'The line static int c = 0; puts 0 into c only once, before the program begins. After that, c keeps its number from call to call.'], code: r`#include <stdio.h>
int gate(void) {
  static int c = 0;
  c = c + 1;
  return c;
}
int main(void) {
  gate();
  gate();
  printf("%d", gate());
}`, out: '3' },
    { h: 'A box for everybody: global', p: ['A box made outside all functions is a global variable. It is like the blackboard in a class. Everybody can read it, and everybody can change it.', 'What if a function has its own box with the same name? Then it uses its own box, and the blackboard stays as it is.'] },
  ],
  words: [['function', 'a small machine in a program, with a name'], ['call', 'use a function'], ['argument', 'the value you put into the machine'], ['return', 'give a value back and leave the function'], ['void', 'this function gives nothing back'], ['local', 'belongs to one function only'], ['global', 'can be used by all functions'], ['static', 'made once, and remembers its value']],
  ask: [['What does twice(twice(2)) give?', '8. The inner call gives 4, and then twice(4) gives 8.'], ['A function changes its copy of x. Does your x change?', 'No. Only the copy changes.'], ['In the gate program, what would be shown without the word static?', '1, because c would start from 0 in every call.']],
},
pointers: {
  parts: [
    { h: 'Every house has an address', p: ['A postman does not need to know you. He needs your address. With the address he can find your house and put a letter in it.', 'The memory of a computer is like one very long street. Each box on it has a number. This number is called the address of the box.', 'Here the box a lives at address 1000. We made up the number 1000. Real addresses are larger, but the idea is the same.'], pic: r`   address 1000
      a
   +------+
   |  10  |
   +------+` },
    { h: 'A box that holds an address', p: ['A normal box holds a number such as your marks. A pointer is a box too, but it holds the address of another box.', 'The sign & means "the address of". So &a is the address of a. The line int *p = &a; makes a pointer called p, and puts the address of a into it. We say: p points to a.'], code: r`int a = 10;
int *p = &a;`, pic: r`      p               a
   +------+        +------+
   | 1000 | -----> |  10  |
   +------+        +------+
                 address 1000` },
    { h: 'Going to the address: the star', p: ['A slip of paper with an address is useful only if you go there. The star does that. *p means: read the address in p, go to that box, and use what is there.', 'Here *p = 15 goes to the box a, and puts 15 into it. Nobody wrote a = 15. Still, a is now 15.'], code: r`int a = 10;
int *p = &a;
*p = 15;
printf("%d", a);`, out: '15' },
    { h: 'Two very different actions', p: ['p = &b changes the slip of paper. It now has the address of another house. No house has changed.', '*p = 7 goes to the house and changes what is inside. The slip stays the same.', 'Follow the program slowly. First p points to a, and a becomes 5. Then p moves to b, and b becomes 7.'], code: r`int a = 1, b = 2;
int *p = &a;
*p = 5;
p = &b;
*p = 7;
printf("%d %d", a, b);`, out: '5 7' },
    { h: 'Why do we need this?', p: ['In the last lesson a function got only a photocopy, so it could not change your number. Now there is a way. Give the function the address. With the address it can go to your real box.', 'This function swaps two numbers. It gets two addresses. The box t keeps the first number safe while we move the other one. It is like an empty glass that you need when you want to swap milk and juice.'], code: r`#include <stdio.h>
void swap(int *x, int *y) {
  int t = *x;
  *x = *y;
  *y = t;
}
int main(void) {
  int a = 3, b = 7;
  swap(&a, &b);
  printf("%d %d", a, b);
}`, out: '7 3' },
    { h: 'An address that leads nowhere', p: ['NULL is a special value. It means "no address". If you try to go to NULL, the program usually crashes.', 'A pointer that you never filled is just as bad. It holds some old rubbish number, so it may send you to any place. Always put a good address into a pointer before you use the star.'] },
  ],
  words: [['address', 'the number of a place in memory'], ['pointer', 'a box that holds an address'], ['&a', 'the address of a'], ['*p', 'the box that p points to'], ['points to', 'holds the address of'], ['NULL', 'no address']],
  ask: [['p points to a, and a is 8. What is *p?', '8. We go to the box a and read it.'], ['Which one changes the house: p = &b or *p = 4?', '*p = 4. The other one only changes the slip of paper.'], ['Why does swap need addresses?', 'With copies it would swap only the copies. Your own boxes would not change.']],
},
arrays: {
  parts: [
    { h: 'A row of lockers', p: ['Suppose you want to keep the marks of 50 children. Making 50 boxes with 50 names is a lot of work. An array is one row of boxes with one name for all of them.', 'Think of school lockers in a row. They all belong to class 6, and each one has its own number.'], code: 'int a[4] = {10, 20, 30, 40};', pic: r`    a[0]  a[1]  a[2]  a[3]
   +-----+-----+-----+-----+
   | 10  | 20  | 30  | 40  |
   +-----+-----+-----+-----+` },
    { h: 'Counting starts at 0', p: ['The first box is number 0, not number 1. The number of a box is called its index. You can think of the index as "how many steps from the beginning". For the first box you take 0 steps.', 'So in a row of 4 boxes the last one is a[3]. There is no a[4]. C does not warn you if you use it. Then you touch memory that is not yours, and anything may happen.'], code: r`int a[4] = {10, 20, 30, 40};
printf("%d %d", a[0], a[3]);`, out: '10 40' },
    { h: 'A loop walks along the row', p: ['Arrays and loops are best friends. The counter i goes 0, 1, 2, 3, and a[i] is the box at that step. This program finds the largest number.', 'It works like this. Believe that the first number is the largest. Look at the others one by one. When you see a larger one, remember that one.'], code: r`int a[4] = {12, 45, 7, 30};
int big = a[0];
for (int i = 1; i < 4; i++) {
  if (a[i] > big) big = a[i];
}
printf("%d", big);`, out: '45' },
    { h: 'Finding a box by its address', p: ['All boxes in a row have the same size and stand side by side. So we can work out where each box is.', 'Suppose each int takes 4 bytes. A byte is a small piece of memory. The row starts at address 100. To reach a[3] you pass 3 boxes of 4 bytes. That is 12 bytes. So a[3] is at 100 + 12 = 112.', 'The rule is: start + index × size of one box.'], pic: r`    a[0]  a[1]  a[2]  a[3]
   +-----+-----+-----+-----+
   | 10  | 20  | 30  | 40  |
   +-----+-----+-----+-----+
    100   104   108   112     <- address` },
    { h: 'Arrays and pointers are close friends', p: ['In most places the name a alone means the address of the first box. So *a is the first number.', 'If you add 1 to this address, C moves by one whole box, not by one byte. So *(a + 2) means: start at the first box, take 2 steps, and look inside. That is the same as a[2].'], code: r`int a[4] = {10, 20, 30, 40};
printf("%d %d", *a, *(a + 2));`, out: '10 30' },
    { h: 'A word is a row of letters', p: ['A word is kept in an array of letters. Such an array is called a string. C puts one hidden sign at the end, written \\0. It means "the word ends here".', 'So CAT has 3 letters but needs 4 boxes. strlen counts the letters. sizeof counts all the boxes.'], code: r`#include <stdio.h>
#include <string.h>
int main(void) {
  char s[] = "CAT";
  printf("%d %d", (int)strlen(s), (int)sizeof(s));
}`, out: '3 4', pic: r`   +---+---+---+----+
   | C | A | T | \0 |
   +---+---+---+----+` },
    { h: 'A table: rows and columns', p: ['A chessboard has rows and columns. An array can have them too. m[1][2] means: go to row 1, and then to column 2. Both counts start at 0.', 'In memory there is no table. C puts row 0 first, and then row 1 straight after it. With 3 columns, m[1][2] comes after one full row (3 boxes) and 2 more boxes. So 5 boxes stand before it.'], code: r`int m[2][3] = {{1, 2, 3}, {4, 5, 6}};
printf("%d", m[1][2]);`, out: '6', pic: r`   table:   1 2 3
            4 5 6
   memory:  1 2 3 4 5 6` },
  ],
  words: [['array', 'a row of boxes of the same kind with one name'], ['index', 'the number of a box in the row, starting at 0'], ['byte', 'a small piece of memory'], ['string', 'a row of letters that ends with \\0'], ['strlen', 'counts the letters of a string'], ['sizeof', 'tells how many bytes something takes']],
  ask: [['What is the last box of int a[10]?', 'a[9].'], ['A row starts at address 200, and each box takes 4 bytes. Where is a[5]?', '200 + 5 × 4 = 220.'], ['How many boxes does the word "GATE" need?', '5: four letters and the hidden \\0.']],
},
recursion: {
  parts: [
    { h: 'A doll inside a doll', p: ['There is a wooden toy with a doll inside a doll. You open the big doll and find a smaller one. You open that one and find a still smaller one. The last doll is solid. It cannot be opened, so you stop.', 'Recursion is the same idea. To solve a problem, a function asks for the answer to a smaller problem of the same kind. The smallest problem is so easy that it is answered at once.'] },
    { h: 'Counting a queue without walking', p: ['You stand in a long queue, and you want to know your place. You ask the person in front: what is your place? He does not know, so he asks the person in front of him. This goes on until the first person. She knows that she is number 1.', 'Now the answers come back. "I am 1." "Then I am 2." "Then I am 3." Each person only added 1.', 'There are two parts here. One person knows the answer without asking. Everyone else asks a smaller question and does one small step.'] },
    { h: 'The same idea in C', p: ['4! is called "4 factorial". It means 4 × 3 × 2 × 1. Now look: 3 × 2 × 1 is 3!. So 4! = 4 × 3!. A big factorial contains a smaller one.', 'The line with if is the solid doll. When n is 1, the answer is 1 and nobody is asked. The last line asks for a smaller factorial and multiplies by n.'], code: r`#include <stdio.h>
int fact(int n) {
  if (n <= 1) return 1;
  return n * fact(n - 1);
}
int main(void) {
  printf("%d", fact(4));
}`, out: '24' },
    { h: 'Going down and coming back', p: ['Let us follow it. fact(4) cannot finish, because it needs fact(3). So it waits. fact(3) waits for fact(2), and fact(2) waits for fact(1). fact(1) answers at once. Then all the waiting calls finish, one after another.'], pic: r`   fact(4)                       = 24
     4 * fact(3)          4 * 6  ^
          3 * fact(2)     3 * 2  |
               2 * fact(1)  2 * 1
                    1  ----------+
   going down            coming back` },
    { h: 'Before or after the call?', p: ['This small thing gives many GATE questions. If you print before the inner call, you print on the way down. If you print after it, you print on the way back. Then the order is turned round.', 'down(3) shows 3 2 1. up(3) shows 1 2 3. In up, the call with 3 has to wait until the calls with 2 and 1 have finished.'], code: r`#include <stdio.h>
void down(int n) {
  if (n == 0) return;
  printf("%d ", n);
  down(n - 1);
}
void up(int n) {
  if (n == 0) return;
  up(n - 1);
  printf("%d ", n);
}
int main(void) {
  down(3);
  up(3);
}`, out: '3 2 1 1 2 3 ' },
    { h: 'What if there is no smallest doll?', p: ['If you forget the stop, the function keeps calling itself. Each waiting call needs a little memory. In the end there is no memory left, and the program crashes. This is called stack overflow.', 'So ask two questions about every recursion. Where does it stop? Does each call come closer to the stop?'] },
  ],
  words: [['recursion', 'a function that calls itself'], ['stopping case', 'the smallest problem, answered at once'], ['factorial', 'multiply all whole numbers from n down to 1'], ['call stack', 'the pile of calls that are waiting'], ['stack overflow', 'too many calls are waiting, and the memory is full']],
  ask: [['What is fact(5)?', '120, because 5 × 24 = 120.'], ['Which call finishes first: fact(4) or fact(1)?', 'fact(1). All the others wait for it.'], ['What would down(0) show?', 'Nothing. It stops at once.']],
},
structures: {
  parts: [
    { h: 'One card for one child', p: ['Your school card has your name, your roll number and your class on it. They are different things, but they belong together because they are all about you.', 'An array can only hold things of one kind, such as 50 whole numbers. For one card with different things on it, C has the struct. This is short for structure.'], pic: r`   +----------------+
   | roll  :  7     |
   | marks :  91.5  |
   | grade :  'A'   |
   +----------------+` },
    { h: 'First the plan, then the card', p: ['The first lines are only a plan. They say what every card will look like. The line struct Child c = ... makes one real card and fills it in.', 'To read one part, write a dot: c.roll means "the roll number on the card c".'], code: r`#include <stdio.h>
struct Child {
  int roll;
  char grade;
};
int main(void) {
  struct Child c = {7, 'A'};
  c.roll = c.roll + 1;
  printf("%d %c", c.roll, c.grade);
}`, out: '8 A' },
    { h: 'Copying a card', p: ['If you write d = c, you get a full copy of the card. They are now two cards. If you change one, the other does not change.'], code: r`#include <stdio.h>
struct Point { int x, y; };
int main(void) {
  struct Point c = {3, 4};
  struct Point d = c;
  d.x = 50;
  printf("%d %d", c.x, d.x);
}`, out: '3 50' },
    { h: 'The arrow', p: ['Sometimes you do not have the card itself, but only its address. Then p is a pointer to the card. Now two steps are needed. Go to the card, and then read one part of it.', 'C has a nice sign for this, and it looks like an arrow: p->x. It means "go to the card and take x". You can also write (*p).x, but the arrow is easier.'], code: r`#include <stdio.h>
struct Point { int x, y; };
int main(void) {
  struct Point c = {3, 4};
  struct Point *p = &c;
  p->x = 9;
  printf("%d", c.x);
}`, out: '9' },
    { h: 'Two kinds of memory: the desk and the store room', p: ['The stack is like your desk in class. When a lesson ends, your things are cleared away. The local boxes of a function are on the stack, and they go away when the function ends.', 'The heap is like a store room. You ask for space there, and it stays yours until you give it back. To ask, we use malloc. To give it back, we use free.', 'If you never give it back, the space is wasted. This is called a memory leak. If you use the space after you gave it back, that is a mistake too, because it is no longer yours.'] },
    { h: 'Why is there empty space in a card?', p: ['Suppose a char takes 1 byte and an int takes 4 bytes. Together that is 5. But this struct usually takes 8 bytes.', 'The reason is a habit of computers. They like an int to begin at an address that can be divided by 4. So C leaves 3 empty bytes after the char. These empty bytes are called padding.'], code: r`#include <stdio.h>
struct S { char c; int n; };
int main(void) {
  printf("%d", (int)sizeof(struct S));
}`, out: '8', pic: r`   byte:  0   1   2   3   4   5   6   7
        +---+---+---+---+---------------+
        | c |  empty    |       n       |
        +---+---+---+---+---------------+` },
  ],
  words: [['struct', 'a card that holds different things together'], ['member', 'one part of a struct'], ['->', 'go to the struct and take a part'], ['stack', 'memory that is cleared when a function ends'], ['heap', 'memory that you ask for and give back'], ['malloc and free', 'ask for memory, and give it back'], ['padding', 'empty bytes between the parts']],
  ask: [['c is a struct and p points to it. How do you write its part x in both ways?', 'c.x and p->x.'], ['You write d = c and then change d. Does c change?', 'No. d is a separate copy.'], ['What is a memory leak?', 'Memory from the heap that was never given back and that nobody can reach any more.']],
},
};
