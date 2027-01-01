import type { Easy } from './easy';
const r = String.raw;
export const EASY_OS: Record<string, Easy> = {
processes: {
  parts: [
    { h: 'A recipe is not a meal', p: ['A recipe for dal is only paper. It does nothing. But when someone cooks it, something happens. There is a pot on the fire, and the cook is at line 4 of the recipe.', 'Two people can cook from the same recipe at the same time. Each has their own pot, and each is at their own line.', 'A program is the recipe. It is a file on the disk. A program that is running is called a process. If you start the same program twice, there are two processes.'] },
    { h: 'Who shares the kitchen?', p: ['Many processes run on a computer, but there are only a few processor cores, and there is one memory. Someone must decide who may work now, and must see to it that nobody spoils the pot of another. This is the operating system. Its innermost part is called the kernel.', 'A process may not touch the disk or the screen itself. It has to ask the kernel, and the kernel does it. Such a request is a system call.'] },
    { h: 'Ready, running, waiting', p: ['Think of a doctor. One patient is with the doctor: running. Others sit outside and could go in at any time: ready. One has gone to the laboratory for a test: waiting.', 'When the test is finished, this patient does not go straight to the doctor. They sit down outside again, because someone else may be inside. So a process goes from waiting to ready, and only then to running.'], pic: r`              is chosen
   +-------+ ----------> +---------+
   | ready |             | running |
   +-------+ <---------- +---------+
       ^      time is up      |
       |                      | needs the disk
       |     +---------+      |
       +-----| waiting |<-----+
    disk is  +---------+
    finished` },
    { h: 'One becomes two: fork', p: ['In C, a process can make a copy of itself with fork(). The old one is called the parent, and the new one the child. Both go on with the line after the fork. The child does not start at the top.', 'But how does each know who it is? fork gives them different answers. The child gets 0. The parent gets the number of the child. Each process has such a number, called its pid.'] },
    { h: 'Two pots, not one', p: ['The child has its own copy of everything. If it changes x, only its own x changes. The parent does not notice it, just as salt in my pot does not change your dal.', 'Here the child makes 5 into 8. The parent waits until the child has ended, and then prints its own x. It is still 5.'], code: r`#include <stdio.h>
#include <unistd.h>
#include <sys/wait.h>
int main(void) {
  int x = 5;
  if (fork() == 0) {
    x = x + 3;
    printf("child: %d\n", x);
  } else {
    wait(NULL);
    printf("parent: %d\n", x);
  }
  return 0;
}`, out: 'child: 8\nparent: 5\n' },
    { h: 'Two forks make four', p: ['Now fork stands there twice. At the start there is 1 process. The first fork makes it 2. Both of them come to the second fork, and each is doubled: 4.', 'Each fork that everybody reaches doubles the number. So 3 forks give 2 × 2 × 2 = 8 processes. One of them was there from the start, so 7 are new. Read the question carefully: does it want all of them, or only the new ones?'], pic: r`                 P
   fork 1       / \
               P   A
   fork 2     / \ / \
             P  B A  C     4 processes` },
    { h: 'If there is an if', p: ['Then you cannot just double. Follow each process on its own. Take this line: if (fork() == 0) fork();', 'P forks and makes the child C. P gets a number that is not 0, so it skips the second fork. C gets 0, so it forks again and makes D. In the end there are P, C and D: three processes, not four.'] },
  ],
  words: [['process', 'a program that is running'], ['operating system', 'shares the computer among the processes'], ['kernel', 'the innermost part of the operating system'], ['system call', 'a process asks the kernel for something'], ['fork', 'makes a copy of the process'], ['parent and child', 'the old process and its copy'], ['pid', 'the number of a process']],
  ask: [['What does fork give to the child?', '0.'], ['How many processes are there after 2 forks that everybody reaches, and how many of them are new?', '4 in all, and 3 are new.'], ['The disk has finished its work for a waiting process. What is the next state of this process?', 'Ready. It must be chosen before it runs.']],
},
threads: {
  parts: [
    { h: 'A family in a house', p: ['Several people live in one house. They share the kitchen, the living room and the things in them. But each one has a notebook of their own and is busy with their own work.', 'Another family lives in another house. You cannot just take something from their kitchen.', 'The house is a process. The people in it are threads. A thread is one line of work inside a process.'] },
    { h: 'Why more than one thread?', p: ['A browser shows a video, loads a picture and listens to your clicks, all at the same time. With only one worker, the video would stop while the picture loads.', 'You could use several processes. But then the data lies in different houses, and carrying it over takes time. Threads live in the same house, so they can use the same data at once.'] },
    { h: 'What is shared and what is not?', p: ['Shared are the program code, the global variables, the heap and the open files. The heap is the memory that you get with malloc.', 'Each thread has its own stack, because each calls its own functions. It has its own registers too, and its own program counter, because each is at a different line of the code.'], pic: r`   +--------------- process ----------------+
   |  shared: code, globals, heap, files    |
   |                                        |
   |  +-- thread 1 --+    +-- thread 2 --+  |
   |  | stack        |    | stack        |  |
   |  | registers    |    | registers    |  |
   |  | its own line |    | its own line |  |
   |  +--------------+    +--------------+  |
   +----------------------------------------+` },
    { h: 'A sweet gets lost in the count', p: ['On the kitchen board stands the number of sweets in the box: 0. Two children each put one sweet into the box. Each reads the board, adds 1 in the head, and writes the new number.', 'Both look at the board at the same moment and read 0. Both think: 1. The first writes 1. The second also writes 1. There are 2 sweets in the box, but the board says 1.', 'The line x = x + 1 has the same three steps: read, add, write. Between two steps another thread can come in. So two threads can end with x = 2 or with x = 1. This is called a race condition, because the result depends on who is faster.', 'The program plays the bad case step by step. a and b are the heads of the two children.'], code: r`int x = 0;
int a = x;       /* A reads 0  */
int b = x;       /* B reads 0  */
x = a + 1;       /* A writes 1 */
x = b + 1;       /* B writes 1 */
printf("x = %d", x);`, out: 'x = 1' },
    { h: 'When is there no danger?', p: ['If everybody only reads the board, nothing can go wrong. The danger needs three things: the data is shared, at least one thread writes, and nobody keeps the order.', 'The next lesson shows how threads can keep the order.'] },
    { h: 'How do two houses talk?', p: ['Processes do not share memory by themselves. But they can talk in two ways.', 'They can send messages through the kernel, as you send a letter by post. A pipe is like this. One side writes bytes into it, and the other side reads them in the same order. It goes only one way.', 'Or they ask the kernel once for a piece of shared memory. It is like a room with a door to both houses. This is faster for much data, because afterwards nobody has to ask the kernel for each item. But now the two must keep the order themselves.'] },
    { h: 'Does the kernel know the threads?', p: ['Kernel-level threads are known to the kernel. If one of them waits for the disk, another one can go on.', 'User-level threads are made by a library inside the process. Switching between them is very fast. But if they all stand on one kernel thread, the kernel sees only one worker. If one of them waits in a system call, the whole process waits.'] },
  ],
  words: [['thread', 'one line of work inside a process'], ['stack', 'the memory for the functions that are running'], ['heap', 'the memory that you get with malloc'], ['race condition', 'the result depends on who is faster'], ['shared memory', 'a piece of memory that two processes can use'], ['pipe', 'a one-way channel for bytes'], ['user-level thread', 'a thread that the kernel does not know']],
  ask: [['Do two threads of one process share the heap?', 'Yes. But each has its own stack.'], ['Three threads read the same number, and nobody writes. Is there a race condition?', 'No. Without a writer nothing can go wrong.'], ['Two processes exchange very much data. What is faster, messages or shared memory?', 'Shared memory, once it is set up.']],
},
sync: {
  parts: [
    { h: 'The door with a lock', p: ['In a train there is a small toilet. You go in and lock the door. Others come and see that it is locked, so they wait outside. You come out and unlock the door, and the next person goes in.', 'In the last lesson two threads changed the same number at the same time, and the result was wrong. They need a door with a lock as well.'] },
    { h: 'The part that needs protection', p: ['Most of a program can run at any time. Only the few lines that use shared data are dangerous. These lines are called the critical section.', 'A lock, also called a mutex, protects them. First lock, then use the data, then unlock. At most one thread is inside at any time. This is called mutual exclusion.'], pic: r`   lock(m);
   x = x + 1;      <-- the critical section
   unlock(m);` },
    { h: 'Three rules for a good door', p: ['First: only one at a time. This is mutual exclusion.', 'Second: if nobody is inside and someone wants to go in, then someone gets in. This is called progress. A door that stays shut while the room is empty is a bad door.', 'Third: nobody waits for ever while others go in again and again. This is called bounded waiting.'] },
    { h: 'A shop with three baskets', p: ['At the door of a small shop there are 3 baskets. Without a basket you may not go in. 5 people come. The first 3 take a basket, and 2 have to wait. When someone comes out and gives a basket back, one of them can go in.', 'The number of free baskets is a semaphore. Taking one is called wait, or P. If the number is 0, the thread goes to sleep. If not, the number gets smaller by 1. Giving one back is called signal, or V. If someone is asleep, one of them is woken up. If nobody sleeps, the number gets larger by 1.'], code: r`int s = 3, asleep = 0;
for (int i = 1; i <= 5; i++) {
  if (s > 0) s--;
  else asleep++;
}
printf("s = %d, asleep = %d", s, asleep);`, out: 's = 0, asleep = 2' },
    { h: 'The first number decides', p: ['Start at 3: three threads may be inside. Start at 1: only one may be inside, so this is a lock.', 'Start at 0: now the semaphore makes an order. Say A must print before B. B calls wait(s) first. s is 0, so B sleeps. A prints and then calls signal(s). Now B wakes up and prints. If A is the faster one, s becomes 1, and B goes straight through. The order is right in both cases.'], pic: r`   s starts at 0

   A:  print "1"           B:  wait(s)
       signal(s)               print "2"` },
    { h: 'A rack for two tiffin boxes', p: ['A cook puts tiffin boxes on a rack, and a boy takes them away. The rack has 2 places. The cook must wait if the rack is full. The boy must wait if it is empty. And only one of them may reach into the rack at a time.', 'We need three semaphores. empty counts the free places and starts at 2. full counts the boxes and starts at 0. mutex is the lock and starts at 1.', 'The cook does wait(empty), wait(mutex), puts a box, signal(mutex), signal(full). The boy does wait(full), wait(mutex), takes a box, signal(mutex), signal(empty).', 'After one box, empty is 1 and full is 1. After two boxes, empty is 0 and full is 2. If the cook now brings a third box, he sleeps at wait(empty) until the boy has taken one.'] },
    { h: 'Asleep with the key in the pocket', p: ['What if the cook takes the mutex first and then calls wait(empty)? If the rack is full, he sleeps, but he still has the key. The boy wants to take a box and needs the key. So both wait for ever. This is called a deadlock.', 'So remember the order: first wait for a place, and then take the key.'] },
  ],
  words: [['critical section', 'the lines of code that use shared data'], ['mutual exclusion', 'at most one thread is inside'], ['mutex', 'a lock for one thread at a time'], ['progress', 'if the room is free, someone who wants to go in gets in'], ['bounded waiting', 'nobody waits for ever while others pass'], ['semaphore', 'a number with the operations wait and signal'], ['deadlock', 'all wait for each other, for ever']],
  ask: [['A semaphore starts at 4, and 6 threads call wait. Nobody calls signal. How many sleep?', '2. Four get through.'], ['B may start only after A has finished something. What is the start value of the semaphore?', '0. Then B sleeps until A signals.'], ['Should the cook call wait(empty) or wait(mutex) first?', 'wait(empty). Otherwise he may sleep with the key in his pocket.']],
},
deadlock: {
  parts: [
    { h: 'One pencil and one ruler', p: ['Anu and Ravi both want to draw a straight line. For this, each of them needs the pencil and the ruler. There is only one of each.', 'Anu takes the pencil. Ravi takes the ruler. Now Anu waits for the ruler, and Ravi waits for the pencil. Neither gives anything back before the drawing is finished. So they wait for ever.', 'This is called a deadlock. In a computer, the children are processes, and the pencil and the ruler are resources, such as a printer or a lock.'], pic: r`   pencil --- held by ---> Anu
     ^                      |
     |                      |
   wants                  wants
     |                      |
     |                      v
   Ravi <--- held by --- ruler` },
    { h: 'Four things must come together', p: ['First: only one child can use the pencil at a time. This is mutual exclusion.', 'Second: a child keeps the pencil while waiting for the ruler. This is hold and wait.', 'Third: nobody may pull the pencil out of the hand of another. This is no preemption.', 'Fourth: the waiting goes round in a circle. Anu waits for Ravi, and Ravi waits for Anu. This is circular wait.', 'All four are needed. If only one of them is missing, there is no deadlock.'] },
    { h: 'Take the pencil first', p: ['So we can prevent a deadlock with a rule that breaks one of the four. Here is such a rule: the pencil has number 1, and the ruler has number 2. Everybody must take the smaller number first.', 'Now Anu takes the pencil. Ravi also has to begin with the pencil, so he waits with empty hands. Anu can take the ruler, finish, and give both back. Then it is the turn of Ravi. The circle cannot appear.'] },
    { h: 'The careful uncle', p: ['An uncle has 10 notes of 100 rupees. Three people build something and borrow from him. Each has said at the start how many notes they need at most. They give everything back only when they have finished.', 'A has 3 notes and needs at most 7, so 4 are missing. B has 2 and needs at most 4, so 2 are missing. C has 3 and needs at most 9, so 6 are missing. The uncle has lent 3 + 2 + 3 = 8 notes, and 2 are left.', 'Can everybody finish? With 2 notes he can help only B. B finishes and gives back all 4 notes, so the uncle has 4. This is enough for A. A finishes and gives back 7, so he has 7. Now C gets 6 and can finish too.', 'There is an order in which all can finish: B, A, C. So the state is called safe. The uncle gives a note only if the state stays safe. This is the banker\'s method.'], code: r`free = 2
has  = {'A': 3, 'B': 2, 'C': 3}
most = {'A': 7, 'B': 4, 'C': 9}
while has:
    ok = [p for p in has if most[p] - has[p] <= free]
    if not ok:
        print('not safe')
        break
    p = ok[0]
    free = free + has.pop(p)
    print(p, 'finishes, free:', free)`, lang: 'py', out: 'B finishes, free: 4\nA finishes, free: 7\nC finishes, free: 10\n' },
    { h: 'Not safe is not yet a deadlock', p: ['If there is no such order, the state is unsafe. This is a danger, but it need not go wrong. Perhaps A needs less than it said, and finishes earlier. Unsafe only means that nobody can promise a good end.'] },
    { h: 'How many are always enough?', p: ['3 children paint. Each needs 4 crayons and takes them one by one. What is the worst that can happen? Each has 3 crayons, and all wait for the fourth. That is 3 × 3 = 9 crayons, and nobody can finish.', 'With one crayon more, one child gets the fourth, finishes and gives back all 4. So 10 crayons are always enough.', 'In words: give everybody one less than they need, and then add 1. With n children who need m each, this is n × (m - 1) + 1.'] },
  ],
  words: [['deadlock', 'all in a group wait for each other, for ever'], ['resource', 'something that you must hold to work, such as a printer'], ['mutual exclusion', 'only one can use it at a time'], ['hold and wait', 'keep something while waiting for more'], ['no preemption', 'nothing can be taken away'], ['circular wait', 'the waiting goes round in a circle'], ['safe', 'there is an order in which all can finish']],
  ask: [['Everybody must take the smaller number first. Which of the four things can then not happen?', 'Circular wait.'], ['The uncle has 1 note left. A still needs 2, and B still needs 3. Is this safe?', 'No. He cannot help anybody to finish.'], ['5 children need 2 crayons each. How many crayons are always enough?', '5 × 1 + 1 = 6.']],
},
scheduling: {
  parts: [
    { h: 'The queue at the copy shop', p: ['Three people stand in a copy shop with one machine. The first needs 7 minutes, the second 4, and the third only 1.', 'If they go in this order, the first waits 0 minutes, the second 7, and the third 7 + 4 = 11. Together this is 18 minutes, so on average 18 / 3 = 6.', 'Now let the shortest one go first: 1, 4, 7. They wait 0, 1 and 1 + 4 = 5 minutes. Together this is 6, so on average 2.', 'In a computer, the processor is the machine, and processes stand in the queue. Choosing who is next is called scheduling.'] },
    { h: 'Two simple ways', p: ['First come, first served is the normal queue. Its short name is FCFS. But one long job holds up everybody behind it.', 'Shortest job first, SJF, chooses the shortest job among those that are already there. Whoever is running may finish. This makes the average waiting time small. But if short jobs keep coming, a long one may wait for ever. This is called starvation.', 'A cure is ageing: the longer a job waits, the more important it becomes.'] },
    { h: 'How long did it wait?', p: ['The arrival time is when a process comes. The burst time is how long it needs the processor.', 'From its arrival to its end, a process does only two things here: it runs or it waits. So take the whole time and subtract the running. What is left is the waiting.', 'Say it comes at 1, needs 2, and ends at 7. The whole time is 7 - 1 = 6. This is called the turnaround time. It ran for 2, so it waited 6 - 2 = 4.', 'In short: waiting = end - arrival - burst.'] },
    { h: 'May a short job break in?', p: ['P1 comes at 0 and needs 5. P2 comes at 1 and needs 2. With SJF, P1 runs to its end at 5. Then P2 runs from 5 to 7. P2 has waited 7 - 1 - 2 = 4.', 'With another way, SRTF, the one with the shortest remaining time runs. At time 1, P1 still needs 4, but P2 needs only 2. So P2 takes over at once.', 'P2 now waits 0. P1 ends at 7 and has waited 7 - 0 - 5 = 2. The average is 1. With SJF it was 2, because P1 waited 0 and P2 waited 4.', 'Such a picture is called a Gantt chart. It shows who runs from when to when.'], pic: r`   SJF    | P1           | P2  |
          0              5     7

   SRTF   | P1 | P2  | P1         |
          0    1     3            7` },
    { h: 'Everybody gets a turn', p: ['Two children share one swing. Each may swing for 2 minutes and then goes to the back of the queue. This is round robin. The 2 minutes are called the quantum.', 'A wants 4 minutes and B wants 3. A swings from 0 to 2, B from 2 to 4, A from 4 to 6. B needs only 1 more minute, so B swings from 6 to 7.', 'If the quantum is very long, it is a normal queue again. If it is very short, much time is lost with getting on and off.'], code: r`int need[2] = {4, 3}, t = 0;
while (need[0] + need[1] > 0)
  for (int i = 0; i < 2; i++) {
    int run = need[i] < 2 ? need[i] : 2;
    if (run == 0) continue;
    printf("%c: %d to %d\n", 'A' + i, t, t + run);
    t += run;
    need[i] -= run;
  }`, out: 'A: 0 to 2\nB: 2 to 4\nA: 4 to 6\nB: 6 to 7\n' },
    { h: 'The arm of the disk', p: ['A hard disk has an arm that moves over numbered tracks. The arm is at 20. Requests have come for 40, 12 and 25, in this order.', 'In the order of arrival it goes 20, 40, 12, 25. The way is 20 + 28 + 13 = 61 tracks.', 'If it always goes to the nearest one, it goes 20, 25, 12, 40. The way is 5 + 13 + 28 = 46. This is called SSTF.', 'A third way is LOOK. The arm goes in one direction up to the last request and then turns round. Going up first, it visits 25, 40 and then 12: 20 + 28 = 48.'] },
  ],
  words: [['scheduling', 'choosing who is next'], ['arrival time', 'when a process comes'], ['burst time', 'how long it needs the processor'], ['turnaround time', 'from the arrival to the end'], ['quantum', 'the longest time that one may run in one go'], ['starvation', 'someone never gets a turn'], ['Gantt chart', 'a row of boxes that shows who runs when']],
  ask: [['A process comes at 3, needs 4, and ends at 12. How long did it wait?', '12 - 3 - 4 = 5.'], ['Jobs of 5, 1 and 3 minutes are all there at the start. In which order is the average waiting time smallest?', '1, 3, 5.'], ['What is the difference between SJF and SRTF?', 'With SRTF a new job with a shorter remaining time takes over at once. With SJF the running job may finish.']],
},
paging: {
  parts: [
    { h: 'A family looks for seats', p: ['A family of three gets on a bus. There are three free seats, but not side by side: one in front, one in the middle, one at the back. If they insist on sitting together, they cannot travel, although there are enough seats.', 'If each of them takes any free seat, all can travel. They only have to remember who sits where.', 'Programs in the memory have the same problem. They come and go, and leave small holes behind. So we cut each program into small pieces and put each piece wherever there is room.'] },
    { h: 'Pages and frames', p: ['All pieces of a program have the same size. They are called pages. The memory is divided into places of exactly this size. They are called frames. So any page fits into any frame.', 'A list says where each page is. This is the page table. Each process normally has its own.'], pic: r`   program     page table      memory
   +--------+  page  frame     frame 2: page 1
   | page 0 |   0      5       frame 3: (free)
   | page 1 |   1      2       frame 5: page 0
   | page 2 |   2      8       frame 8: page 2
   +--------+` },
    { h: 'Finding one byte', p: ['Let a page have 10 bytes, so that we can count easily. The program wants byte 27. Which page is this on? Page 0 has the bytes 0 to 9, page 1 has 10 to 19, and page 2 has 20 to 29. So it is page 2, and inside it is place 7. The place inside the page is called the offset.', 'The table says: page 2 is in frame 8. Frame 8 starts at 8 × 10 = 80. The place inside stays the same, because the page was put there as a whole. So the byte is at 80 + 7 = 87.', '27 is the logical address. The program knows only this one. 87 is the physical address, the real place in the memory.', 'Real pages have sizes such as 4096 bytes, which is 2 multiplied by itself 12 times. Then the computer need not divide. The last 12 bits are the offset.'], code: r`int table[3] = {5, 2, 8};
int a = 27, size = 10;
int page = a / size, offset = a % size;
printf("page %d, offset %d\n", page, offset);
printf("physical %d", table[page] * size + offset);`, out: 'page 2, offset 7\nphysical 87' },
    { h: 'Two kinds of waste', p: ['A program has 25 bytes. With pages of 10 bytes it needs 3 pages, and 5 bytes of the last one stay empty. This waste is inside a piece, so it is called internal fragmentation.', 'The bus had the other kind: enough room in all, but in holes that are too small. This is external fragmentation. With pages it cannot happen, because every free frame can be used.'] },
    { h: 'If a program must stay in one piece', p: ['Then we have to choose a hole for it. Say the holes have 30, 20 and 50 KB, in this order, and the program needs 15 KB.', 'First fit takes the first hole that is large enough: 30. Best fit takes the smallest one that is large enough: 20. Worst fit takes the largest: 50.'] },
    { h: 'A short note saves a walk', p: ['The page table is in the memory too. So for each byte the computer would go to the memory twice: once for the table, and once for the byte.', 'You do not look up the phone number of your best friend every time. You keep a few numbers in your head. The processor does the same with the page table entries that it used last. This small, fast store is called the TLB.', 'Say the TLB needs 5 ns and the memory 50 ns. If the entry is in the TLB, we need 5 + 50 = 55 ns. If not, we need 5 + 50 + 50 = 105 ns, because we must also read the table.', 'Let 9 of 10 accesses find it there. Then 10 accesses take 9 × 55 + 105 = 600 ns, so one takes 60 ns on average.'] },
  ],
  words: [['page', 'a piece of a program, all of the same size'], ['frame', 'a place in the memory for one page'], ['page table', 'the list that says which page is in which frame'], ['offset', 'the place inside the page'], ['logical address', 'the address that the program uses'], ['physical address', 'the real place in the memory'], ['TLB', 'a small, fast store for page table entries']],
  ask: [['Pages have 10 bytes, and page 1 is in frame 2. Where is byte 14?', 'Page 1, offset 4. So it is at 2 × 10 + 4 = 24.'], ['Which waste can happen with pages?', 'Internal fragmentation. The last page may not be full.'], ['The holes have 40, 10 and 25 KB. Which one does best fit take for 20 KB?', '25. It is the smallest one that is large enough.']],
},
virtual: {
  parts: [
    { h: 'A small desk and a large shelf', p: ['You have ten books, but only three fit on your desk. The others stand on a shelf in the next room. For your homework you need only a few books at a time, so this works well.', 'If you need a book that is not on the desk, you walk to the shelf. If the desk is full, you must first take one book back.', 'The desk is the memory of the computer, and the shelf is the disk. So a program can be larger than the free memory. This is called virtual memory.'] },
    { h: 'The page is not here', p: ['In the last lesson a program was cut into pages, and the memory into frames. Now only some of the pages are in frames. The rest wait on the disk.', 'If the program needs a page that is not in the memory, this is called a page fault. It is not a mistake of the program. The operating system fetches the page from the disk, and the program goes on.'] },
    { h: 'Which one must go?', p: ['Let there be 3 frames, all empty. The program uses the pages 1 2 3 1 4 1 2, in this order. The first three are faults, because the frames are empty at the start. Then page 1 is there: this is a hit. Now 4 comes, and one page must leave.', 'FIFO: the page that came first leaves first. This is page 1. But 1 is needed again at once.', 'LRU: the page that was not used for the longest time leaves. Page 1 was just used, so page 2 leaves.', 'Optimal: the page that is needed again last, or never, leaves. This is page 3. It is the best choice, but one would have to know the future.'], pic: r`   page     1   2   3   1   4   1   2
   FIFO     F   F   F   -   F   F   F   6
   LRU      F   F   F   -   F   -   F   5
   optimal  F   F   F   -   F   -   -   4

   F = page fault     - = hit` },
    { h: 'Counting with a program', p: ['The list holds the pages. The one at the front leaves next. With FIFO a hit changes nothing. With LRU a page moves to the back at each hit, because it was just used. This is the only difference.'], code: r`def faults(lru):
    frames = []
    n = 0
    for p in [1, 2, 3, 1, 4, 1, 2]:
        if p in frames:
            if lru:
                frames.remove(p)
                frames.append(p)
        else:
            n = n + 1
            if len(frames) == 3:
                frames.pop(0)
            frames.append(p)
    return n
print('FIFO', faults(False))
print('LRU', faults(True))`, lang: 'py', out: 'FIFO 6\nLRU 5\n' },
    { h: 'If you wrote in the book', p: ['If you only read a page, the copy on the disk is still right. The page can leave at once. But if it was changed, it must first be written back to the disk. A small mark called the dirty bit remembers this. 1 means changed.'] },
    { h: 'A fault is very slow', p: ['Reading from memory may take 100 ns. Fetching a page from the disk may take 10 ms more. That is 10,000,000 ns.', 'Say only one of 100,000 accesses is a fault. Share the long time among all of them: 10,000,000 / 100,000 = 100 ns for each. So the average is 100 + 100 = 200 ns. One fault in so many makes the memory look twice as slow.', 'In words: average = memory time + part of faults × time for a fault.'] },
    { h: 'Only walking, no homework', p: ['If ten children share your small desk, each has hardly any room. All of them walk to the shelf all the time, and nobody gets any homework done. In a computer this is called thrashing. It helps to have fewer processes in memory, so that each gets enough frames.', 'Usually more frames mean fewer faults. But with FIFO there are strange cases in which more frames give more faults. This is called Belady\'s anomaly. With LRU and the optimal way it cannot happen.'] },
  ],
  words: [['virtual memory', 'a program may be larger than the free memory'], ['page fault', 'the page that is needed is not in memory'], ['hit', 'the page is there already'], ['FIFO', 'the page that came first leaves first'], ['LRU', 'the page that was unused for the longest time leaves'], ['dirty bit', 'a mark that says: this page was changed'], ['thrashing', 'the computer fetches pages and does little else']],
  ask: [['Is a page fault a mistake in the program?', 'No. The page is only fetched from the disk.'], ['There are 2 empty frames, and the pages 1 2 1 3 1 are used. How many faults are there with LRU?', '3. The pages 1, 2 and 3 are faults. Page 3 throws out 2, so 1 is still there.'], ['A page was only read and now must leave. Is it written to the disk?', 'No. The copy on the disk is still right.']],
},
files: {
  parts: [
    { h: 'A story in many notebooks', p: ['A disk is like a cupboard with very many thin notebooks, numbered 0, 1, 2 and so on. Each notebook has the same size. On a disk they are called blocks. A block has for example 4 KB.', 'A short story fits into one notebook. A long one needs many. A file always takes whole blocks, even if the last one is not full.', 'Someone must remember which blocks belong to which file, and which are free. This is the work of the file system.'] },
    { h: 'Three ways to keep a long story', p: ['Contiguous: all blocks lie side by side. You only note the first one. To find part 5, you can calculate the place. But if the next block is taken, the file cannot grow, and holes remain between files.', 'Linked: at the end of each block stands the number of the next one, as in a treasure hunt. No hole is wasted. But to reach part 5 you must first read parts 1 to 4.', 'Indexed: one extra block holds a list with all the numbers. You look into the list and go straight to the right block.'], pic: r`   contiguous   [7][8][9]
                starts at 7

   linked       [7]-->[2]-->[9]
                each knows the next

   indexed      list: 7, 2, 9
                all in one place` },
    { h: 'The card of a file', p: ['Systems such as Linux keep a small card for each file. It is called the inode. On it stand the size, who may read or change the file, and the numbers of its blocks.', 'The name is not on the card. It stands in the folder. A folder, also called a directory, is a list of names, and each name leads to a card. That is why renaming a large film is so quick. Only the list changes.', 'Two names may lead to the same card. The second one is called a hard link. If you delete one name, the file is still there under the other.'] },
    { h: 'A card is small, a film is large', p: ['The card has room for only a few numbers. These are called direct. For larger files the card also holds the number of a block that is full of numbers. This is called single indirect. And it can hold the number of a block whose numbers lead to further blocks full of numbers. This is double indirect.', 'Let us take tiny numbers. The card has 2 direct numbers, 1 single and 1 double indirect one. One block has room for 4 numbers.', 'Direct: 2 blocks. Single: 4 blocks. Double: 4 × 4 = 16 blocks. Together 2 + 4 + 16 = 22 blocks. If a block has 1 KB, the largest file has 22 KB.'], code: r`int direct = 2, r = 4;
int blocks = direct + r + r * r;
printf("%d blocks", blocks);`, out: '22 blocks' },
    { h: 'How many times must the disk read?', p: ['We stay with this card, and it is already in the memory. We count the blocks of the file from 0. Blocks 0 and 1 are direct. Blocks 2 to 5 come from the single one. Blocks 6 to 21 come from the double one.', 'For block 1 the disk reads once: the block itself. For block 4 it reads twice: the block with the numbers, and then the block. For block 7 it reads three times: two blocks with numbers, and then the block.'], pic: r`   card --> block 1               1 read

   card --> numbers --> block 4   2 reads

   card --> numbers --> numbers
                --> block 7       3 reads` },
    { h: 'Which blocks are free?', p: ['On a chart, the school puts a cross for each locker that is taken. A file system does the same. It keeps one bit for each block, and the bit says if the block is free or taken. This is called a bitmap.', 'With 8 bits in a byte, a disk with 8000 blocks needs 8000 / 8 = 1000 bytes for its bitmap.'] },
  ],
  words: [['block', 'a piece of the disk, all of the same size'], ['contiguous', 'side by side, without a gap'], ['inode', 'the card with the details of a file, without its name'], ['directory', 'a folder: a list of names that lead to files'], ['direct number', 'leads straight to a block of the file'], ['indirect number', 'leads to a block full of numbers'], ['bitmap', 'one bit for each block: free or taken']],
  ask: [['Which way is slow if you want part 50 of a file at once?', 'Linked. You must read the 49 parts before it.'], ['A card has 3 direct numbers and 1 single indirect one. A block holds 5 numbers. How many blocks can a file have?', '3 + 5 = 8.'], ['Where does the name of a file stand?', 'In the directory, not in the inode.']],
},
};
