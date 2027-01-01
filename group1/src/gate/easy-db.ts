import type { Easy } from './easy';
const r = String.raw;
export const EASY_DB: Record<string, Easy> = {
er: {
  parts: [
    { h: 'Draw first, then build', p: ['Before a house is built, somebody draws a plan: here is the kitchen, there is a door. A mistake on paper is easy to correct. A mistake in a wall is not.', 'A database is a place where a computer keeps facts in order. Before we build one for a school, we make a drawing too. It shows which things there are, and how they belong together. This drawing is called the ER model.'] },
    { h: 'Things and their details', p: ['What does a school need to remember? Students, classes and clubs. Each such thing is called an entity. E in ER stands for it.', 'For each student we write down the name, the birth date and the roll number. These details are called attributes.', 'Two students can both be called Anu. But each roll number is given only once. An attribute that tells one thing from all others is called a key.'] },
    { h: 'How do they belong together?', p: ['A student sits in a class. A student is a member of a club. Such a link between things is called a relationship. R in ER stands for it. Now ask on both sides: how many?', 'One class has many students, but each student is in only one class. We write 1:N, and say one to many.', 'One student can be in many clubs, and one club has many students. We write M:N, and say many to many.', 'Each class has one class teacher, and each of these teachers has only one class. This is 1:1.'], pic: r`   [Class] 1 ---- sits in ---- N [Student]

   [Student] M -- member of -- N [Club]` },
    { h: 'From the drawing to tables', p: ['A database keeps its facts in tables. Each entity gets a table. So we have a table for classes, one for students and one for clubs.', 'Where do we write in which class Anu is? If we write it in the class table, one cell needs a long list of students. But each student has only one class. So we put a column into the student table. In short: for 1:N, the key goes to the N side.'] },
    { h: 'Many to many needs a table', p: ['Anu is in the chess club and the cricket club. One cell in the student table is not enough for her. And the chess club has many members, so one cell in the club table is not enough either.', 'So we make a new table. Each row is one pair: this student, this club. No cell holds a list. The roll number alone is not a key here, because 1 stands there twice. The club alone is not a key either. Only the two together are.'], pic: r`   Student               Member
   roll name  class      roll club
   1    Anu   6A         1    chess
   2    Ravi  6B         1    cricket
                         2    chess` },
    { h: 'Counting the tables', p: ['We have 3 entities: Class, Student and Club. This makes 3 tables. "Member" is M:N, so it needs 1 more. "Sits in" is 1:N, so it is only a column. Together 4 tables.', 'Now the school also wants all phone numbers of a student. One student may have three of them. Again a list does not fit into one cell, so this attribute needs its own table. Now there are 5.', 'In words: entities + M:N relationships + attributes with several values.'] },
    { h: 'Room 5, but where?', p: ['You ask for room 5. In which building? Each building may have a room 5. So the number of the room is not enough. You need the building and the number together.', 'A thing that needs the key of another one is called a weak entity. It gets a table too. Its key has two parts: the key of its owner, and its own number.'] },
  ],
  words: [['entity', 'a thing that we store facts about'], ['attribute', 'a detail of a thing, such as the name'], ['relationship', 'a link between things'], ['key', 'tells one thing from all others'], ['1:N', 'one on this side, many on the other'], ['M:N', 'many on both sides'], ['weak entity', 'a thing that needs the key of its owner too']],
  ask: [['One bus has many passengers, and each passenger sits in one bus. Where do you write the number of the bus?', 'In the table of passengers. This is the N side.'], ['Actors and films: one actor is in many films, and one film has many actors. How many tables do you need?', '3: actors, films, and one for the pairs.'], ['Is the name of a student a good key?', 'No. Two students can have the same name.']],
},
relalg: {
  parts: [
    { h: 'Working with cards', p: ['The teacher has a stack of cards, one for each student. She can take out some cards, for example only class 6. She can cover a part of each card, so that only the name can be seen. Or she can take a second stack and put cards side by side that have the same roll number.', 'In the computer, a stack of cards is a table. And just as there are + and × for numbers, there are signs for these steps with tables. This is called relational algebra.'] },
    { h: 'Our two tables', p: ['S holds the students. T says who is in which club. We use these two small tables in the whole guide.', 'A table never has the same row twice here, and the order of the rows does not matter. So it is a set of rows.'], pic: r`   S: id name        T: id club
      1  Anu            1  chess
      2  Ravi           1  cricket
      3  Meena          2  chess` },
    { h: 'Choose rows, choose columns', p: ['The sign σ, called sigma, chooses rows. σ id > 1 (S) keeps the rows of Ravi and Meena.', 'The sign π, called pi, chooses columns. π name (S) gives Anu, Ravi and Meena.', 'What is π club (T)? The column has chess, cricket, chess. But no row may stand there twice. So the result has only two rows: chess and cricket.', 'Each step takes a table and gives a table. So we can go on with the result. π name (σ id > 1 (S)) first chooses the rows, and then the column: Ravi and Meena.'] },
    { h: 'All pairs, or only those that fit', p: ['S × T puts each row of S beside each row of T. This gives 3 × 3 = 9 rows. Most of them make no sense, such as Meena beside a row of Anu.', 'The join, S ⋈ T, keeps only the pairs with the same id. Anu has 2 rows in T, Ravi has 1, and Meena has none. So there are 2 + 1 + 0 = 3 rows.', 'To count a join, take each value of the common column. Multiply how often it stands on the left by how often it stands on the right. Then add up.'], code: r`S = [(1, 'Anu'), (2, 'Ravi'), (3, 'Meena')]
T = [(1, 'chess'), (1, 'cricket'), (2, 'chess')]
for (i, name) in S:
    for (j, club) in T:
        if i == j:
            print(i, name, club)`, lang: 'py', out: '1 Anu chess\n1 Anu cricket\n2 Ravi chess\n' },
    { h: 'What about Meena?', p: ['Meena is in no club, so she is missing in the join. Sometimes we want to see her too. The left outer join keeps every row of the left table. Where there is no partner, the cell is empty. An empty cell is called NULL.', 'So the left outer join of S and T has 3 + 1 = 4 rows. The new one is: 3, Meena, NULL.'] },
    { h: 'Who is in all clubs?', p: ['There are two clubs, chess and cricket. We put them into a small table C. Who is in both of them?', 'Go through the students in T. 1 stands with chess and with cricket: yes. 2 stands only with chess: no. So the answer is 1.', 'This step is called division. We write T ÷ C. If you read "all" or "every" in a question, think of ÷.'] },
    { h: 'Say what, not how', p: ['There is a second way to ask. You only describe the rows that you want. This is called tuple calculus. A tuple is a row.', 'Here is an example: { t.name | S(t) ∧ t.id > 1 }. Read it like this: give me the name of each t, where t is a row of S, and its id is larger than 1. The sign ∧ means "and". The result is Ravi and Meena again.'] },
  ],
  words: [['relation', 'a table without double rows'], ['σ (select)', 'chooses rows'], ['π (project)', 'chooses columns'], ['× (product)', 'every row beside every row'], ['⋈ (join)', 'only the pairs that fit together'], ['÷ (division)', 'asks who stands with all of them'], ['tuple', 'a row of a table']],
  ask: [['A column has the values 5, 5 and 7. How many rows are left after π?', '2. Double ones are removed.'], ['The value 1 stands 2 times in R and 3 times in S. No other value is in both. How many rows has the join?', '2 × 3 = 6.'], ['Which sign chooses rows, σ or π?', 'σ.']],
},
sql: {
  parts: [
    { h: 'Asking the shopkeeper', p: ['You say to a shopkeeper: please give me all red pens that cost less than 20 rupees. You do not say in which drawer to look. Finding them is the work of the shopkeeper.', 'SQL is a language for asking a database in this way. You say what you want, and the database finds a way to get it.'] },
    { h: 'The first question', p: ['This table is called Sales. Each row says who bought what, and for how much. For the bag, nobody wrote down the price. Such an empty cell is called NULL.', 'SELECT says which columns we want. FROM says which table. WHERE says which rows.'], lang: 'text', code: r`Sales
child  item   price
Anu    pen    10
Anu    book   40
Ravi   pen    10
Meena  bag    NULL

SELECT child, item
FROM Sales
WHERE price = 10;`, out: 'Anu   pen\nRavi  pen' },
    { h: 'Double rows stay', p: ['SELECT item FROM Sales gives four rows: pen, book, pen, bag. The pen is there twice, because SQL does not remove double rows by itself. If you want each item only once, write SELECT DISTINCT item. Then there are three rows.'] },
    { h: 'Making heaps', p: ['How many things did each child buy? Put the rows of each child on a heap of their own, and then count each heap. GROUP BY child makes the heaps. COUNT(*) counts the rows in a heap. Each heap gives one row of the result.', 'If you want only some of the heaps, use HAVING. Here we want children who bought more than one thing.'], lang: 'text', code: r`SELECT child, COUNT(*)
FROM Sales
GROUP BY child
HAVING COUNT(*) > 1;`, out: 'Anu  2' },
    { h: 'In which order does it work?', p: ['SELECT stands at the top, but it is not done first. Think in this order: FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY.', 'First the table is taken. Then WHERE throws out single rows. Then the heaps are made, and HAVING throws out whole heaps. Then SELECT chooses the columns. At the end ORDER BY sorts the rows.', 'So WHERE cannot use COUNT. When WHERE works, there are no heaps yet.'], pic: r`   FROM       take the table
   WHERE      throw out rows
   GROUP BY   make the heaps
   HAVING     throw out heaps
   SELECT     choose the columns
   ORDER BY   sort the rows` },
    { h: 'NULL means: nobody knows', p: ['NULL is not 0. The bag was not free. We only do not know its price.', 'Is an unknown price equal to 10? Nobody knows. So the answer is not true, and WHERE keeps only rows where the answer is true. Even price = NULL is never true. Write price IS NULL to find the bag.', 'COUNT(*) counts all rows: 4. COUNT(price) counts only prices that are there: 3. And AVG(price), the average, also leaves NULL out: (10 + 40 + 10) / 3 = 20. It does not divide by 4.'] },
    { h: 'Two tables at once', p: ['Often the facts stand in two tables. Say a table Child has the names Anu, Ravi, Meena and Kiran. JOIN puts the rows together that have the same name. Anu finds 2 rows in Sales, Ravi 1 and Meena 1. So there are 4 rows. Kiran bought nothing and is missing.', 'With LEFT JOIN, every row of the left table stays. Kiran is there too, with NULL beside the name. Now there are 5 rows.'] },
  ],
  words: [['SQL', 'a language for asking a database'], ['SELECT', 'says which columns'], ['WHERE', 'says which rows'], ['GROUP BY', 'puts rows with the same value on one heap'], ['HAVING', 'says which heaps stay'], ['NULL', 'an unknown value'], ['DISTINCT', 'removes double rows']],
  ask: [['You want only the heaps with more than 5 rows. Do you use WHERE or HAVING?', 'HAVING. WHERE works before there are heaps.'], ['A column has the values 4, NULL and 8. What does AVG give?', '(4 + 8) / 2 = 6. NULL is left out.'], ['How do you look for a missing price?', 'With price IS NULL.']],
},
constraints: {
  parts: [
    { h: 'The form is sent back', p: ['At the bank you fill in a form. If you leave out the account number, or write a branch that does not exist, the form comes back. Nobody is angry with you. The rule only keeps wrong facts out of the books.', 'A database can have such rules too. They are called constraints. It tests them at each change, and it never gets tired.'] },
    { h: 'The primary key', p: ['Each student has a roll number. No two students have the same one, and nobody is without one. So the number always leads to exactly one row. Such a column is called the primary key. It must be unique, and it must never be NULL. NULL means that the value is missing.', 'Sometimes one column is not enough. Seat 12 is in every coach of a train. Only the coach and the seat together lead to one place. So a key can have several columns.'] },
    { h: 'The foreign key', p: ['In the student table stands a class, such as 6A. This class must really exist in the class table. A column that points to a row of a table in this way is called a foreign key.', 'Many students may have 6A there. So a foreign key need not be unique. It may also be NULL, if no rule forbids it.', 'What happens if somebody deletes class 6A? The database can refuse. Or it can delete the students of 6A too. This is called CASCADE. Or it can set their class to NULL.'], pic: r`   Student                Class
   roll  name   class     class  teacher
   1     Anu    6A  ----> 6A     Mrs Rao
   2     Ravi   6B  ----> 6B     Mr Das
   3     Meena  9Z  --X   no 9Z: refused` },
    { h: 'If I know this, I know that', p: ['Tell me the roll number, and I can tell you the class. We write roll → class and say: roll determines class. In this school each class has one teacher. So class → teacher.', 'It does not work backwards. If you tell me 6A, I cannot say which student you mean. There are many.', 'These arrows can be joined. From roll we get the class, and from the class we get the teacher. So roll also determines teacher.'] },
    { h: 'How far can we get?', p: ['Let a table have four columns: roll, class, teacher and club. The arrows are roll → class and class → teacher. A student may be in many clubs, so no arrow leads to club.', 'We start with roll and collect. roll gives class. class gives teacher. Then nothing more is added. So from roll we get {roll, class, teacher}. This is called the closure of roll. club is missing.', 'Now start with roll and club together. We get class and teacher as before, and club is already there. We have all four.'], code: r`rules = [('roll', 'class'), ('class', 'teacher')]
have = {'roll', 'club'}
changed = True
while changed:
    changed = False
    for left, right in rules:
        if left in have and right not in have:
            have.add(right)
            changed = True
print(sorted(have))`, lang: 'py', out: "['class', 'club', 'roll', 'teacher']\n" },
    { h: 'Nothing to spare', p: ['A set of columns that gives all the others is called a superkey. {roll, club} is one. {roll, club, class} is one too, but class is not needed there.', 'If nothing can be left out, it is a candidate key. {roll, club} is a candidate key, because roll alone is not enough, and club alone is not enough.', 'Here is a trick. No arrow leads to roll, and none leads to club. So nothing else can give them to us. They must be in every key.'] },
    { h: 'How many superkeys are there?', p: ['Each superkey must hold roll and club. Then class may be in it or not: 2 choices. teacher may be in it or not: 2 choices. So there are 2 × 2 = 4 superkeys.', 'With n columns and only one candidate key, which has k columns, the other n - k columns are free. So we multiply 2 by itself n - k times. Here 4 - 2 = 2, and 2 × 2 = 4.'] },
  ],
  words: [['constraint', 'a rule that the data must obey'], ['primary key', 'unique and never missing'], ['foreign key', 'points to a row that must exist'], ['X → Y', 'if I know X, I know Y'], ['closure', 'all that you can get from a set of columns'], ['superkey', 'gives all columns'], ['candidate key', 'a superkey with nothing to spare']],
  ask: [['May two students have the same class in the foreign key column?', 'Yes. Many rows may point to the same class.'], ['The arrows are A → B and B → C. What is the closure of A?', 'A, B and C.'], ['A table has 3 columns, and its only candidate key is A. How many superkeys are there?', '2 × 2 = 4.']],
},
normal: {
  parts: [
    { h: 'One address in ten notebooks', p: ['You have written the address of your friend into ten notebooks. Now he moves to another street. You correct nine and forget one. Later you find two addresses. Which one is right?', 'If the address stood in only one place, this could not happen. This is the whole idea of this lesson: every fact only once.'] },
    { h: 'A table that mixes two things', p: ['This table says how many points a student has won in a club. But it also holds the name of the student. Anu is in two clubs, so her name stands there twice.', 'If her name was spelt wrong, we must correct two rows. And a new student who is in no club yet has no place in the table at all.', 'The reason: the points belong to the student and the club together. But the name belongs to the student alone.'], pic: r`   roll  club     name   points
   1     chess    Anu    5
   1     cricket  Anu    8
   2     chess    Ravi   3` },
    { h: 'The first two forms', p: ['A normal form is a test for a table. In the first normal form, 1NF, each cell holds only one value. A cell with three phone numbers breaks it.', 'For the next ones we need the key. Here it is roll and club together, because only the pair leads to one row.', 'In the second normal form, 2NF, no detail may hang on only a part of a key. By detail I mean a column that is in no candidate key. In our table, name hangs on roll alone. So 2NF is broken.', 'The cure is to split the table. One part is (roll, name), and the other is (roll, club, points).'], pic: r`   roll  name          roll  club     points
   1     Anu           1     chess    5
   2     Ravi          1     cricket  8
                       2     chess    3` },
    { h: 'The third form', p: ['Now take the table (roll, class, teacher). The key is roll. Each class has one teacher, so class → teacher. This arrow means: if I know the class, I know the teacher.', 'Nothing hangs on a part of the key, because the key has only one column. So 2NF holds. But the teacher of 6A stands in the row of every student of 6A.', 'The third normal form, 3NF, asks for each arrow: is the left side a superkey, so that it gives all columns? If not, is the right side part of a candidate key? One of the two must be true. Here class does not give roll, and teacher is in no key. So 3NF is broken. Split it into (roll, class) and (class, teacher).'] },
    { h: 'The strict form', p: ['BCNF is stricter. There is no second question. The left side of each arrow must be a superkey.', 'Example: (student, subject, tutor). For each subject a student has one tutor. And each tutor teaches only one subject, so tutor → subject.', 'There are two candidate keys: {student, subject} and {student, tutor}. tutor alone is not a superkey, so this is not BCNF. But subject is part of a key. So 3NF holds.'] },
    { h: 'A split can go wrong', p: ['After a split we must be able to get the old table back by joining the parts. Take (name, class, club) with two rows: Anu, 6A, chess and Ravi, 6A, cricket.', 'We split it into (name, class) and (class, club). Now both clubs stand with 6A. If we join again, each child of 6A gets each club. We get 4 rows, and 2 of them are false.', 'The common column was class, and it determines neither the name nor the club. A split is good if the common columns determine all the rest of one part. Then each row finds only one partner. This is called lossless.'], code: r`old = [('Anu', '6A', 'chess'), ('Ravi', '6A', 'cricket')]
p1 = [(n, c) for (n, c, k) in old]
p2 = [(c, k) for (n, c, k) in old]
for (n, c) in p1:
    for (d, k) in p2:
        if c == d:
            row = (n, c, k)
            print(n, k, 'true' if row in old else 'FALSE')`, lang: 'py', out: 'Anu chess true\nAnu cricket FALSE\nRavi chess FALSE\nRavi cricket true\n' },
    { h: 'How to test a table', p: ['First find all candidate keys, as in the last lesson. Then look at the arrows one by one, and begin with the strict form.', 'Each form includes the ones before it. A table in BCNF is also in 3NF, 2NF and 1NF. One bad arrow is enough to pull the whole table down.'] },
  ],
  words: [['normal form', 'a test for a good table'], ['1NF', 'each cell holds one value'], ['2NF', 'no detail hangs on only a part of a key'], ['3NF', 'the left side is a superkey, or the right side is part of a key'], ['BCNF', 'the left side is always a superkey'], ['prime', 'part of some candidate key'], ['lossless', 'joining the parts gives the old table back']],
  ask: [['In a cell stand two phone numbers. Which form is broken?', '1NF.'], ['The key is {roll, club}, and roll → name. Which form is broken?', '2NF. The name hangs on only a part of the key.'], ['Every arrow starts from a superkey. What is the highest form?', 'BCNF.']],
},
fileorg: {
  parts: [
    { h: 'The cost is counted in blocks', p: ['A table with millions of rows lies on a disk. The disk is divided into blocks of a fixed size, often 4096 bytes, and a block is always read as a whole. One such read takes much longer than all the work in memory with this block.', 'So we do not count comparisons, as in Algorithms. We count how many blocks must be read. This lesson asks two things: how many blocks does a table take, and how can we find one row while reading only a few of them?'] },
    { h: 'How many blocks does a file take?', p: ['Let a block have B bytes and a row R bytes. We assume that a row may not be cut into two parts. Then ⌊B / R⌋ rows fit into one block, rounded down. A file with n rows needs n divided by this number, rounded up, because the last block counts even if it is only partly full.', 'Example: 10,000 rows of 150 bytes, and blocks of 4096 bytes. 4096 / 150 = 27.3, so 27 rows fit. 10,000 / 27 = 370.4, so the file takes 371 blocks.', 'If you divide all bytes by the block size, you get 1,500,000 / 4096, which gives 367 blocks. That is wrong, because 46 bytes at the end of each full block stay empty.'] },
    { h: 'Searching without an index', p: ['If the rows are in no order, a search reads all 371 blocks in the worst case.', 'If the file is sorted by the key, binary search works. Read the middle block. Its keys tell you whether the row is here, before or after. Each read halves the number of blocks that are left. For b blocks we count ⌈log₂ b⌉ reads. 2⁸ = 256 is less than 371, and 2⁹ = 512 is enough, so 9 reads.'] },
    { h: 'An index: dense or sparse', p: ['An index is a small sorted file. Each entry holds a key and a pointer, which is the place of a row or of a block. Let an entry have 16 bytes. Then 4096 / 16 = 256 entries fit into a block, instead of 27 rows.', 'A dense index has one entry for each row: 10,000 entries, so 40 blocks. A sparse index has one entry for each block of the file, with the first key in it: 371 entries, so 2 blocks.', 'To find key 57 in a sparse index, take the last entry whose key is not larger than 57, and read the block it points to. This works only if the file is sorted by this key. Otherwise 57 could be in any block.'], pic: r`   sparse index         file, sorted by key
   key  block
   10   o-------------> 10 14 25 31
   40   o-------------> 40 46 57 63
   70   o-------------> 70 71 88 95

   57: last key <= 57 is 40, so read block 2` },
    { h: 'Primary, clustering, secondary', p: ['A primary index belongs to the key by which the file is sorted. If the file is sorted by a column with repeated values, such as the city, the index on it is called a clustering index.', 'An index on any other column is a secondary index. The file is not sorted by that column, so this index must be dense. A file can be sorted in only one way. Therefore it has at most one primary or clustering index, but it may have many secondary ones.', 'Every index has a price. When a row is inserted, all indexes of the table must be changed too.'] },
    { h: 'An index on the index', p: ['A large index takes many blocks itself. But it is sorted, so we can build a sparse index on it, and another one on that, until one block is left. This is a multilevel index.', 'If f entries fit into a block, each level has about f times fewer blocks than the one below. Example: a dense index for 1,000,000 rows with f = 256. The levels have 3907, 16 and 1 blocks.', 'A search reads one block in each level and then the block with the row. That is 3 + 1 = 4 reads for a million rows.'], code: r`entries, f = 1000000, 256
levels = []
while True:
    blocks = -(-entries // f)     # round up
    levels.append(blocks)
    if blocks == 1:
        break
    entries = blocks              # one entry per block
print(levels, len(levels) + 1)`, lang: 'py', out: '[3907, 16, 1] 4\n' },
    { h: 'Hashing', p: ['A hash file has no order. A function h turns the key into the number of a bucket, and the row is stored there. A search computes h(key) and reads this bucket, often only one block.', 'If a bucket is full, an overflow block is attached to it. Let h(k) = k mod 4, with 2 keys in a block. The keys 4, 9, 13, 6 and 21 go to the buckets 0, 1, 1, 2 and 1. Bucket 1 has three keys, so it needs 1 overflow block.', 'Hashing helps only for questions with "equal". For "from 10 to 50" a sorted index is needed, because h sends neighbouring keys to different buckets.'] },
  ],
  words: [['block', 'the smallest amount that is read from the disk'], ['index', 'a sorted file of keys and pointers'], ['dense', 'one entry for each row'], ['sparse', 'one entry for each block of a sorted file'], ['secondary index', 'on a column by which the file is not sorted'], ['multilevel index', 'an index on an index'], ['bucket', 'the blocks that belong to one hash value']],
  ask: [['Blocks have 1000 bytes and rows have 300 bytes. How many blocks do 10 rows take?', '3 rows fit into a block. 10 / 3 = 3.3, so 4 blocks.'], ['Why can a secondary index not be sparse?', 'The file is not sorted by this column. Nobody would know where the values between two entries are.'], ['A dense index has 2 levels. How many blocks are read to fetch one row?', '3: one for each level, and one for the row.']],
},
btree: {
  parts: [
    { h: 'Why not a binary tree?', p: ['An index must stay sorted while rows are inserted and deleted. A balanced search tree can do this. But a binary tree with a million keys has about 20 levels, and on a disk each level can cost one block read.', 'A block has room for much more than one key. So we make a node as large as a block and put many keys into it. Then one read does not choose between 2 children but between 100 or more, and the tree becomes very low.'] },
    { h: 'The definition of a B tree', p: ['The keys in a node are sorted. k keys divide the number line into k + 1 intervals, and for each interval there is one child. So an inner node always has one child more than keys.', 'In this lesson, order p means: a node has at most p children, so at most p - 1 keys. Every inner node except the root has at least ⌈p/2⌉ children, and every node except the root has at least ⌈p/2⌉ - 1 keys. All leaves are on the same level. Some books define the order in another way, so read the question first.', 'For p = 5: at most 4 keys, and at least 2 keys except in the root.'], pic: r`             [ 30 | 60 ]
            /     |     \
     [10 20]   [40 50]   [70 80]
      < 30     30 to 60    > 60` },
    { h: 'How low is the tree?', p: ['If every node is full, level 1 has 1 node, level 2 has p nodes, and level 3 has p² nodes. With h levels there are (pʰ - 1) / (p - 1) nodes, and each has p - 1 keys. So the largest number of keys is pʰ - 1.', 'In the emptiest tree the root has 2 children, and every other inner node has t = ⌈p/2⌉. This gives at least 2tʰ⁻¹ - 1 keys.', 'For p = 200 and 3 levels: at most 200³ - 1 = 7,999,999 keys and at least 2 × 100² - 1 = 19,999. So three levels are enough for millions of keys.'] },
    { h: 'Inserting and splitting', p: ['A new key always goes into a leaf. If the leaf then has p keys, it is too full. Split it: the middle key moves up into the parent, and the smaller and the larger keys form two nodes. If the parent becomes too full, split it in the same way.', 'Take order 5 and insert 10, 20, 30, 40, 50. The fifth key is too much, so 30 moves up. Then 60 and 70 go to the right leaf. With 80 this leaf has 40, 50, 60, 70, 80, and 60 moves up. The result is the tree in the picture above.', 'If the root itself is split, a new root appears above it. Only in this way does the tree get a new level. That is why all leaves stay on the same level.'] },
    { h: 'The B+ tree', p: ['In a B tree each key stands only once, together with the pointer to its row. So a search may end in an inner node. In a B+ tree, all keys and all pointers to rows are in the leaves. The inner nodes contain copies of some keys, only to show the way.', 'This changes the split of a leaf. The key that goes up is copied, because it must stay in the leaf with its pointer. When an inner node is split, the middle key moves up, as in a B tree.', 'The leaves are linked from left to right. For "all keys from 20 to 45", search for 20 and then follow the links.'], pic: r`   leaf too full (at most 2 keys):  [10 20 30]

             [ 20 ]           copy of 20
            /      \
         [10] ---> [20 30]    20 stays in the leaf` },
    { h: 'The order from the block size', p: ['GATE often asks for the largest p that fits into a block of B bytes. An inner node of a B+ tree has p pointers of P bytes and p - 1 keys of K bytes. So p × P + (p - 1) × K ≤ B.', 'Example: B = 2048, K = 12, P = 8. Then 8p + 12(p - 1) ≤ 2048, so 20p ≤ 2060 and p = 103.', 'In a B tree each key also has a pointer to its row, say 8 bytes more. Then 8p + 20(p - 1) ≤ 2048, so 28p ≤ 2068 and p = 73. Always round down. The B+ tree has more children in each node, so it is often lower.'], code: r`def order(block, key, pointer, row_pointer):
    p = 1
    while (p + 1) * pointer + p * (key + row_pointer) <= block:
        p += 1
    return p

print(order(2048, 12, 8, 0))    # B+ tree, inner node
print(order(2048, 12, 8, 8))    # B tree`, lang: 'py', out: '103\n73\n' },
    { h: 'Deleting', p: ['After a deletion a node may have fewer than ⌈p/2⌉ - 1 keys. First look at a neighbour under the same parent. If it has a key to spare, one key goes over through the parent. This is called borrowing.', 'If no neighbour can spare a key, two nodes are merged, and the key between them comes down from the parent. Delete 10 from the tree of order 5 above. The leaf has only 20 left, and its neighbour 40, 50 has the minimum. So 20, 30, 40, 50 become one leaf, and the root keeps only 60.'] },
  ],
  words: [['order p', 'here: the largest number of children of a node'], ['leaf', 'a node without children'], ['split', 'divide a node that is too full'], ['B tree', 'each key stands once, with its row pointer'], ['B+ tree', 'all row pointers are in the linked leaves'], ['borrow', 'get one key from a neighbour'], ['merge', 'join two nodes that have too few keys']],
  ask: [['A B tree has order 6. How many keys has a node at most, and how many at least if it is not the root?', 'At most 5, and at least ⌈6/2⌉ - 1 = 2.'], ['How many keys can a B tree of order 10 with 2 levels hold at most?', '10² - 1 = 99.'], ['In which split does the key stay below and only a copy goes up?', 'In the split of a leaf of a B+ tree.']],
},
transactions: {
  parts: [
    { h: 'Two dangers', p: ['To send 500 rupees, a database must read and write two accounts. If the power fails after the first write, the money is gone from one account and has not reached the other. And if another user works with the same accounts at the same time, the two can disturb each other.', 'A transaction is a group of steps that the database treats as one unit. It ends with commit, which keeps all changes, or with abort, which undoes all of them.'] },
    { h: 'ACID', p: ['Four properties are promised. Atomicity: all steps are done, or none. Consistency: a correct transaction leads from a state that obeys the rules of the data to another such state. Isolation: the result is as if no other transaction ran at the same time. Durability: what has been committed survives a crash.', 'A log makes atomicity and durability possible. Each change is written to the log on the disk before the data itself is changed there. After a crash the log shows which transactions had committed. Their work is repeated if needed, and the work of all others is undone.'] },
    { h: 'Schedules and conflicts', p: ['We write r1(x) if transaction T1 reads the item x, and w1(x) if it writes x. A schedule is the order in which the steps of all transactions run. Inside each transaction the order is fixed. In a serial schedule one transaction runs completely after the other. That is always correct, but slow.', 'Two steps are in conflict if they belong to different transactions, use the same item, and at least one of them is a write. If two neighbouring steps are not in conflict, we can exchange them, and no value changes.', 'A schedule is conflict serializable if such exchanges can turn it into a serial one. Then it is as correct as that serial schedule.'] },
    { h: 'The precedence graph', p: ['We do not have to try exchanges. Draw one node for each transaction. For each conflict draw an arrow from the transaction of the earlier step to that of the later step. The schedule is conflict serializable exactly if this graph has no cycle.', 'The reason: an arrow Ti → Tj means that Ti must come before Tj in the serial order. A cycle would demand that Ti comes before itself. Without a cycle, a topological order of the graph gives the serial order.', 'Example: r2(x) w1(x) r1(y) w3(y) r3(x). The conflicts are r2(x) with w1(x), w1(x) with r3(x), and r1(y) with w3(y). The arrows are T2 → T1 and T1 → T3. There is no cycle, and the serial order is T2, T1, T3.'], code: r`s = ['r2x', 'w1x', 'r1y', 'w3y', 'r3x']
for i in range(len(s)):
    for j in range(i + 1, len(s)):
        a, b = s[i], s[j]
        if a[1] != b[1] and a[2] == b[2] and 'w' in a[0] + b[0]:
            print(a, b, ' T' + a[1], '-> T' + b[1])`, lang: 'py', out: 'r2x w1x  T2 -> T1\nw1x r3x  T1 -> T3\nr1y w3y  T1 -> T3\n' },
    { h: 'View serializable', p: ['There is a weaker condition. A schedule is view serializable if there is a serial order in which each read gets its value from the same write as before, and the last write of each item is the same.', 'Take r1(x) w2(x) w1(x) w3(x). There are arrows T1 → T2 and T2 → T1, so it is not conflict serializable. But compare it with the order T1, T2, T3. In both, r1 reads the first value of x, and T3 writes the last one. So it is view serializable.', 'Every conflict serializable schedule is view serializable, but the opposite is false.'] },
    { h: 'What if one aborts?', p: ['Now a second question, which does not depend on the first. If T2 reads a value that T1 has written, and T1 aborts later, T2 has used a value that is no longer valid. If T2 has already committed, this cannot be repaired.', 'So a schedule is recoverable if each transaction commits only after all those from which it has read. It is cascadeless if only committed values are read. Then one abort never forces another one. It is strict if, in addition, no uncommitted value is overwritten. Each of these conditions is stronger than the one before.'], pic: r`   w1(x) r2(x) c2 c1    not recoverable
   w1(x) r2(x) c1 c2    recoverable
   w1(x) w2(x) c1 c2    cascadeless, not strict
   w1(x) c1 r2(x) c2    strict

   c1 = commit of T1,  c2 = commit of T2` },
    { h: 'Counting schedules', p: ['n transactions have n! serial orders. How many schedules are there in all? For two transactions with m and n steps, choose the m places of T1 among the m + n places. The rest is fixed. So there are (m + n)! / (m! n!) schedules.', 'For 3 and 3 steps this is 720 / (6 × 6) = 20, and only 2 of them are serial.'] },
  ],
  words: [['commit', 'keep all changes for good'], ['abort', 'undo all changes'], ['schedule', 'the order of the steps of several transactions'], ['serial', 'one transaction after the other'], ['conflict', 'two transactions, same item, at least one write'], ['precedence graph', 'an arrow from the earlier to the later transaction for each conflict'], ['recoverable', 'whoever reads from T commits after T'], ['cascadeless', 'only committed values are read']],
  ask: [['Are w1(x) and w2(y) in conflict?', 'No. They use different items.'], ['Is w1(x) r2(x) w2(y) r1(y) conflict serializable?', 'No. x gives T1 → T2, and y gives T2 → T1. This is a cycle.'], ['T2 reads from T1. Which of the two must commit first?', 'T1.']],
},
concurrency: {
  parts: [
    { h: 'What goes wrong without control?', p: ['x is 100. T1 wants to add 10, and T2 wants to add 20. Both read 100. T1 writes 110, and then T2 writes 120. The correct result is 130. The change of T1 has been overwritten, which is called a lost update.', 'The last lesson showed how to test a finished schedule. A real database cannot wait until the end and then test. It needs rules that allow only serializable schedules from the beginning. There are two main methods: locks and timestamps.'] },
    { h: 'Shared and exclusive locks', p: ['Before a transaction uses an item, it asks for a lock. A shared lock S allows reading. An exclusive lock X allows reading and writing. Two reads are never in conflict, so many transactions can hold S on the same item. But X is not compatible with any other lock on this item. Whoever does not get a lock must wait.'], pic: r`                     T1 holds
                     S      X
   T2 wants   S     yes     no
              X     no      no` },
    { h: 'Locks alone are not enough', p: ['Accounts a and b hold 100 each. T1 adds them up. It locks a, reads 100, and unlocks a. Now T2 moves 50 from a to b, with correct locks. Then T1 locks b and reads 150. It reports 250, although the sum is 200 before and after T2.', 'T1 gave its first lock back too early. Two-phase locking, 2PL, forbids this: after its first unlock, a transaction may not take any new lock. So it has a growing phase, and then a shrinking phase.', 'To check a transaction, find the first unlock. If a lock comes after it, 2PL is broken.'] },
    { h: 'Why 2PL works', p: ['Call the moment when a transaction gets its last lock its lock point. At that moment it holds all its locks, because it has not given any back.', 'Let Ti and Tj have a conflict on x, and let the step of Ti come first. Then Ti has unlocked x before Tj locked it. The lock point of Ti is before this unlock, and the lock point of Tj is not before its lock on x. So Ti has the earlier lock point.', 'Therefore every arrow in the precedence graph leads to a later lock point, and a cycle is impossible. 2PL guarantees conflict serializability.'] },
    { h: 'Deadlocks and strict 2PL', p: ['2PL does not prevent deadlocks. T1 locks a and wants b, while T2 locks b and wants a. Both wait for ever. The database can look for a cycle in the wait-for graph and roll one of them back.', 'It can also use the age. A smaller timestamp means older. Wait-die: if an older transaction asks for a lock of a younger one, it waits. If a younger one asks an older one, it is rolled back. Wound-wait: an older one rolls the younger one back, and a younger one waits. Waiting goes only in one direction of age, so no cycle can form.', 'Basic 2PL also allows another transaction to read a value that is not committed yet. Strict 2PL keeps all X locks until commit or abort, and so it prevents cascading aborts. Rigorous 2PL keeps all locks until then.'] },
    { h: 'Timestamp ordering', p: ['Here nobody waits. Each transaction T gets a number TS(T) when it starts. The serial order is fixed from the beginning: it is the order of these numbers. Every item x remembers RTS(x), the largest number that has read it, and WTS(x), the largest number that has written it.', 'T wants to read x: if TS(T) < WTS(x), a younger one has already written x, so T is too late and is rolled back. T wants to write x: if TS(T) < RTS(x) or TS(T) < WTS(x), T is rolled back. Otherwise the step is done, and RTS or WTS is updated.', 'In the program, T1, T2 and T3 have the numbers 1, 2 and 3. The last step is refused, because WTS(x) is already 3. Without waiting there is no deadlock. But a transaction may be rolled back again and again.'], code: r`RTS = {'x': 0, 'y': 0}
WTS = {'x': 0, 'y': 0}
for kind, t, item in [('r',1,'x'), ('w',3,'x'),
                      ('r',2,'y'), ('w',2,'x')]:
    if kind == 'r':
        ok = t >= WTS[item]
        if ok: RTS[item] = max(RTS[item], t)
    else:
        ok = t >= RTS[item] and t >= WTS[item]
        if ok: WTS[item] = t
    print(kind, t, item, 'done' if ok else 'rolled back')`, lang: 'py', out: 'r 1 x done\nw 3 x done\nr 2 y done\nw 2 x rolled back\n' },
    { h: 'The write rule of Thomas', p: ['Look at the refused step again. T2 wants to write x, but T3 has already written it. In the serial order, T2 writes first and T3 writes over it. Nobody with a larger number than T2 has read x, since RTS(x) = 1. So the value of T2 would never be seen.', 'Thomas proposed to skip such a write and let T2 go on. If TS(T) < RTS(x), this is not allowed, and T must still be rolled back. With this rule some schedules are possible that are view serializable but not conflict serializable.'] },
  ],
  words: [['lost update', 'one write destroys the change of another transaction'], ['S lock', 'for reading, can be held by many'], ['X lock', 'for writing, held by only one'], ['2PL', 'no new lock after the first unlock'], ['lock point', 'the moment of the last new lock'], ['strict 2PL', 'X locks are kept until commit or abort'], ['TS(T)', 'the start number of T, smaller means older'], ['RTS, WTS', 'the largest numbers that read and wrote an item']],
  ask: [['T1 holds S on x. May T2 get X on x?', 'No. X is not compatible with any other lock.'], ['lock(a), lock(b), unlock(a), write(b), unlock(b): does this follow 2PL?', 'Yes. No lock is taken after the first unlock.'], ['TS(T) = 4, RTS(x) = 6, WTS(x) = 2. T wants to write x. What happens?', 'T is rolled back, because 4 < RTS(x) = 6.']],
},
};
