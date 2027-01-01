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
};
