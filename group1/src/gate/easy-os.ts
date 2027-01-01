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
};
