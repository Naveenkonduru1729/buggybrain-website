import type { Easy } from './easy';
const r = String.raw;
export const EASY_DS: Record<string, Easy> = {
linkedlists: {
  parts: [
    { h: 'A treasure hunt', p: ['In a treasure hunt the first paper tells you where the second paper is. The second one tells you where the third one is. The last paper says: this is the end.', 'You cannot jump to paper number 5. You have to follow all the papers before it. A linked list works just like this.'] },
    { h: 'A node has two parts', p: ['Each paper in the hunt is called a node. It has a value, such as 10. It also has next, which is the address of the node after it.', 'The address of the first node is kept in a pointer called head. In the last node, next is NULL. This means: nothing comes after me.'], pic: r`   head
    |
    v
   +----+---+    +----+---+    +----+------+
   | 10 | o-+--->| 20 | o-+--->| 30 | NULL |
   +----+---+    +----+---+    +----+------+` },
    { h: 'Why not just use an array?', p: ['In an array the boxes stand side by side, like seats in a cinema row. If a new friend wants to sit in the middle, many people have to move.', 'In a linked list the nodes can be anywhere in memory. To put a new node in the middle, you only change two arrows. Nobody has to move.', 'But there is a price. In an array you can go straight to a[50]. In a list you have to walk 50 steps.'] },
    { h: 'Walking along the list', p: ['Take a pointer p and start at head. Look at the node. Then go to the next one with p = p->next. Stop when p is NULL.', 'This program builds three nodes by hand and adds up their values.'], code: r`#include <stdio.h>
struct Node { int v; struct Node *next; };
int main(void) {
  struct Node c = {30, NULL};
  struct Node b = {20, &c};
  struct Node a = {10, &b};
  int sum = 0;
  for (struct Node *p = &a; p != NULL; p = p->next) sum += p->v;
  printf("%d", sum);
}`, out: '60' },
    { h: 'Adding a node: join first, then cut', p: ['Children stand in a line and hold hands. A new child X wants to stand between A and B. If A lets go of B first, B may run away, and we lose the rest of the line.', 'So X takes the hand of B first. After that, A lets go of B and takes the hand of X. In C, the order of the two lines is the same: first x->next = a->next, and then a->next = x.'], pic: r`   start:    A ------------> B
   step 1:   A ------------> B
                       X --> B
   step 2:   A ------> X --> B` },
    { h: 'Taking a node out', p: ['We have A, B and C, and we want B to go. Tell A to hold the hand of C directly: a->next = a->next->next. Nobody points to B now, so it is out of the list. If B came from malloc, give its memory back with free.'], pic: r`   before:   A --> B --> C
   after:    A --------> C` },
    { h: 'Quick or slow?', p: ['We write O(1) for work that takes the same time, however long the list is. Adding a node at the front is O(1).', 'We write O(n) for work that grows with the length n. Finding the last node is O(n), because you have to walk past all n nodes. You will meet this way of writing in every GATE subject.'] },
  ],
  words: [['node', 'one box of the list: a value and an arrow'], ['head', 'the address of the first node'], ['next', 'the arrow to the following node'], ['O(1)', 'always the same small amount of work'], ['O(n)', 'twice as many items, twice as much work']],
  ask: [['How do you know that you have reached the last node?', 'Its next is NULL.'], ['Which is faster for going to item number 50: an array or a list?', 'An array. It goes there in one step.'], ['Why does the new node take the hand of B first?', 'If A lets go first, we no longer know where B is, and the rest of the list is lost.']],
},
stacks: {
  parts: [
    { h: 'A pile of plates', p: ['After a party the washed plates are put in a pile. You put a new plate on top. When you need a plate, you take the top one. You do not pull one out of the middle.', 'So the plate that was put there last is taken first. This is called "last in, first out", or LIFO for short. In a computer such a pile is called a stack.'], pic: r`   push 1     push 2     push 3     pop

                         +---+
              +---+      | 3 |      +---+
   +---+      | 2 |      | 2 |      | 2 |
   | 1 |      | 1 |      | 1 |      | 1 |
   +---+      +---+      +---+      +---+` },
    { h: 'Two actions: push and pop', p: ['To push is to put something on top. To pop is to take the top thing off.', 'If you pop from an empty pile, there is nothing to take. This mistake is called underflow. If you push when there is no space left, that is overflow.'] },
    { h: 'You use stacks every day', p: ['When you press the Back button on a phone, you go to the page you saw last. When you press Undo, the last change goes away first. Both use a stack.', 'Recursion uses one too. The calls that are waiting lie in a pile, and the newest one finishes first.'] },
    { h: 'A stack in C', p: ['We use an array, and a number called top. It tells us where the top item is. When the pile is empty, top is -1, because there is no box number -1.', 'To push, move top up by one and put the item there. To pop, take the item and move top down by one.'], code: r`#include <stdio.h>
int a[10], top = -1;
void push(int x) { top = top + 1; a[top] = x; }
int pop(void) { int x = a[top]; top = top - 1; return x; }
int main(void) {
  push(1); push(2); push(3);
  printf("%d ", pop());
  printf("%d", pop());
}`, out: '3 2' },
    { h: 'Checking brackets', p: ['Are the brackets in ( [ ] ) correct? Read from left to right. When you see an opening bracket, push it. When you see a closing one, pop, and check that the two fit together.', 'At the end the pile must be empty. In ( [ ) ] the closing ) meets [ on top. They do not fit, so it is wrong.'] },
    { h: 'Sums without brackets', p: ['We write 2 + 3 with the sign in the middle. There is another way: 2 3 +, with the sign at the end. It is called postfix. It looks strange, but it never needs brackets.', 'To solve it, read from left to right. Push each number. When you see a sign, pop two numbers, do the sum, and push the answer. Let us solve 2 3 + 4 *.', 'For minus and divide the order matters. The number you pop first stands on the right side. So 9 4 - means 9 - 4 = 5.'], pic: r`   read   do                pile (the right end is the top)
   2      push              2
   3      push              2 3
   +      2 + 3 = 5         5
   4      push              5 4
   *      5 * 4 = 20        20     <- the answer` },
  ],
  words: [['stack', 'a pile: the newest item leaves first'], ['push', 'put on top'], ['pop', 'take from the top'], ['LIFO', 'last in, first out'], ['postfix', 'the sign stands after its two numbers'], ['underflow', 'taking from an empty pile']],
  ask: [['Push 5, push 8, pop, push 2. What is on top?', '2. Below it is 5, because 8 was taken away.'], ['Solve 6 2 - 3 *.', '12. First 6 - 2 = 4, and then 4 × 3 = 12.'], ['Is ( ( ) correct?', 'No. At the end one ( is still on the pile.']],
},
queues: {
  parts: [
    { h: 'The line at the ticket window', p: ['People stand in a line for tickets. A new person goes to the end. The person at the front is served and leaves. Nobody pushes in. It is fair.', 'The one who came first leaves first. This is called "first in, first out", or FIFO. In a computer such a line is called a queue.'], pic: r`   leaves <-- [ A ][ B ][ C ] <-- joins
             front        rear` },
    { h: 'Stack or queue?', p: ['Put 1, 2 and 3 in, in this order. Then take them all out. A stack gives 3, 2, 1. A queue gives 1, 2, 3.', 'A printer uses a queue. The file that was sent first is printed first.'] },
    { h: 'The problem with an array', p: ['Let us keep the line in an array with 5 boxes. Three people come and sit in the boxes 0, 1 and 2. Then two leave, and the boxes 0 and 1 are empty.', 'New people go into box 3 and box 4. After that we are at the end of the row. There is space at the beginning, but we have already walked past it. What a waste!'], pic: r`   index:    0     1     2     3     4
          +-----+-----+-----+-----+-----+
          |     |     |  C  |  D  |  E  |
          +-----+-----+-----+-----+-----+
           empty empty  front        rear` },
    { h: 'Make the row into a circle', p: ['Think of a clock. After 12 comes 1 again. We do the same with the boxes. After box 4 comes box 0 again. This is a circular queue.', 'How can a computer do that? With the remainder sign %. The next box is (i + 1) % 5. From box 2 we get 3 % 5 = 3. From box 4 we get 5 % 5 = 0. We are back at the beginning.'], code: r`int i = 3;
for (int k = 0; k < 4; k++) {
  printf("%d ", i);
  i = (i + 1) % 5;
}`, out: '3 4 0 1 ' },
    { h: 'Full or empty?', p: ['In a circle there is a riddle. Suppose we mark the front, and also the next free box. When the queue is empty, both marks are at the same box. When all boxes are full, they are at the same box as well! How can we know which it is?', 'There are two easy answers. Keep a number that counts the people. Or always leave one box empty. Then a queue with 5 boxes holds only 4 items. In GATE, read carefully which way the question uses.'] },
    { h: 'Other kinds of lines', p: ['In a hospital the most urgent patient goes first, even if he came last. This is a priority queue. Heaps, which come soon, are made for this.', 'There is also a line where you may join and leave at both ends. It is called a deque, and you say it like "deck".'] },
  ],
  words: [['queue', 'a line: the oldest item leaves first'], ['enqueue', 'join the line at the rear'], ['dequeue', 'leave the line at the front'], ['FIFO', 'first in, first out'], ['circular', 'after the last box comes the first one again'], ['priority queue', 'the most important item leaves first']],
  ask: [['7, 8 and 9 join a queue. Two leave. Who is still there?', '9. First 7 left, and then 8.'], ['In a circle of 6 boxes, what comes after box 5?', 'Box 0, because 6 % 6 is 0.'], ['Which one does the Undo button use: a stack or a queue?', 'A stack. The newest change goes away first.']],
},
trees: {
  parts: [
    { h: 'A family tree', p: ['Draw your grandmother at the top. Under her draw her children, and under them their children. This picture is a tree. In computers the tree grows downwards, with its root at the top!', 'Each box is a node. The top one is the root. A node just below another one is its child, and the one above is the parent. A node with no children is a leaf.'], pic: r`            A          <- root
          /   \
         B     C
        / \     \
       D   E     F     <- D, E and F are leaves` },
    { h: 'Binary means at most two', p: ['In a binary tree each node has at most two children. One is called the left child and the other the right child.', 'In the picture, A has two children, and C has only a right child.'] },
    { h: 'How tall is the tree?', p: ['Count the lines on the longest way down. From A to B to D there are 2 lines. So the height is 2.', 'Be careful: some books count the nodes on the way, and they would say 3. In the exam, read which way the question counts.', 'A tree can hold many nodes even if it is not tall. Each row can have twice as many nodes as the row above: 1, 2, 4, 8 and so on.'] },
    { h: 'Three ways to visit everyone', p: ['You want to visit every node once. At each node there are three jobs: visit the node itself, go to the left side, and go to the right side. Left always comes before right. The only question is when to visit the node itself.', 'Preorder: the node first. Node, left, right. Inorder: the node in the middle. Left, node, right. Postorder: the node last. Left, right, node.', 'So the name tells you the place of the node: pre means before, in means between, and post means after.'] },
    { h: 'Let us walk together', p: ['Take the tree from the first picture, and do the inorder: left, node, right.', 'Start at A. Its left side comes first, so go to B. The left side of B is D. D has no children, so write D. Now write B itself. Then the right side of B: write E. The left side of A is finished, so write A. Now go to the right side, C. It has no left child, so write C, and then F.', 'The inorder is D B E A C F. In the same way, the preorder is A B D E C F, and the postorder is D E B F C A.'], code: r`#include <stdio.h>
struct T { char c; struct T *l, *r; };
void in(struct T *t) {
  if (t == NULL) return;
  in(t->l);
  printf("%c ", t->c);
  in(t->r);
}
int main(void) {
  struct T d = {'D', 0, 0}, e = {'E', 0, 0}, f = {'F', 0, 0};
  struct T b = {'B', &d, &e}, c = {'C', 0, &f};
  struct T a = {'A', &b, &c};
  in(&a);
}`, out: 'D B E A C F ' },
    { h: 'Why is recursion so good here?', p: ['Look at B with D and E below it. That is a small tree of its own. So a tree is made of smaller trees, like the dolls in the recursion lesson.', 'The function says only this: do the left tree, show this node, do the right tree. The stopping case is "there is no tree here".'] },
  ],
  words: [['root', 'the node at the top'], ['child, parent', 'the node just below, and the node just above'], ['leaf', 'a node without children'], ['height', 'the number of lines on the longest way down'], ['subtree', 'a node with everything below it'], ['traversal', 'a walk that visits every node once']],
  ask: [['In which order is the root the very first?', 'In preorder.'], ['In which order is the root the very last?', 'In postorder.'], ['How many nodes can a tree have in its first 3 rows?', '1 + 2 + 4 = 7.']],
},
bst: {
  parts: [
    { h: 'The number guessing game', p: ['I think of a number between 1 and 100. You say 50. I say "smaller". Now you know it is not 50 or anything above it. One question removed half of the numbers!', 'A binary search tree plays this game. At each node you go left for smaller and right for larger.'] },
    { h: 'The rule of the tree', p: ['Everything on the left side of a node is smaller than the node. Everything on its right side is larger. This must be true at every node, not only at the root.'], pic: r`             50
           /    \
         30      70
        /  \    /  \
      20   40  60   80` },
    { h: 'Searching', p: ['Let us find 60. Start at 50. 60 is larger, so go right to 70. 60 is smaller than 70, so go left. There is 60. We found it with 3 looks, although the tree has 7 numbers.', 'Now look for 45. At 50 go left, at 30 go right, at 40 go right. There is nothing there. So 45 is not in the tree.'] },
    { h: 'Putting in a new number', p: ['Do as if you were searching for it. The place where you fall off the tree is the right place for the new number. For 45 that is the right side of 40.', 'So a new number always becomes a leaf. The numbers that are already in the tree do not move.'] },
    { h: 'Inorder gives a sorted list', p: ['Walk through the tree in inorder: left, node, right. Smaller numbers are on the left and come first. Larger ones are on the right and come later. So you get 20 30 40 50 60 70 80, in order from small to large.', 'This is worth a lot of marks. If GATE gives you only the preorder of a search tree, sort the numbers. Then you have the inorder too, and you can build the tree.'] },
    { h: 'When the tree is bad', p: ['Put in 1, 2, 3, 4, 5 in this order. Each number is larger than the one before, so it goes to the right every time. Now the tree is only a long line. To find 5 you have to look at all of them.', 'In a full, even tree, about 20 looks are enough for a million numbers. In a line you may need a million looks. So the shape of the tree matters very much.'], pic: r`   1
    \
     2
      \
       3
        \
         4
          \
           5` },
    { h: 'Taking a number out', p: ['There are three cases. First: the node is a leaf. Just remove it.', 'Second: it has one child. The child moves up into its place.', 'Third: it has two children. Find the smallest number on its right side, and copy it into the node. Then remove that number from its old place. For 50 in our first tree, this number is 60. It is larger than everything on the left and smaller than the rest on the right, so it fits exactly.'] },
  ],
  words: [['binary search tree', 'a tree with smaller on the left and larger on the right'], ['key', 'the number we search for'], ['insert', 'put a new number in'], ['delete', 'take a number out'], ['balanced', 'both sides are about equally tall'], ['successor', 'the next larger number in the tree']],
  ask: [['In our first tree, which numbers do you look at to find 40?', '50, 30 and 40.'], ['Where would 65 go?', 'To the right of 60. On the way you pass 50, 70 and 60.'], ['What is the inorder of any search tree?', 'All the numbers from small to large.']],
},
heaps: {
  parts: [
    { h: 'The strongest is on top', p: ['In some groups the strongest one is always the leader. If the leader goes away, the next strongest takes the place. Nobody needs to know who is fifth or sixth.', 'A heap works like this. The largest number is always at the top, and you can see it at once. Everything else is only partly in order.'] },
    { h: 'The two rules', p: ['Rule 1: a parent is never smaller than its children. This gives a max-heap. If the smallest is on top, it is a min-heap.', 'Rule 2: fill the rows from top to bottom and from left to right. Leave no gaps.', 'Left and right do not have to be in order. Here 30 is on the left and 40 is on the right. Both are smaller than 50, and that is enough. This is different from a search tree.'], pic: r`              50
            /    \
          30      40
         /  \    /
       10   20  35` },
    { h: 'A tree that lives in an array', p: ['Because there are no gaps, we can write the tree row by row into an array. We need no arrows at all. The children of box i are in the boxes 2i + 1 and 2i + 2. The parent of box i is in box (i - 1) / 2. Drop the fraction.', 'Try it. 30 is in box 1. Its children are in box 3 and box 4. There we find 10 and 20. It works!'], pic: r`   index:   0    1    2    3    4    5
          +----+----+----+----+----+----+
          | 50 | 30 | 40 | 10 | 20 | 35 |
          +----+----+----+----+----+----+`, code: r`int h[6] = {50, 30, 40, 10, 20, 35};
int i = 1;
printf("%d %d %d", h[2 * i + 1], h[2 * i + 2], h[(i - 1) / 2]);`, out: '10 20 50' },
    { h: 'A new number climbs up', p: ['Put 60 into the heap. First it goes to the next free place, box 6. Its parent is 40. 60 is larger, so they swap. Now its parent is 50. 60 is larger again, so they swap again. 60 is at the top and stops.', 'The number climbs like a child on a ladder, and stops when the parent is not smaller.'], pic: r`   50 30 40 10 20 35 60     start: 60 is in box 6
   50 30 60 10 20 35 40     swap with 40
   60 30 50 10 20 35 40     swap with 50` },
    { h: 'Taking the largest out', p: ['Take away the number at the top. Now there is a hole at the top. Move the very last number up into the hole. It is usually too small for this place.', 'So let it sink. Compare it with its two children, and swap it with the larger child. Do this again until no child is larger.', 'Why the larger child? Because that child will be the parent of the other one.'] },
    { h: 'How much work is it?', p: ['A number climbs or sinks by one row at a time, so the work is at most the number of rows. A heap with about a million numbers has only 20 rows. That is very quick.', 'We write this as O(log n). You can read log n as "how often can I halve n until I reach 1".', 'If you take out the largest again and again, the numbers come out from large to small. This is heap sort.'] },
  ],
  words: [['heap', 'a tree without gaps in which the parent wins'], ['max-heap', 'the largest number is on top'], ['min-heap', 'the smallest number is on top'], ['climb', 'swap up with the parent'], ['sink', 'swap down with the larger child'], ['log n', 'how often you can halve n until you reach 1']],
  ask: [['Where is the largest number of a max-heap?', 'At the top, in box 0.'], ['In which boxes are the children of box 2?', 'In box 5 and box 6.'], ['Is 9 7 8 3 a max-heap?', 'Yes. 9 is above 7 and 8, and 7 is above 3.']],
},
graphs: {
  parts: [
    { h: 'Towns and roads', p: ['Look at a map. There are towns, and there are roads between them. Some towns have many roads and some have only one.', 'A graph is such a map. A town is called a vertex. More than one are called vertices. A road is called an edge. A graph can also show friends, web pages or train stations.'], pic: r`      A ------ B
      |      / |
      |    /   |
      |  /     |
      C        D ------ E` },
    { h: 'Counting roads', p: ['The degree of a town is the number of roads that start there. In the picture A has 2, B has 3, C has 2, D has 2 and E has 1.', 'Add them: 2 + 3 + 2 + 2 + 1 = 10. Now count the roads: 5. The sum is exactly double. Why? Each road has two ends, so it is counted twice. This is true for every graph.'] },
    { h: 'Paths and circles', p: ['A path is a trip along the roads, such as A, B, D, E. A cycle is a round trip that comes back to its start, such as A, B, C, A.', 'If you can travel from every town to every other town, the graph is connected. A connected graph without any cycle is a tree!'] },
    { h: 'How does a computer keep the map?', p: ['First way: a table. Make a row and a column for each town. Write 1 if there is a road between them, and 0 if there is none. You can check any road at once, but the table is large.', 'Second way: for each town keep a list of its neighbours. This is smaller when there are few roads.'], pic: r`       A B C D E          A: B, C
   A   0 1 1 0 0          B: A, C, D
   B   1 0 1 1 0          C: A, B
   C   1 1 0 0 0          D: B, E
   D   0 1 0 0 1          E: D
   E   0 0 0 1 0` },
    { h: 'BFS: like waves in water', p: ['Throw a stone into a pond. The wave reaches the near places first, and the far places later. BFS visits the towns in this way. First the start, then all its neighbours, and then the neighbours of those.', 'It uses a queue. Take a town from the front of the queue. Put its neighbours that are still new at the rear.', 'Start at A. The neighbours B and C come next. From B we find D. From D we find E. The order is A, B, C, D, E. BFS also finds the way with the fewest roads.'] },
    { h: 'DFS: like walking in a maze', p: ['In a maze you walk on and on until you meet a wall. Then you go back to the last corner where there is another way. DFS does this.', 'It uses a stack, or recursion. Start at A and take neighbours in the order of the alphabet. Go to B, then to C. C has no new neighbour, so go back to B. Now go to D, and then to E. The order is A, B, C, D, E.', 'In this small map both orders are the same by chance. In most graphs they are different.'] },
    { h: 'Why do we mark the towns?', p: ['There are cycles in the map. Without marks you could walk A, B, C, A, B, C for ever. So we mark each town when we first see it, and never visit it again.'] },
  ],
  words: [['graph', 'points, and lines between them'], ['vertex', 'a point, like a town'], ['edge', 'a line, like a road'], ['degree', 'how many edges a vertex has'], ['cycle', 'a round trip back to the start'], ['BFS', 'visit the near ones first, with a queue'], ['DFS', 'go deep first, then step back, with a stack']],
  ask: [['A graph has 8 edges. What is the sum of all degrees?', '16. Each edge is counted at both ends.'], ['Which one finds the way with the fewest roads: BFS or DFS?', 'BFS, because it visits near towns first.'], ['Which one uses a stack?', 'DFS.']],
},
};
