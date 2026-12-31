/** "DB Choice" (The Garage): a section inside the DBMS and SQL track. Which database for which job in a big project that has to scale.
 *  Its orders start at 101, so the SQL lessons 8 to 12 can still come before it. Videos live in Google Drive > DBMS and SQL. */
export const dbChoiceSteps = [
  {
    slug: 'db-choice-which-database-for-which-job',
    track: 'sql',
    order: 101,
    level: 'Basic',
    title: 'DB Choice: Which Database for Which Job',
    goal: 'Name the five common kinds of databases, give one best job and one weak side for each, and choose a database with five questions.',
    blocks: [
      {
        type: 'analogy',
        title: 'Think of it like this: a garage',
        text: `The whole section is one story: a garage, and one project, an app that brings food to your door.
A database is a vehicle. Never ask "Which one is the best?" Ask "What is the job?"
1. The truck = relational (PostgreSQL, MySQL). Safe and strong. Orders and payments.
2. The motorbike = key-value (Redis, DynamoDB). Small and fast. The shopping cart.
3. The camper van = document (MongoDB, Firestore). Everything inside, in one piece. The menu.
4. The freight train = wide-column (Cassandra, ScyllaDB). Never stops. The places of the riders.
5. The helicopter = search engine (Elasticsearch, OpenSearch). Finds it. The search box.

Say them in order: truck, motorbike, camper van, train, helicopter.`,
      },
      {
        type: 'recipe',
        title: 'The whole garage: job, power, weak side',
        text: `Relational. Power: transactions, joins, new questions at any time. Weak side: usually one server takes all the writes, and splitting them (sharding) is hard.
Key-value. Power: one key, one very fast answer. Weak side: you can only ask by key. In-memory ones like Redis are limited by memory and can lose the last changes in a crash.
Document. Power: one read brings the whole thing, and every document can look different. Weak side: many connections between documents.
Wide-column. Power: huge numbers of writes, and you add servers to get more. Weak side: you must know your questions before you make the tables.
Search engine. Power: finds words, also with typing mistakes, and sorts by the best match. Weak side: it is a copy of your data, by default about one second late.

There are more, and they get their own lessons:
Graph (Neo4j): friends of friends, routes, fraud.
Vector (pgvector, Qdrant): find things with a similar meaning.
Analytics (ClickHouse, BigQuery): big reports over billions of rows.
Time series (TimescaleDB, InfluxDB): sensor values, prices, server numbers.`,
      },
      {
        type: 'recipe',
        title: 'Five questions before you take a key',
        text: `1. What does the data look like? Tables with connections, one document, or just one value?
2. How do I ask for it? By key, by words, or in many ways that I do not know yet?
3. How much, and how fast? 10 writes per second, or 100,000? How big is it after one year?
4. May it be wrong for one second? A like: yes. Money: never.
5. Who takes care of it? Backups, updates, and repairs at 3 a.m. for every new database.

In an interview, ask these questions out loud before you name a database.`,
      },
      {
        type: 'recipe',
        title: 'The golden rule: start with the truck',
        text: `Start with one relational database. Add another one only for a job that it cannot do well enough.

Is one enough? A small test: PostgreSQL 16 on a normal laptop (Apple M2), 8 connections. One order, two dishes, and one payment in one transaction, really written to the disk. Three runs: 626, 1,010 and 1,557 orders per second. An app with 500 orders a day needs about one second of that.

A famous example: OpenAI wrote in January 2026 that ChatGPT had 800 million users, with one PostgreSQL primary for the writes and nearly 50 read replicas. The write-heavy work that is easy to split moved to a sharded database (Azure Cosmos DB). So: truck first, other vehicles when you need them.
Source: openai.com/index/scaling-postgresql`,
      },
      {
        type: 'code',
        title: 'Truck: order and payment together, or not at all',
        text: `CREATE TABLE customers (id INT PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE dishes (id INT PRIMARY KEY, name TEXT NOT NULL, price NUMERIC(8,2) NOT NULL);
CREATE TABLE orders (
  id INT PRIMARY KEY,
  customer_id INT NOT NULL REFERENCES customers(id),
  created_at TIMESTAMP NOT NULL
);
CREATE TABLE order_items (
  order_id INT REFERENCES orders(id),
  dish_id  INT REFERENCES dishes(id),
  quantity INT NOT NULL,
  PRIMARY KEY (order_id, dish_id)
);
CREATE TABLE payments (order_id INT PRIMARY KEY REFERENCES orders(id), amount NUMERIC(8,2) NOT NULL);
INSERT INTO customers VALUES (7, 'Asha'), (8, 'Ravi');
INSERT INTO dishes VALUES (1, 'Cheese Pizza', 11.00), (2, 'Cola', 3.00);

BEGIN;
INSERT INTO orders      VALUES (51, 7, '2027-01-05 19:30');
INSERT INTO order_items VALUES (51, 1, 2), (51, 2, 1);
INSERT INTO payments    VALUES (51, 25.00);
COMMIT;

-- A new question, later: which dish sells best on Tuesday?
SELECT d.name, SUM(i.quantity) AS sold
FROM orders o
JOIN order_items i ON i.order_id = o.id
JOIN dishes d ON d.id = i.dish_id
WHERE EXTRACT(ISODOW FROM o.created_at) = 2   -- 2 = Tuesday
GROUP BY d.name
ORDER BY sold DESC LIMIT 1;                   -- Cheese Pizza, 2`,
      },
      {
        type: 'code',
        title: 'Motorbike and camper van',
        text: `# Redis: the cart of customer 7, forgotten after one day (86,400 seconds)
SET cart:7 '{"pizza":2,"cola":1}' EX 86400
GET cart:7

// MongoDB: one document is the whole menu, and every dish can look different
db.menus.insertOne({
  _id: 'blue-door-cafe',
  dishes: [
    { name: 'Cheese Pizza', sizes: ['S', 'M', 'L'], toppings: ['olives'] },
    { name: 'Coffee', milk: true, sugar: 2 }
  ]
});
db.menus.findOne({ _id: 'blue-door-cafe' });`,
      },
      {
        type: 'code',
        title: 'Train and helicopter',
        text: `-- Cassandra (CQL): the table is built for one question: "places of one rider on one day"
CREATE TABLE rider_places (
  rider_id int,
  day      date,
  sent_at  timestamp,
  lat      double,
  lon      double,
  PRIMARY KEY ((rider_id, day), sent_at)
);
SELECT sent_at, lat, lon FROM rider_places WHERE rider_id = 7 AND day = '2027-01-05';

# Elasticsearch: finds "Cheese Pizza" for a customer who types "chese piza"
GET /dishes/_search
{
  "query": { "match": { "name": { "query": "chese piza", "fuzziness": "AUTO" } } }
}`,
      },
      {
        type: 'recipe',
        title: 'Interview corner',
        text: `Q: SQL or NoSQL, which one is better?
A: No one is better. First I look at the data, the questions, and the size. For orders and money I start with a relational database, because I need transactions and joins.

Q: Can one project use more than one database?
A: Yes, this is called polyglot persistence. For each fact, one database is the truth (the source of truth), and the others have a copy. Every new database means more work: backups, updates, and keeping the copies the same.

Q: Why not put the payments in Redis? It is faster.
A: Redis keeps its data in memory. With the usual settings, a crash can lose the last changes. Payments need a database that writes every transaction safely to the disk.

Q: Is NoSQL always better for big projects?
A: No. A relational database with good indexes, a cache, and read replicas can go very far. NoSQL helps when one server cannot take the writes, or when the data does not fit well into tables.

Q: Why is a search engine not the main database?
A: It is made to find, not to be the truth. It gets a copy, and a new dish is searchable after about one second (the default refresh). If the index breaks, you build it again from the main database.`,
      },
      {
        type: 'recipe',
        title: 'Your turn (answers below)',
        text: `Which vehicle do you take, and why?
1. Login sessions that end after 30 minutes.
2. Seats in a cinema: nobody may buy the same seat twice.
3. Ten million sensors, each sends one value every ten seconds.
4. Products in a shop: a shirt has sizes, a laptop has memory, a book has pages.
5. Users search in one million articles and make typing mistakes.
6. A first version of your own app, for 100 users.

Answers:
1. Motorbike: one key per session, and it can delete the key by itself after 30 minutes.
2. Truck: transactions and a unique key on (show, seat).
3. Train: one million writes per second, and the question is always "values of one sensor".
4. Camper van, because every product looks different. A truck with a JSON column works, too.
5. Helicopter, with the truck as the truth.
6. Truck. One is enough.`,
      },
    ],
    mistakes: [
      'Asking "Which database is the best?" instead of "What is the job?"',
      'Five databases on the first day. Each one needs backups, updates, and somebody who repairs it.',
      'The only copy of a payment in a cache.',
      'Cassandra without knowing your questions first. A new question often needs a new table.',
      'A search engine as the only home of your data.',
      'Choosing NoSQL "because we will be big one day". Look at your real numbers first.',
    ],
    watch: [['DB Choice 01 - Which Database for Which Job', 'DB Choice 01 · about 8 minutes', 'DBMS and SQL']],
    challenges: [],
  },
  {
    slug: 'db-choice-open-the-truck',
    track: 'sql',
    order: 102,
    level: 'Basic',
    title: 'DB Choice: Open the Truck (PostgreSQL or MySQL)',
    goal: 'Explain what makes a relational database safe, choose between PostgreSQL and MySQL, and calculate if one server is enough for your project.',
    blocks: [
      {
        type: 'analogy',
        title: 'Think of it like this: five things in the truck',
        text: `The truck is the relational database. Look inside:
1. The seat belt = a transaction. The order, the dishes, and the payment are saved together, or not at all.
2. The checklist = types, keys, and constraints. Bad data does not get into the truck.
3. The toolbox = extra tools for small jobs of the other vehicles: documents, word search, maps, vectors.
4. The twins = PostgreSQL and MySQL. Both are free, both are safe, both carry giants.
5. The gauge = orders per second. It shows when one truck is full.

Say them in order: seat belt, checklist, toolbox, twins, gauge.`,
      },
      {
        type: 'recipe',
        title: 'The seat belt has a name: ACID',
        text: `A = Atomicity: all or nothing.
C = Consistency: the rules (keys, constraints) are true before and after.
I = Isolation: two customers at the same time do not mix.
D = Durability: saved means saved, even after a crash.

A crash test: PostgreSQL 16 on a laptop, 8 connections, and every transaction saves one order, two dishes, and one payment. After a few seconds the database was killed with kill -9. After the restart: 7,835 orders, 0 without a payment, 0 with a missing dish.
This test shows the A. For a power cut, the D also needs a disk that really writes when the database asks for it.`,
      },
      {
        type: 'code',
        title: 'The checklist says stop (PostgreSQL)',
        text: `CREATE TABLE customers (id INT PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE dishes (id INT PRIMARY KEY, name TEXT NOT NULL, price NUMERIC(8,2) NOT NULL CHECK (price > 0));
CREATE TABLE orders (id INT PRIMARY KEY, customer_id INT NOT NULL REFERENCES customers(id));
CREATE TABLE order_items (
  order_id INT REFERENCES orders(id),
  dish_id  INT REFERENCES dishes(id),
  quantity INT NOT NULL CHECK (quantity > 0),
  PRIMARY KEY (order_id, dish_id)
);
CREATE TABLE payments (order_id INT PRIMARY KEY REFERENCES orders(id), amount NUMERIC(8,2) NOT NULL CHECK (amount > 0));
INSERT INTO customers VALUES (7, 'Asha'), (8, 'Ravi');
INSERT INTO dishes VALUES (1, 'Cheese Pizza', 11.00), (2, 'Pizza Margherita', 10.00), (3, 'Cheese Toast', 5.00), (4, 'Tomato Soup', 6.00), (5, 'Cola', 3.00);
INSERT INTO orders VALUES (51, 7);
INSERT INTO payments VALUES (51, 25.00);

INSERT INTO orders VALUES (52, 99);          -- ERROR: violates foreign key constraint (no customer 99)
INSERT INTO order_items VALUES (51, 1, -2);  -- ERROR: violates check constraint
INSERT INTO payments VALUES (51, 25.00);     -- ERROR: duplicate key value (order 51 is already paid)

-- The seat belt: the last line is wrong, so nothing is saved
BEGIN;
INSERT INTO orders      VALUES (53, 8);
INSERT INTO order_items VALUES (53, 1, 1);
INSERT INTO payments    VALUES (53, -11.00); -- ERROR: violates check constraint
COMMIT;                                      -- answers ROLLBACK
SELECT count(*) FROM orders WHERE id = 53;   -- 0`,
      },
      {
        type: 'code',
        title: 'The toolbox: documents and word search (PostgreSQL)',
        text: `-- A document inside a table: every dish can have different details
ALTER TABLE dishes ADD COLUMN extra JSONB;
UPDATE dishes SET extra = '{"sizes": ["S", "M", "L"], "toppings": ["olives"]}' WHERE id = 1;
UPDATE dishes SET extra = '{"sizes": ["M", "L"], "vegan": false}' WHERE id = 2;

SELECT name FROM dishes WHERE extra @> '{"toppings": ["olives"]}';   -- Cheese Pizza

-- Finds words with typing mistakes: it compares groups of three letters
CREATE EXTENSION pg_trgm;
SELECT name, round(similarity(name, 'chese piza')::numeric, 2) AS score
FROM dishes ORDER BY score DESC;
-- Cheese Pizza 0.60, Cheese Toast 0.26, Pizza Margherita 0.17, Cola 0.07, Tomato Soup 0.00

SELECT name FROM dishes WHERE name % 'chese piza';                   -- only Cheese Pizza (the limit is 0.3)`,
      },
      {
        type: 'recipe',
        title: 'The twins: PostgreSQL or MySQL?',
        text: `The same: free, transactions, joins, indexes, read replicas, and very big users. ChatGPT uses PostgreSQL. GitHub wrote in December 2023: more than 1,200 MySQL servers and 5.5 million queries per second.

PostgreSQL is stronger here:
Extensions: PostGIS for maps, pgvector for similar meanings, pg_trgm for typing mistakes.
More kinds of indexes. One index can cover a whole JSONB column. MySQL has a JSON type, too, but it cannot index the column directly: you index one value from it.

MySQL is stronger here:
The rows are stored in the order of the primary key (clustered index), so reading by primary key goes straight to the row.
One connection is a thread. In PostgreSQL it is a whole process, so many connections need more memory, and you add a connection pool earlier.

The rule: a new project without a special reason ➜ PostgreSQL. A team that knows MySQL well ➜ MySQL. Do not move a working project from one to the other without a strong reason.
Sources: github.blog (Upgrading GitHub.com to MySQL 8.0), the PostgreSQL and MySQL manuals.`,
      },
      {
        type: 'recipe',
        title: 'The gauge: is one server enough?',
        text: `1. Orders per day ÷ 86,400 = the average per second. 1,000,000 ÷ 86,400 is about 12.
2. Times 10 for the rush hour (a rough guess, use your own numbers if you have them): about 120 per second.
3. Compare it with a test on your own server. A laptop saved 626 orders per second in the slowest of three runs, 1,557 in the fastest.
So one server can save the orders, even with one million a day.

Do not forget: an app also reads. One order can mean 100 reads (menus, prices, "where is my rider?"). Do the same calculation for the reads. That is where the cache and the read copies help.
And keep some space: plan the next step when the server is about half full, not when it is full.`,
      },
      {
        type: 'recipe',
        title: 'The truck is slow: five repairs, from cheap to expensive',
        text: `1. An index. The orders of one customer in a table with 5 million rows: 170 ms without an index, less than 1 ms with it. Building the index took 1.7 seconds. (EXPLAIN ANALYZE shows you if a query uses an index.)
2. A connection pool, for example PgBouncer. Many customers share a few open connections. OpenAI wrote in January 2026: the average time to connect went from 50 ms to 5 ms.
3. A bigger engine: more memory first, so that the data you use often fits into it.
4. A cache in front (Redis): the menu does not change every second. Lesson 3 shows the danger.
5. Read replicas: copies that only answer reads. They can be a little late.

Still too many writes for one server? Then split the data (sharding), or move that one job to another vehicle. That is lesson 9.`,
      },
      {
        type: 'recipe',
        title: 'Interview corner',
        text: `Q: PostgreSQL or MySQL, which one do you choose?
A: Both are safe and fast. For a new project I take PostgreSQL, because of its toolbox: JSONB, many kinds of indexes, and extensions like PostGIS and pgvector. If the team knows MySQL well, I take MySQL.

Q: Your database is slow. Do you move to NoSQL?
A: Not yet. I measure and find the slow query. Then I add an index, a pool, a cache, or read copies. I move only the job that does not fit.

Q: What does ACID mean?
A: All or nothing, the rules stay true, customers at the same time do not mix, and saved means saved.

Q: The app checks the data already. Why do you also need constraints?
A: Code has mistakes, and there is often more than one app. Two requests at the same time can both pass the check in the app. The unique key in the database lets only one of them win.

Q: How do you know that one server is enough?
A: I calculate the average per second, multiply it for the rush hour, and compare it with a load test on my own server. For the writes and for the reads.

Q: Why do you need a connection pool with PostgreSQL?
A: Every connection is a process and needs memory, and opening one takes time. A pool keeps a few connections open and lends them out.`,
      },
      {
        type: 'recipe',
        title: 'Your turn (answers below)',
        text: `1. An app has 200,000 orders a day, and the rush hour is ten times the average. How many orders per second?
2. A customer presses "Pay" two times. Which line in the table definition saves you?
3. Your team has used MySQL for ten years and starts a normal online shop. Which twin?
4. You need "all riders within two kilometres". Which tool do you look at first?
5. A query on 5 million rows takes 170 ms, and it runs 100 times per second. What do you try first?
6. Your boss wants sharding because "we have one million orders a day". What do you say?

Answers:
1. 200,000 ÷ 86,400 is about 2.3. Times 10 is about 23 per second.
2. order_id INT PRIMARY KEY in payments: one payment per order.
3. MySQL. They know how to run it and how to repair it.
4. PostGIS, in the truck you already have.
5. An index on the column in the WHERE. Check it with EXPLAIN ANALYZE.
6. One million a day is about 12 per second, and about 120 in the rush hour. One server can save that. Let us measure first.`,
      },
    ],
    mistakes: [
      'Choosing a database because a famous company uses it. Calculate your own numbers.',
      'Checks only in the app code, and no keys or constraints in the database.',
      'Money in a floating point type. Use NUMERIC (or whole cents).',
      'Everything in one JSONB column. Facts that every row has belong in normal columns.',
      'A new database for a small job that the toolbox can do.',
      'Sharding before you tried an index, a pool, a cache, and read copies.',
    ],
    watch: [['DB Choice 02 - Open the Truck', 'DB Choice 02 · about 7 minutes', 'DBMS and SQL']],
    challenges: [],
  },
  {
    slug: 'db-choice-start-the-motorbike',
    track: 'sql',
    order: 103,
    level: 'Intermediate',
    title: 'DB Choice: Start the Motorbike (Key-Value and Cache)',
    goal: 'Build a cache with the cache-aside pattern, and stop the four things that go wrong: old copies, stampedes, a full memory, and lost data.',
    blocks: [
      {
        type: 'analogy',
        title: 'Think of it like this: five pictures on the motorbike',
        text: `The motorbike is a key-value database such as Redis. You give a key, and you get one very fast answer. Its most famous job is the cache: a fast copy in front of the truck.
1. The backpack = look there first (cache-aside). Found: a hit. Not found: a miss, so ask the truck and keep a copy.
2. The milk = every copy has a date, the TTL (time to live).
3. The price tag = an old copy lies. Change the truck, then delete the copy.
4. The elephants = a stampede. A popular copy ends, and everybody runs to the truck. Use a lock and random dates.
5. The small tank = memory is small, and it can forget.

Say them in order: backpack, milk, price tag, elephants, small tank.`,
      },
      {
        type: 'recipe',
        title: 'The hit rate: how much does a cache help?',
        text: `Hit rate = how many of 100 requests find a copy.
Requests that reach the database = all requests × (100 % − hit rate).

2,000 per second with 95 %: 100 per second reach the database. 20 times less.
5,000 per second with 98 %: 100 per second.
From 95 % to 99 % sounds small, but the database gets 5 times less work.

Before you build a cache, measure. A cache is worth it when many people read the same thing, and it does not change every second. If the query is slow, try an index first (lesson 2).`,
      },
      {
        type: 'recipe',
        title: 'My three tests',
        text: `PostgreSQL 16 on a laptop, 20 connections, and a small cache inside a Node program (no Redis). The menu has 40 dishes, sorted by best seller.

1. One menu. Database: 1.6 ms. Copy in the memory of the app: 0.007 ms, more than 200 times faster. Redis on another server adds a trip over the network, so there the difference is smaller. But the database still gets less work.

2. The stampede. 500 customers ask in the same moment, and there is no copy. Without a lock: 500 queries, and the last customer waited about 160 ms. With a lock: 1 query, and 2 ms.

3. The order of a price change. 1,000 price changes, each with 20 readers at the same time.
Delete the copy first, then change the database: 15 times (second run: 17 times) the old price stayed in the cache.
Change the database first, then delete the copy: 0 times. A very unlucky moment is still possible in theory, so keep the TTL.`,
      },
      {
        type: 'code',
        title: 'Cache-aside with a lock and random dates (Node.js)',
        text: `const flying = new Map();   // trips that are on the road right now, inside this server

async function getMenu(id) {
  const key = 'menu:' + id;
  const copy = await redis.get(key);
  if (copy) return JSON.parse(copy);                        // hit

  if (!flying.has(key)) {                                   // miss: only the first one drives
    const trip = (async () => {
      const menu = await loadMenuFromDatabase(id);
      const ttl = 60 + Math.floor(Math.random() * 10);      // not all copies end together
      await redis.set(key, JSON.stringify(menu), 'EX', ttl);
      return menu;
    })().finally(() => flying.delete(key));
    flying.set(key, trip);
  }
  return flying.get(key);                                   // the others wait for the same trip
}

async function changePrice(menuId, dishId, price) {
  await db.query('UPDATE dishes SET price = $1 WHERE id = $2', [price, dishId]);  // 1. the truth
  await redis.del('menu:' + menuId);                                              // 2. the copy
}

// With 10 servers, 10 trips are possible (one per server). That is usually fine.
// For only one trip in total, use a lock in Redis: SET lock:menu:7 <random value> NX EX 5`,
      },
      {
        type: 'code',
        title: 'The other jobs of the motorbike (Redis commands)',
        text: `# Login: ends by itself after 30 minutes (1,800 seconds)
SET session:a1b2 "customer 7" EX 1800

# Shopping cart: one key per customer, one field per dish
HINCRBY cart:7 pizza 2
HGETALL cart:7

# Counter: how many people looked at dish 1?
INCR views:1

# Guard: only 5 wrong passwords per minute. Count, and start the clock at the first try.
INCR tries:7
EXPIRE tries:7 60 NX

# Top ten of the riders
ZADD riders 42 "Noor" 38 "Ravi"
ZREVRANGE riders 0 9 WITHSCORES`,
      },
      {
        type: 'recipe',
        title: 'How long may a copy live?',
        text: `Ask one question: how long may it be wrong?
Best sellers of the month: one hour is fine.
A menu: one minute, and delete the copy when the restaurant changes it.
The number of likes: a few seconds or a minute.
The price when you pay, the money in an account, the last free seat: never from the cache. Ask the database, inside the transaction.

Tip: also keep a short copy of "there is no such menu". If not, many requests for a wrong id all go to the database.`,
      },
      {
        type: 'recipe',
        title: 'The small tank: Redis settings to know',
        text: `maxmemory: how much memory Redis may use. Set it.
maxmemory-policy: what happens when it is full. The default is noeviction: reading works, but new data gets an error. For a cache, choose allkeys-lru: the key that was not used for the longest time goes out (Redis uses a good guess, not the exact order).

Can it forget? By default Redis writes a snapshot to the disk only from time to time (RDB). After a crash, the last minutes can be gone. With the append-only file (appendonly yes) and the usual setting "every second", you can lose about one second.

Key-value does not always mean "only in memory". DynamoDB keeps copies of your data in three Availability Zones (separate data centres) and still answers by key in a few milliseconds.
Sources: the Redis documentation and redis.conf, the DynamoDB developer guide.`,
      },
      {
        type: 'recipe',
        title: 'Interview corner',
        text: `Q: How do you keep the cache and the database the same?
A: I change the database first, and then I delete the key. Every key also has a TTL. The copy can still be old for a moment, so I never pay with a cached price.

Q: Why delete the key, and not write the new value into the cache?
A: Two changes at the same time can arrive in the cache in the wrong order, and then the wrong value stays. A delete is right in any order, and the next reader brings the newest value.

Q: What is a cache stampede?
A: A popular key ends, and many requests hit the database together. A lock lets only one of them in, and random TTLs spread the rest.

Q: What happens when the cache server is down?
A: The app still works, but slower: every request goes to the database. So I check that the database survives this, for example with a limit on the number of requests, and I use a short timeout for Redis.

Q: Where can a cache live?
A: In the browser, in a CDN near the user, in the memory of the app, in Redis, and inside the database itself. The nearer to the user, the faster, and the harder to delete.

Q: Redis or the memory of the app?
A: The memory of the app is the fastest, but every server has its own copy, and it is empty after a restart. Redis is shared by all servers.`,
      },
      {
        type: 'recipe',
        title: 'Your turn (answers below)',
        text: `1. 10,000 requests per second, hit rate 99 %. How many reach the database?
2. A restaurant changes its opening hours, but customers see the old ones for one hour. What is missing?
3. Every night at 00:00 your database is very slow for some seconds. All your cache keys were made with "ends at midnight". What do you do?
4. The cache is full, and Redis answers with errors for new keys. Which setting do you check?
5. Should the number of free seats in a cinema come from the cache when somebody buys a ticket?
6. You want to find all carts with a pizza. Is Redis a good place for this question?

Answers:
1. 1 % of 10,000 = 100 per second.
2. Delete the key when the data changes. A shorter TTL helps, too.
3. Spread the ends: add some random seconds or minutes to every TTL, and use a lock.
4. maxmemory-policy. The default noeviction does not remove anything. For a cache, take allkeys-lru.
5. No. You can show "about 20 seats left" from the cache, but the sale itself asks the database, in a transaction.
6. No. You ask Redis by key. Questions over all carts belong in a relational database.`,
      },
    ],
    mistakes: [
      'No TTL. A lost delete then means an old price for ever.',
      'Deleting the copy first and changing the database second.',
      'A cache in front of a slow query that only needs an index.',
      'All copies end at the same second.',
      'The cache as the only home of orders or payments.',
      'Paying with a cached price.',
      'Never testing what happens when the cache is empty or down.',
    ],
    watch: [['DB Choice 03 - Start the Motorbike', 'DB Choice 03 · about 7 minutes', 'DBMS and SQL']],
    challenges: [],
  },
  {
    slug: 'db-choice-drive-the-camper-van',
    track: 'sql',
    order: 104,
    level: 'Intermediate',
    title: 'DB Choice: Drive the Camper Van (Document Database)',
    goal: 'Decide when a document is better than a table, design a document (embed or reference), and keep its schema under control.',
    blocks: [
      {
        type: 'analogy',
        title: 'Think of it like this: five pictures in the camper van',
        text: `The camper van is a document database such as MongoDB or Firestore. One record is a document: it looks like a JSON object, with lists and objects inside.
1. The suitcase = what you use together, you pack together (embed).
2. The phone number = keep the number of a friend, not the whole friend (reference).
3. The balloon = a list that grows forever inside one document will burst.
4. The guard = a free shape is not the same as no rules (schema validation).
5. The scale = document or table? Weigh the shape of the data and the questions.

Say them in order: suitcase, phone number, balloon, guard, scale.`,
      },
      {
        type: 'recipe',
        title: 'Embed or reference?',
        text: `Embed (put it inside) when:
- you read it together with the parent,
- it belongs to one parent,
- it stays small. Example: the dishes, sizes and toppings of one menu.

Reference (keep its id) when:
- the list can grow without end: reviews, orders, log lines,
- many documents share it, and it changes: a supplier, a customer profile,
- you often ask for it alone.

One copy that is right: an order keeps the name and the price of that day. It is a photo of the past, not a second copy of the menu. A change to the menu must not change an old bill.`,
      },
      {
        type: 'recipe',
        title: 'My tests',
        text: `MongoDB 8.2 on a laptop, only my test program as a user. Your numbers will be different. Look at the differences, not at the exact values.

1. One menu with 40 dishes (4,796 bytes). Read as one document: 0.12 to 0.17 ms. Read from two collections with two indexed queries: 0.18 to 0.20 ms. Only a little slower. The better reason for a document is the shape.

2. One dish name copied into 2,000 menus. To change the name, 2,000 documents had to change.

3. Reviews of 200 letters inside one document: 66,850 fit, then the next write was refused (the limit is 16 MiB per document). Reading that document: 59 ms. The newest 10 reviews from their own collection, with an index: 0.13 ms.

4. A typing mistake: { name: 'Coffee', prise: '2 dollars' } was saved. With a validator, it was refused.`,
      },
      {
        type: 'code',
        title: 'Design and rules (MongoDB, Node.js)',
        text: `// The menu: read together, so one document
await db.collection('menus').insertOne({
  _id: 7,
  restaurant: 'Blue Door',
  dishes: [
    { name: 'Cheese Pizza', price: 11, sizes: ['S', 'M', 'L'], toppings: ['olives'] },
    { name: 'Coffee', price: 2, milk: true },
  ],
});

// Reviews grow forever, so each one is its own document
await db.collection('reviews').createIndex({ restaurantId: 1, createdAt: -1 });
await db.collection('reviews').insertOne({ restaurantId: 7, stars: 5, text: 'Great!', createdAt: new Date() });
const newest = await db.collection('reviews').find({ restaurantId: 7 }).sort({ createdAt: -1 }).limit(10).toArray();

// The order keeps the price of that day
await db.collection('orders').insertOne({
  customerId: 3,
  restaurantId: 7,
  lines: [{ name: 'Cheese Pizza', price: 11, count: 2 }],
  createdAt: new Date(),
});

// The guard: a dish needs a name, and a price that is a number, not below zero
await db.createCollection('dishes', {
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['name', 'price'],
      properties: {
        name: { bsonType: 'string' },
        price: { bsonType: ['int', 'double', 'decimal'], minimum: 0 },
      },
    },
  },
});`,
      },
      {
        type: 'code',
        title: 'The same idea inside PostgreSQL (JSONB)',
        text: `-- The toolbox of the truck: a document inside a table
CREATE TABLE menus (
  restaurant_id INT PRIMARY KEY,
  menu          JSONB NOT NULL
);

INSERT INTO menus VALUES
  (7, '{"dishes": [{"name": "Cheese Pizza", "price": 11}, {"name": "Coffee", "milk": true}]}');

-- Read the whole menu
SELECT menu FROM menus WHERE restaurant_id = 7;

-- Ask inside the document: which restaurants sell a Coffee?
CREATE INDEX idx_menu ON menus USING GIN (menu);
SELECT restaurant_id FROM menus WHERE menu @> '{"dishes": [{"name": "Coffee"}]}';`,
      },
      {
        type: 'recipe',
        title: 'Document or table: decide',
        text: `A document fits: menus, product pages with different fields, profiles and settings, content such as articles, data you read as one piece.
Tables fit: orders and payments with many connections, the same fact used in many places, stock, reports, and questions you do not know yet.

A change to one document is all or nothing (atomic). MongoDB also has transactions over many documents (they need a replica set or a sharded cluster), but if you need them everywhere, your data probably wants tables.

For only one document-shaped part in a relational project, try a JSONB column first. One database less to run.
Sources: the MongoDB manual (data modeling, limits, transactions, schema validation), the PostgreSQL documentation (JSON types).`,
      },
      {
        type: 'recipe',
        title: 'Interview corner',
        text: `Q: When do you embed, and when do you use a reference?
A: I embed what is read together and stays small. I use a reference for what grows without end, or is shared by many and changes.

Q: Is a document database schemaless?
A: The database does not force a schema by default, but the code still expects one. So I write it down, and I add validation rules for the important fields.

Q: Does MongoDB have transactions?
A: Yes. A write to one document is always atomic. Multi-document transactions exist too, but a good design needs them rarely.

Q: Why not put all orders inside the customer document?
A: The list grows without end. The document gets slow, and it stops at 16 MiB. Orders are their own documents, with the customer id and an index.

Q: How do you join in a document database?
A: I design so that the main screen needs no join. For the rest, MongoDB has $lookup, or the app makes a second query.`,
      },
      {
        type: 'recipe',
        title: 'Your turn (answers below)',
        text: `1. A blog post has comments, and some posts get 100,000. Embed them?
2. An order stores only the dish id. The restaurant raises the price. What goes wrong?
3. A supplier changes its phone number, and you stored it inside 5,000 products. What would you change?
4. A teammate says "we need no schema". What do you answer?
5. A shop has orders, payments and stock. It also has product pages where every product has other fields. What do you choose?

Answers:
1. No. Give each comment its own document with the post id. You may keep the newest few inside the post.
2. The old bill shows the new price. Store the name and the price in the order.
3. Keep the supplier once, and store only its id in the products.
4. The code has a schema anyway. Write it down and let the database check the important fields.
5. PostgreSQL for orders, payments and stock, and a JSONB column for the different product fields.`,
      },
    ],
    mistakes: [
      'A list that grows forever inside one document.',
      'The same changing fact copied into thousands of documents.',
      'No validation, so typing mistakes become data.',
      'Designing tables in disguise: every screen then needs many lookups.',
      'Choosing a document database because "schemas are annoying".',
      'No index on the field you search by, such as restaurantId.',
      'Changing the old bill when the menu changes.',
    ],
    watch: [['DB Choice 04 - Drive the Camper Van', 'DB Choice 04 · about 6 minutes', 'DBMS and SQL']],
    challenges: [],
  },
  {
    slug: 'db-choice-load-the-freight-train',
    track: 'sql',
    order: 105,
    level: 'Intermediate',
    title: 'DB Choice: Load the Freight Train (Wide-Column Database)',
    goal: 'Know when writes really need a wide-column database such as Cassandra, choose a partition key, and design a table from a question.',
    blocks: [
      {
        type: 'analogy',
        title: 'Think of it like this: five pictures on the freight train',
        text: `The freight train is a wide-column database: Cassandra, ScyllaDB, and relatives such as Bigtable and HBase. It carries a huge, endless stream of writes on many machines.
1. The diary = only write at the end (append). Tidy up later (compaction).
2. The wagons = the partition key decides which machines keep a row. Inside, rows are sorted.
3. The hot wagon = a bad key sends everything to one place, or makes one partition huge.
4. The timetable = start with the question, then build a table for it. No joins.
5. The three copies = each row lives on three machines. Two of three answering is a quorum.

Say them in order: diary, wagons, hot wagon, timetable, copies.`,
      },
      {
        type: 'recipe',
        title: 'What happens at a write',
        text: `1. The new row is added to the commit log on the disk (append only).
2. It is put into the memtable, a sorted table in memory.
3. When the memtable is full, it is written out as a file called an SSTable. That file is never changed.
4. Later, compaction merges SSTables and throws away old versions and deleted rows.

Cassandra does not need to find the old row first, so a plain write is cheap. The price comes later: compaction uses disk and processor, and a read may have to look in several files.
Source: cassandra.apache.org, "Storage Engine".`,
      },
      {
        type: 'code',
        title: 'The rider places table (CQL, the language of Cassandra)',
        text: `-- These CQL statements were not run here (Cassandra is not installed on this machine).
CREATE KEYSPACE delivery
  WITH replication = {'class': 'NetworkTopologyStrategy', 'datacenter1': 3};   -- three copies

-- Question: where was this rider today, newest first?
CREATE TABLE delivery.places_by_rider (
  rider_id int,
  day      date,
  at       timestamp,
  lat      double,
  lon      double,
  PRIMARY KEY ((rider_id, day), at)          -- (rider_id, day) = partition key, at = order inside
) WITH CLUSTERING ORDER BY (at DESC)
  AND default_time_to_live = 604800          -- rows disappear after 7 days
  AND compaction = {'class': 'TimeWindowCompactionStrategy',
                    'compaction_window_unit': 'HOURS', 'compaction_window_size': 6};

INSERT INTO delivery.places_by_rider (rider_id, day, at, lat, lon)
VALUES (7, '2026-12-29', toTimestamp(now()), 18.52, 73.85);

SELECT lat, lon, at FROM delivery.places_by_rider
WHERE rider_id = 7 AND day = '2026-12-29'
LIMIT 10;`,
      },
      {
        type: 'recipe',
        title: 'How to choose a partition key',
        text: `A good partition key passes three tests:
1. The question gives it. Cassandra needs the full partition key to go straight to the right machines.
2. It spreads the writes. "day" is bad: all of today goes to the same copies.
3. It keeps each partition small. The Cassandra guide says: below 100,000 values and below 100 MB.

My small simulation (a hash over 6 machines, without copies): key = day, one machine got 100 % of the writes. Key = rider and day, each got 15.8 to 17.1 %.

One rider who sends a place every 2 seconds makes 14,400 rows in an 8 hour shift. Without the day in the key, that partition grows for ever.`,
      },
      {
        type: 'recipe',
        title: 'Copies and quorum',
        text: `Replication factor 3 = three copies of every row.
Consistency level = how many copies must answer before the database says "done".
ONE: one copy. Very fast, but a read may get an old value.
QUORUM: a majority, 2 of 3. In a cluster with several data centres, LOCAL_QUORUM asks a majority in the nearest one.

The rule: if W + R > RF, the read meets at least one copy that has the newest write. 2 + 2 > 3 is true. 1 + 1 > 3 is not.
With 3 copies and quorum, one machine can fail and everything still works.`,
      },
      {
        type: 'recipe',
        title: 'My tests: do you need the train at all?',
        text: `PostgreSQL 16 on a laptop, every commit flushed to the disk. A small table of rider places. Your numbers will be different.

1. 20 writers, one row per transaction: about 2,700 to 3,000 rows per second.
2. 500 rows in one statement: about 99,000 to 210,000 rows per second.
3. 1,000,000 rows without an index: 1.3 to 1.9 s. With five indexes: about 16 s.
4. Removing one day of 1,000,000 rows: DELETE 0.8 to 1.1 s, and the table did not get smaller on the disk. DROP of that day's partition: about 10 ms.

So 10,000 riders (5,000 writes per second) do not force you to buy a train. Batch the writes, keep few indexes, and partition by day.`,
      },
      {
        type: 'code',
        title: 'The truck does it: day partitions (PostgreSQL)',
        text: `CREATE TABLE rider_places (
  rider_id INT         NOT NULL,
  at       TIMESTAMPTZ NOT NULL,
  lat      FLOAT8      NOT NULL,
  lon      FLOAT8      NOT NULL
) PARTITION BY RANGE (at);

CREATE TABLE rider_places_2026_12_29 PARTITION OF rider_places
  FOR VALUES FROM ('2026-12-29') TO ('2026-12-30');

CREATE INDEX ON rider_places (rider_id, at);

-- Many places in one trip
INSERT INTO rider_places (rider_id, at, lat, lon) VALUES
  (7, '2026-12-29 19:05:00', 18.52, 73.85),
  (8, '2026-12-29 19:05:00', 18.53, 73.86),
  (9, '2026-12-29 19:05:01', 18.51, 73.84);

SELECT lat, lon, at FROM rider_places
WHERE rider_id = 7 AND at >= '2026-12-29' AND at < '2026-12-30'
ORDER BY at DESC
LIMIT 10;

-- A week later: the whole day goes away at once
DROP TABLE rider_places_2026_12_29;`,
      },
      {
        type: 'code',
        title: 'Collect places, then save them together (Node.js)',
        text: `const waiting = [];

function onPlace(place) {            // called for every message from a rider
  waiting.push(place);
}

async function flush() {
  if (waiting.length === 0) return;
  const rows = waiting.splice(0, 500);
  const values = rows.map((_, i) => '($' + (i * 4 + 1) + ', $' + (i * 4 + 2) + ', $' + (i * 4 + 3) + ', $' + (i * 4 + 4) + ')');
  const params = rows.flatMap((p) => [p.riderId, p.at, p.lat, p.lon]);
  try {
    await db.query('INSERT INTO rider_places (rider_id, at, lat, lon) VALUES ' + values.join(', '), params);
  } catch (error) {
    waiting.unshift(...rows);        // keep them for the next try
    throw error;
  }
}

setInterval(() => flush().catch(console.error), 100);

// A crash loses what is still waiting. For places on a map that is usually fine.
// For orders and payments it is not: save those one by one, in a transaction.`,
      },
      {
        type: 'recipe',
        title: 'Train or truck: decide',
        text: `Take the train when:
- one main database cannot keep up with the writes, even with batches,
- the data is many terabytes and keeps growing,
- writing must go on when machines or a whole data centre fail,
- you know your questions in advance.

Stay with the truck when you still find new questions, need joins or transactions over many rows, or the load fits one good machine.

Two different jobs: the history of places (many writes, read by rider and day) fits the train. "Who is near this restaurant right now?" needs only the latest place of each rider: Redis (GEOADD, GEOSEARCH) or PostGIS fits better.

A real story: Discord stored trillions of messages on 177 Cassandra machines in 2022, fought with hot partitions and upkeep, and moved to ScyllaDB (the same query language) on 72 machines. Source: Discord engineering blog, March 2023.`,
      },
      {
        type: 'recipe',
        title: 'Interview corner',
        text: `Q: How do you choose a partition key?
A: From the query. The query must give it, it must spread the load, and each partition must stay small. For time data I add a time bucket, such as the day.

Q: Why is Cassandra fast at writing?
A: It appends to a commit log and a table in memory, and merges files later. It does not read the old row first.

Q: What is eventual consistency here?
A: The copies can differ for a short time. With QUORUM for writes and reads (W + R > RF), a read sees the newest successful write.

Q: How do you make a second kind of query?
A: Usually a second table with the same data under another key, written by the application. Joins do not exist.

Q: Why is a delete not free?
A: A delete writes a marker (a tombstone). The data goes away later, at compaction. Many tombstones make reads slow.`,
      },
      {
        type: 'recipe',
        title: 'Your turn (answers below)',
        text: `1. Sensor readings, asked as "one sensor, one hour". What partition key?
2. Why is country a bad partition key for orders?
3. RF = 3, you write with ONE and read with ONE. Can you read an old value?
4. A team wants Cassandra for a shop with 200 orders a day and many reports. What do you say?
5. You want to delete data older than 30 days. What do you use in Cassandra?

Answers:
1. (sensor id, hour), with the time as the clustering column.
2. There are few countries, so the partitions are huge and one of them gets most of the work.
3. Yes. 1 + 1 is not more than 3.
4. No. The load is tiny and reports need new questions and joins. A relational database fits.
5. A time to live (TTL) with TimeWindowCompactionStrategy, so whole old files are dropped.`,
      },
    ],
    mistakes: [
      'A partition key that sends all of today to one place.',
      'A partition that grows for ever, with no time bucket.',
      'Designing tables like in a relational database, then wanting joins.',
      'ALLOW FILTERING to force a query the table was not built for.',
      'Choosing Cassandra for a load that one PostgreSQL can carry.',
      'Writing and reading with ONE, then being surprised by old values.',
      'Deleting rows one by one in huge numbers instead of using a TTL.',
    ],
    watch: [['DB Choice 05 - Load the Freight Train', 'DB Choice 05 · about 6 minutes', 'DBMS and SQL']],
    challenges: [],
  },
  {
    slug: 'db-choice-fly-the-helicopter',
    track: 'sql',
    order: 106,
    level: 'Intermediate',
    title: 'DB Choice: Fly the Helicopter (Search Engine)',
    goal: 'Understand how a search engine finds and ranks words, keep its index in step with the database, and know when the database search is enough.',
    blocks: [
      {
        type: 'analogy',
        title: 'Think of it like this: five pictures on the helicopter',
        text: `The helicopter is a search engine: Elasticsearch or OpenSearch. It flies over all your texts and finds the right ones.
1. The back of the book = an inverted index: from a word to the places where it is.
2. The scissors = analysis: cut the text into words and make them simple.
3. The podium = ranking: the best results on top.
4. The glasses = forgive typing mistakes.
5. The mirror = the search index is a copy. The truth stays in the database.

Say them in order: back of the book, scissors, podium, glasses, mirror.`,
      },
      {
        type: 'code',
        title: 'A tiny inverted index, to see the idea (JavaScript)',
        text: `const index = new Map();                 // word -> ids of the dishes that have it
const dishes = new Set();

const stem = (w) => (w.length > 3 && w.endsWith('s') ? w.slice(0, -1) : w);  // real stemmers know much more
const words = (text) => (text.toLowerCase().match(/[a-z]+/g) || []).map(stem);

function add(id, text) {
  dishes.add(id);
  for (const word of words(text)) {
    if (!index.has(word)) index.set(word, new Set());
    index.get(word).add(id);
  }
}

function search(question) {
  const points = new Map();
  for (const word of new Set(words(question))) {
    const ids = index.get(word);
    if (!ids) continue;
    // a rare word is worth more (the word weight of BM25)
    const weight = Math.log(1 + (dishes.size - ids.size + 0.5) / (ids.size + 0.5));
    for (const id of ids) points.set(id, (points.get(id) || 0) + weight);
  }
  return [...points].sort((a, b) => b[1] - a[1] || a[0] - b[0]).map(([id]) => id);
}

add(1, 'Paneer Pizza');
add(2, 'Mushroom Pizza');
add(3, 'Paneer Curry');
add(4, 'Cheese Pizza');
console.log(search('paneer pizzas'));    // [1, 3, 2, 4]`,
      },
      {
        type: 'recipe',
        title: 'Analysis and ranking',
        text: `Analysis happens twice: when a text is saved in the index, and when a question arrives. Both must use the same rules.
Cut into words, make the letters small, take the basic form ("pizzas" to "pizza"; a basic form can look odd, "spicy" to "spici"), and often add synonyms ("soft drink" = "soda").

Ranking with BM25 (the default in Elasticsearch):
- more matching words give more points,
- a rare word counts more than a common one,
- a word in a short text counts more than in a long one.
For my million dishes, the word weight was 6.9 for "saffron" (979 dishes) and 2.3 for "paneer" (about 100,000).
Then add what only your business knows: popular, near, open now.`,
      },
      {
        type: 'recipe',
        title: 'Typing mistakes',
        text: `Elasticsearch counts the changes needed to turn one word into another (edit distance). With "fuzziness": "AUTO":
1 or 2 letters: must be exact.
3 to 5 letters: 1 change allowed.
6 letters or more: 2 changes allowed.
"mushrom" to "mushroom" is 1 change. "piza" to "pizza" is 1 change.
Source: elastic.co documentation, common options, fuzziness.`,
      },
      {
        type: 'code',
        title: 'A search in Elasticsearch',
        text: `# Not run here: Elasticsearch is not installed on this machine.
PUT /dishes
{ "mappings": { "properties": {
  "name":        { "type": "text", "analyzer": "english" },
  "description": { "type": "text", "analyzer": "english" },
  "city":        { "type": "keyword" },
  "price":       { "type": "float" }
} } }

GET /dishes/_search
{ "query": { "bool": {
  "must": { "multi_match": {
    "query": "mushrom piza",
    "fields": ["name^3", "description"],
    "fuzziness": "AUTO"
  } },
  "filter": [
    { "term":  { "city": "Pune" } },
    { "range": { "price": { "lte": 15 } } }
  ]
} } }
# name^3 = a match in the name counts three times. A filter says yes or no and gives no points.`,
      },
      {
        type: 'code',
        title: 'The truck can do it too (PostgreSQL)',
        text: `CREATE EXTENSION IF NOT EXISTS pg_trgm;

CREATE TABLE dishes (
  id          SERIAL PRIMARY KEY,
  name        TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  words       TSVECTOR GENERATED ALWAYS AS (
                setweight(to_tsvector('english', name), 'A') ||
                setweight(to_tsvector('english', description), 'B')) STORED
);
CREATE INDEX ON dishes USING GIN (words);
CREATE INDEX ON dishes USING GIN (name gin_trgm_ops);

INSERT INTO dishes (name, description) VALUES
  ('Paneer Pizza', 'served with fresh paneer'),
  ('Mushroom Pizza', 'hot and creamy'),
  ('Paneer Curry', 'served with rice');

-- Word search, best first
SELECT name, ts_rank(words, query) AS points
FROM dishes, websearch_to_tsquery('english', 'paneer pizzas') AS query
WHERE words @@ query
ORDER BY points DESC
LIMIT 10;

-- Typing mistakes: compare groups of three letters
SELECT name, similarity(name, 'mushrom piza') AS alike
FROM dishes
WHERE name % 'mushrom piza'
ORDER BY alike DESC
LIMIT 5;

-- For the next block: changes waiting to be sent to a search engine
CREATE TABLE search_outbox (
  id      BIGSERIAL PRIMARY KEY,
  dish_id INT NOT NULL
);`,
      },
      {
        type: 'code',
        title: 'Keep the mirror in step (the outbox pattern)',
        text: `// When a dish changes, write the change and the note in ONE transaction:
//   BEGIN;
//   UPDATE dishes SET name = 'Paneer Pizza Deluxe' WHERE id = 1;
//   INSERT INTO search_outbox (dish_id) VALUES (1);
//   COMMIT;
// Then one worker sends the notes to the search engine.

async function sendChanges() {
  const { rows } = await db.query('SELECT id, dish_id FROM search_outbox ORDER BY id LIMIT 100');
  for (const row of rows) {
    const dish = await loadDish(row.dish_id);     // always the newest version
    if (dish) await search.index({ index: 'dishes', id: String(dish.id), document: dish });
    else await search.delete({ index: 'dishes', id: String(row.dish_id) }, { ignore: [404] });
    await db.query('DELETE FROM search_outbox WHERE id = $1', [row.id]);  // only after it arrived
  }
}

// If the search engine is down, the notes wait in the table and nothing is lost.
// Sending the same dish twice does no harm, because it has the same id.`,
      },
      {
        type: 'recipe',
        title: 'My tests: PostgreSQL with 1,000,000 dishes',
        text: `PostgreSQL 16 on a laptop, made-up dishes. Your numbers will be different. I did not measure Elasticsearch.

1. Find "saffron" (979 dishes). ILIKE '%saffron%': about 190 to 270 ms. Full-text search with a GIN index: under 2 ms.
2. "paneer pizzas". ILIKE: 0 results. Full-text search: 10,084 dishes in about 10 ms.
3. "mushrom piza". Full-text search: 0 results. pg_trgm found Mushroom Pizza in about 0.3 s.
4. The built-in ranking does not use how rare a word is in the whole table (the PostgreSQL manual says it uses no global information).`,
      },
      {
        type: 'recipe',
        title: 'Truck or helicopter: decide',
        text: `Stay with the truck when search is one feature among many: find a dish or an order, a few languages, simple ranking.

Take the helicopter when search is the heart of the product: typos everywhere, many filters and counts ("Pizza (120), Burger (48)"), many languages, ranking you keep tuning, or huge amounts of text and logs.

The price: a second system to run, a copy that can be late or wrong, and work to keep it in step. In Elasticsearch new data becomes searchable after a refresh, by default about once a second on indices that are being searched.

OpenSearch began as a fork of Elasticsearch 7.10 and has gone its own way since.`,
      },
      {
        type: 'recipe',
        title: 'Interview corner',
        text: `Q: What is an inverted index?
A: A list from each word to the documents that contain it, so the engine does not read every document.

Q: Why is LIKE '%word%' slow and weak?
A: With a leading %, a normal index cannot help, so every row is read. It also matches letters, not words: it misses other word forms and gives no ranking.

Q: How do you keep the search index in step with the database?
A: The database is the truth. I write the change and an outbox row in one transaction, a worker sends it to the index, and I can rebuild the index from the database at any time.

Q: Why not use the search engine as the main database?
A: It is built for finding, not for transactions and constraints, and new data is visible only after a moment. I keep the truth in a database.

Q: What makes a good search result list?
A: Matching words, rare words, the important field (the name before the description), and business signals such as popularity and distance.`,
      },
      {
        type: 'recipe',
        title: 'Your turn (answers below)',
        text: `1. "burgers" must find "Chicken Burger". Which picture helps?
2. A word is in every dish. How much should it count?
3. A customer types "chiken". How many changes to "chicken"? Is that allowed with AUTO?
4. A new dish is saved but the search does not show it yet. Is that a bug?
5. The search engine lost its data. What do you do?
6. A shop has 2,000 products and a simple search box. Which vehicle?

Answers:
1. The scissors: both become "burger".
2. Almost nothing.
3. One change. The word has 6 letters, so 2 are allowed.
4. Usually not, if it appears a moment later. If it never appears, check the worker that sends changes.
5. Build the index again from the database.
6. The truck. PostgreSQL full-text search and pg_trgm are enough to start.`,
      },
    ],
    mistakes: [
      'Searching big tables with LIKE and a leading %.',
      'Keeping data only in the search engine.',
      'Writing to the database and the search engine separately, with no retry.',
      'Different analysis for saving and for asking.',
      'Fuzziness on ids, codes and very short words.',
      'Running a search cluster for a few thousand rows.',
      'Never looking at what people search for and do not find.',
    ],
    watch: [['DB Choice 06 - Fly the Helicopter', 'DB Choice 06 · about 6 minutes', 'DBMS and SQL']],
    challenges: [],
  },
  {
    slug: 'db-choice-graph-and-vector',
    track: 'sql',
    order: 107,
    level: 'Intermediate',
    title: 'DB Choice: Graph and Vector',
    goal: 'Know when a question is about links (graph) or about meaning (vector search), and when PostgreSQL is enough for both.',
    blocks: [
      {
        type: 'analogy',
        title: 'Think of it like this: five pictures for two machines',
        text: `Two special machines: the graph database answers "who is connected to whom?", and the vector database answers "what is similar in meaning?".
1. The web = dots (things) and lines (links).
2. The footsteps = walking the links. Every step reaches many more.
3. The map = an embedding: a meaning becomes a place. Similar things live close together.
4. The groups = search only the nearby group: fast, and now and then it misses one.
5. The compass = the question chooses the vehicle.

Say them in order: web, footsteps, map, groups, compass.`,
      },
      {
        type: 'code',
        title: 'Friends of friends in PostgreSQL (recursive SQL)',
        text: `CREATE TABLE follows (a INT, b INT, PRIMARY KEY (a, b));
CREATE TABLE likes (person INT, dish TEXT);

INSERT INTO follows VALUES (1, 2), (1, 3), (2, 4), (3, 4), (4, 5);
INSERT INTO likes VALUES (2, 'Paneer Pizza'), (4, 'Paneer Pizza'), (4, 'Hot Ramen'), (5, 'Ice Cream');

-- What do the people within 2 steps of person 1 like?
WITH RECURSIVE near(id, steps) AS (
  SELECT 1, 0
  UNION                      -- UNION drops repeated rows
  SELECT f.b, near.steps + 1
  FROM near JOIN follows f ON f.a = near.id
  WHERE near.steps < 2       -- always limit the steps
)
SELECT l.dish, COUNT(*) AS fans
FROM likes l
WHERE l.person IN (SELECT id FROM near WHERE id <> 1)
GROUP BY l.dish
ORDER BY fans DESC, l.dish;
-- Paneer Pizza 2, Hot Ramen 1. Person 5 is three steps away.`,
      },
      {
        type: 'code',
        title: 'The same idea in Neo4j (Cypher)',
        text: `// Not run here: Neo4j is not installed on this machine.
MATCH (me:Customer {id: 1})-[:FOLLOWS]->{1,2}(friend:Customer)-[:LIKES]->(dish:Dish)
WHERE friend <> me
RETURN dish.name, count(DISTINCT friend) AS fans
ORDER BY fans DESC;
// ( ) is a thing, -[ ]-> is a link, and {1,2} means one or two steps.`,
      },
      {
        type: 'code',
        title: 'Search by meaning, to see the idea (JavaScript)',
        text: `// Real embeddings come from an AI model and have hundreds or thousands of numbers.
// These three are made up: [heat, soup, sweet].
const dishes = {
  'ice cream':     [0.1, 0.0, 0.9],
  'hot ramen':     [0.8, 0.9, 0.1],
  'spicy noodles': [0.9, 0.7, 0.1],
};

function cosine(a, b) {                        // 1 = same direction, 0 = nothing in common
  let dot = 0, aa = 0, bb = 0;
  for (let i = 0; i < a.length; i += 1) {
    dot += a[i] * b[i];
    aa += a[i] * a[i];
    bb += b[i] * b[i];
  }
  return dot / Math.sqrt(aa * bb);
}

const question = [0.9, 0.6, 0.0];              // "something hot"
const best = Object.keys(dishes)
  .sort((x, y) => cosine(question, dishes[y]) - cosine(question, dishes[x]));
console.log(best);                             // [ 'spicy noodles', 'hot ramen', 'ice cream' ]`,
      },
      {
        type: 'code',
        title: 'Vector search inside PostgreSQL (pgvector)',
        text: `-- Not run here: the pgvector extension is not installed on this machine.
CREATE EXTENSION vector;
ALTER TABLE dishes ADD COLUMN embedding vector(768);   -- the size depends on your model

-- Without an index the search is exact. This index makes it faster and approximate.
CREATE INDEX ON dishes USING hnsw (embedding vector_cosine_ops);

SELECT name
FROM dishes
ORDER BY embedding <=> $1      -- <=> is cosine distance; $1 is the embedding of the question
LIMIT 5;`,
      },
      {
        type: 'recipe',
        title: 'Embeddings in four lines',
        text: `An embedding is a list of numbers that an AI model makes from a text (or a picture).
A small distance between two lists means the two things are related.
Use the same model for your data and for the questions. If you change the model, make all the embeddings again.
Keep the real data in the database. Embeddings can always be made again from it.`,
      },
      {
        type: 'recipe',
        title: 'Approximate search, and indexes',
        text: `Exact search compares the question with every embedding. It is correct, and slow when there are very many.
An approximate index looks at only a part:
- IVFFlat puts the embeddings into groups and searches the closest groups.
- HNSW links them into a graph in layers and walks towards the closest ones.
Looking at more groups (or a wider walk) finds more of the true neighbours and costs more time.
pgvector can index the vector type up to 2,000 numbers per embedding (from its README).`,
      },
      {
        type: 'recipe',
        title: 'My tests',
        text: `On a laptop (Apple M2). Your numbers will be different. I did not measure Neo4j or pgvector.

PostgreSQL 16, 200,000 made-up people, each follows 20:
1 step: 20 people, under 1 ms. 2 steps: 420, about 1 ms. 3 steps: 8,258, 8 to 10 ms.
4 steps: 112,491, about 140 ms. 5 steps: 199,998, 2.1 to 2.6 s.

A small program of my own, 100,000 made-up embeddings of 384 numbers, sorted into 316 groups:
check all: 50 ms. 1 group: 0.4 ms, found 97.9% of the true top 10. 10 groups: 2 ms, 99.0%.
The data was neatly grouped, so this is a kind case. Test with your own data.`,
      },
      {
        type: 'recipe',
        title: 'Truck or a new machine: decide',
        text: `Stay with the truck (PostgreSQL) when:
- you walk 1 to 3 steps of links,
- your embeddings sit next to normal data and you filter by it (city, price, open now).

Take a graph database when long or unknown-length paths are the heart of the product: fraud rings, recommendations over many steps, networks and dependencies.

Take a special vector database when you have very many embeddings and searching them is the main work.

Either one is a second system. The database stays the truth, and you send changes to the copy, like with the search engine.`,
      },
      {
        type: 'recipe',
        title: 'Interview corner',
        text: `Q: When would you use a graph database?
A: When the questions walk many links and the path itself matters. For one or two joins, tables are fine.

Q: What is an embedding?
A: A list of numbers from a model that stands for a meaning. Close lists mean related things.

Q: Why is vector search often approximate?
A: Comparing with every embedding is slow, so an index checks only a part of them and can miss a few.

Q: How is vector search different from full-text search?
A: Full-text search matches words. Vector search matches meaning. Many apps use both and mix the results.

Q: Why limit the steps in a recursive query?
A: The number of rows can grow very fast, and links can form circles.`,
      },
      {
        type: 'recipe',
        title: 'Your turn (answers below)',
        text: `1. "Show the orders of customer 7." Which vehicle?
2. "People who bought this also bought that", one step. Do you need a graph database?
3. A user types "something warm for a cold day". Which search helps?
4. You change the embedding model. What must you do?
5. Vector search missed a dish you expected. Is that a bug?
6. Money moves through a chain of 8 accounts and returns to the start. Which machine fits?

Answers:
1. The truck: an exact question about what happened.
2. No. A join or a counting query in PostgreSQL is enough to start.
3. Vector search, because it matches meaning.
4. Make every embedding again with the new model.
5. Not always. Approximate search can miss some. Search more of the index and measure.
6. A graph database: long paths are the heart of the question.`,
      },
    ],
    mistakes: [
      'A graph database for data that only needs one or two joins.',
      'A recursive query with no limit on the steps.',
      'Mixing embeddings from two different models.',
      'Using vector search for exact things such as order numbers.',
      'Expecting an approximate index to find every neighbour.',
      'Keeping data only in the vector or graph database.',
      'Trusting a speed test on made-up data.',
    ],
    watch: [['DB Choice 07 - Graph and Vector', 'DB Choice 07 · about 6 minutes', 'DBMS and SQL']],
    challenges: [],
  },
  {
    slug: 'db-choice-big-reports',
    track: 'sql',
    order: 108,
    level: 'Intermediate',
    title: 'DB Choice: Big Reports (Analytics)',
    goal: 'Understand why big reports are slow, and when a summary table, a read copy or a column database is the right answer.',
    blocks: [
      {
        type: 'analogy',
        title: 'Think of it like this: five pictures for reports',
        text: `1. The two jobs = the waiter does many tiny jobs (OLTP), the accountant a few huge ones (OLAP).
2. The pillars = column storage: keep each column together and read only the ones you need.
3. The squeeze = similar values next to each other shrink very well.
4. The notebook = a summary table: count once, read many times.
5. The back office = reports run on a copy, away from the live orders.

Say them in order: two jobs, pillars, squeeze, notebook, back office.`,
      },
      {
        type: 'code',
        title: 'The notebook: a summary table (PostgreSQL)',
        text: `CREATE TABLE orders (
  id    INT PRIMARY KEY,
  day   DATE NOT NULL,
  city  TEXT NOT NULL,
  price INT  NOT NULL
);
INSERT INTO orders
SELECT i,
       DATE '2026-05-01' + (i % 3),
       (ARRAY['Pune', 'Delhi'])[1 + i % 2],
       100
FROM generate_series(1, 600) AS i;

-- Count once
CREATE MATERIALIZED VIEW daily_sales AS
SELECT day, city, COUNT(*) AS orders, SUM(price) AS total
FROM orders
GROUP BY day, city;

CREATE UNIQUE INDEX ON daily_sales (day, city);   -- needed for CONCURRENTLY

-- Read many times
SELECT city, SUM(orders) AS orders, SUM(total) AS total
FROM daily_sales
GROUP BY city
ORDER BY city;                        -- Delhi 300 30000, Pune 300 30000

-- A new order does not show up by itself
INSERT INTO orders VALUES (601, '2026-05-03', 'Pune', 500);
SELECT SUM(total) FROM daily_sales;   -- still 60000

REFRESH MATERIALIZED VIEW CONCURRENTLY daily_sales;   -- readers are not locked out
SELECT SUM(total) FROM daily_sales;   -- 60500`,
      },
      {
        type: 'code',
        title: 'Pillars and squeeze, to see the idea (JavaScript)',
        text: `const orders = [                       // row storage: one object per order
  { id: 1, city: 'Pune',  price: 420, note: 'no onion' },
  { id: 2, city: 'Delhi', price: 180, note: 'ring twice' },
  { id: 3, city: 'Pune',  price: 650, note: 'extra spicy' },
  { id: 4, city: 'Pune',  price: 240, note: 'call first' },
];

const columns = {                      // column storage: one list per column
  city:  orders.map((o) => o.city),
  price: orders.map((o) => o.price),
};

const total = columns.price.reduce((sum, p) => sum + p, 0);   // reads prices only

function squeeze(values) {             // "run length": write a repeated value once, with a count
  const out = [];
  for (const value of values) {
    const last = out[out.length - 1];
    if (last && last[0] === value) last[1] += 1;
    else out.push([value, 1]);
  }
  return out;
}

console.log(total);                             // 1490
console.log(squeeze([...columns.city].sort())); // [ [ 'Delhi', 1 ], [ 'Pune', 3 ] ]`,
      },
      {
        type: 'code',
        title: 'A column database in your program (DuckDB)',
        text: `-- Not run here: DuckDB is not installed on this machine.
SELECT city, SUM(price) AS total
FROM 'orders.parquet'          -- a column file exported from the database
GROUP BY city
ORDER BY total DESC;`,
      },
      {
        type: 'recipe',
        title: 'The back office: a read copy',
        text: `A read replica is a second PostgreSQL that receives every change from the main one.
- It only allows reading, so send reports there.
- It can be a little behind the main database.
- A very long query on it can be cancelled when it conflicts with changes that are arriving (PostgreSQL has settings for how long it waits).
A column database or warehouse also gets its data as a copy, often every few minutes or hours. The orders stay in the main database.`,
      },
      {
        type: 'recipe',
        title: 'My tests',
        text: `On a laptop (Apple M2), PostgreSQL 16, 5,000,000 made-up orders. Your numbers will be different. I did not measure DuckDB, ClickHouse or BigQuery.

Size: whole orders 814 MB. A table with only city and price: 215 MB.
Sales per city: about 300 ms on the whole table, 210 to 230 ms on the small one.
Summary by day and city: 3,650 lines, built in 2.4 s, report about 1 ms.
Finding one order by number (8 connections): 144,000 a second alone, 70,000 a second while 4 reports ran. The slowest 1% went from 0.27 to 0.43 ms. Reports and lookups shared one laptop, with the data in memory.
1,000,000 city names (10 cities): 6.9 MB, zipped 0.75 MB, sorted then zipped about 12 kB.`,
      },
      {
        type: 'recipe',
        title: 'Truck or a column database: decide',
        text: `Go step by step:
1. Write the report well and look at the plan (EXPLAIN ANALYZE).
2. Keep a summary table. Refreshing a materialized view computes all of it again, so for very large data add only the new days to your own summary table.
3. Run reports on a read copy.
4. Take a column database when reports scan hundreds of millions of rows and the questions keep changing.

DuckDB runs inside your program. ClickHouse is a server you run. BigQuery is a cloud service.
A column database is made for reading many rows, not for saving and changing single orders all day.`,
      },
      {
        type: 'recipe',
        title: 'Interview corner',
        text: `Q: What is the difference between OLTP and OLAP?
A: OLTP is many small reads and writes of a few rows. OLAP is a few big questions over very many rows.

Q: Why is a column store fast for reports?
A: It reads only the columns the query needs, and similar values next to each other compress well.

Q: What is a materialized view?
A: The stored result of a query. It is fast to read and only as fresh as the last refresh.

Q: Reports make the app slow. What do you do?
A: Check the query, add a summary table, move reports to a read replica, and only then think about a separate analytics database.

Q: How does data reach a warehouse?
A: A job copies new and changed rows on a schedule, or the changes are streamed. The main database stays the truth.`,
      },
      {
        type: 'recipe',
        title: 'Your turn (answers below)',
        text: `1. "Show my last order." Which job is it, the waiter's or the accountant's?
2. A dashboard shows sales per day and is opened 500 times an hour. What helps first?
3. Why does a sorted column shrink better?
4. The summary shows yesterday's total for today. Why?
5. The boss wants a new kind of question every day over a billion rows. Which machine?
6. May the only copy of the orders live in the warehouse?

Answers:
1. The waiter's: one order.
2. A summary table.
3. Equal values sit next to each other, so they can be written once with a count.
4. It was not refreshed yet.
5. A column database.
6. No. The main database is the truth, and the warehouse gets a copy.`,
      },
    ],
    mistakes: [
      'Running heavy reports on the database that takes the live orders.',
      'SELECT * in a report that needs two columns.',
      'A summary table that nobody refreshes.',
      'Using a column database for changing single orders all day.',
      'A new analytics system before trying a summary table.',
      'Showing report numbers without saying how old they are.',
      'Trusting a speed test on made-up data.',
    ],
    watch: [['DB Choice 08 - Big Reports', 'DB Choice 08 · about 5 minutes', 'DBMS and SQL']],
    challenges: [],
  },
];
