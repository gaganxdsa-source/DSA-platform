/** Time Complexity, Bit Manipulation and 2D Arrays tracks. */
export const dsaPathPart1 = [
  // ------------------------------------------------------------ Time Complexity
  {
    slug: 'tc-big-o',
    track: 'time',
    order: 1,
    level: 'Basic',
    title: 'What is time complexity?',
    goal: 'Say how the running time of a piece of code grows as the input grows, using Big O.',
    blocks: [
      { type: 'analogy', title: 'Think of it like this', text: `You have to find a name in a phone book.
- Slow way: read every page from the start. 1000 names, up to 1000 checks. 1 million names, up to 1 million checks.
- Fast way: open the middle, decide left or right, repeat. 1 million names need only about 20 checks.

Time complexity does NOT measure seconds. It measures how the number of steps GROWS when the input gets bigger.` },
      { type: 'recipe', title: 'The Big O cheat sheet (best to worst)', text: `- O(1) constant: one step, whatever the size. (array index, formula)
- O(log N) logarithmic: halve the work each step. (binary search)
- O(N) linear: one pass. (loop over the array)
- O(N log N): the best sorting (merge sort).
- O(N^2) quadratic: a loop inside a loop. (bubble sort)
- O(2^N) exponential: try every subset. Only for tiny N.

Big O keeps only the biggest term and drops constants: 3N^2 + 5N + 20 is just O(N^2).` },
      { type: 'tip', title: 'Rule of thumb', text: `A computer does about 10^8 (100 million) simple steps per second, and a typical limit is 1 to 2 seconds.

Look at the constraint on N:
- N up to 10^5 -> you need O(N log N) or better.
- N up to 10^3 or 10^4 -> O(N^2) is fine.
- N up to 20 -> even O(2^N) works.
- N up to 10^18 -> you need O(log N) or O(1), so think maths or binary tricks.` },
    ],
    mistakes: ['Counting seconds instead of steps.', 'Forgetting that a loop inside a loop multiplies the counts.', 'Keeping constants: O(2N) is simply O(N).'],
    watch: [['What is Time Complexity', 'The idea'], ['Constant Time Complexity', 'O(1)'], ['Big O Notation', 'Big O, the one you will use'], ['Big Omega & Theta Notation', 'Just know they exist'], ['Common Complexities', 'The cheat-sheet list']],
    challenges: ['t-sum-n'],
  },
  {
    slug: 'tc-loops',
    track: 'time',
    order: 2,
    level: 'Basic',
    title: 'Counting steps in loops',
    goal: 'Look at a loop or nested loops and tell its time complexity, and also its extra memory (space).',
    blocks: [
      { type: 'recipe', title: 'How to count', text: `1. A single loop from 1 to N -> N steps -> O(N).
2. A loop that DOUBLES (i = i * 2) or HALVES (i = i / 2) -> O(log N).
3. A loop inside a loop -> multiply: N x N = O(N^2).
4. Two loops one after another (not inside) -> add them: N + N = O(N).
5. Inner loop that depends on the outer one (for j in i..N) -> about N^2 / 2 which is still O(N^2).` },
      { type: 'code', title: 'Spot the complexity', lang: 'python', code: `# O(N)
for i in range(n):
    print(i)

# O(N^2)
for i in range(n):
    for j in range(n):
        print(i, j)

# O(log N)  (i doubles each time)
i = 1
while i < n:
    i *= 2` },
      { type: 'idea', title: 'Space complexity', text: `Space complexity is the EXTRA memory your code uses (not counting the input).
- A few variables: O(1).
- A new array of size N: O(N).
- A recursive call that goes N deep uses N stack frames: O(N).` },
    ],
    mistakes: ['Thinking two nested loops are always N^2: check the loop bounds.', 'Forgetting the recursion stack when counting space.'],
    watch: [['Simple Loop Analysis', 'One loop'], ['Nested Loop 1 Analysis', 'Loop in a loop'], ['Nested Loop 2 Analysis', 'Changing bounds'], ['Nested Loop 3 Analysis', 'Harder nesting'], ['Space Complexity', 'Extra memory'], ['Time Complexity Questions', 'Try these on paper'], ['Time Complexity Solutions', 'Check your answers']],
    challenges: ['t-pair-count'],
  },
  {
    slug: 'tc-constraints',
    track: 'time',
    order: 3,
    level: 'Intermediate',
    title: 'Pick the right idea from the constraints',
    goal: 'Look at N in the problem and decide which approach will pass before writing any code.',
    blocks: [
      { type: 'recipe', title: 'The 3-question habit', text: `Before you code, ask:
1. How big can N get?
2. What does my simple solution cost? (count the loops)
3. Is that under about 10^8 steps? If not, find a faster idea.

Typical speed-ups: use a HashMap to avoid an inner loop, sort first, use two pointers, use binary search, use a formula, or stop at the square root.` },
      { type: 'tip', title: 'Where big inputs punish you', text: `Judges use hidden tests with the biggest N. A slow but correct solution passes the sample and the small tests, then says Time Limit Exceeded on the big ones. That is how marks are lost.` },
    ],
    mistakes: ['Submitting the brute force after it passes the samples without checking N.', 'Using int in Java/C++ when the answer needs 64 bits (long / long long).'],
    watch: [['How to approach Coding Questions', 'A good problem-solving routine', 'Others'], ['Input - Output', 'Reading input quickly', 'Others']],
    challenges: ['t-count-divisors', 'two-sum'],
  },

  // ------------------------------------------------------------ Bit Manipulation
  {
    slug: 'bit-basics',
    track: 'bits',
    order: 1,
    level: 'Basic',
    title: 'Binary and the bitwise operators',
    goal: 'Convert numbers to binary and use AND, OR, XOR, NOT and shifts correctly.',
    blocks: [
      { type: 'idea', title: 'Binary in one minute', text: `Normal numbers use 10 digits (0-9) and each place is worth 10x. Binary uses 2 digits (0 and 1) and each place is worth 2x: 1, 2, 4, 8, 16...

10 = 8 + 2 = 1010. A bit is one digit. The rightmost bit is "bit 0".` },
      { type: 'recipe', title: 'The operators', text: `- a & b (AND): 1 only if BOTH bits are 1. Use it to check or clear bits.
- a | b (OR): 1 if EITHER bit is 1. Use it to set bits.
- a ^ b (XOR): 1 if the bits are DIFFERENT. Same twice cancels out.
- ~a (NOT): flips every bit.
- a << k: shift left, same as multiplying by 2^k.
- a >> k: shift right, same as dividing by 2^k.` },
      { type: 'code', title: 'Try it', lang: 'python', code: `a, b = 12, 10        # 1100 and 1010
print(a & b)         # 8   (1000)
print(a | b)         # 14  (1110)
print(a ^ b)         # 6   (0110)
print(1 << 3)        # 8
print(20 >> 2)       # 5
print(n & 1)         # 1 if n is odd, 0 if even` },
    ],
    mistakes: ['Mixing up & (bitwise) with && (logical).', 'Forgetting that ~n is -(n + 1) in most languages.', 'Operator precedence: write brackets, e.g. (n & 1) == 1.'],
    watch: [['Introduction To Bit Manipulation', 'Why bits'], ['Binary Number System', 'Reading binary'], ['Bitwise Operators', 'The list'], ['Binary AND', 'AND'], ['Binary OR', 'OR'], ['Binary XOR', 'XOR'], ["Binary 1's Complement", 'NOT / complement'], ['Binary Left Shift', '<<'], ['Binary Right Shift', '>>'], ['Check If Odd Or Even', 'The n & 1 trick']],
    challenges: ['b-binary'],
  },
  {
    slug: 'bit-ith',
    track: 'bits',
    order: 2,
    level: 'Basic',
    title: 'Get, set, clear and update a single bit',
    goal: 'Read or change exactly one bit of a number using a mask.',
    blocks: [
      { type: 'recipe', title: 'Make a mask first', text: `mask = 1 << i is a number with only bit i switched on.

- Get bit i: (n & mask) != 0
- Set bit i: n | mask
- Clear bit i: n & ~mask
- Toggle bit i: n ^ mask
- Update bit i to value v: first clear it, then OR in (v << i).` },
      { type: 'code', title: 'Java version', lang: 'java', code: `static int getBit(int n, int i)    { return (n & (1 << i)) == 0 ? 0 : 1; }
static int setBit(int n, int i)    { return n | (1 << i); }
static int clearBit(int n, int i)  { return n & ~(1 << i); }
static int updateBit(int n, int i, int v) { return (n & ~(1 << i)) | (v << i); }` },
      { type: 'trace', title: 'Worked example', text: `n = 10 = 1010, i = 2
mask = 1 << 2 = 0100
get:    1010 & 0100 = 0000  -> 0
set:    1010 | 0100 = 1110  -> 14
clear:  1010 & 1011 = 1010  -> 10
toggle: 1010 ^ 0100 = 1110  -> 14` },
    ],
    mistakes: ['Counting bit positions from the left: they count from the RIGHT, starting at 0.', 'Forgetting to clear a bit before updating it.'],
    watch: [['Get ith Bit', 'AND with a mask'], ['Set ith Bit', 'OR with a mask'], ['Clear ith Bit', 'AND with ~mask'], ['Update ith Bit', 'Clear, then set'], ['Clear Last i Bits', 'Mask of ones'], ['Clear Range Of Bits', 'Two masks']],
    challenges: ['b-ith-bit-ops'],
  },
  {
    slug: 'bit-tricks',
    track: 'bits',
    order: 3,
    level: 'Intermediate',
    title: 'Power of 2, counting bits and XOR tricks',
    goal: 'Use n & (n - 1) and XOR to solve classic questions in a few lines.',
    blocks: [
      { type: 'recipe', title: 'The three tricks to remember', text: `1. n & (n - 1) removes the lowest 1 bit.
   - If the result is 0, n had only one bit, so n is a power of 2.
   - Repeating it until 0 counts the set bits.
2. a ^ a = 0 and a ^ 0 = a. So XOR-ing a list cancels everything that appears twice. Use it to find the single or the missing number.
3. Swap without a temporary: a ^= b; b ^= a; a ^= b.` },
      { type: 'code', title: 'Count set bits', lang: 'python', code: `def count_bits(n):
    count = 0
    while n:
        n &= n - 1      # drop the lowest 1
        count += 1
    return count` },
    ],
    mistakes: ['Saying 0 is a power of two.', 'Looping 32 times when a tiny loop would do: n & (n - 1) only loops once per set bit.'],
    watch: [['Swap 2 Numbers', 'XOR swap'], ['Check If A Number Is Power Of 2 Or Not', 'n & (n - 1)'], ['Count Set Bits In Number', 'Two ways'], ['Bit Manipulation Questions', 'Pen and paper'], ['Bit Manipulation Solutions', 'Check']],
    challenges: ['b-power-of-two', 'b-count-set-bits', 'b-missing-number', 'single-number'],
  },
  {
    slug: 'bit-fast-power',
    track: 'bits',
    order: 4,
    level: 'Intermediate',
    title: 'Fast exponentiation',
    goal: 'Compute A to the power B (mod M) in about log B steps, even when B is 10^18.',
    blocks: [
      { type: 'idea', title: 'The idea', text: `Write B in binary. For B = 13 = 1101: A^13 = A^8 x A^4 x A^1.

Keep squaring A (A, A^2, A^4, A^8...). Multiply a power into the answer only when the matching bit of B is 1.` },
      { type: 'code', title: 'The loop', lang: 'python', code: `def power(a, b, m):
    result = 1
    a %= m
    while b > 0:
        if b & 1:                 # last bit is 1
            result = result * a % m
        a = a * a % m             # square
        b >>= 1                   # next bit
    return result` },
      { type: 'code', title: 'In Java (use long)', lang: 'java', code: `static long power(long a, long b, long m) {
    long result = 1;
    a %= m;
    while (b > 0) {
        if ((b & 1) == 1) result = result * a % m;
        a = a * a % m;
        b >>= 1;
    }
    return result;
}` },
    ],
    mistakes: ['Using int: a * a overflows. Use long.', 'Forgetting % m after every multiplication.'],
    watch: [['Fast Exponetiation', 'The idea'], ['Fast Exponentiation Code', 'The code']],
    challenges: ['b-fast-power'],
  },

  // ------------------------------------------------------------ 2D Arrays
  {
    slug: 'a2-basics',
    track: 'arrays2d',
    order: 1,
    level: 'Basic',
    title: '2D arrays: create, read and loop',
    goal: 'Create a matrix, read it from input and visit every cell with nested loops.',
    blocks: [
      { type: 'analogy', title: 'Think of it like this', text: `A 2D array is a cinema seating chart. matrix[row][col] is "row 3, seat 5". Each row is itself a normal array.` },
      { type: 'code', title: 'Create, fill and print', lang: 'java', code: `int[][] a = new int[3][4];        // 3 rows, 4 columns, all zeros
Scanner sc = new Scanner(System.in);
for (int i = 0; i < 3; i++)
    for (int j = 0; j < 4; j++)
        a[i][j] = sc.nextInt();

System.out.println(a.length);        // number of rows
System.out.println(a[0].length);     // number of columns` },
      { type: 'code', title: 'Same in Python', lang: 'python', code: `r, c = map(int, input().split())
a = [list(map(int, input().split())) for _ in range(r)]
print(len(a), len(a[0]))` },
      { type: 'tip', title: 'Pattern to remember', text: `Row sum: keep i fixed, loop j.
Column sum: keep j fixed, loop i.
Whole matrix: loop i outside, j inside. That is O(rows x cols).` },
    ],
    mistakes: ['Swapping rows and columns: a[i][j] is row i, column j.', 'Using a.length for the number of columns: that is the number of rows.'],
    watch: [['Introduction To 2D Arrays', 'What it is'], ['Real Life Examples', 'Where you see it'], ['Representation of 2D Arrays', 'Picture it'], ['Creation of 2D Arrays', 'Code to create'], ['2D Array in Memory', 'Optional']],
    challenges: ['a2-row-col-sums', 'a2-transpose'],
  },
  {
    slug: 'a2-spiral-diagonal',
    track: 'arrays2d',
    order: 2,
    level: 'Intermediate',
    title: 'Spiral and diagonals',
    goal: 'Walk a matrix in a spiral and add the two diagonals without a double loop.',
    blocks: [
      { type: 'recipe', title: 'Spiral: shrink four borders', text: `Keep top, bottom, left, right.
1. Row top, left to right, then top++.
2. Column right, top to bottom, then right--.
3. Row bottom, right to left (only if top <= bottom), then bottom--.
4. Column left, bottom to top (only if left <= right), then left++.
Stop when the borders cross.` },
      { type: 'idea', title: 'Diagonals', text: `Primary diagonal cells: (i, i). Secondary: (i, n - 1 - i).
One loop over i is enough. When n is odd the centre is counted twice, so subtract it once.` },
    ],
    mistakes: ['Skipping the two safety checks before the bottom row and left column (single rows and columns break).', 'Counting the centre of an odd matrix twice.'],
    watch: [['Spiral Matrix', 'Idea'], ['Spiral Matrix Code', 'Code'], ['Diagonal Sum', 'Both diagonals']],
    challenges: ['a2-spiral', 'a2-diagonal-sum'],
  },
  {
    slug: 'a2-search',
    track: 'arrays2d',
    order: 3,
    level: 'Intermediate',
    title: 'Searching a sorted matrix',
    goal: 'Find a number in a row-and-column sorted matrix in O(rows + cols).',
    blocks: [
      { type: 'idea', title: 'The staircase', text: `Start in the TOP-RIGHT corner. That number is the biggest in its row and the smallest in its column.

- target smaller -> move left.
- target bigger -> move down.
- equal -> found.

Every move removes a whole row or column.` },
      { type: 'code', title: 'Code', lang: 'python', code: `i, j = 0, cols - 1
while i < rows and j >= 0:
    if a[i][j] == x:
        return (i, j)
    if x < a[i][j]:
        j -= 1
    else:
        i += 1
return (-1, -1)` },
    ],
    mistakes: ['Starting at the top-left: you cannot decide which way to go.', 'Going out of range: check i < rows and j >= 0.'],
    watch: [['Search In Sorted Matrix', 'Idea'], ['Search In Sorted Matrix Code', 'Code'], ['2D Arrays Questions', 'Practice PDF'], ['2D Arrays Solution', 'Answers']],
    challenges: ['a2-search-matrix'],
  },
];
