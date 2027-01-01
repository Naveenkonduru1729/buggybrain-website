import type { Easy } from './easy';
const r = String.raw;
export const EASY_COA: Record<string, Easy> = {
addressing: {
  parts: [
    { h: 'Three notes from your mother', p: ['The first note says: "Bring 5 apples." The 5 is the number you need.', 'The second note says: "The number of apples is written on door 5." Now 5 is only a place. You go to door 5 and read the number there.', 'The third note says: "Door 5 tells you which door to look at." You go to door 5, read the number of another door, and go there.', 'All three notes have the same 5 in them, but it means three different things. A computer has exactly the same question: is this the number, or is it the place of the number?'] },
    { h: 'What is an instruction?', p: ['A program is a long list of small orders. One order is called an instruction. It is a row of bits, and the row is cut into parts.', 'The first part is the opcode. It says what to do, for example "add". The other parts say with what. The number that we work on is called the operand.', 'Some numbers lie in registers. A register is a tiny box inside the processor, and it is very fast. Here is an instruction with 16 bits that names two registers.'], pic: r`   +----------+---------+---------+
   |  opcode  | reg. 1  | reg. 2  |
   +----------+---------+---------+
      6 bits     5 bits    5 bits     = 16 bits` },
    { h: 'How many orders are possible?', p: ['One bit can name 2 things: 0 and 1. Two bits can name 4, and three bits can name 8. Each new bit doubles the number. So 5 bits can name 2 × 2 × 2 × 2 × 2 = 32 registers.', 'In the picture two registers take 5 + 5 = 10 bits. 16 - 10 = 6 bits are left for the opcode. And 6 bits make 64 patterns. So this computer can have at most 64 different instructions of this kind.'] },
    { h: 'Finding the number in memory', p: ['The memory is a long street of boxes. Each box has a house number, which we call its address. We write M[5] for "what lies in box 5".', 'Say that M[5] = 8 and M[8] = 3. An instruction holds the number 5. What is the operand?', 'Immediate: the operand is 5 itself. Direct: 5 is an address, so the operand is M[5] = 8. Indirect: box 5 holds the address of another box, so the operand is M[M[5]] = M[8] = 3.', 'These ways of finding the operand are called addressing modes.'], pic: r`   address:     5     6     7     8
             +-----+-----+-----+-----+
   memory:   |  8  |     |     |  3  |
             +-----+-----+-----+-----+
                |                 ^
                +-----------------+
                  "look in box 8"` },
    { h: 'A register can hold the address', p: ['In register indirect mode, a register holds the address. If R1 = 5, the operand is M[5]. This is the same as *p in C.', 'In indexed mode, we add a fixed number to the register first. 3(R1) means M[5 + 3] = M[8]. This is good for lists, because you can walk from box to box by changing one number only.', 'The program shows all five ways with our small memory.'], code: r`int M[9] = {0, 0, 0, 0, 0, 8, 0, 0, 3};
int R1 = 5;
printf("immediate 5:  %d\n", 5);
printf("direct 5:     %d\n", M[5]);
printf("indirect 5:   %d\n", M[M[5]]);
printf("(R1):         %d\n", M[R1]);
printf("3(R1):        %d\n", M[R1 + 3]);`, out: 'immediate 5:  5\ndirect 5:     8\nindirect 5:   3\n(R1):         8\n3(R1):        3\n' },
    { h: 'Jump: so many steps from here', p: ['You can say "go to house 120", or you can say "go 20 houses on from here". The second way stays right even if the whole street moves to another town.', 'The processor keeps the address of the next instruction in a register called the PC. A jump can say: add 20 to the PC. This is PC-relative mode.', 'Take care with one thing. A jump stands at address 100 and is 4 long. During the jump, the PC usually points to the next instruction already, and that is 104. So "20 on" leads to 124, not to 120.'] },
  ],
  words: [['instruction', 'one small order for the processor'], ['opcode', 'the part that says what to do'], ['operand', 'the number to work on'], ['register', 'a tiny, very fast box inside the processor'], ['address', 'the house number of a box in memory'], ['addressing mode', 'the way to find the operand'], ['PC', 'the register with the address of the next instruction']],
  ask: [['M[4] = 9 and M[9] = 2. What is the operand for indirect 4?', '2. Box 4 names box 9, and there lies 2.'], ['How many bits do you need to name one of 16 registers?', '4, because 2 × 2 × 2 × 2 = 16.'], ['R1 = 10. Which box does 6(R1) read?', 'Box 16, because 10 + 6 = 16.']],
},
alu: {
  parts: [
    { h: 'One motor, many jars', p: ['A kitchen mixer has one motor and several jars. One jar grinds spices, and another makes juice. You choose the jar, and the same machine does a different job.', 'The ALU is such a machine for numbers. It is the part of the processor that adds, subtracts, compares and shifts. ALU stands for arithmetic logic unit.'] },
    { h: 'What goes in and what comes out', p: ['Two numbers go in, A and B. A small code goes in as well. It says which job to do. Out comes the result.', 'A few single bits come out too. They are called flags. A flag tells one small fact about the result, for example "the result is zero".'], pic: r`      A         B
      |         |
   +-------------------+
   |        ALU        |<--- code: which job?
   +-------------------+
      |         |
    result    flags` },
    { h: 'The adder can also subtract', p: ["We do not need a second machine for minus. 5 - 3 is the same as 5 + (-3). In the lesson about two's complement we saw how to make -3: turn all bits of 3 round, and add 1.", '3 is 0011. Turned round it is 1100. Add 1, and you have 1101. Now add 5, which is 0101. The result is 1 0010. We have only 4 places, so the first 1 falls out, and 0010 stays. That is 2, and 5 - 3 is 2.'], pic: r`        0 1 0 1     5
      + 1 1 0 0     3, turned round
      +       1     the extra 1
      -----------
      1 0 0 1 0     the 1 in front falls out: 2` },
    { h: 'A wire that says plus or minus', p: ['How does the machine turn the bits of B round only when it should? It uses XOR gates. XOR with 0 leaves a bit as it is. XOR with 1 turns it round.', 'So one wire, called M, goes to all these gates. For M = 0 the machine adds. For M = 1 it turns B round. The same wire also goes into the first carry, and this gives the extra 1. One wire does both things.'] },
    { h: 'Four flags', p: ['Let us add 6 and 5 with 4 bits: 0110 + 0101 = 1011. Now we read the flags.', 'N means negative. It is the first bit of the result, so N = 1. Z means zero. The result is not 0000, so Z = 0.', 'V means overflow: the true result, 11, does not fit, because 7 is the largest number here. Two positive numbers gave a negative one, so V = 1. C is the carry that leaves on the left. Nothing left, so C = 0.', 'C and V are not the same. C is for numbers without a sign. V is for numbers with a sign.'] },
    { h: 'How does a computer compare?', p: ['Is A smaller than B? The ALU works out A - B and looks at the flags. 3 - 5 = -2. This is negative, N = 1, so 3 is smaller. If the two are equal, the result is zero and Z = 1.', 'But what if the result does not fit? Is -5 smaller than 4? -5 - 4 = -9. With 4 bits we cannot write -9, and the machine shows 0111, which is 7. So N = 0, and that looks wrong. But V = 1 warns us that the sign is false.', 'So the rule is: A is smaller than B if exactly one of N and V is 1. In signs: N ⊕ V = 1.'] },
    { h: 'Shifting', p: ['If you write a 0 behind 13 in our numbers, you get 130: ten times as much. In binary, one place to the left makes the number two times as much. So three places give 2 × 2 × 2 = 8 times as much.', 'One place to the right divides by 2. For a negative number, the sign bit must be repeated at the left, so that it stays negative. This is called an arithmetic shift.'], code: r`printf("%d %d %d", 13 << 1, 13 << 2, 13 << 3);`, out: '26 52 104' },
  ],
  words: [['ALU', 'the part of the processor that calculates'], ['flag', 'one bit that tells a fact about the result'], ['N', '1 if the first bit of the result is 1'], ['Z', '1 if the result is zero'], ['V', 'overflow: the result with its sign does not fit'], ['C', 'the carry that leaves on the left'], ['shift', 'move all bits to the left or right']],
  ask: [['What do you do with B to work out A - B with an adder?', 'Turn all its bits round and add 1.'], ['The ALU works out 7 - 7. Which flag says that they are equal?', 'Z. It is 1, because the result is zero.'], ['What is 5 shifted left by 2?', '20, because two places make it 4 times as much.']],
},
control: {
  parts: [
    { h: 'A cook and a recipe', p: ['A cook works with a recipe. He reads the next line. He thinks about what it means. Then he does it. After that he reads the next line, and so on until the food is ready.', 'A processor works in just this way, millions of times in a second. The part that leads the work is called the control unit. It does not calculate. It tells the other parts when to start.'] },
    { h: 'Fetch, decode, execute', p: ['The three steps have names. Fetch means: get the next instruction from the memory. Decode means: find out what it says. Execute means: do it.', 'Fetch must come first. Before the bits have arrived, the processor does not know what it has to do.'], pic: r`   +-------+     +--------+     +---------+
   | fetch |---->| decode |---->| execute |
   +-------+     +--------+     +---------+
       ^                             |
       +-----------------------------+
             the next instruction` },
    { h: 'A finger on the line', p: ['The cook keeps a finger on the recipe, so that he knows which line comes next. The processor has a register for this, the PC, or program counter. It holds the address of the next instruction. In spite of its name it does not count anything. It points.', 'The instruction that is being done now lies in another register, the IR, or instruction register.'] },
    { h: 'A fetch, step by step', p: ['Two more registers stand at the door to the memory. MAR holds the address that we ask for. MDR holds the data that comes back.', 'Say that the PC is 100, and each instruction is 4 long. Step 1: the PC goes to MAR, so MAR = 100. Step 2: the memory puts the instruction from address 100 into MDR. In the same step the PC moves on to 104. Step 3: MDR goes to the IR. Now the decoding can begin.'], pic: r`   1.  MAR <- PC          MAR is 100
   2.  MDR <- M[MAR]      the instruction arrives
       PC  <- PC + 4      PC is 104
   3.  IR  <- MDR         ready to decode` },
    { h: 'Two ways to build a leader', p: ['A music box can play only one tune, because the tune is built into it. A musician with sheets of music can play any tune. You only give him a new sheet. But he has to read, and that takes time.', 'A hardwired control unit is like the music box. It is built from gates. It is fast, but hard to change.', 'A microprogrammed control unit is like the musician. Its steps stand in a small memory of its own. It is easy to change, but slower.'] },
    { h: 'How long does a program take?', p: ['The clock of the processor beats evenly. One beat is called a cycle. Some instructions need more cycles than others.', 'Take 10 instructions. 5 of them need 4 cycles, 3 need 5 cycles, and 2 need 3 cycles. Together: 20 + 15 + 6 = 41 cycles. For one instruction that is 41 / 10 = 4.1 on average. This average is called CPI, cycles per instruction.', 'To get the time, multiply the instructions by the CPI. This gives all cycles. Then divide by the cycles in one second. 1000 instructions with a CPI of 3 need 3000 cycles. At 2000 cycles in a second, that takes 1.5 seconds. Real processors do some thousand million cycles in a second.'], code: r`int cycles = 5*4 + 3*5 + 2*3;
printf("%d cycles, CPI %.1f", cycles, cycles / 10.0);`, out: '41 cycles, CPI 4.1' },
    { h: 'If only one part gets faster', p: ['Your way to school takes 60 minutes: 45 by bus and 15 on foot. A new bus is 3 times faster, so it needs 15 minutes. Are you there 3 times faster? No. 15 + 15 = 30 minutes. That is only 2 times faster, because you still walk as before.', 'It is the same with programs. The part that you do not improve sets a limit. This is called Amdahl\'s law.'] },
  ],
  words: [['control unit', 'leads the other parts of the processor'], ['fetch', 'get the next instruction from memory'], ['decode', 'find out what the instruction means'], ['PC', 'holds the address of the next instruction'], ['IR', 'holds the instruction that is being done now'], ['MAR and MDR', 'the address and the data at the door to the memory'], ['CPI', 'cycles for one instruction, on average']],
  ask: [['Which step comes first for each instruction?', 'Fetch. The bits must arrive before anything else can happen.'], ['4 instructions need 2, 2, 3 and 5 cycles. What is the CPI?', '12 / 4 = 3.'], ['Which control unit is easier to change?', 'The microprogrammed one. You only change its small memory.']],
},
memory: {
  parts: [
    { h: 'Desk, shelf and library', p: ['You do your homework. The book you need now lies on the desk. You can reach it at once, but the desk is small. Some more books stand on the shelf in the next room. All the others are in the library in town. It has room for thousands, but going there takes long.', 'A computer keeps its data in the same way. A little is very near, and a lot is far away.'] },
    { h: 'Why not one large, fast memory?', p: ['Fast memory costs much money and needs much space for each bit. Large memory is cheap, but slow. So we take a little of the fast kind and a lot of the slow kind.', 'The registers are inside the processor. The cache is right beside them. Then comes the main memory, and at the end the disk. Together they are called the memory hierarchy.'], pic: r`                 +-----------+
   fast, small   | registers |
                +-------------+
                |    cache    |
              +-----------------+
              |   main memory   |
            +---------------------+
   slow,    |        disk         |
   large    +---------------------+` },
    { h: 'Hit and miss', p: ['The processor always asks the cache first. If the data is there, we call it a hit. If it is not there, we call it a miss, and the data must come from the main memory. This takes extra time. The extra time is called the miss penalty.'] },
    { h: 'The average time', p: ['The cache answers in 1 ns. A miss costs 100 ns more. Out of 10 reads, 9 are hits and 1 is a miss. How long does a read take on average?', 'Each of the 10 reads asks the cache: 10 × 1 = 10 ns. One of them also needs the memory: 100 ns more. Together that is 110 ns. For one read: 110 / 10 = 11 ns.', 'So in words: average = time of the cache + part of the misses × extra time. Here it is 1 + 0.1 × 100 = 11. The single miss costs much more than the nine hits together. This is why engineers fight for each miss less.'], code: r`int hit = 1, extra = 100;
int all = 10 * hit + 1 * extra;
printf("%d ns for 10 reads, %d ns for one", all, all / 10);`, out: '110 ns for 10 reads, 11 ns for one' },
    { h: 'Why does a small cache help so much?', p: ['You need your maths book today. Probably you need it again tomorrow. Programs are the same: what they used a moment ago, they often use again soon. This is called temporal locality. Temporal means "about time".', 'And if you read page 10, you probably read page 11 next. Programs often use the neighbour next. This is called spatial locality. Spatial means "about place". So the cache always fetches some neighbours too.'] },
    { h: 'Building a large memory from small chips', p: ['We want a memory with 8 places, and each place holds 8 bits. But our chips have only 4 places with 4 bits each.', 'First the width: two chips side by side give 4 + 4 = 8 bits. Then the depth: two such rows give 4 + 4 = 8 places. So we need 2 × 2 = 4 chips.', 'To name one of 8 places you need an address with 3 bits, because 2 × 2 × 2 = 8. One of these bits chooses the row. The other two choose the place inside the chips.'], pic: r`                 4 bits     4 bits
               +--------+ +--------+
   places 0-3  | chip 1 | | chip 2 |
               +--------+ +--------+
   places 4-7  | chip 3 | | chip 4 |
               +--------+ +--------+` },
    { h: 'A bucket with a tiny hole', p: ['Main memory is made of DRAM. It keeps each bit as a small electric charge, like water in a bucket. But the bucket has a tiny hole, so it must be filled again and again. This is called refresh.', 'The cache is made of SRAM. It keeps a bit in a small circuit that holds it firmly while the power is on. It is faster and needs no refresh. But it is larger and costs more.'] },
  ],
  words: [['cache', 'a small, fast memory near the processor'], ['hit', 'the data is in the cache'], ['miss', 'the data is not there and must be fetched'], ['miss penalty', 'the extra time that a miss costs'], ['locality', 'programs use the same data, or its neighbours, again soon'], ['DRAM', 'cheap memory that must be refreshed'], ['SRAM', 'fast memory for caches']],
  ask: [['The cache needs 2 ns, a miss costs 50 ns more, and 1 of 10 reads is a miss. What is the average?', '2 + 5 = 7 ns.'], ['A loop reads the items of a list one after the other. Which locality helps?', 'Spatial locality, because the neighbours come next.'], ['Chips have 4 places with 4 bits. How many do you need for 8 places with 4 bits?', '2. The width is right, and two rows give 8 places.']],
},
cache: {
  parts: [
    { h: 'A shoe rack with four places', p: ['In front of a classroom stands a shoe rack with only 4 places: 0, 1, 2 and 3. Many children come and go. To find shoes quickly, there is a rule: divide your roll number by 4, and the remainder is your place.', 'Roll number 13: 13 / 4 = 3, remainder 1. So these shoes stand in place 1. Nobody has to search. You look at one place only.'] },
    { h: 'Blocks and lines', p: ['The cache is a small, fast memory. The main memory is much larger. Both are cut into pieces of the same size. A piece is called a block, and it holds for example 16 bytes. A place for one block in the cache is called a line.', 'If a cache has 4 lines, block 13 goes to line 13 % 4 = 1. The sign % means "the remainder". If each block has only one possible line, the cache is called direct-mapped.'] },
    { h: 'Whose shoes are these?', p: ['The blocks 1, 5, 9 and 13 all have the remainder 1. They all want line 1, but only one of them can be there. So the line needs a label that says which block is in it now. This label is called the tag.', 'There is also a valid bit. It is 0 as long as the line is empty.'] },
    { h: 'Hit or miss? Let us play it', p: ['The cache has 4 lines and is empty. The program uses the blocks 1, 5, 1, 2, 2.', 'Block 1 is not there: a miss. It goes to line 1. Block 5 wants line 1 too: a miss, and it throws block 1 out. Block 1 comes again. It is gone, so this is a miss. Block 2 goes to line 2: a miss. Block 2 again: a hit, at last.', 'That makes 4 misses. Lines 0 and 3 were empty the whole time, but the rule did not allow anyone to use them.'], code: r`int line[4] = {-1, -1, -1, -1};
int use[5] = {1, 5, 1, 2, 2};
for (int i = 0; i < 5; i++) {
  int b = use[i], p = b % 4;
  printf("%d:%s ", b, line[p] == b ? "hit" : "miss");
  line[p] = b;
}`, out: '1:miss 5:miss 1:miss 2:miss 2:hit ' },
    { h: 'Two places for everybody', p: ['Let us make the rule softer. We put the 4 lines into 2 groups with 2 lines each. A group is called a set. Now block b goes to set b % 2, and it may use either of the two lines there. This cache is called 2-way set-associative.', 'The same blocks again: 1 is a miss. 5 is a miss, but it takes the second place in set 1. 1 is a hit! 2 is a miss, and then 2 is a hit. Only 3 misses now.', 'If a set is full, one block must go. Often it is the block that was not used for the longest time. This rule is called LRU, least recently used.', 'If a block may sit in any line at all, the cache is fully associative. Then there is only one set.'] },
    { h: 'Cutting an address', p: ['The processor asks for a byte, not for a block. Take byte 77, with blocks of 16 bytes and 4 lines. 77 / 16 = 4, remainder 13. So it is byte 13 in block 4. Block 4 goes to line 4 % 4 = 0, and its tag is 4 / 4 = 1.', 'In binary you only have to cut. The last 4 bits are the place in the block, called the offset. The next 2 bits are the line, called the index. The rest is the tag. In a cache with sets, the index names the set.'], pic: r`   77  =    1     0 0    1 1 0 1
          +-----+-------+---------+
          | tag | index | offset  |
          +-----+-------+---------+
             1      0       13` },
    { h: 'What about writing?', p: ['You change a phone number in your small notebook. Do you also change the large book at home? You can do it at once, each time. This is write-through. Or you do it later, when you throw the small page away. This is write-back.', 'Write-back saves many trips. But each line needs a mark that says "this was changed". It is called the dirty bit.'] },
  ],
  words: [['block', 'a piece of memory that always moves as a whole'], ['line', 'a place for one block in the cache'], ['set', 'a group of lines where a block may sit'], ['tag', 'the label that says which block is there'], ['index', 'the bits that name the line or the set'], ['offset', 'the place inside the block'], ['LRU', 'the block that was unused for the longest time goes out'], ['dirty bit', 'says that the block was changed']],
  ask: [['A direct-mapped cache has 8 lines. Where does block 21 go?', 'To line 5, because 21 = 2 × 8 + 5.'], ['Blocks have 32 bytes. How many bits does the offset have?', '5, because 2 × 2 × 2 × 2 × 2 = 32.'], ['Why does a line need a tag?', 'Many blocks share the line. The tag says which one is there now.']],
},
io: {
  parts: [
    { h: 'Waiting for a guest', p: ['A guest will come today, but you do not know when. You can go to the door every minute and look. Then you get nothing else done. Or you have a doorbell. You do your homework, and when the bell rings, you go and open.', 'A computer also waits for guests: a key that you press, a file from the disk, a message from the network.'] },
    { h: 'Looking again and again: polling', p: ['The processor asks the keyboard: "Anything new?" No. "Anything new?" No. This is called polling.', 'The processor can do many millions of steps between two keys that you press. If it kept asking all this time, almost every answer would be no. Polling is easy to build, but it can waste much time.'] },
    { h: 'The doorbell: an interrupt', p: ['With an interrupt, the device itself sends a signal. Think of what you do when the bell rings. You finish the word that you are writing. You put a bookmark into the book. You open the door. Then you go back to the bookmark and read on.', 'The processor does the same. It finishes the current instruction. It saves the PC, which is its bookmark, and its flags. Then it runs a small program for this device. At the end it brings the PC and the flags back and goes on as if nothing had happened.'], pic: r`   program   =====+          +=======>
                  |          ^
     save PC and  |          |  bring them
     flags        v          |  back
                  +==========+
                  small program
                  for the device` },
    { h: 'What do interrupts cost?', p: ['Each interrupt takes a little time. Say a device rings 2000 times in a second, and each time costs 5 µs. 1 µs is a millionth of a second.', '2000 × 5 = 10,000 µs in each second. One second has 1,000,000 µs. So it is 10,000 out of 1,000,000, which is 1 out of 100, or 1%. The other 99% are free for other work.'], code: r`int used = 2000 * 5;
printf("%d of 1000000 us = %d%%", used, used * 100 / 1000000);`, out: '10000 of 1000000 us = 1%' },
    { h: 'A helper who carries everything: DMA', p: ['Now a lorry brings 4000 parcels. If the bell rings for each parcel, you run to the door 4000 times. It is better to have a helper. You tell him: "Put all of them into that room." He carries them in, and he rings once, when everything is done.', 'This helper is called DMA, direct memory access. It is a small controller that moves a whole block between a device and the memory. The processor works only at the start and at the end. So a block twice as large does not cost the processor more work.'] },
    { h: 'Who goes first?', p: ['Two devices may ring at the same moment. In one simple way, all devices hang on one line, like beads on a string. The answer of the processor goes along the line. The first device that wants it keeps it. So the device nearest to the processor is served first. This is called a daisy chain.'] },
    { h: 'How long does a disk need?', p: ['A hard disk is a round plate that turns. An arm moves over it and reads. Three things take time. First the arm moves to the right ring. This is called the seek. Then it waits until the right place comes round. Then it reads while the plate turns on.', 'Say the plate turns 6000 times in a minute. That is 100 times in a second, so one turn takes 10 ms. 1 ms is a thousandth of a second. How long is the wait? If you are lucky, nothing. If you are unlucky, a whole turn. On average it is half a turn: 5 ms.', 'If the seek takes 4 ms and the reading 1 ms, the disk needs 4 + 5 + 1 = 10 ms on average.'] },
  ],
  words: [['device', 'a part such as a keyboard, a disk or a network card'], ['polling', 'asking the device again and again'], ['interrupt', 'a signal from a device that calls the processor'], ['ISR', 'the small program that runs for an interrupt'], ['DMA', 'a helper that moves a block without the processor'], ['daisy chain', 'devices on one line; the nearest goes first'], ['seek', 'the arm of the disk moves to the right ring']],
  ask: [['What does the processor save before it serves an interrupt?', 'The PC and the flags, so that it can go on later.'], ['A device rings 1000 times in a second, and each time costs 10 µs. What part of the time is this?', '10,000 of 1,000,000 µs, which is 1%.'], ['One turn of a disk takes 8 ms. How long is the average wait for the right place?', '4 ms, which is half a turn.']],
},
pipeline: {
  parts: [
    { h: 'Making rotis together', p: ['To make a roti you roll it, bake it and put butter on it. Each step takes one minute. One person alone needs 3 minutes for a roti, so 4 rotis take 12 minutes.', 'Now three people stand side by side. One rolls, one bakes, and one puts the butter on. While the first roti is baked, the second one is already being rolled. How long do 4 rotis take now?'] },
    { h: 'Let us draw it', p: ['Each roti has a row, and each minute has a column. The first roti is ready after 3 minutes. After that, one more is ready in every minute. So 3 + 3 = 6 minutes for all four.', 'A single roti still takes 3 minutes. It does not get ready faster. But nobody stands around, and so the whole work is done in half the time.'], pic: r`   minute:  1   2   3   4   5   6
   roti 1   R   B   T
   roti 2       R   B   T
   roti 3           R   B   T
   roti 4               R   B   T

   R = roll   B = bake   T = butter on top` },
    { h: 'The processor does the same', p: ['An instruction also has steps, which are called stages. Often there are five. IF fetches the instruction. ID finds out what it means and reads the registers. EX calculates. MEM uses the memory. WB writes the result into a register.', 'While one instruction is calculated, the next one is decoded, and one more is fetched. This is called pipelining.'] },
    { h: 'Counting the cycles', p: ['One beat of the clock is a cycle. The first instruction needs one cycle for each stage. Each later instruction needs only one cycle more.', 'With 5 stages and 100 instructions: 5 + 99 = 104 cycles. In letters, with k stages and n instructions, it is k + (n - 1). Without the pipeline it would be 5 × 100 = 500 cycles of the same length.'], code: r`int k = 5, n = 100;
printf("with: %d, without: %d", k + n - 1, k * n);`, out: 'with: 104, without: 500' },
    { h: 'The slowest one sets the beat', p: ['What if baking takes 5 minutes and rolling only 2? Then the person who rolls has to wait. Everybody can pass on their roti only when the slowest one is ready.', 'So one cycle must be as long as the slowest stage. Say the stages need 3, 5, 4 and 2 ns. Between the stages the results are stored in registers, and this takes 1 ns more. So a cycle takes 5 + 1 = 6 ns.'] },
    { h: 'Three kinds of trouble', p: ['Sometimes the next instruction cannot go on. Such a problem is called a hazard.', 'Structural hazard: two instructions need the same part at the same time, like two cooks and one pan. Data hazard: an instruction needs a result that is not ready yet. Control hazard: the program comes to an if, and we do not know yet which instruction comes next.', 'Often the instruction has to wait for a cycle. This is called a stall. Each stall makes the whole work one cycle longer. So the full rule is: cycles = k + (n - 1) + stalls.'] },
    { h: 'Passing it over the table', p: ['ADD works out R1, and the next instruction needs R1. Must it wait until R1 is written into its box? No. The ALU has the result already. It can pass it straight to the next instruction, as you pass a plate over the table. This is called forwarding.', 'One case still costs a stall, even with forwarding. LOAD gets its value from the memory, and this comes one stage later than calculating. If the very next instruction needs this value, it must wait one cycle.', 'So with 5 stages and forwarding, these three instructions need 5 + 2 + 1 = 8 cycles.'], pic: r`   LOAD R1, 0(R9)
   ADD  R2, R1, R3    needs R1 at once: 1 stall
   SUB  R4, R2, R5    R2 is passed on: no stall` },
  ],
  words: [['stage', 'one step of the work on an instruction'], ['pipelining', 'working on several instructions at once, each in its own stage'], ['cycle', 'one beat of the clock'], ['hazard', 'something that stops the next instruction'], ['stall', 'a cycle of waiting'], ['forwarding', 'passing a result on before it is stored']],
  ask: [['4 stages, 10 instructions and no stalls. How many cycles?', '4 + 9 = 13.'], ['The stages need 2, 6 and 3 ns, and the registers add 1 ns. How long is a cycle?', '7 ns. The slowest stage decides.'], ['An instruction needs a value that the LOAD just before it gets. What happens, with forwarding?', 'It waits one cycle.']],
},
};
