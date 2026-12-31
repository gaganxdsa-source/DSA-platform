/** DBMS and SQL track: databases from zero to interview level. Videos are made for this app and live in Google Drive > DBMS and SQL. */
export const sqlSteps = [
  {
    slug: 'sql-what-is-a-database',
    track: 'sql',
    order: 1,
    level: 'Basic',
    title: 'What is a Database?',
    goal: 'Explain DBMS, table, row, column, primary key and foreign key with one picture each, and read your first three SQL statements.',
    blocks: [
      {
        type: 'analogy',
        title: 'Think of it like this: a library',
        text: `The whole course is one story: a library.
1. The librarian = the DBMS. You never go to the shelves yourself. You write a slip, and the librarian brings the answer.
2. The shelf = a table. One shelf holds one kind of thing.
3. The card = a row. Every card has the same lines: the columns.
4. The stamp = the primary key. A number that is never used twice and never empty.
5. The thread = the foreign key. A number that points to a card on another shelf.

Say them in order: librarian, shelf, card, stamp, thread.`,
      },
      {
        type: 'recipe',
        title: 'Why not one big spreadsheet?',
        text: `- The same thing gets written in two ways ("Night Train", "Nite Train"), and a search finds only one of them.
- Two people save at the same moment, and one change is lost.
- Nobody stops a wrong value, such as "soon" in a date column.

A database stops these problems with separate tables, keys, column types, and software that puts the changes in order.`,
      },
      {
        type: 'code',
        title: 'Three slips: build, add, ask',
        text: `CREATE TABLE books (
  id     INT PRIMARY KEY,
  title  TEXT NOT NULL,
  author TEXT,
  year   INT
);

INSERT INTO books VALUES (101, 'The Blue Door', 'Mira Sen', 2019);
INSERT INTO books VALUES (102, 'Night Train', 'Omar Ali', 2021);
INSERT INTO books VALUES (103, 'Salt and Sky', 'Mira Sen', 2023);
INSERT INTO books VALUES (104, 'Old Maps', NULL, 1998);

SELECT title, year
FROM books
WHERE author = 'Mira Sen';

--      title     | year
-- ---------------+------
--  The Blue Door | 2019
--  Salt and Sky  | 2023`,
      },
      {
        type: 'code',
        title: 'Two more shelves, and the threads',
        text: `CREATE TABLE members (
  id   INT PRIMARY KEY,
  name TEXT NOT NULL
);

CREATE TABLE loans (
  id        INT PRIMARY KEY,
  book_id   INT REFERENCES books(id),
  member_id INT REFERENCES members(id),
  due       DATE
);

INSERT INTO members VALUES (1, 'Asha');
INSERT INTO loans VALUES (1, 102, 1, '2027-01-10');`,
      },
      {
        type: 'code',
        title: 'When the librarian says no (real PostgreSQL errors)',
        text: `INSERT INTO books VALUES (102, 'Night Train', 'Omar Ali', 2021);
-- ERROR: duplicate key value violates unique constraint "books_pkey"

INSERT INTO books VALUES (105, 'New Book', 'Lee', 'last year');
-- ERROR: invalid input syntax for type integer: "last year"

INSERT INTO books VALUES (105, NULL, 'Lee', 2024);
-- ERROR: null value in column "title" of relation "books" violates not-null constraint

INSERT INTO loans VALUES (2, 999, 1, '2027-01-10');
-- ERROR: insert or update on table "loans" violates foreign key constraint "loans_book_id_fkey"

DELETE FROM books WHERE id = 102;
-- ERROR: update or delete on table "books" violates foreign key constraint
--        (somebody has borrowed this book)`,
      },
      {
        type: 'recipe',
        title: 'Interview corner',
        text: `Q: DBMS or RDBMS?
A: A DBMS is software that looks after data. In an RDBMS (relational), the data lives in tables, and keys connect the tables. MySQL, PostgreSQL and Oracle are RDBMSs.

Q: Primary key or unique key?
A: Both stop double values. A table has only one primary key, and it is never NULL. It can have many unique keys, and they can be NULL.

Q: What is NULL?
A: "We do not know the value." It is not 0. That is why you write "author IS NULL", never "author = NULL".

Q: What is a foreign key for?
A: It points to a row in another table, and the database refuses a value that does not exist there.`,
      },
      {
        type: 'tip',
        title: 'Try it yourself',
        text: `Search the web for "SQL playground" and paste the code above, or install PostgreSQL, MySQL or SQLite.
Then break it on purpose: use a number twice, or lend a book that does not exist. Reading the error messages is a skill of its own.
(SQLite is relaxed: it checks foreign keys only after "PRAGMA foreign_keys = ON;", and it accepts a text in a number column.)`,
      },
    ],
    mistakes: [
      'Putting different kinds of things in one table.',
      'Writing the title or the name again in every loan, instead of its number.',
      'Reading NULL as zero.',
      'Using a title or a name as the primary key: two books can have the same title.',
    ],
    watch: [['Lesson 01 - What is a Database', 'DBMS & SQL 01 · about 6 minutes', 'DBMS and SQL']],
    challenges: [],
  },
  {
    slug: 'sql-ask-good-questions',
    track: 'sql',
    order: 2,
    level: 'Basic',
    title: 'Ask Good Questions: SELECT, WHERE, ORDER BY',
    goal: 'Write a query that picks the right rows and columns, sorts them and cuts the list, handle NULL correctly, and explain the order in which a query runs.',
    blocks: [
      {
        type: 'analogy',
        title: 'Five pictures, in the order the library works',
        text: `1. The gate = WHERE. Every card is asked a question. Only "yes" goes through.
2. The empty box = NULL. We do not know the value, so ask with IS NULL.
3. The marker = SELECT. It marks the columns you want to see.
4. The ladder = ORDER BY. It sorts the rows.
5. The scissors = LIMIT. They cut the list.

Say them in order: gate, box, marker, ladder, scissors.`,
      },
      {
        type: 'code',
        title: 'The eight books (copy this first, then try every query)',
        text: `CREATE TABLE books (
  id     INT PRIMARY KEY,
  title  TEXT NOT NULL,
  author TEXT,
  year   INT
);

INSERT INTO books VALUES
(101, 'The Blue Door', 'Mira Sen', 2019),
(102, 'Night Train',   'Omar Ali', 2021),
(103, 'Salt and Sky',  'Mira Sen', 2023),
(104, 'Old Maps',      NULL,       1998),
(105, 'The Long Road', 'Lee Park', 2021),
(106, 'Night Garden',  'Mira Sen', 2015),
(107, 'Paper Moon',    'Omar Ali', 2018),
(108, 'The Last Page', 'Lee Park', 2024);`,
      },
      {
        type: 'code',
        title: 'WHERE: the questions at the gate',
        text: `SELECT * FROM books WHERE year > 2020;                          -- 4 rows
SELECT * FROM books WHERE year BETWEEN 2018 AND 2021;           -- 4 rows, both ends count
SELECT * FROM books WHERE author IN ('Omar Ali', 'Lee Park');   -- 4 rows
SELECT * FROM books WHERE title LIKE 'Night%';                  -- 2 rows

-- AND is stronger than OR, so use brackets:
SELECT * FROM books
WHERE author = 'Mira Sen' OR author = 'Omar Ali' AND year > 2020;    -- 4 rows

SELECT * FROM books
WHERE (author = 'Mira Sen' OR author = 'Omar Ali') AND year > 2020;  -- 2 rows`,
      },
      {
        type: 'code',
        title: 'NULL: the empty box',
        text: `SELECT * FROM books WHERE author = NULL;         -- 0 rows, always
SELECT * FROM books WHERE author IS NULL;        -- 1 row: Old Maps
SELECT * FROM books WHERE author <> 'Mira Sen';  -- 4 rows, Old Maps is missing!

-- include the unknown author, too:
SELECT * FROM books
WHERE author <> 'Mira Sen' OR author IS NULL;    -- 5 rows`,
      },
      {
        type: 'code',
        title: 'SELECT, ORDER BY and LIMIT together',
        text: `SELECT title, 2026 - year AS age FROM books;
SELECT DISTINCT author FROM books;               -- 4 rows, NULL is one of them

SELECT title, year
FROM books
WHERE year > 2015
ORDER BY year DESC, title
LIMIT 3;

--      title     | year
-- ---------------+------
--  The Last Page | 2024
--  Salt and Sky  | 2023
--  Night Train   | 2021`,
      },
      {
        type: 'recipe',
        title: 'You write it in one order, it runs in another',
        text: `You write: SELECT, FROM, WHERE, ORDER BY, LIMIT.
It runs:
1. FROM: take the rows of the table (8 cards).
2. WHERE: keep the rows with the answer yes (6 cards).
3. SELECT: keep the columns, calculate, name them.
4. ORDER BY: sort.
5. LIMIT: cut (3 rows).

This is the logical order. The database may work in a faster way inside, but the answer must be the same.`,
      },
      {
        type: 'recipe',
        title: 'Interview corner',
        text: `Q: Can you use a SELECT alias in WHERE?
A: No. WHERE runs before SELECT, so the name does not exist yet: ERROR: column "age" does not exist. In ORDER BY it works, because ORDER BY runs later.

Q: How do you find the second newest book?
A: ORDER BY year DESC LIMIT 1 OFFSET 1. If two books can share a year, use DISTINCT years or DENSE_RANK (lessons 5 and 6).

Q: Why does WHERE author = NULL return nothing?
A: Comparing with an unknown value gives "unknown", and WHERE keeps only rows with "true".

Q: How do you write LIMIT in other databases?
A: SQL Server: SELECT TOP 3 ... Oracle: FETCH FIRST 3 ROWS ONLY. MySQL and PostgreSQL: LIMIT 3.`,
      },
      {
        type: 'recipe',
        title: 'Your turn (answers below)',
        text: `1. The titles of all books from before 2016.
2. The oldest book.
3. All books with the word "The" at the start, sorted by title.
4. The two newest books by Lee Park or Omar Ali.

Answers:
1. SELECT title FROM books WHERE year < 2016;  (Old Maps, Night Garden)
2. SELECT title FROM books ORDER BY year LIMIT 1;  (Old Maps)
3. SELECT title FROM books WHERE title LIKE 'The %' ORDER BY title;  (The Blue Door, The Last Page, The Long Road)
4. SELECT title FROM books WHERE author IN ('Lee Park', 'Omar Ali') ORDER BY year DESC, title LIMIT 2;  (The Last Page, Night Train)`,
      },
      {
        type: 'tip',
        title: 'Differences between databases',
        text: `LIKE looks at capital letters in PostgreSQL, but usually not in MySQL.
NULLs come last in an ascending sort in PostgreSQL and Oracle, but first in MySQL and SQL Server.
Say this in an interview, and people hear that you have really used databases.`,
      },
    ],
    mistakes: [
      'Writing author = NULL instead of author IS NULL.',
      'Mixing AND and OR without brackets.',
      'Using LIMIT without ORDER BY and expecting the same rows every time.',
      'Forgetting that <> also drops the rows with NULL.',
    ],
    watch: [['Lesson 02 - Ask Good Questions', 'DBMS & SQL 02 · about 6 minutes', 'DBMS and SQL']],
    challenges: [],
  },
  {
    slug: 'sql-count-and-group',
    track: 'sql',
    order: 3,
    level: 'Basic',
    title: 'Count and Group: COUNT, GROUP BY, HAVING',
    goal: 'Turn many rows into numbers with COUNT, SUM, AVG, MIN and MAX, make one row for each group, and filter the groups with HAVING.',
    blocks: [
      {
        type: 'analogy',
        title: 'Five pictures for counting',
        text: `1. The counter = COUNT, SUM, AVG, MIN, MAX. Many rows go in, one number comes out.
2. The glasses = COUNT(column). It sees only real values. NULL is invisible.
3. The piles = GROUP BY. One pile is one row in the answer.
4. The label = what SELECT may show: the label of the pile, or a calculation on it.
5. The scale = HAVING. It weighs whole piles and sends the light ones away.

Say them in order: counter, glasses, piles, label, scale.`,
      },
      {
        type: 'code',
        title: 'The loans table (use the eight books from lesson 2, too)',
        text: `CREATE TABLE members (
  id   INT PRIMARY KEY,
  name TEXT NOT NULL
);

CREATE TABLE loans (
  id        INT PRIMARY KEY,
  book_id   INT REFERENCES books(id),
  member_id INT REFERENCES members(id),
  due       DATE,
  days      INT   -- how long the book was away, NULL = not back yet
);

INSERT INTO members VALUES (1, 'Asha'), (2, 'Ravi'), (3, 'Tara');

INSERT INTO loans VALUES
(1, 102, 1, '2027-01-10', NULL),
(2, 103, 2, '2027-01-11', 7),
(3, 101, 1, '2027-01-12', 10),
(4, 105, 3, '2027-01-12', 16),
(5, 107, 1, '2027-01-14', 6),
(6, 108, 2, '2027-01-15', 9),
(7, 106, 2, '2027-01-17', 8),
(8, 103, 1, '2027-01-18', 14);`,
      },
      {
        type: 'code',
        title: 'The counter and the glasses',
        text: `SELECT COUNT(*), SUM(days), AVG(days), MIN(days), MAX(days)
FROM loans;
-- 8 | 70 | 10 | 6 | 16   (PostgreSQL shows the average as 10.0000...)

SELECT COUNT(*)                  AS all_rows,      -- 8
       COUNT(days)               AS values_only,   -- 7, NULL is not counted
       COUNT(DISTINCT member_id) AS members        -- 3
FROM loans;

-- AVG skips NULL: 70 / 7 = 10
-- If NULL should count as 0, say so: 70 / 8 = 8.75
SELECT AVG(COALESCE(days, 0)) FROM loans;`,
      },
      {
        type: 'code',
        title: 'The piles: GROUP BY',
        text: `SELECT member_id, COUNT(*), SUM(days)
FROM loans
GROUP BY member_id
ORDER BY member_id;

--  member_id | count | sum
-- -----------+-------+-----
--          1 |     4 |  30
--          2 |     3 |  24
--          3 |     1 |  16

SELECT author, COUNT(*) FROM books GROUP BY author;
-- 4 rows: Mira Sen 3, Omar Ali 2, Lee Park 2, NULL 1 (NULL gets its own pile)`,
      },
      {
        type: 'code',
        title: 'The label: what SELECT may show',
        text: `SELECT author, title, COUNT(*) FROM books GROUP BY author;
-- ERROR: column "books.title" must appear in the GROUP BY clause
--        or be used in an aggregate function

-- The label and calculations are fine:
SELECT author, COUNT(*), MAX(year) FROM books GROUP BY author;`,
      },
      {
        type: 'code',
        title: 'The scale: HAVING, and one query with everything',
        text: `SELECT member_id, COUNT(*)
FROM loans
GROUP BY member_id
HAVING COUNT(*) >= 3;        -- members 1 and 2

SELECT member_id, COUNT(*) AS total
FROM loans
WHERE days > 6               -- 6 of 8 loans (NULL does not pass the gate)
GROUP BY member_id           -- 3 piles
HAVING COUNT(*) >= 2         -- 2 piles
ORDER BY total DESC;

--  member_id | total
-- -----------+-------
--          2 |     3
--          1 |     2`,
      },
      {
        type: 'recipe',
        title: 'The order in which it runs',
        text: `1. FROM: take the rows.
2. WHERE: the gate, checks single rows.
3. GROUP BY: make the piles.
4. HAVING: the scale, checks whole piles.
5. SELECT: write the label and the calculations.
6. ORDER BY: sort. (Then LIMIT cuts.)

This explains the two errors people make most: COUNT(*) in WHERE (there are no piles yet), and a SELECT alias in HAVING (the name does not exist yet; MySQL allows it, PostgreSQL does not).`,
      },
      {
        type: 'recipe',
        title: 'Interview corner',
        text: `Q: What is the difference between WHERE and HAVING?
A: WHERE filters rows before grouping. HAVING filters groups after grouping. If a condition works in WHERE, put it there: fewer rows to group.

Q: How do you find duplicates?
A: SELECT book_id, COUNT(*) FROM loans GROUP BY book_id HAVING COUNT(*) > 1;  (book 103, 2 loans)

Q: COUNT(*), COUNT(1) and COUNT(column)?
A: COUNT(*) and COUNT(1) count rows, and the result is the same. COUNT(column) counts only the rows where the column is not NULL.

Q: What do you get from an empty table?
A: COUNT gives 0. SUM, AVG, MIN and MAX give NULL. With GROUP BY you get no rows at all.`,
      },
      {
        type: 'recipe',
        title: 'Your turn (answers below)',
        text: `1. How many different authors do we know?
2. Which years have more than one book?
3. Which author wrote more than two books? Leave out the unknown author.
4. Which member had the longest loan, and how many days was it?

Answers:
1. SELECT COUNT(DISTINCT author) FROM books;  (3, NULL is not counted)
2. SELECT year, COUNT(*) FROM books GROUP BY year HAVING COUNT(*) > 1;  (2021, 2 books)
3. SELECT author, COUNT(*) FROM books WHERE author IS NOT NULL GROUP BY author HAVING COUNT(*) > 2;  (Mira Sen, 3)
4. SELECT member_id, MAX(days) FROM loans GROUP BY member_id ORDER BY MAX(days) DESC LIMIT 1;  (member 3, 16 days)`,
      },
    ],
    mistakes: [
      'Writing COUNT(*) in WHERE. Use HAVING.',
      'Putting a column in SELECT that is not in GROUP BY and not in a calculation.',
      'Using COUNT(column) when you want all rows, and losing the NULL rows.',
      'Thinking that AVG counts NULL as zero.',
    ],
    watch: [['Lesson 03 - Count and Group', 'DBMS & SQL 03 · about 6 minutes', 'DBMS and SQL']],
    challenges: [],
  },
  {
    slug: 'sql-joins',
    track: 'sql',
    order: 4,
    level: 'Basic',
    title: 'Joins: INNER, LEFT, SELF and three tables',
    goal: 'Connect tables with JOIN and ON, choose between INNER JOIN and LEFT JOIN, join three tables and a table with itself, and explain the traps with NULL.',
    blocks: [
      {
        type: 'analogy',
        title: 'Five pictures for joins',
        text: `1. The thread = JOIN ... ON. It goes from the foreign key (loans.member_id) to the primary key (members.id).
2. The handshake = INNER JOIN. A row comes back only when both sides match.
3. The empty chair = LEFT JOIN. Everybody from the left table stays. No match = NULL.
4. The chain = three tables. Every JOIN has its own ON.
5. The mirror = SELF JOIN. One table, used two times with two names.

Say them in order: thread, handshake, chair, chain, mirror.`,
      },
      {
        type: 'code',
        title: 'What is new in our library (books and loans are from lesson 3)',
        text: `ALTER TABLE members ADD COLUMN invited_by INT REFERENCES members(id);

INSERT INTO members (id, name, invited_by) VALUES (4, 'Noor', 2);
UPDATE members SET invited_by = 1 WHERE id IN (2, 3);

--  id | name | invited_by
-- ----+------+------------
--   1 | Asha | NULL
--   2 | Ravi | 1
--   3 | Tara | 1
--   4 | Noor | 2          (Noor has no loan yet)`,
      },
      {
        type: 'code',
        title: 'The thread and the handshake: INNER JOIN',
        text: `SELECT l.id, m.name
FROM loans l
JOIN members m ON l.member_id = m.id;   -- 8 rows, one for each loan

-- Both tables have a column "id", so say which one you mean:
SELECT id, name FROM loans l JOIN members m ON l.member_id = m.id;
-- ERROR: column reference "id" is ambiguous

SELECT m.name, COUNT(*)
FROM members m
JOIN loans l ON l.member_id = m.id
GROUP BY m.id, m.name
ORDER BY m.id;                          -- Asha 4, Ravi 3, Tara 1 (Noor is missing)`,
      },
      {
        type: 'code',
        title: 'The empty chair: LEFT JOIN',
        text: `SELECT m.name, COUNT(*) AS all_rows, COUNT(l.id) AS loans
FROM members m
LEFT JOIN loans l ON l.member_id = m.id
GROUP BY m.id, m.name
ORDER BY m.id;

--  name | all_rows | loans
-- ------+----------+-------
--  Asha |        4 |     4
--  Ravi |        3 |     3
--  Tara |        1 |     1
--  Noor |        1 |     0     COUNT(*) counts the row with the empty chair`,
      },
      {
        type: 'code',
        title: 'The chain and the mirror',
        text: `-- Which book is not back yet, and who has it?
SELECT m.name, b.title
FROM loans l
JOIN members m ON l.member_id = m.id
JOIN books b ON l.book_id = b.id
WHERE l.days IS NULL;                   -- Asha | Night Train

-- Who invited whom?
SELECT m.name, i.name AS invited_by
FROM members m
LEFT JOIN members i ON m.invited_by = i.id
ORDER BY m.id;                          -- Asha NULL, Ravi Asha, Tara Asha, Noor Ravi`,
      },
      {
        type: 'code',
        title: 'The trap: WHERE after a LEFT JOIN',
        text: `-- Loans of more than six days, for every member. Noor is missing:
SELECT m.name, COUNT(l.id)
FROM members m
LEFT JOIN loans l ON l.member_id = m.id
WHERE l.days > 6
GROUP BY m.id, m.name
ORDER BY m.id;                          -- Asha 2, Ravi 3, Tara 1

-- Put the question into ON, and Noor stays:
SELECT m.name, COUNT(l.id)
FROM members m
LEFT JOIN loans l ON l.member_id = m.id AND l.days > 6
GROUP BY m.id, m.name
ORDER BY m.id;                          -- Asha 2, Ravi 3, Tara 1, Noor 0`,
      },
      {
        type: 'recipe',
        title: 'Which join do I need?',
        text: `Only rows with a partner on both sides: INNER JOIN (or just JOIN).
Everybody from one table, with or without a partner: LEFT JOIN, and that table goes first.
Everybody from the second table: RIGHT JOIN. Most people turn the tables around and write LEFT JOIN.
Everybody from both tables: FULL JOIN (MySQL does not have it: use LEFT JOIN UNION RIGHT JOIN).
Every row with every other row: CROSS JOIN. 4 members x 8 loans = 32 rows.

The order: FROM and JOIN come first, then WHERE, GROUP BY, HAVING, SELECT, ORDER BY.`,
      },
      {
        type: 'recipe',
        title: 'Interview corner',
        text: `Q: What is the difference between INNER JOIN and LEFT JOIN?
A: INNER JOIN returns only matching rows. LEFT JOIN returns all rows of the left table, with NULL where the right side has no match.

Q: How do you find members who never borrowed a book?
A: SELECT m.name FROM members m LEFT JOIN loans l ON l.member_id = m.id WHERE l.id IS NULL;  (Noor)

Q: You use a LEFT JOIN, but rows of the left table are missing. Why?
A: A condition on the right table in WHERE removes the NULL rows. Move it into ON.

Q: Why are there suddenly too many rows?
A: The ON is wrong or missing, or the key you join on is not unique. Every match gives one row.

Q: Find each employee and the name of the manager.
A: A SELF JOIN, exactly like members and invited_by. LEFT JOIN keeps the boss, who has no manager.`,
      },
      {
        type: 'recipe',
        title: 'Your turn (answers below)',
        text: `1. Which book was never borrowed?
2. Which members borrowed a book by Mira Sen? Show each name once.
3. How many members did each person invite?
4. Which book was borrowed most often?

Answers:
1. SELECT b.title FROM books b LEFT JOIN loans l ON l.book_id = b.id WHERE l.id IS NULL;  (Old Maps)
2. SELECT DISTINCT m.name FROM members m JOIN loans l ON l.member_id = m.id JOIN books b ON b.id = l.book_id WHERE b.author = 'Mira Sen';  (Asha, Ravi)
3. SELECT i.name, COUNT(*) FROM members m JOIN members i ON m.invited_by = i.id GROUP BY i.id, i.name;  (Asha 2, Ravi 1)
4. SELECT b.title, COUNT(*) FROM books b JOIN loans l ON l.book_id = b.id GROUP BY b.id, b.title ORDER BY COUNT(*) DESC LIMIT 1;  (Salt and Sky, 2)`,
      },
    ],
    mistakes: [
      'Forgetting the ON, or connecting the wrong columns.',
      'Using COUNT(*) with a LEFT JOIN: the empty chair counts as one.',
      'Putting a condition on the right table into WHERE after a LEFT JOIN.',
      'Not writing the table name when both tables have the column.',
    ],
    watch: [['Lesson 04 - Joins', 'DBMS & SQL 04 · about 5 minutes', 'DBMS and SQL']],
    challenges: [],
  },
  {
    slug: 'sql-subqueries',
    track: 'sql',
    order: 5,
    level: 'Intermediate',
    title: 'Subqueries: IN, EXISTS and WITH',
    goal: 'Put one question inside another, choose between =, IN and EXISTS, understand correlated subqueries, and make long queries readable with WITH.',
    blocks: [
      {
        type: 'analogy',
        title: 'Five pictures for subqueries',
        text: `1. The doll = a question inside a question. The small one sits in brackets and is answered first.
2. The list = IN. The small question brings many values. Is my value on the list?
3. The walker = a correlated subquery. The small question is asked again for each row.
4. The doorbell = EXISTS. Is anybody there? Only yes or no.
5. The sticky note = WITH. Write the small answer on a note, give it a name, and use it below.

Say them in order: doll, list, walker, doorbell, note.`,
      },
      {
        type: 'code',
        title: 'What is new in our library (the other tables are from lesson 4)',
        text: `INSERT INTO books VALUES (109, 'City of Rain', 'Omar Ali', 2024);`,
      },
      {
        type: 'code',
        title: 'The doll: exactly one value',
        text: `SELECT * FROM loans
WHERE days = (SELECT MAX(days) FROM loans);   -- loan 4, 16 days

-- The second newest book. Two books are from 2024 now, so this is wrong:
SELECT title, year FROM books
ORDER BY year DESC, title LIMIT 1 OFFSET 1;   -- The Last Page, 2024

-- A doll in a doll is right, even when books share a year:
SELECT title, year FROM books WHERE year =
  (SELECT MAX(year) FROM books WHERE year <
    (SELECT MAX(year) FROM books));           -- Salt and Sky, 2023`,
      },
      {
        type: 'code',
        title: 'The list and the doorbell: IN and EXISTS',
        text: `SELECT title FROM books
WHERE id IN (SELECT book_id FROM loans);      -- 7 books

SELECT title FROM books
WHERE id NOT IN (SELECT book_id FROM loans);  -- Old Maps, City of Rain

SELECT name FROM members m
WHERE EXISTS (SELECT 1 FROM loans l WHERE l.member_id = m.id);      -- Asha, Ravi, Tara

SELECT name FROM members m
WHERE NOT EXISTS (SELECT 1 FROM loans l WHERE l.member_id = m.id);  -- Noor`,
      },
      {
        type: 'code',
        title: 'The walker: a correlated subquery',
        text: `-- The longest loan of each member
SELECT * FROM loans l
WHERE days = (SELECT MAX(days) FROM loans x WHERE x.member_id = l.member_id)
ORDER BY id;
-- loan 4 (Tara, 16), loan 6 (Ravi, 9), loan 8 (Asha, 14)`,
      },
      {
        type: 'code',
        title: 'The sticky note: WITH (a CTE)',
        text: `-- Who has more loans than the average member with loans?
WITH totals AS (
  SELECT member_id, COUNT(*) AS total
  FROM loans GROUP BY member_id
)
SELECT m.name, t.total
FROM totals t JOIN members m ON m.id = t.member_id
WHERE t.total > (SELECT AVG(total) FROM totals);   -- average 2.67: Asha 4, Ravi 3`,
      },
      {
        type: 'code',
        title: 'The famous trap: NOT IN with NULL',
        text: `-- Who invited nobody? The answer is empty, because the list has a NULL:
SELECT name FROM members
WHERE id NOT IN (SELECT invited_by FROM members);   -- 0 rows

-- Two ways that work: Tara and Noor
SELECT name FROM members m
WHERE NOT EXISTS (SELECT 1 FROM members x WHERE x.invited_by = m.id);

SELECT name FROM members
WHERE id NOT IN (SELECT invited_by FROM members WHERE invited_by IS NOT NULL);`,
      },
      {
        type: 'recipe',
        title: 'Interview corner',
        text: `Q: How do you find the second highest value?
A: The biggest value below the biggest value: SELECT MAX(year) FROM books WHERE year < (SELECT MAX(year) FROM books). With DENSE_RANK you can do it for any place (lesson 6).

Q: Why is NOT IN dangerous?
A: One NULL on the list makes the whole answer empty. Use NOT EXISTS.

Q: What is a correlated subquery?
A: The inner query uses a value from the outer row, so it is asked again for each row. It can be slow on big tables. A JOIN or a window function is often faster.

Q: Subquery or JOIN?
A: JOIN when you need columns from both tables. EXISTS when you need only yes or no, because it never doubles rows. Many databases turn both into the same plan.

Q: What is a CTE?
A: A common table expression: a named result, written with WITH, that lives only for this one query.`,
      },
      {
        type: 'recipe',
        title: 'Your turn (answers below)',
        text: `1. Which book is the oldest? Use a subquery.
2. Which members borrowed book 103? Use IN.
3. Which books are newer than the average year?
4. Which book has the most loans? Use WITH.

Answers:
1. SELECT title FROM books WHERE year = (SELECT MIN(year) FROM books);  (Old Maps)
2. SELECT name FROM members WHERE id IN (SELECT member_id FROM loans WHERE book_id = 103);  (Asha, Ravi)
3. SELECT title FROM books WHERE year > (SELECT AVG(year) FROM books);  (6 books, the average is about 2018)
4. WITH per_book AS (SELECT book_id, COUNT(*) AS total FROM loans GROUP BY book_id) SELECT b.title, p.total FROM per_book p JOIN books b ON b.id = p.book_id WHERE p.total = (SELECT MAX(total) FROM per_book);  (Salt and Sky, 2)`,
      },
    ],
    mistakes: [
      'Using = when the small question can bring back more than one row.',
      'NOT IN with a list that can have a NULL.',
      'A JOIN only to check yes or no, and then DISTINCT to repair the doubled rows.',
      'Many dolls inside each other. Use WITH and good names.',
    ],
    watch: [['Lesson 05 - Subqueries', 'DBMS & SQL 05 · about 6 minutes', 'DBMS and SQL']],
    challenges: [],
  },
  {
    slug: 'sql-window-functions',
    track: 'sql',
    order: 6,
    level: 'Intermediate',
    title: 'Window functions: OVER, PARTITION BY and RANK',
    goal: 'Look at other rows without losing your own: rank rows, find the best row of each group, make running totals, and compare a row with its neighbour.',
    blocks: [
      {
        type: 'analogy',
        title: 'Five pictures for window functions',
        text: `1. The window = OVER. Each row looks at the other rows, and every row stays.
2. The rooms = PARTITION BY. Each row sees only the rows of its own room.
3. The podium = ROW_NUMBER, RANK, DENSE_RANK. Who is first, second, third?
4. The snowball = SUM with ORDER BY in the window. A running total grows with every row.
5. The neighbour = LAG and LEAD. Look at the row before you or after you.

Say them in order: window, rooms, podium, snowball, neighbour.`,
      },
      {
        type: 'code',
        title: 'The window and the rooms (the tables are from lessons 2 to 5)',
        text: `-- GROUP BY: 3 rows. The single loans are gone.
SELECT member_id, MAX(days) FROM loans GROUP BY member_id;

-- OVER (): 8 rows, and each one says 16.
SELECT id, days, MAX(days) OVER () AS longest FROM loans;

-- PARTITION BY: still 8 rows, 14 for Asha, 9 for Ravi, 16 for Tara.
SELECT id, member_id, days,
  MAX(days) OVER (PARTITION BY member_id) AS longest
FROM loans;`,
      },
      {
        type: 'code',
        title: 'The podium: three ways to count places',
        text: `SELECT title, year,
  ROW_NUMBER() OVER (ORDER BY year DESC, title) AS row_no,
  RANK()       OVER (ORDER BY year DESC) AS rank_no,
  DENSE_RANK() OVER (ORDER BY year DESC) AS dense_no
FROM books ORDER BY row_no LIMIT 5;
-- City of Rain   2024   1  1  1
-- The Last Page  2024   2  1  1
-- Salt and Sky   2023   3  3  2
-- Night Train    2021   4  4  3
-- The Long Road  2021   5  4  3`,
      },
      {
        type: 'code',
        title: 'The best row of each group (a classic interview task)',
        text: `-- The newest book of each author
WITH places AS (
  SELECT title, author,
    RANK() OVER (PARTITION BY author ORDER BY year DESC) AS place
  FROM books
)
SELECT title, author FROM places WHERE place = 1;
-- The Last Page, Salt and Sky, City of Rain, Old Maps (its author is NULL)

-- The second newest year, also when books share a year
WITH places AS (
  SELECT title, year, DENSE_RANK() OVER (ORDER BY year DESC) AS place
  FROM books
)
SELECT title, year FROM places WHERE place = 2;   -- Salt and Sky, 2023`,
      },
      {
        type: 'code',
        title: 'The snowball: a running total',
        text: `SELECT id, days, SUM(days) OVER (ORDER BY id) AS total
FROM loans WHERE days IS NOT NULL;
-- 7, 17, 33, 39, 48, 56, 70

-- Trap: loans 3 and 4 have the same due date, so both get 33 at once.
SELECT id, due, days, SUM(days) OVER (ORDER BY due) AS total
FROM loans WHERE days IS NOT NULL;

-- Better: add a column that is different in every row.
SELECT id, due, days, SUM(days) OVER (ORDER BY due, id) AS total
FROM loans WHERE days IS NOT NULL;

-- The average of this loan and the two before it
SELECT id, days,
  ROUND(AVG(days) OVER (ORDER BY id ROWS BETWEEN 2 PRECEDING AND CURRENT ROW), 1) AS avg3
FROM loans WHERE days IS NOT NULL;`,
      },
      {
        type: 'code',
        title: 'The neighbour: LAG and LEAD',
        text: `SELECT id, days,
  LAG(days)  OVER (ORDER BY id) AS prev,
  LEAD(days) OVER (ORDER BY id) AS next,
  days - LAG(days) OVER (ORDER BY id) AS change
FROM loans WHERE member_id = 2;
-- loan 2:  7, NULL, 9, NULL
-- loan 6:  9, 7, 8, 2
-- loan 7:  8, 9, NULL, -1`,
      },
      {
        type: 'recipe',
        title: 'Interview corner',
        text: `Q: What is the difference between ROW_NUMBER, RANK and DENSE_RANK?
A: They differ when rows are equal. ROW_NUMBER gives 1, 2, 3 (every row its own number). RANK gives 1, 1, 3 (a gap). DENSE_RANK gives 1, 1, 2 (no gap).

Q: GROUP BY or a window function?
A: GROUP BY makes one row from each group. A window function keeps every row and adds a column.

Q: Why can I not use RANK() in WHERE?
A: WHERE works before the window functions. Put the ranking in a CTE or a subquery, and filter outside.

Q: How do you find the top 3 of each group?
A: Rank inside each group with PARTITION BY, then keep place <= 3. Use ROW_NUMBER for exactly 3 rows, or RANK if equal rows should all come.

Q: What does ORDER BY inside OVER do to SUM?
A: It makes a running total: from the first row to the current row. Rows with an equal ORDER BY value are added together.`,
      },
      {
        type: 'recipe',
        title: 'Your turn (answers below)',
        text: `1. Number all books from the oldest to the newest.
2. Show each book, and next to it, how many books its author has.
3. What is the shortest loan of each member?
4. How many years are between each book and the book before it?

Answers:
1. SELECT title, year, ROW_NUMBER() OVER (ORDER BY year, title) AS number FROM books;  (Old Maps is 1)
2. SELECT title, author, COUNT(*) OVER (PARTITION BY author) AS by_author FROM books;  (Mira Sen and Omar Ali 3, Lee Park 2, NULL 1)
3. WITH p AS (SELECT id, member_id, days, RANK() OVER (PARTITION BY member_id ORDER BY days) AS place FROM loans WHERE days IS NOT NULL) SELECT id, member_id, days FROM p WHERE place = 1;  (loans 2, 4 and 5)
4. SELECT title, year, year - LAG(year) OVER (ORDER BY year, title) AS gap FROM books;  (the biggest gap is 17 years)`,
      },
    ],
    mistakes: [
      'A window function in WHERE. Use a CTE, and filter outside.',
      'ROW_NUMBER when rows can be equal, without a second column in ORDER BY: the order can change from run to run.',
      'RANK for "the second highest value": after a tie for place one, there is no place two. Use DENSE_RANK.',
      'Forgetting PARTITION BY: then there is only one podium for all groups.',
    ],
    watch: [['Lesson 06 - Window functions', 'DBMS & SQL 06 · about 6 minutes', 'DBMS and SQL']],
    challenges: [],
  },
  {
    slug: 'sql-keys-and-er-design',
    track: 'sql',
    order: 7,
    level: 'Intermediate',
    title: 'Keys and ER design: plan before you build',
    goal: 'Draw an ER diagram, choose good keys, turn one to many and many to many into tables, and let foreign keys protect your data.',
    blocks: [
      {
        type: 'analogy',
        title: 'Five pictures for a good plan',
        text: `1. The blueprint = the ER diagram. Draw the things (entities) and the lines between them (relationships) before you build.
2. The key ring = candidate keys. Each one finds exactly one row. You choose one: the primary key.
3. The crow's foot = one to many. The three toes mean many, and the foreign key goes to the side with the toes.
4. The bridge = many to many. A small table between two tables, with a composite key.
5. The guard = the foreign key rule. No row may point to something that does not exist.

Say them in order: blueprint, key ring, crow's foot, bridge, guard.`,
      },
      {
        type: 'recipe',
        title: 'Three rules: from the drawing to the tables',
        text: `1. Every thing (entity) becomes a table with a primary key.
2. One to many: put a foreign key on the many side. One member has many loans, so loans gets member_id.
3. Many to many: build a bridge table. Its key is both foreign keys together. Books and authors get book_authors.

And one to one? Put a foreign key with UNIQUE on one of the two sides. Example: a member and a library card.`,
      },
      {
        type: 'code',
        title: 'The new library (use an empty database)',
        text: `CREATE TABLE members (
  id    INT PRIMARY KEY,
  name  TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE          -- an alternate key
);
CREATE TABLE authors (id INT PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE books   (id INT PRIMARY KEY, title TEXT NOT NULL, year INT);

CREATE TABLE book_authors (           -- the bridge
  book_id   INT REFERENCES books(id) ON DELETE CASCADE,
  author_id INT REFERENCES authors(id),
  PRIMARY KEY (book_id, author_id)    -- a composite key
);
CREATE TABLE loans (                  -- the side with the toes
  id        INT PRIMARY KEY,
  book_id   INT NOT NULL REFERENCES books(id),
  member_id INT REFERENCES members(id),
  days      INT
);

INSERT INTO members VALUES (1,'Asha','asha@mail.test'), (2,'Ravi','ravi@mail.test'),
  (3,'Tara','tara@mail.test'), (4,'Noor','noor@mail.test'), (5,'Ravi','ravi.k@mail.test');
INSERT INTO authors VALUES (1,'Mira Sen'), (2,'Omar Ali'), (3,'Lee Park');
INSERT INTO books VALUES (101,'The Blue Door',2019), (105,'The Long Road',2021),
  (108,'The Last Page',2024), (110,'River Songs',2025);
INSERT INTO book_authors VALUES (101,1), (105,3), (108,3), (110,1), (110,3);
INSERT INTO loans VALUES (3,101,1,10), (4,105,3,16), (6,108,2,9);`,
      },
      {
        type: 'code',
        title: 'Walk over the bridge',
        text: `-- Who wrote River Songs?
SELECT a.name FROM book_authors ba
JOIN authors a ON ba.author_id = a.id
WHERE ba.book_id = 110;               -- Mira Sen, Lee Park

-- All books by Lee Park
SELECT b.title FROM book_authors ba
JOIN books b   ON ba.book_id = b.id
JOIN authors a ON ba.author_id = a.id
WHERE a.name = 'Lee Park'
ORDER BY b.id;                        -- The Long Road, The Last Page, River Songs`,
      },
      {
        type: 'code',
        title: 'Ask the guard (each of these is an error)',
        text: `-- The email is already used
INSERT INTO members VALUES (6, 'Ravi', 'ravi@mail.test');

-- The same step on the bridge twice
INSERT INTO book_authors VALUES (110, 1);

-- There is no member 99
INSERT INTO loans VALUES (9, 101, 99, NULL);

-- Member 1 still has a loan
DELETE FROM members WHERE id = 1;`,
      },
      {
        type: 'recipe',
        title: 'What happens when the parent row is deleted?',
        text: `NO ACTION or RESTRICT: the delete is an error (NO ACTION is the default).
ON DELETE CASCADE: the child rows are deleted, too. Good for the rows of a bridge, dangerous for money or history.
ON DELETE SET NULL: the child rows stay, but the foreign key becomes NULL.`,
      },
      {
        type: 'recipe',
        title: 'Interview corner',
        text: `Q: What is the difference between super key, candidate key, primary key and alternate key?
A: A super key is any set of columns that finds one row, also with columns too many, like (id, name). A candidate key is a super key without extra columns. You choose one candidate key as the primary key. The others are alternate keys.

Q: Primary key or unique key?
A: Only one primary key per table, and never NULL. There can be many unique keys, and they can allow NULL.

Q: Why is a simple number often better than an email as a key?
A: An email can change, and then all foreign keys must change, too. A number without a meaning (a surrogate key) never has to change. Keep the email UNIQUE.

Q: How do you store many to many?
A: With a bridge table (junction table) that has two foreign keys. Together they are the primary key.

Q: What is referential integrity?
A: Every foreign key points to a row that exists, or it is NULL.

Q: What is a weak entity?
A: A thing that cannot be found without its parent, like line 2 of an order. Its key contains the key of the parent.`,
      },
      {
        type: 'recipe',
        title: 'Your turn (answers below)',
        text: `Draw it first, then write the tables.
1. A shop has customers and orders. Where does the foreign key go?
2. One order has many products, and one product is in many orders. What do you need?
3. Where do you write how many pieces of a product are in an order?
4. How many authors does each book have? Write the query for the new library.

Answers:
1. In orders: customer_id. One customer has many orders.
2. A bridge: order_items (order_id, product_id), and both together are the key.
3. In the bridge: order_items.quantity. It belongs to the pair, not to the order or the product alone.
4. SELECT b.title, COUNT(*) AS authors FROM books b JOIN book_authors ba ON ba.book_id = b.id GROUP BY b.id, b.title ORDER BY b.id;  (River Songs 2, the others 1)`,
      },
    ],
    mistakes: [
      'Two values in one cell, like "Mira Sen, Lee Park". You cannot search or join them well.',
      'Columns author_1, author_2, author_3. The next book has four authors.',
      'The foreign key on the "one" side. It goes to the many side.',
      'A bridge table without a primary key: the same pair can come twice.',
      'CASCADE everywhere. One wrong delete can take a lot of data with it.',
    ],
    watch: [['Lesson 07 - Keys and ER design', 'DBMS & SQL 07 · about 6 minutes', 'DBMS and SQL']],
    challenges: [],
  },
  {
    slug: 'sql-normal-forms',
    track: 'sql',
    order: 8,
    level: 'Intermediate',
    title: 'Normal forms: clean a messy table',
    goal: 'See the three troubles of a messy table, clean it to 1NF, 2NF and 3NF step by step, and know when a copy on purpose is right.',
    blocks: [
      {
        type: 'analogy',
        title: 'Five pictures for a clean table',
        text: `1. The junk drawer = one table for everything. Three troubles: update, insert, delete.
2. The egg box = first normal form (1NF). One value in each cell.
3. The half key = second normal form (2NF). No column depends on only a part of the key.
4. The whisper = third normal form (3NF). No column depends on a column that is not a key.
5. The copy machine = denormalisation. A copy on purpose, to read faster.

One sentence for the forms: every column depends on the key, the whole key, and nothing but the key.`,
      },
      {
        type: 'code',
        title: 'The old notebook (use an empty database)',
        text: `CREATE TABLE notebook (
  visit INT, book_id INT, visit_date DATE, title TEXT,
  member TEXT, email TEXT, days INT,
  PRIMARY KEY (visit, book_id)      -- already 1NF: one value in each cell
);
INSERT INTO notebook VALUES
  (1,101,'2027-01-04','The Blue Door','Asha','asha@mail.test',10),
  (1,102,'2027-01-04','Night Train','Asha','asha@mail.test',7),
  (2,103,'2027-01-05','Salt and Sky','Ravi','ravi@mail.test',9),
  (3,101,'2027-01-18','The Blue Door','Tara','tara@mail.test',6),
  (4,105,'2027-01-20','The Long Road','Asha','asha@mail.test',14);`,
      },
      {
        type: 'code',
        title: 'The three troubles',
        text: `-- Update: Asha has two emails now
UPDATE notebook SET email = 'asha@new.test' WHERE visit = 1;
SELECT DISTINCT member, email FROM notebook WHERE member = 'Asha';

-- Insert: no visit, so no place for Noor (this is an error)
INSERT INTO notebook (member, email) VALUES ('Noor', 'noor@mail.test');

-- Delete: Ravi and Salt and Sky are both gone
DELETE FROM notebook WHERE visit = 2;
SELECT COUNT(*) FROM notebook WHERE member = 'Ravi' OR title = 'Salt and Sky';

-- Start again with clean data before the next block
TRUNCATE notebook;
INSERT INTO notebook VALUES
  (1,101,'2027-01-04','The Blue Door','Asha','asha@mail.test',10),
  (1,102,'2027-01-04','Night Train','Asha','asha@mail.test',7),
  (2,103,'2027-01-05','Salt and Sky','Ravi','ravi@mail.test',9),
  (3,101,'2027-01-18','The Blue Door','Tara','tara@mail.test',6),
  (4,105,'2027-01-20','The Long Road','Asha','asha@mail.test',14);`,
      },
      {
        type: 'code',
        title: '2NF and 3NF: four clean tables',
        text: `-- 2NF: title needs only book_id. date, member and email need only visit.
CREATE TABLE books (book_id INT PRIMARY KEY, title TEXT NOT NULL);
INSERT INTO books SELECT DISTINCT book_id, title FROM notebook;

-- 3NF: email depends on the member, not on the visit
CREATE TABLE members (member_id INT PRIMARY KEY, member TEXT NOT NULL, email TEXT UNIQUE);
INSERT INTO members VALUES (1,'Asha','asha@mail.test'),
  (2,'Ravi','ravi@mail.test'), (3,'Tara','tara@mail.test');

CREATE TABLE visits (visit INT PRIMARY KEY, visit_date DATE, member_id INT NOT NULL REFERENCES members);
INSERT INTO visits SELECT DISTINCT n.visit, n.visit_date, m.member_id
FROM notebook n JOIN members m ON m.email = n.email;

CREATE TABLE items (
  visit INT REFERENCES visits, book_id INT REFERENCES books, days INT,
  PRIMARY KEY (visit, book_id)
);
INSERT INTO items SELECT visit, book_id, days FROM notebook;

INSERT INTO members VALUES (4, 'Noor', 'noor@mail.test');   -- now it works

-- Nothing is lost: the join brings the notebook back, 5 rows
SELECT visit, book_id, visit_date, title, member, email, days
FROM items
JOIN visits USING (visit)
JOIN books USING (book_id)
JOIN members USING (member_id)
ORDER BY visit, book_id;`,
      },
      {
        type: 'code',
        title: 'A copy on purpose',
        text: `ALTER TABLE books ADD times_borrowed INT NOT NULL DEFAULT 0;
UPDATE books b SET times_borrowed =
  (SELECT COUNT(*) FROM items i WHERE i.book_id = b.book_id);

-- Every new loan changes the copy in the same transaction
BEGIN;
INSERT INTO items VALUES (4, 103, NULL);
UPDATE books SET times_borrowed = times_borrowed + 1 WHERE book_id = 103;
COMMIT;

SELECT title, times_borrowed FROM books ORDER BY book_id;`,
      },
      {
        type: 'recipe',
        title: 'Interview corner',
        text: `Q: Why do we normalise?
A: To keep each fact in one place. Then there are no update, insert or delete troubles.

Q: What is a functional dependency?
A: "A decides B": if two rows have the same A, they must have the same B. book_id decides title.

Q: Explain 1NF, 2NF and 3NF.
A: 1NF: one value in each cell. 2NF: 1NF, and no non-key column depends on only part of a composite key. 3NF: 2NF, and no non-key column depends on another non-key column.

Q: What is BCNF?
A: A stricter 3NF: whenever a column (or set of columns) decides another column, it must be a super key, that is, it must be able to find one row.

Q: When would you denormalise?
A: When reading is much more frequent than writing, and you have measured that the join or the count is too slow. Then you must keep the copy correct, with a transaction or a trigger. Saving the price on an order is not a copy: it is history.`,
      },
      {
        type: 'recipe',
        title: 'Your turn (answers below)',
        text: `1. order_lines (order_id, product_id, product_name, quantity), key (order_id, product_id). Which form is broken?
2. employees (emp_id, name, dept_id, dept_name), key emp_id. Which form is broken?
3. students (id, name, phones) where phones holds "111, 222". Which form is broken?
4. For each of the three, which tables do you make?

Answers:
1. 2NF: product_name depends only on product_id.
2. 3NF: dept_name depends on dept_id, which is not a key.
3. 1NF: two values in one cell.
4. products (product_id, product_name) and order_lines (order_id, product_id, quantity). departments (dept_id, dept_name) and employees (emp_id, name, dept_id). students (id, name) and phones (student_id, phone).`,
      },
    ],
    mistakes: [
      'A list in one cell, like "101, 102". You cannot search, count or join it well.',
      'The name of a thing stored again in every row that uses it.',
      'Copies before you measured anything. Every copy can become wrong.',
      'Thinking that the price on an old order is a copy. It is a fact of that day.',
    ],
    watch: [['Lesson 08 - Normal forms', 'DBMS & SQL 08 · about 6 minutes', 'DBMS and SQL']],
    challenges: [],
  },
];
