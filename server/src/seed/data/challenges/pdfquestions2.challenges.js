import { Rng, arrayInput, gridInput } from './helpers.js';

const mazeInput = (seed, n, openPercent) => {
  const r = new Rng(seed);
  const rows = Array.from({ length: n }, () => Array.from({ length: n }, () => (r.int(1, 100) <= openPercent ? 1 : 0)));
  rows[0][0] = 1;
  rows[n - 1][n - 1] = 1;
  return `${n}\n${rows.map((row) => row.join(' ')).join('\n')}\n`;
};
const matrixInput = (seed, rows, cols, high) => {
  const r = new Rng(seed);
  return gridInput(Array.from({ length: rows }, () => r.ints(cols, 1, high)));
};
const feeInput = (seed, n, high, fee) => `${n} ${fee}\n${new Rng(seed).ints(n, 1, high).join(' ')}\n`;
const cuboidInput = (seed, n, high) => {
  const r = new Rng(seed);
  return `${n}\n${Array.from({ length: n }, () => r.ints(3, 1, high).join(' ')).join('\n')}\n`;
};
const KNIGHT = 'dirs = [(2, 1), (1, 2), (-1, 2), (-2, 1), (-2, -1), (-1, -2), (1, -2), (2, -1)]';

/** Coding versions of the questions in the course Backtracking and DP question PDFs. */
export const pdfBacktrackingChallenges = [
  {
    slug: 'pdf-bt-rat-maze',
    title: 'Rat in a Maze (All Paths)',
    difficulty: 'Medium',
    topic: 'backtracking',
    statement:
      'A rat starts at the top-left cell (0, 0) of an N x N maze and wants to reach the bottom-right cell (N-1, N-1). A cell with 1 is open and a cell with 0 is blocked. The rat may move Down (D), Left (L), Right (R) or Up (U) and may not step on a cell it has already used in the current path. Print every possible path as a string of moves.',
    inputFormat: 'Line 1: N. Then N lines with N numbers (0 or 1) each.',
    outputFormat: 'Each path on its own line. Try the moves in the order D, L, R, U, so paths come out in that order. Print -1 if there is no path (or the start or end is blocked).',
    constraints: ['1 <= N <= 5'],
    samples: [
      { input: '4\n1 0 0 0\n1 1 0 1\n0 1 0 0\n1 1 1 1\n', output: 'DRDDRR\n', explanation: 'Down, right, down, down, right, right is the only way.' },
      { input: '2\n1 0\n0 1\n', output: '-1\n', explanation: 'Both ways out of the start are blocked.' },
    ],
    simple: `The rat stands on a cell and tries each direction in turn. This is backtracking:

1. Mark the cell as used.
2. Try Down, Left, Right, Up. For each one that is open, not used and inside the maze, add its letter to the path and do the same job from the new cell.
3. When you come back, UNMARK the cell and remove the letter, so other paths may use that cell.

- Base case: you are standing on the bottom-right cell. Save the path and return.

If nothing was saved at the end, print -1.`,
    hints: ['Keep a visited grid and a path string.', 'Unmark the cell when you return from the recursion.'],
    approach: 'solve(r, c, path): if (r, c) is the goal, record the path. Mark visited, try D, L, R, U on open unvisited cells, then unmark.',
    time: 'O(4^(N*N)) in the worst case',
    space: 'O(N*N)',
    python: `import sys
sys.setrecursionlimit(10000)
data = sys.stdin.read().split()
n = int(data[0])
g = [[int(data[1 + i * n + j]) for j in range(n)] for i in range(n)]
seen = [[False] * n for _ in range(n)]
paths = []
moves = [("D", 1, 0), ("L", 0, -1), ("R", 0, 1), ("U", -1, 0)]

def go(r, c, path):
    if r == n - 1 and c == n - 1:
        paths.append(path)
        return
    seen[r][c] = True
    for letter, dr, dc in moves:
        nr, nc = r + dr, c + dc
        if 0 <= nr < n and 0 <= nc < n and g[nr][nc] == 1 and not seen[nr][nc]:
            go(nr, nc, path + letter)
    seen[r][c] = False

if g[0][0] == 1 and g[n - 1][n - 1] == 1:
    go(0, 0, "")
print("\\n".join(paths) if paths else -1)
`,
    tests: ['1\n1\n', '1\n0\n', '2\n1 1\n1 1\n', '3\n1 1 1\n1 1 1\n1 1 1\n', '3\n1 0 1\n1 1 1\n0 0 1\n', mazeInput(41, 4, 80), mazeInput(42, 5, 70), mazeInput(43, 5, 85), mazeInput(44, 4, 60)],
  },
  {
    slug: 'pdf-bt-keypad',
    title: 'Keypad Combinations',
    difficulty: 'Easy',
    topic: 'backtracking',
    statement:
      'A phone keypad maps 2 to "abc", 3 to "def", 4 to "ghi", 5 to "jkl", 6 to "mno", 7 to "pqrs", 8 to "tuv" and 9 to "wxyz". Given a string of digits from 2 to 9, print every letter combination the number could stand for.',
    inputFormat: 'A single string of 1 to 6 digits, each from 2 to 9.',
    outputFormat: 'One combination per line, in the order you get by taking the letters of each digit left to right (so "ad" comes before "ae").',
    constraints: ['1 <= length <= 6'],
    samples: [
      { input: '23\n', output: 'ad\nae\naf\nbd\nbe\nbf\ncd\nce\ncf\n', explanation: '2 gives a, b, c and 3 gives d, e, f. Pair every choice.' },
      { input: '2\n', output: 'a\nb\nc\n', explanation: 'One digit, three letters.' },
    ],
    simple: `For every digit you have a small choice of letters. Pick one letter, move to the next digit, pick again. When you have used up all digits, you have one finished word.

- Base case: you have chosen a letter for every digit, so print the word.
- Recursive step: for each letter of the current digit, add it and call the function for the next digit. The word is built fresh on the way back (that is the "backtrack").`,
    hints: ['Keep a list that maps each digit to its letters.', 'solve(i, word): if i == len(digits) print word.'],
    approach: 'solve(i, word): if i == n print the word; for each letter of digits[i], solve(i + 1, word + letter).',
    time: 'O(4^n x n)',
    space: 'O(n)',
    python: `import sys
keys = {"2": "abc", "3": "def", "4": "ghi", "5": "jkl", "6": "mno", "7": "pqrs", "8": "tuv", "9": "wxyz"}
digits = sys.stdin.readline().strip()
out = []

def solve(i, word):
    if i == len(digits):
        out.append(word)
        return
    for letter in keys[digits[i]]:
        solve(i + 1, word + letter)

solve(0, "")
print("\\n".join(out))
`,
    tests: ['2\n', '7\n', '9\n', '23\n', '79\n', '234\n', '7979\n', '23456\n', '999999\n', '222222\n'],
  },
  {
    slug: 'pdf-bt-knights-tour',
    title: "Knight's Tour",
    difficulty: 'Hard',
    topic: 'backtracking',
    statement:
      "A knight stands on the top-left square (row 0, column 0) of an N x N board. Moving like a chess knight, it must visit every square exactly once. Number the squares in the order they are visited, starting with 0 on the first square. Always try the knight's moves in this exact order, as (row change, column change): (2, 1), (1, 2), (-1, 2), (-2, 1), (-2, -1), (-1, -2), (1, -2), (2, -1). Print the board for the first complete tour your search finds.",
    inputFormat: 'A single integer N.',
    outputFormat: 'N lines with N visit numbers each, separated by single spaces. If no tour exists print "No solution".',
    constraints: ['1 <= N <= 5'],
    samples: [
      { input: '1\n', output: '0\n', explanation: 'One square, already visited.' },
      { input: '3\n', output: 'No solution\n', explanation: 'On a 3 x 3 board the knight cannot reach every square.' },
    ],
    simple: `Same idea as N Queens: place one step, go deeper, and if you get stuck, undo and try the next option.

- Put the knight on a square and write its step number there.
- For each of the 8 moves (in the fixed order), if the new square is on the board and still empty, move there and try to finish the tour from it.
- If the deeper call succeeds, stop. If not, erase the number you wrote and try the next move.

- Base case: step number N x N means every square is filled. Success.`,
    hints: ['board[r][c] = -1 means not visited yet.', 'Return True from the recursion as soon as a full tour is found, so you print only the first one.'],
    approach: 'tour(r, c, step): board[r][c] = step; if step == N*N - 1 return True; for each move, if the square is empty and tour(...) is True return True; board[r][c] = -1; return False.',
    time: 'O(8^(N*N)) worst case',
    space: 'O(N*N)',
    python: `import sys
sys.setrecursionlimit(10000)
n = int(sys.stdin.read().split()[0])
${KNIGHT}
board = [[-1] * n for _ in range(n)]

def tour(r, c, step):
    board[r][c] = step
    if step == n * n - 1:
        return True
    for dr, dc in dirs:
        nr, nc = r + dr, c + dc
        if 0 <= nr < n and 0 <= nc < n and board[nr][nc] == -1 and tour(nr, nc, step + 1):
            return True
    board[r][c] = -1
    return False

if tour(0, 0, 0):
    for row in board:
        print(*row)
else:
    print("No solution")
`,
    tests: ['1\n', '2\n', '3\n', '4\n', '5\n'],
  },
];

export const pdfDpChallenges = [
  {
    slug: 'pdf-dp-tribonacci',
    title: 'Tribonacci Numbers',
    difficulty: 'Easy',
    topic: 'dp',
    statement: 'The Tribonacci series is like Fibonacci, but each term is the sum of the three terms before it: a(n) = a(n-1) + a(n-2) + a(n-3), with a(0) = 0, a(1) = 0 and a(2) = 1. Print the first N terms.',
    inputFormat: 'A single integer N.',
    outputFormat: 'The first N terms a(0) to a(N-1), separated by spaces.',
    constraints: ['1 <= N <= 60'],
    samples: [
      { input: '5\n', output: '0 0 1 1 2\n', explanation: 'a(3) = 0 + 0 + 1 = 1 and a(4) = 0 + 1 + 1 = 2.' },
      { input: '10\n', output: '0 0 1 1 2 4 7 13 24 44\n', explanation: 'Each term is the sum of the three before it.' },
    ],
    simple: `It is Fibonacci with one more term in the sum. The plain recursive version repeats the same work again and again, so store each answer in an array the first time you work it out (memoisation), or just fill the array from the start (tabulation).

dp[0] = 0, dp[1] = 0, dp[2] = 1, then dp[i] = dp[i-1] + dp[i-2] + dp[i-3].`,
    hints: ['Make an array of size N (at least 3) and fill it left to right.', 'Print only the first N values.'],
    approach: 'Tabulation: dp[i] = dp[i-1] + dp[i-2] + dp[i-3]. Use 64-bit numbers in Java or C++ (values reach about 10^16).',
    time: 'O(n)',
    space: 'O(n)',
    python: `n = int(input())
dp = [0, 0, 1]
while len(dp) < n:
    dp.append(dp[-1] + dp[-2] + dp[-3])
print(*dp[:n])
`,
    tests: ['1\n', '2\n', '3\n', '4\n', '5\n', '10\n', '20\n', '40\n', '60\n'],
  },
  {
    slug: 'pdf-dp-balanced-parentheses',
    title: 'Generate Balanced Parentheses',
    difficulty: 'Medium',
    topic: 'dp',
    statement: 'Given N pairs of parentheses, print every string of length 2N in which the parentheses are balanced (every "(" is closed by a later ")").',
    inputFormat: 'A single integer N.',
    outputFormat: 'One string per line, in dictionary order where "(" comes before ")".',
    constraints: ['1 <= N <= 8'],
    samples: [
      { input: '1\n', output: '()\n', explanation: 'Only one way.' },
      { input: '2\n', output: '(())\n()()\n', explanation: 'Two ways for two pairs.' },
    ],
    simple: `Build the string one character at a time and keep two counters: how many "(" you have used and how many ")" you have used.

- You may add "(" while you have used fewer than N of them.
- You may add ")" only when you have used more "(" than ")" (otherwise it would close nothing).
- Base case: the string has length 2N. Print it.

Trying "(" before ")" gives the strings already in dictionary order.`,
    hints: ['solve(open, close, text).', 'Never let close become bigger than open.'],
    approach: 'solve(open, close, text): if open == n and close == n record text; if open < n solve(open + 1, ...); if close < open solve(..., close + 1, ...).',
    time: 'O(4^n / sqrt(n))',
    space: 'O(n)',
    python: `n = int(input())
out = []

def solve(opened, closed, text):
    if opened == n and closed == n:
        out.append(text)
        return
    if opened < n:
        solve(opened + 1, closed, text + "(")
    if closed < opened:
        solve(opened, closed + 1, text + ")")

solve(0, 0, "")
print("\\n".join(out))
`,
    tests: ['1\n', '2\n', '3\n', '4\n', '5\n', '6\n', '7\n', '8\n'],
  },
  {
    slug: 'pdf-dp-stock-fee',
    title: 'Best Time to Trade Stocks with a Fee',
    difficulty: 'Medium',
    topic: 'dp',
    statement: 'You are given the price of a stock on each day and a transaction fee. You may buy and sell as many times as you like, but you can hold at most one share at a time, and every sale costs the fee. Print the maximum profit.',
    inputFormat: 'Line 1: N and the fee. Line 2: N prices.',
    outputFormat: 'A single integer, the maximum profit (0 if no trade is worth it).',
    constraints: ['1 <= N <= 100000', '1 <= price <= 10000', '0 <= fee <= 10000'],
    samples: [
      { input: '6 2\n6 1 7 2 8 4\n', output: '8\n', explanation: 'Buy at 1, sell at 7 (profit 6 - 2 = 4). Buy at 2, sell at 8 (profit 6 - 2 = 4). Total 8.' },
      { input: '6 1\n7 1 5 3 6 4\n', output: '5\n', explanation: 'Buy at 1, sell at 5 (3). Buy at 3, sell at 6 (2). Total 5.' },
    ],
    simple: `On every day you are in one of two states:
- cash: you hold no share, and this is the most money you can have.
- hold: you hold one share, and this is the most money you can have.

Each new price updates both:
- cash = max(cash, hold + price - fee)   (do nothing, or sell today)
- hold = max(hold, cash - price)         (do nothing, or buy today)

The answer is cash on the last day. Two numbers are enough; no array is needed.`,
    hints: ['Start with cash = 0 and hold = -price[0].', 'Pay the fee only when you sell.'],
    approach: 'cash = 0, hold = -p[0]. For each price: cash = max(cash, hold + p - fee); hold = max(hold, cash - p). Answer: cash.',
    time: 'O(n)',
    space: 'O(1)',
    python: `import sys
data = sys.stdin.read().split()
n, fee = int(data[0]), int(data[1])
p = [int(x) for x in data[2:2 + n]]
cash, hold = 0, -p[0]
for price in p[1:]:
    cash = max(cash, hold + price - fee)
    hold = max(hold, cash - price)
print(cash)
`,
    tests: ['1 0\n5\n', '2 0\n1 5\n', '2 10\n1 5\n', '5 3\n5 4 3 2 1\n', feeInput(51, 10, 20, 2), feeInput(52, 200, 100, 5), feeInput(53, 1000, 10000, 100), feeInput(54, 100000, 10000, 50)],
  },
  {
    slug: 'pdf-dp-longest-path-matrix',
    title: 'Longest Increasing Path from the Corner',
    difficulty: 'Medium',
    topic: 'dp',
    statement: 'You start at the top-left cell (0, 0) of an N x M matrix. From cell (i, j) you may move right to (i, j+1) or down to (i+1, j), but only if the new cell holds a strictly bigger number. Print the greatest number of cells on any such path, counting the first cell.',
    inputFormat: 'Line 1: N and M. Then N lines with M integers each.',
    outputFormat: 'A single integer, the longest path length.',
    constraints: ['1 <= N, M <= 500', '1 <= value <= 10^9'],
    samples: [
      { input: '4 4\n1 2 3 4\n2 2 3 4\n3 2 3 4\n4 5 6 7\n', output: '7\n', explanation: 'The path 1, 2, 3, 4, 5, 6, 7 goes down the left column, then right along the bottom row.' },
      { input: '2 2\n1 2\n3 4\n', output: '3\n', explanation: 'Either 1, 2, 4 or 1, 3, 4.' },
    ],
    simple: `Let best(i, j) be the longest path that starts at cell (i, j). From a cell you can look right and look down:

best(i, j) = 1 + the larger of best(i, j+1) (if that cell is bigger) and best(i+1, j) (if that cell is bigger). If you cannot move, best is 1.

Work out the grid from the bottom-right corner back to the top-left so every cell you need is already known. The answer is best(0, 0).`,
    hints: ['Fill the table from the last row and last column going backwards.', 'If neither neighbour is bigger, the value is 1.'],
    approach: 'dp[i][j] = 1 + max(dp[i][j+1] if a[i][j+1] > a[i][j], dp[i+1][j] if a[i+1][j] > a[i][j]); iterate i, j in reverse. Answer dp[0][0].',
    time: 'O(N x M)',
    space: 'O(N x M)',
    python: `import sys
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
a = [[int(data[2 + i * m + j]) for j in range(m)] for i in range(n)]
dp = [[1] * m for _ in range(n)]
for i in range(n - 1, -1, -1):
    for j in range(m - 1, -1, -1):
        best = 0
        if j + 1 < m and a[i][j + 1] > a[i][j]:
            best = max(best, dp[i][j + 1])
        if i + 1 < n and a[i + 1][j] > a[i][j]:
            best = max(best, dp[i + 1][j])
        dp[i][j] = 1 + best
print(dp[0][0])
`,
    tests: ['1 1\n5\n', '1 4\n1 2 3 4\n', '3 1\n3 2 1\n', matrixInput(61, 3, 3, 9), matrixInput(62, 6, 8, 50), matrixInput(63, 30, 30, 100), matrixInput(64, 200, 300, 1000000000), matrixInput(65, 500, 500, 20)],
  },
  {
    slug: 'pdf-dp-count-parentheses',
    title: 'Number of Balanced Parentheses',
    difficulty: 'Medium',
    topic: 'dp',
    statement: 'Given N pairs of parentheses, count how many different balanced strings can be made (you do not need to print them).',
    inputFormat: 'A single integer N.',
    outputFormat: 'A single integer, the count.',
    constraints: ['1 <= N <= 30'],
    samples: [{ input: '4\n', output: '14\n', explanation: 'There are 14 balanced strings with four pairs.' }, { input: '3\n', output: '5\n', explanation: '((())), (()()), (())(), ()(()), ()()().' }],
    simple: `Looking at the string from the left, the very first "(" is closed by some ")". Everything between them is a balanced string, and everything after is another balanced string.

If k pairs sit inside, then N - 1 - k pairs sit after:

count(N) = sum over k from 0 to N-1 of count(k) x count(N - 1 - k), and count(0) = 1.

These are the Catalan numbers. Store each count(k) once in an array so it is never recomputed.`,
    hints: ['count(0) = 1 and count(1) = 1.', 'Use a loop inside a loop, or memoisation.'],
    approach: 'dp[0] = 1; dp[i] = sum(dp[k] * dp[i - 1 - k] for k in 0..i-1). Answer dp[N]. Values reach about 3.8 x 10^15 for N = 30, so use 64-bit numbers.',
    time: 'O(n^2)',
    space: 'O(n)',
    python: `n = int(input())
dp = [1] + [0] * n
for i in range(1, n + 1):
    dp[i] = sum(dp[k] * dp[i - 1 - k] for k in range(i))
print(dp[n])
`,
    tests: ['1\n', '2\n', '3\n', '4\n', '5\n', '10\n', '20\n', '30\n'],
  },
  {
    slug: 'pdf-dp-equal-partition',
    title: 'Split into Two Equal Subsets',
    difficulty: 'Medium',
    topic: 'dp',
    statement: 'Given N positive integers, decide whether they can be split into two groups with exactly the same sum. Every number must go into one of the two groups.',
    inputFormat: 'Line 1: N. Line 2: N integers.',
    outputFormat: 'YES or NO.',
    constraints: ['1 <= N <= 200', '1 <= value <= 100'],
    samples: [
      { input: '4\n1 5 11 5\n', output: 'YES\n', explanation: '{1, 5, 5} and {11} both add up to 11.' },
      { input: '4\n1 2 3 5\n', output: 'NO\n', explanation: 'The total is 11, which is odd, so it cannot be halved.' },
    ],
    simple: `If the total is odd, the answer is NO straight away. Otherwise you only have to find some subset that adds up to half of the total: the rest then adds up to the other half.

That is the subset-sum problem. Keep a table can[s] meaning "some subset of the numbers seen so far adds up to s". For each number x, go through s from the target down to x and set can[s] = can[s] or can[s - x]. Going downwards makes sure each number is used at most once.`,
    hints: ['Odd total means NO.', 'Loop s downwards so a number is not used twice.'],
    approach: 'target = total / 2; can[0] = True; for x in nums: for s from target down to x: can[s] |= can[s - x]. Answer can[target].',
    time: 'O(n x total)',
    space: 'O(total)',
    python: `import sys
data = sys.stdin.read().split()
n = int(data[0])
nums = [int(x) for x in data[1:1 + n]]
total = sum(nums)
if total % 2:
    print("NO")
else:
    target = total // 2
    can = [False] * (target + 1)
    can[0] = True
    for x in nums:
        for s in range(target, x - 1, -1):
            if can[s - x]:
                can[s] = True
    print("YES" if can[target] else "NO")
`,
    tests: ['1\n7\n', '2\n3 3\n', '3\n1 1 1\n', '4\n2 2 2 9\n', arrayInput(new Rng(71).ints(10, 1, 10)), arrayInput(new Rng(72).ints(40, 1, 100)), arrayInput(new Rng(73).ints(200, 1, 100)), arrayInput(new Rng(74).ints(199, 2, 100).map((x) => x * 2)), arrayInput([100, 100, 100, 100, 99, 1, 100])],
  },
  {
    slug: 'pdf-dp-mountain-array',
    title: 'Fewest Removals to Make a Mountain',
    difficulty: 'Hard',
    topic: 'dp',
    statement:
      'A mountain array has at least 3 numbers, strictly increases up to a peak, and then strictly decreases (the peak is neither the first nor the last number). Given an array, print the fewest numbers you must remove (keeping the rest in order) so that what remains is a mountain. It is guaranteed that a mountain can be made.',
    inputFormat: 'Line 1: N. Line 2: N integers.',
    outputFormat: 'A single integer, the minimum number of removals.',
    constraints: ['3 <= N <= 1000', '1 <= value <= 10^9'],
    samples: [
      { input: '5\n1 3 1 4 2\n', output: '1\n', explanation: 'Remove the second 1 to leave 1 3 4 2, which rises to 4 and then falls. No mountain here is longer than 4.' },
      { input: '8\n2 1 1 5 6 2 3 1\n', output: '3\n', explanation: 'Keep 1 5 6 3 1 (5 numbers).' },
    ],
    simple: `Find the LONGEST mountain you can keep. The answer is N minus its length.

For every position i work out two numbers:
- inc[i]: the longest strictly increasing subsequence that ENDS at i.
- dec[i]: the longest strictly decreasing subsequence that STARTS at i.

If both are bigger than 1, position i can be a peak, and the mountain through it has inc[i] + dec[i] - 1 numbers (the peak is counted twice). Take the biggest of those.`,
    hints: ['A peak needs a rise before it and a fall after it, so inc[i] and dec[i] must both be at least 2.', 'Compute dec from the right side, just like inc from the left.'],
    approach: 'inc[i] = 1 + max(inc[j] for j < i with a[j] < a[i]); dec[i] = 1 + max(dec[j] for j > i with a[j] < a[i]). best = max(inc[i] + dec[i] - 1) where both > 1. Answer n - best.',
    time: 'O(n^2)',
    space: 'O(n)',
    python: `import sys
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
inc = [1] * n
dec = [1] * n
for i in range(n):
    for j in range(i):
        if a[j] < a[i]:
            inc[i] = max(inc[i], inc[j] + 1)
for i in range(n - 1, -1, -1):
    for j in range(n - 1, i, -1):
        if a[j] < a[i]:
            dec[i] = max(dec[i], dec[j] + 1)
best = max(inc[i] + dec[i] - 1 for i in range(n) if inc[i] > 1 and dec[i] > 1)
print(n - best)
`,
    tests: ['3\n1 2 1\n', '5\n1 2 3 2 1\n', '6\n1 2 3 4 3 1\n', '5\n4 3 1 2 1\n', arrayInput([1, 2, 3, 4, 4, 3, 2, 1]), arrayInput(new Rng(81).ints(30, 1, 50)), arrayInput(new Rng(82).ints(200, 1, 1000)), arrayInput(new Rng(83).ints(1000, 1, 1000000000))],
  },
  {
    slug: 'pdf-dp-box-stacking',
    title: 'Box Stacking (Tallest Tower)',
    difficulty: 'Hard',
    topic: 'dp',
    statement:
      'You have N cuboids, each given as width, length and height. You may turn a cuboid any way you like (so its three sides can be used as width, length or height in any order). Cuboid A can be placed on top of cuboid B only if every side of A is less than or equal to the matching side of B after turning. Print the tallest tower you can build.',
    inputFormat: 'Line 1: N. Then N lines with three integers (the sides of one cuboid).',
    outputFormat: 'A single integer, the tallest possible height.',
    constraints: ['1 <= N <= 100', '1 <= side <= 100'],
    samples: [
      { input: '3\n50 45 20\n95 37 53\n45 23 12\n', output: '190\n', explanation: 'Stack 45x23x12 turned so its height is 45, then 50x45x20 (height 50), then 95x53x37 (height 95): 190.' },
      { input: '2\n38 25 45\n76 35 3\n', output: '76\n', explanation: 'Only one of the cuboids can be used with its height of 76.' },
    ],
    simple: `Make every cuboid as tall as it can be by sorting its three sides, then use the largest side as the height. A cuboid that fits on another can always be turned so the sorted sides fit too, so this loses nothing.

Now sort all cuboids by their sorted sides. This is the longest increasing subsequence idea: dp[i] is the best tower with cuboid i at the BOTTOM of what you have built so far.

dp[i] = height(i) + the biggest dp[j] among earlier cuboids j that fit on it (all three sorted sides of j are <= those of i).`,
    hints: ['Sort the three sides inside each cuboid first.', 'Then sort the list of cuboids, and do the longest-increasing-subsequence style loop.'],
    approach: 'Sort each cuboid, sort the list. dp[i] = c[i][2] + max(dp[j] for j < i if all sides of c[j] <= c[i]). Answer max(dp).',
    time: 'O(n^2)',
    space: 'O(n)',
    python: `import sys
data = sys.stdin.read().split()
n = int(data[0])
c = sorted(sorted(int(x) for x in data[1 + 3 * i:4 + 3 * i]) for i in range(n))
dp = [0] * n
for i in range(n):
    dp[i] = c[i][2]
    for j in range(i):
        if c[j][0] <= c[i][0] and c[j][1] <= c[i][1] and c[j][2] <= c[i][2]:
            dp[i] = max(dp[i], dp[j] + c[i][2])
print(max(dp))
`,
    tests: ['1\n3 4 5\n', '2\n1 1 1\n1 1 1\n', '3\n10 10 10\n5 5 5\n1 2 3\n', cuboidInput(91, 5, 20), cuboidInput(92, 20, 50), cuboidInput(93, 60, 100), cuboidInput(94, 100, 100)],
  },
];
