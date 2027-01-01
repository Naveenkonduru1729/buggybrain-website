import type { Easy } from './easy';
const r = String.raw;
export const EASY_DL: Record<string, Easy> = {
boolean: {
  parts: [
    { h: 'A lamp and two switches', p: ['Two switches are in one wire, one after the other, and then comes a lamp. The lamp is on only if both switches are on. This is called AND.', 'Now give each switch a wire of its own, side by side. One switch is enough to light the lamp. If both are on, the lamp is on as well. This is called OR.', 'A computer is full of tiny switches like these. We write 1 for on and 0 for off.'], pic: r`   AND:  ---[A]---[B]---(lamp)

   OR:    +--[A]--+
       ---|       |---(lamp)
          +--[B]--+` },
    { h: 'How we write it', p: ['A and B are boxes that hold 0 or 1. AB means A AND B. It looks like multiplying, and it works like multiplying: 1 × 1 = 1, and everything else is 0.', 'A + B means A OR B. It looks like adding, but there is one surprise: 1 + 1 = 1. On or on is still on. There is no 2 here.', "A' means NOT A. It turns the value round. If A is 1, A' is 0. If A is 0, A' is 1."], pic: r`   A  B | AB | A + B | A'
   -----+----+-------+---
   0  0 | 0  |   0   | 1
   0  1 | 0  |   1   | 1
   1  0 | 0  |   1   | 0
   1  1 | 1  |   1   | 0` },
    { h: 'Small laws you can check yourself', p: ['A + 1 = 1. If one switch is always on, the lamp is on. The other switch does not matter.', 'A × 0 = 0. In one wire, one switch that is always off keeps the lamp dark.', "A + A' = 1. One of the two is always on. AA' = 0, because they are never on together. You do not have to learn these laws by heart. Think of the lamp."] },
    { h: 'Throw away what you do not need', p: ['"You may come in if you have a ticket, or if you have a ticket and a hat." Do you need the second part? No. With a ticket you are in already. The hat does not matter.', 'In signs this is A + AB = A. Each sign we throw away is one switch less to build. So the circuit becomes cheaper and smaller. This is the reason why we simplify.'] },
    { h: 'Breaking a bar: De Morgan', p: ['"It is not true that I have a pen and a book." Then I have no pen, or I have no book. One missing thing is enough.', "In signs: (AB)' = A' + B'. And in the same way (A + B)' = A'B'. The NOT goes to each letter, and AND and OR change places.", 'This program checks the first law for all four cases. Both columns are always the same.'], code: r`for (int a = 0; a <= 1; a++)
  for (int b = 0; b <= 1; b++)
    printf("%d%d: %d %d\n", a, b, !(a && b), !a || !b);`, out: '00: 1 1\n01: 1 1\n10: 1 1\n11: 0 0\n' },
    { h: 'XOR: exactly one', p: ['On some stairs there is one switch at the top and one at the bottom. If you press either of them, the light changes. The light is on when the two switches are different. This is XOR, written A ⊕ B.', 'It gives 1 if exactly one of the two is 1. So 1 ⊕ 1 = 0. This is the difference to OR.'] },
    { h: 'One kind of brick for everything', p: ['NAND means "not AND". First do AND, then turn the result round. It is a wonderful brick. If you have enough NAND gates, you can build every other circuit from them.', "For example, put the same A into both inputs. You get (AA)' = A'. So one NAND gate can work as a NOT. NOR, which is \"not OR\", can build everything as well."] },
  ],
  words: [['gate', 'a tiny circuit for AND, OR, NOT and so on'], ['AND', '1 only if all inputs are 1'], ['OR', '1 if at least one input is 1'], ['NOT', 'turns 0 into 1 and 1 into 0'], ['XOR', '1 if the two inputs are different'], ['NAND', 'AND, and then turned round'], ['simplify', 'write the same thing with fewer signs']],
  ask: [['What is 1 + 0 + 1 in this algebra?', '1. At least one of them is 1.'], ["Simplify B + AB.", 'B. If B is 1, the result is 1. If B is 0, both parts are 0.'], ["What is (A + B)'?", "A'B'. Neither A nor B is on."]],
},
minimise: {
  parts: [
    { h: 'The same answer with less work', p: ['"Give sweets to the girls in class 6, and give sweets to the boys in class 6." You can say it shorter: give sweets to class 6. Girl or boy does not matter, because both get sweets.', "In signs: AB + AB' = A. The letter that appears both ways drops out. Everything in this lesson is made of this one idea."] },
    { h: 'A table with a clever order', p: ['We could search a long formula for such pairs. But it is easy to miss some. A man called Karnaugh put the truth table into a square, so that our eyes find the pairs. It is called a Karnaugh map, or K-map.', 'Each cell stands for one row of the truth table. The trick is the order: 00, 01, 11, 10. From one cell to the next, only one letter changes. In the usual order 01, 10 two letters would change at once.'], pic: r`            BC
         00   01   11   10
       +----+----+----+----+
   A=0 | 0  | 1  | 1  | 0  |
       +----+----+----+----+
   A=1 | 0  | 1  | 1  | 0  |
       +----+----+----+----+` },
    { h: 'Put rings round the 1s', p: ['In this map the four 1s form a square. We put one ring round them. Now ask: what is the same in all four cells?', 'A is 0 in the upper row and 1 in the lower row. So A does not matter. B is 0 in the column 01 and 1 in the column 11. So B does not matter. C is 1 in both columns. So the whole map says just: C.', 'A long formula with four parts became one single letter.'] },
    { h: 'The rules for rings', p: ['A ring may hold 1, 2, 4, 8 or 16 cells. It may not hold 3 or 6. It must be a rectangle, and there may be no 0 in it. Rings may overlap.', 'Make each ring as large as you can, because a larger ring means fewer letters. A ring with 2 cells removes one letter, a ring with 4 removes two, and a ring with 8 removes three.', 'Use as few rings as you can, but every 1 must be in some ring.'] },
    { h: 'The edges touch', p: ['Look at the columns 00 and 10. They are at the far ends. But from 10 to 00 only one letter changes. So they are neighbours too!', 'Think of a sheet of paper that you roll into a tube. The left edge meets the right edge. In the same way the top edge meets the bottom edge. Do not forget these rings in the exam.', 'Here the two 1s in the row A = 0 are neighbours over the edge. In both cells A is 0 and C is 0. B changes, so it drops out. The ring is A\'C\'.'], pic: r`            BC
         00   01   11   10
       +----+----+----+----+
   A=0 | 1  | 0  | 0  | 1  |
       +----+----+----+----+
   A=1 | 0  | 0  | 0  | 0  |
       +----+----+----+----+` },
    { h: 'Cells that nobody cares about', p: ['A machine shows the digits 0 to 9. They need 4 bits. But 4 bits can also make 10 to 15, and these never come. What should the circuit do for them? It does not matter.', 'We write d in such a cell. It means "do not care". If a d helps you to make a larger ring, use it like a 1. If it does not help, leave it out.'] },
  ],
  words: [['K-map', 'a truth table as a square, in which neighbours differ in one letter'], ['ring or group', '1, 2, 4, 8 or 16 cells with a 1 that are joined'], ['literal', "a letter in a formula, such as A or A'"], ['prime implicant', 'a ring that cannot be made larger'], ['essential', 'a ring that you must take, because only it covers some 1'], ['do not care', 'an input that never happens']],
  ask: [["Simplify A'B + AB.", 'B. The letter A appears both ways, so it drops out.'], ['May a ring hold 6 cells?', 'No. Only 1, 2, 4, 8 or 16.'], ['Why is the order 00, 01, 11, 10 and not 00, 01, 10, 11?', 'So that only one letter changes from each cell to the next.']],
},
combinational: {
  parts: [
    { h: 'Ready blocks', p: ['You do not build a house from single grains of sand. You use bricks, doors and windows. In the same way, engineers do not build a computer gate by gate. They use ready blocks.', 'In this lesson we meet blocks that add, choose and point. They have no memory. Their answer depends only on what comes in at this moment.'] },
    { h: 'Adding two bits', p: ['How do we add with only 0 and 1? 0 + 0 = 0, and 0 + 1 = 1. But 1 + 1 is two, and two is written 10 in this system. So we write 0 and carry 1, just as you do with 7 + 5 in school: write 2 and carry 1.', 'So adding gives two results. The sum is 1 if the two bits are different: this is XOR. The carry is 1 if both are 1: this is AND. This block is called a half adder.'], pic: r`   A  B | carry  sum
   -----+-----------
   0  0 |   0     0
   0  1 |   0     1
   1  0 |   0     1
   1  1 |   1     0` },
    { h: 'The full adder', p: ['Add 11 and 01 on paper. In the right column 1 + 1 gives 0, carry 1. In the left column you now add three bits: 1, 0 and the carry 1. A half adder can add only two.', 'A full adder takes three bits: A, B and the carry that comes in. The sum is 1 if an odd number of them is 1. The carry out is 1 if at least two of them are 1.', 'For longer numbers we put full adders in a row. Each one gives its carry to the next. This is called a ripple-carry adder.'], code: r`int a = 1, b = 1, c = 1;
int sum = a ^ b ^ c;
int carry = (a & b) | (b & c) | (c & a);
printf("carry %d, sum %d", carry, sum);`, out: 'carry 1, sum 1' },
    { h: 'Why is a row of adders slow?', p: ['Think of children who pass a bucket along a line. The last child has to wait until all the others have passed it on. In the adder the last column waits for the carry of all the columns before it.', 'So with twice as many bits it takes about twice as long. There are faster adders that work out all carries at the same time. They need more gates.'] },
    { h: 'The chooser: a multiplexer', p: ['Four roads come to a railway gate, but only one may go through. A man holds up a number from 0 to 3, and the road with this number may pass.', 'A multiplexer, or mux, does this with bits. It has 4 data inputs and one output. Two more bits, called select lines, hold the number. Two bits are enough, because they can make 00, 01, 10 and 11. For 8 inputs you need 3 select lines.'], pic: r`   I0 ---|\
   I1 ---| \
   I2 ---|  |--- output
   I3 ---| /
         |/
          |
     select = 10  (two): I2 passes` },
    { h: 'The pointer: a decoder', p: ['A lift shows the floor with lamps. The number 2 comes in, and only lamp 2 is on. All the other lamps are off. This is a decoder.', 'With 2 bits going in it has 4 outputs, and with 3 bits it has 8. At each moment exactly one output is 1. An encoder does the opposite. You press one button, and it gives the number of this button.'] },
  ],
  words: [['combinational', 'the output depends only on the inputs now; no memory'], ['carry', 'the 1 that goes to the next column'], ['half adder', 'adds two bits'], ['full adder', 'adds two bits and a carry'], ['multiplexer', 'chooses one of many inputs'], ['select lines', 'the bits that say which input is chosen'], ['decoder', 'switches on exactly one of many outputs']],
  ask: [['What are the sum and the carry of 1, 0 and 1 in a full adder?', 'Sum 0 and carry 1, because 1 + 0 + 1 is two.'], ['How many select lines does a mux with 16 inputs need?', '4, because 2 × 2 × 2 × 2 = 16.'], ['3 bits go into a decoder. How many outputs does it have, and how many are 1?', '8 outputs, and exactly one of them is 1.']],
},
sequential: {
  parts: [
    { h: 'A circuit that remembers', p: ['You press the button of a fan. It starts to turn. You let go, and it still turns. Press again, and it stops. So the fan must remember if it was on or off.', 'The circuits of the last lesson cannot do this. They know only what comes in now. In this lesson we add memory. What the circuit remembers is called its state.'] },
    { h: 'The clock: one, two, one, two', p: ['In a march all soldiers step at the same moment, because someone beats a drum. A computer has such a drum too. It is called the clock. It is a signal that goes 0, 1, 0, 1, very fast and very evenly.', 'The memory changes only at a beat, which we call a tick. Between two ticks it stays as it is. So everything stays in step.'], pic: r`         +---+   +---+   +---+
   clock |   |   |   |   |   |
      ---+   +---+   +---+   +---
         ^       ^       ^
        tick    tick    tick` },
    { h: 'D flip-flop: it takes a photo', p: ['A flip-flop is a box that remembers one bit. We call the bit Q. The D flip-flop is the easiest one. At each tick it takes a photo of its input D, and shows this photo until the next tick.', 'If D changes between two ticks, nobody sees it. Only the value at the tick counts.'] },
    { h: 'T and JK: two more kinds', p: ['T stands for toggle, which means "change over". If T is 1, Q changes at each tick: 0, 1, 0, 1. If T is 0, Q stays. This is like the button of the fan.', 'JK has two inputs. J = 1 means "become 1", and K = 1 means "become 0". If both are 0, nothing changes. If both are 1, Q changes over, like T.'], pic: r`   J  K | Q after the tick
   -----+------------------
   0  0 | stays the same
   0  1 | 0
   1  0 | 1
   1  1 | changes over` },
    { h: 'Let us build a counter', p: ['We take two flip-flops, for two bits. The right bit changes at every tick. The left bit changes only if the right bit was 1 before the tick. Let us start with 00.', 'Tick: 01. Tick: 10. Tick: 11. Tick: 00 again. It counts 0, 1, 2, 3 and starts again.', 'Be careful here. Both bits change at the same moment, and both look at the old values. The program first works out both new bits, and only then stores them.'], code: r`int left = 0, right = 0;
for (int tick = 1; tick <= 5; tick++) {
  int newRight = !right;
  int newLeft = right ? !left : left;
  right = newRight;
  left = newLeft;
  printf("%d%d ", left, right);
}`, out: '01 10 11 00 01 ' },
    { h: 'How many states?', p: ['One flip-flop has 2 states: 0 and 1. Two flip-flops have 4, and three have 8. Each new one doubles the number.', 'To count 6 different things you need 3 flip-flops. Two are not enough, because they have only 4 states. With 3 flip-flops two states are left over.'] },
    { h: 'How fast may the clock be?', p: ['After a tick the new bits run through some gates and reach the next flip-flop. This takes a little time. They must arrive before the next tick, and even a little earlier, so that the photo is sharp.', 'Say the flip-flop needs 2 ns, the gates need 5 ns, and the bits must be there 1 ns before the tick. Then there must be at least 2 + 5 + 1 = 8 ns between two ticks. 1 ns is a very short time: one second has a thousand million of them.'] },
  ],
  words: [['state', 'what the circuit remembers now'], ['clock', 'a signal that goes up and down evenly'], ['tick', 'the moment when the flip-flops change'], ['flip-flop', 'a box that remembers one bit'], ['Q', 'the bit that is stored'], ['toggle', 'change from 0 to 1, or from 1 to 0'], ['setup time', 'how long before the tick the input must be ready']],
  ask: [['Q is 1 and T is 1. What is Q after the tick?', '0. It changes over.'], ['How many flip-flops do you need to count from 0 to 9?', '4. Three give only 8 states, and four give 16.'], ['J = 1 and K = 0. What is Q after the tick?', '1, whatever it was before.']],
},
numbers: {
  parts: [
    { h: 'Counting with two fingers', p: ['We have ten fingers, and we have ten digits: 0 to 9. After 9 there is no new digit. So we write 10: one ten, and nothing else.', 'A computer has only two digits: 0 and 1. It counts 0, 1, and then there is no new digit. So two is written 10, three is 11, and four is 100. These are called binary numbers. One digit of them is called a bit.'] },
    { h: 'What is each place worth?', p: ['In 352 the 3 is worth 300, because its place is worth 100. The places are worth 1, 10, 100, and each is ten times the one before.', 'In binary each place is worth two times the one before: 1, 2, 4, 8, 16, 32. To read 1101, add the places that have a 1: 8 + 4 + 1 = 13.'], pic: r`   place:    8   4   2   1
   bits:     1   1   0   1
   worth:    8 + 4     + 1  = 13` },
    { h: 'From our numbers to bits', p: ['Divide by 2 again and again, and write down the remainders. 13 / 2 = 6, remainder 1. 6 / 2 = 3, remainder 0. 3 / 2 = 1, remainder 1. 1 / 2 = 0, remainder 1.', 'Now read the remainders from the last to the first: 1101. And that is 13, as we saw above.'] },
    { h: 'A short way to write many bits', p: ['11010111 is hard to read. So we take the bits in groups of four. Each group has a value from 0 to 15. For 10 to 15 we use letters: A, B, C, D, E and F.', '1101 is 13, and that is D. 0111 is 7. So 11010111 is written D7. This is called hexadecimal, or hex for short.'] },
    { h: 'How do we write a minus?', p: ['There is no minus sign in the memory. There are only 0 and 1. But there is a neat trick. Think of the kilometre counter of a car. It shows 0000. If you drive back 1 km, it shows 9999. So here 9999 can stand for -1.', 'With 4 bits it is the same. One step back from 0000 is 1111. So 1111 stands for -1, 1110 for -2, and so on. This is called two\'s complement.', 'There is an easy way to read it: the leftmost place is worth minus. With 4 bits the places are -8, 4, 2 and 1. So 1011 is -8 + 2 + 1 = -5. With 4 bits you can write the numbers from -8 to 7.'], pic: r`   place:   -8   4   2   1
   bits:     1   0   1   1
   worth:   -8     + 2 + 1  = -5` },
    { h: 'From 5 to -5', p: ['Two steps. First turn all bits round, so 0 becomes 1 and 1 becomes 0. Then add 1.', '5 is 0101. Turned round it is 1010. Add 1: 1011. And this is -5, as we just saw. If you do the two steps again, you come back to 5.'], code: r`int x = 5;
printf("%d", ~x + 1);`, out: '-5' },
    { h: 'Numbers with a point', p: ['After the point the places get smaller: 1/2, 1/4, 1/8. So 10.11 in binary is 2 + 1/2 + 1/4 = 2.75.', 'Very large and very small numbers are written in a short way. In school you write 5,300,000 as 5.3 × 10⁶. A computer does the same with 2 in place of 10. It keeps three parts: the sign, the power, and the digits. This is called floating point, because the point can move. The exam part of this lesson shows which bit is for what.'] },
  ],
  words: [['binary', 'writing numbers with 0 and 1 only'], ['bit', 'one 0 or 1'], ['hexadecimal', 'writing numbers with 16 digits: 0 to 9 and A to F'], ["two's complement", 'the leftmost place is worth minus'], ['sign bit', 'the leftmost bit; 1 means the number is negative'], ['floating point', 'sign, power and digits, for very large and small numbers']],
  ask: [['What is 10110 in our numbers?', '16 + 4 + 2 = 22.'], ["4 bits in two's complement: what is 1100?", '-8 + 4 = -4.'], ['Write 1111 1010 in hex.', 'FA. 1111 is 15, which is F, and 1010 is 10, which is A.']],
},
arithmetic: {
  parts: [
    { h: 'Adding, as in school', p: ['You add 27 and 15 from the right: 7 + 5 = 12, write 2 and carry 1. A computer adds bits in the same way. There are only four cases: 0 + 0 = 0, 0 + 1 = 1, 1 + 1 = 10 (write 0, carry 1), and 1 + 1 + 1 = 11 (write 1, carry 1).', 'Let us add 3 and 2 with 4 bits.'], pic: r`   carry:   1
            0 0 1 1     3
          + 0 0 1 0     2
          ---------
            0 1 0 1     5` },
    { h: 'Minus is also adding', p: ['To work out 5 - 3, the computer adds 5 and -3. So one adder is enough for plus and minus.', '5 is 0101. -3 is 1101, because -8 + 4 + 1 = -3. Add them: 0101 + 1101 = 1 0010. This has 5 bits, but we have space for only 4. We drop the first 1 and get 0010. That is 2, and 5 - 3 is really 2.', "This is the beauty of two's complement. The dropped 1 does no harm here."] },
    { h: 'When the number does not fit', p: ['With 4 bits the largest number is 7. What is 6 + 5? It should be 11, but 11 does not fit. The computer adds 0110 + 0101 = 1011, and 1011 means -5. Plus and plus gave minus! This is called overflow.', 'It is like a clock. Five hours after 10 o\'clock it does not show 15. It shows 3, because it has only 12 numbers.'] },
    { h: 'How to see an overflow', p: ['Look only at the signs. Plus and plus must give plus. If the result is minus, there was an overflow. Minus and minus must give minus. If the result is plus, there was an overflow.', 'What about plus and minus together? That is always safe. The result lies between the two numbers, so it fits.', 'A carry that is dropped is not the same as an overflow. In 5 - 3 we dropped a carry, and the answer was right.'] },
    { h: 'Multiplying is shifting and adding', p: ['In school you multiply 23 × 12 row by row. In binary it is easier, because each row is either 0 or the number itself.', 'To multiply by 2, put a 0 at the end: 11 becomes 110, so 3 becomes 6. This is called a shift. So 3 × 5 is 3 × 4 plus 3 × 1. In bits: 1100 + 0011 = 1111, and that is 15.'], pic: r`         1 1      3
     × 1 0 1      5
     -------
         1 1      3 × 1
   + 1 1 0 0      3 × 4
     -------
     1 1 1 1      15` },
    { h: 'A trick for many 1s', p: ['How do you work out 25 × 99 quickly? You take 25 × 100 and subtract 25. One subtraction is easier than a long row of adding.', 'Booth had the same idea for bits. 0111 is 7. It has three 1s, so you would need three additions. But 7 is 8 - 1. So you need one subtraction and one addition only.'] },
    { h: 'Why 0.1 is a problem', p: ['Try to write 1/3 with a point: 0.3333... It never ends, so you must stop somewhere. Then the number is not exact.', 'In binary the same happens with 0.1. It never ends, so the computer rounds it. The mistake is very, very small. But it is there, as you see here: 0.1 + 0.2 is not exactly 0.3.'], code: r`printf("%.17f\n", 0.1 + 0.2);
printf("%d", 0.1 + 0.2 == 0.3);`, out: '0.30000000000000004\n0' },
  ],
  words: [['carry', 'the 1 that goes to the next column on the left'], ['overflow', 'the true result does not fit into the bits'], ['shift', 'move all bits one place'], ["Booth's method", 'turns a long row of 1s into one minus and one plus'], ['round', 'take the nearest number that can be written'], ['significant bits', 'the digits of a number that are kept']],
  ask: [['4 bits: does 3 + 4 overflow?', 'No. 7 is the largest number that fits.'], ['4 bits: a computer adds two negative numbers and gets a positive one. What happened?', 'An overflow.'], ['What does putting two 0s at the end of a binary number do?', 'It multiplies the number by 4.']],
},
converters: {
  parts: [
    { h: 'Between two worlds', p: ['A microphone gives a voltage that can have any value. A processor works only with numbers. An ADC turns the voltage into a number, and a DAC turns a number back into a voltage.', 'With n bits there are 2ⁿ codes. The step between two neighbouring codes is called 1 LSB, from "least significant bit". Usually it is V_ref/2ⁿ. Example: 8 bits and 5.12 V give 5.12/256 = 20 mV. The voltage 1.5 V has the code 1500/20 = 75 = 01001011. Some questions give the voltage of the highest code. Then divide by 2ⁿ - 1.'] },
    { h: 'DAC with resistors', p: ['Each bit switches a current on or off, and an op-amp adds the currents. The highest bit needs the largest current. With the resistors R, 2R, 4R, 8R each bit has half the current of the one before. The output is step × number.', 'For 12 bits the largest resistor would be 2048 times the smallest one, and nobody can make this exactly. The R-2R ladder uses only two values. Seen from each node, the rest of the ladder is again 2R. So the current divides into two halves at each node: ½, ¼, ⅛ and so on.'] },
    { h: 'Flash: all at once', p: ['Compare the voltage with all levels at the same time. This needs 2ⁿ - 1 comparators. The result is there after one clock. But each further bit doubles the number of comparators: 63 for 6 bits, 255 for 8 bits. So it is used only where speed is most important.'] },
    { h: 'SAR: guess and halve', p: ['The successive approximation ADC works like the game in which you guess a number with the answers "higher" and "lower". It sets the highest bit and compares the DAC output with the input. If it is too much, the bit goes back to 0. Then comes the next bit.', 'So it always needs n clocks and only one comparator. Example with 4 bits and steps of 1 V for 11.3 V: 8 stays, 12 is too much, 10 stays, 11 stays. The code is 1011. A 12-bit SAR with a 4 MHz clock needs 3 µs.'], code: r`def sar(v, n=4):                # step = 1 V
    code = 0
    for bit in range(n - 1, -1, -1):
        trial = code | (1 << bit)
        keep = trial <= v
        print(trial, "stays" if keep else "too much")
        if keep: code = trial
    return format(code, "04b")
print(sar(11.3))`, lang: 'py', out: '8 stays\n12 too much\n10 stays\n11 stays\n1011\n' },
    { h: 'Dual slope: slow but exact', p: ['The input charges a capacitor through a resistor for a fixed time T₁. Then a known voltage -V_ref discharges it, and the time T₂ is counted. Up: V_in T₁/(RC). Down: V_ref T₂/(RC). They are equal, so V_in = V_ref T₂/T₁.', 'R and C have vanished. Their errors do not matter. If T₁ is 20 ms, one full period of 50 Hz, the hum of the mains adds up to 0. So multimeters use this method. Example: V_ref = 5 V, T₂ = 12 ms: 3 V.'], pic: r`   capacitor voltage
      |       /\
      |     /    \
      |   /        \
      | /            \
      +-------+-------+----- t
         T_1     T_2
        fixed   counted` },
    { h: 'Hold still, please', p: ['The input must not change while the ADC works. A sample and hold circuit is a switch with a capacitor. Closed, the capacitor follows the input. Open, it keeps the last value.', 'Without it only slow signals are possible. The largest slope of A sin 2πft is 2πfA. In the time T the change must stay below 1 LSB, so f ≤ LSB/(2πAT). For 8 bits, a range of 2 V, A = 1 V and T = 10 µs this is only 124 Hz.'] },
    { h: 'Errors', p: ['Even a perfect ADC rounds, by at most ½ LSB. For a full sine wave the signal-to-noise ratio is 6.02n + 1.76 dB.', 'Real ones also have an offset (all values shifted), a gain error (wrong slope), DNL (a single step has the wrong size) and INL (the curve leaves the straight line). A DAC is monotonic if a larger code never gives a smaller voltage.'] },
  ],
  words: [['LSB', 'the smallest step'], ['R-2R ladder', 'a DAC with only two resistor values'], ['flash ADC', '2ⁿ - 1 comparators, one clock'], ['SAR ADC', 'tries one bit after another, n clocks'], ['dual slope', 'compares two times, slow and exact'], ['sample and hold', 'keeps the voltage constant during the conversion'], ['DNL, INL', 'errors of a single step and of the whole line']],
  ask: [['How many comparators has a 4-bit flash ADC?', '15.'], ['V_ref = 2 V, T₁ = 50 ms and T₂ = 20 ms. What is the input of the dual slope ADC?', '0.8 V.'], ['Does a SAR ADC need more time for a larger voltage?', 'No, always n clocks.']],
},
cmosmemory: {
  parts: [
    { h: 'Two kinds of switches', p: ['A chip contains billions of transistors that work as switches. An NMOS transistor conducts if its gate is 1. A PMOS transistor conducts if its gate is 0. CMOS means that both kinds work together, so that one of them always blocks.'] },
    { h: 'Inverter and NAND', p: ['In an inverter a PMOS leads to the supply V_DD and an NMOS to ground, and both gates have the input A. If A = 1, only the NMOS conducts and the output is 0. If A = 0, only the PMOS conducts and the output is 1. In both states there is no way from the supply to ground. So almost no current flows at rest.', 'For a NAND, two NMOS in series lead to ground. They conduct only if A and B are both 1. Above, two PMOS are parallel: one 0 is enough to connect the output to V_DD.'], pic: r`        V_DD                  A B | out
      ___|___                 ----+----
     |       |                0 0 |  1
    P(A)    P(B)              0 1 |  1
     |___ ___|                1 0 |  1
         |------ out          1 1 |  0
        N(A)
        N(B)
         |
        gnd` },
    { h: 'Reading any gate', p: ['Look only at the lower part. Series means AND, parallel means OR, and the output is the NOT of it, because the lower part pulls to 0. The upper part is always the opposite: series becomes parallel.', 'Example: (A parallel to B) in series with C. It conducts for (A + B)C, so the output is ((A + B)C)′. With three inputs there are 3 NMOS and 3 PMOS, so 6 transistors. A single CMOS gate always inverts. An AND needs a NAND and an inverter.'], code: r`for A in (0, 1):
    for B in (0, 1):
        for C in (0, 1):
            down = (A or B) and C          # NMOS part
            up = (not A and not B) or not C  # PMOS part
            assert bool(down) != bool(up)
            print(int(up), end=" ")`, lang: 'py', out: '1 1 1 0 1 0 1 0 \n' },
    { h: 'Why a chip gets warm', p: ['Every output has a small capacitance C. To charge it to V, the supply gives the energy CV². Half of it heats the PMOS, and half is stored. When the output goes to 0, this half heats the NMOS. So one change up and down costs CV².', 'If a part α of all clock cycles contains such a change, P = αCV²f. Example: α = 0.1, all capacitances together 2 nF, 1 V and 2 GHz give 0.4 W. The supply counts squared. So lower voltages save the most.'] },
    { h: 'Noise margins', p: ['The output guarantees at least V_OH for a 1, and the next input accepts everything above V_IH as 1. The difference V_OH - V_IH is the noise that can be tolerated, the noise margin NM_H. For the 0 it is NM_L = V_IL - V_OL.', 'Fan-out is the number of inputs that one output can drive.'] },
    { h: 'Two ways to store a bit', p: ['SRAM: two inverters in a ring hold each other in one of two states. With two more transistors for access, a cell has 6 transistors. It is fast and is used for caches.', 'DRAM: one transistor and one small capacitor, charged or empty. It is much smaller, so main memories use it. But the charge leaks away, so every cell must be read and written again regularly. This is called refresh.', 'Both forget everything without power. ROM and flash memory keep their bits.'] },
    { h: 'Counting memory chips', p: ['A memory with a address lines and d data lines has 2ᵃ words of d bits. 32K × 8 has 2¹⁵ words, so 15 address lines. K means 1024 here.', 'Example: build 64K × 16 from chips of 16K × 8. Two chips side by side give 16 bits. Four such rows give 64K words. So 8 chips. The two highest address lines go to a decoder, which selects one of the four rows.'] },
  ],
  words: [['NMOS, PMOS', 'switches that conduct for a 1 or for a 0 at the gate'], ['CMOS', 'NMOS and PMOS together, one part always blocks'], ['switching power', 'αCV²f'], ['noise margin', 'how much noise a 0 or a 1 can tolerate'], ['SRAM', '6 transistors per bit, fast'], ['DRAM', 'one transistor and one capacitor per bit, needs refresh'], ['address lines', 'a lines choose one of 2ᵃ words']],
  ask: [['The lower part is A in series with B. What is the output?', '(AB)′, a NAND.'], ['The supply goes from 1 V to 0.8 V. What happens to the switching power?', 'It falls to 64%.'], ['How many chips of 8K × 4 are needed for 32K × 8?', '4 × 2 = 8.']],
},
};
