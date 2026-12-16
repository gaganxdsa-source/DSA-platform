import { Rng, arrayInput, gridInput } from './helpers.js';

const PY_HEAD = `import sys
sys.setrecursionlimit(100000)
data = sys.stdin.read().split()
`;

const rows = (rng, r, c, lo, hi) => Array.from({ length: r }, () => rng.ints(c, lo, hi));
const maze = (rng, r, c, wallPercent) =>
  Array.from({ length: r }, (_, i) => Array.from({ length: c }, (_, j) => ((i === 0 && j === 0) || (i === r - 1 && j === c - 1) ? 0 : rng.int(1, 100) <= wallPercent ? 1 : 0)));

export const dpChallenges = [
  {
    slug: 'd-fibonacci-memo',
    title: 'Fibonacci, the Fast Way',
    difficulty: 'Easy',
    topic: 'dp',
    statement: 'Print F(N) where F(0) = 0, F(1) = 1 and F(n) = F(n-1) + F(n-2). N can be up to 90, so plain recursion (which repeats work) will be far too slow.',
    inputFormat: 'A single integer N.',
    outputFormat: 'A single integer: F(N).',
    constraints: ['0 <= N <= 90'],
    samples: [{ input: '10\n', output: '55\n' }],
    simple: `You already solved Fibonacci with plain recursion. It repeated the same work again and again: F(3) was computed many times.

Dynamic Programming idea in one line: "Write down an answer the first time you compute it, and look it up the next time."

Two ways to do it:
- Memoization (top-down): keep your recursion, but add a notebook (a dictionary/array). Before computing F(n), check if it is already in the notebook.
- Tabulation (bottom-up): no recursion. Fill an array from F(0) upwards: f[i] = f[i-1] + f[i-2].

Either way each value is computed once, so it takes about 90 steps instead of billions.`,
    hints: ['Create an array f of size n + 1.', 'f[0] = 0, f[1] = 1, then f[i] = f[i-1] + f[i-2].', 'Use long in Java/C++: F(90) is about 2.9 x 10^18.'],
    approach: 'Tabulation: fill f[0..n] left to right. Each cell depends on the two before it.',
    time: 'O(n)',
    space: 'O(n), or O(1) with two variables',
    python: `${PY_HEAD}n = int(data[0])
f = [0, 1] + [0] * max(0, n - 1)
for i in range(2, n + 1):
    f[i] = f[i - 1] + f[i - 2]
print(f[n])
`,
    tests: ['0\n', '1\n', '2\n', '30\n', '50\n', '75\n', '90\n'],
  },
  {
    slug: 'd-climb-stairs',
    title: 'Climbing Stairs',
    difficulty: 'Easy',
    topic: 'dp',
    statement: 'You climb a staircase with N steps, taking 1 or 2 steps at a time. In how many different ways can you reach the top?',
    inputFormat: 'A single integer N.',
    outputFormat: 'A single integer: the number of ways.',
    constraints: ['1 <= N <= 45'],
    samples: [{ input: '5\n', output: '8\n', explanation: 'Ways to reach step 5 = ways to reach 4 + ways to reach 3 = 5 + 3.' }],
    simple: `To stand on step n, your LAST move was either a 1-step from n-1, or a 2-step from n-2. So:

ways(n) = ways(n - 1) + ways(n - 2)

That is the Fibonacci pattern in disguise. Spotting "the last move was one of a few options" is how you write most DP formulas.

- Base cases: ways(1) = 1, ways(2) = 2.
- Fill an array dp[1..n] from left to right.

Recipe for any DP problem: (1) say what dp[i] means in words, (2) find how dp[i] depends on smaller values, (3) fix the starting values, (4) decide the order to fill.`,
    hints: ['dp[i] = number of ways to reach step i.', 'dp[i] = dp[i-1] + dp[i-2].'],
    approach: 'Tabulation with dp[1] = 1, dp[2] = 2 and dp[i] = dp[i-1] + dp[i-2].',
    time: 'O(n)',
    space: 'O(n)',
    python: `${PY_HEAD}n = int(data[0])
dp = [0, 1, 2] + [0] * n
for i in range(3, n + 1):
    dp[i] = dp[i - 1] + dp[i - 2]
print(dp[n])
`,
    tests: ['1\n', '2\n', '3\n', '10\n', '30\n', '45\n'],
  },
  {
    slug: 'd-house-robber',
    title: 'Maximum Sum With No Two Neighbours',
    difficulty: 'Medium',
    topic: 'dp',
    statement: 'A street has N houses with money A[i] in each. You cannot rob two houses that are next to each other. Print the maximum money you can rob.',
    inputFormat: 'First line: N.\nSecond line: N non-negative integers.',
    outputFormat: 'A single integer: the maximum amount.',
    constraints: ['1 <= N <= 100000', '0 <= A[i] <= 10000'],
    samples: [{ input: '4\n1 2 3 1\n', output: '4\n', explanation: 'Rob houses 1 and 3 for 1 + 3 = 4.' }],
    simple: `Standing at house i you have two choices:
- Skip it: your best stays what it was at house i - 1.
- Rob it: you get A[i] plus the best you had at house i - 2 (you must have skipped i - 1).

dp[i] = max(dp[i-1], A[i] + dp[i-2])

You always pick the better of the two. dp[i] means "the best money using only the first i houses".

Notice you only ever look at the last two values, so two variables are enough instead of a whole array.`,
    hints: ['dp[i] = best money from houses 0..i.', 'max(skip, take) where take = A[i] + dp[i-2].'],
    approach: 'Keep prev2 and prev1. For each house: current = max(prev1, prev2 + A[i]).',
    time: 'O(n)',
    space: 'O(1)',
    python: `${PY_HEAD}n = int(data[0])
a = list(map(int, data[1:1 + n]))
prev2, prev1 = 0, 0
for x in a:
    prev2, prev1 = prev1, max(prev1, prev2 + x)
print(prev1)
`,
    tests: ['1\n5\n', '2\n3 9\n', '5\n2 7 9 3 1\n', '6\n0 0 0 0 0 0\n', arrayInput(new Rng(21).ints(1000, 0, 10000)), arrayInput(new Rng(22).ints(100000, 0, 10000))],
  },
  {
    slug: 'd-min-cost-stairs',
    title: 'Minimum Cost Climbing Stairs',
    difficulty: 'Easy',
    topic: 'dp',
    statement:
      'Each step i has a cost[i]. Once you pay the cost of a step you can climb 1 or 2 steps. You may start on step 0 or step 1. The top is one position past the last step. Print the minimum total cost to reach the top.',
    inputFormat: 'First line: N, the number of steps.\nSecond line: N integers, the costs.',
    outputFormat: 'A single integer: the minimum cost.',
    constraints: ['2 <= N <= 100000', '0 <= cost[i] <= 1000'],
    samples: [{ input: '3\n10 15 20\n', output: '15\n', explanation: 'Start on step 1 (cost 15) and jump 2 steps to the top.' }],
    simple: `Think of dp[i] as "cheapest cost to be standing on step i (before paying for it)".

You arrive at step i from i - 1 (paying cost[i-1]) or from i - 2 (paying cost[i-2]):

dp[i] = min(dp[i-1] + cost[i-1], dp[i-2] + cost[i-2])

The top is position N. Start: dp[0] = dp[1] = 0 because you may start on either step for free (you pay when you LEAVE a step).`,
    hints: ['Answer is dp[n] where n is the position past the last step.', 'dp[0] = dp[1] = 0.'],
    approach: 'dp[i] = min(dp[i-1] + cost[i-1], dp[i-2] + cost[i-2]); answer dp[n].',
    time: 'O(n)',
    space: 'O(n)',
    python: `${PY_HEAD}n = int(data[0])
cost = list(map(int, data[1:1 + n]))
dp = [0] * (n + 1)
for i in range(2, n + 1):
    dp[i] = min(dp[i - 1] + cost[i - 1], dp[i - 2] + cost[i - 2])
print(dp[n])
`,
    tests: ['2\n5 3\n', '3\n10 15 20\n', '10\n1 100 1 1 1 100 1 1 100 1\n', arrayInput(new Rng(31).ints(500, 0, 1000)), arrayInput(new Rng(32).ints(100000, 0, 1000))],
  },
  {
    slug: 'd-grid-paths',
    title: 'Grid Paths',
    difficulty: 'Easy',
    topic: 'dp',
    statement: 'A robot stands at the top-left of an R x C grid and wants to reach the bottom-right. It can only move right or down. Count the number of different paths.',
    inputFormat: 'One line with two integers R and C.',
    outputFormat: 'A single integer: the number of paths.',
    constraints: ['1 <= R, C <= 16'],
    samples: [{ input: '3 3\n', output: '6\n', explanation: 'Every path has 2 rights and 2 downs in some order: 4!/(2!2!) = 6.' }],
    simple: `To enter a cell you came from the cell ABOVE it or the cell to its LEFT. So:

paths(r, c) = paths(r-1, c) + paths(r, c-1)

- The whole first row and first column are 1 (only one way to get there: straight).
- Fill the table row by row. Each cell is the sum of the cell above and the cell on the left.

This "fill a 2D table from top-left" shape is the base of all grid DP problems.`,
    hints: ['dp[r][c] = ways to reach cell (r, c).', 'First row and first column are all 1.'],
    approach: 'dp[r][c] = dp[r-1][c] + dp[r][c-1], with the first row and column set to 1.',
    time: 'O(R * C)',
    space: 'O(R * C)',
    python: `${PY_HEAD}R, C = int(data[0]), int(data[1])
dp = [[1] * C for _ in range(R)]
for r in range(1, R):
    for c in range(1, C):
        dp[r][c] = dp[r - 1][c] + dp[r][c - 1]
print(dp[R - 1][C - 1])
`,
    tests: ['1 1\n', '1 8\n', '5 1\n', '2 2\n', '3 7\n', '10 10\n', '16 16\n'],
  },
  {
    slug: 'd-grid-obstacles',
    title: 'Grid Paths With Obstacles',
    difficulty: 'Medium',
    topic: 'dp',
    statement: 'Same as Grid Paths, but some cells are blocked (1) and some are open (0). The robot can only move right or down and cannot step on a blocked cell. Print the number of paths modulo 1,000,000,007.',
    inputFormat: 'First line: R and C.\nNext R lines: C integers each (0 open, 1 blocked).',
    outputFormat: 'A single integer: the number of paths modulo 1000000007.',
    constraints: ['1 <= R, C <= 100'],
    samples: [{ input: '3 3\n0 0 0\n0 1 0\n0 0 0\n', output: '2\n' }],
    simple: `Exactly the same recurrence as Grid Paths. The only new rule: a blocked cell has 0 ways, whatever its neighbours say.

- If grid[r][c] == 1: dp[r][c] = 0
- Otherwise: dp[r][c] = dp[r-1][c] + dp[r][c-1]
- Start cell: 1 way, unless it is blocked.

"mod 1000000007" means after each addition keep only the remainder, because the real answer can be gigantic. Most exam problems ask for this.`,
    hints: ['Handle the first row and column carefully: once blocked, the rest of the row is unreachable.', 'Take % 1000000007 after every addition.'],
    approach: 'dp[0][0] = 1 if open. For each open cell add the top and left values (mod 1e9+7). Blocked cells stay 0.',
    time: 'O(R * C)',
    space: 'O(R * C)',
    python: `${PY_HEAD}M = 1_000_000_007
R, C = int(data[0]), int(data[1])
g = [[int(data[2 + r * C + c]) for c in range(C)] for r in range(R)]
dp = [[0] * C for _ in range(R)]
for r in range(R):
    for c in range(C):
        if g[r][c] == 1:
            continue
        if r == 0 and c == 0:
            dp[r][c] = 1
        else:
            up = dp[r - 1][c] if r else 0
            left = dp[r][c - 1] if c else 0
            dp[r][c] = (up + left) % M
print(dp[R - 1][C - 1])
`,
    tests: [
      '1 1\n0\n',
      '1 1\n1\n',
      '2 2\n0 1\n1 0\n',
      '3 3\n0 0 0\n0 0 0\n0 0 0\n',
      '3 4\n0 0 1 0\n0 0 0 0\n1 0 0 0\n',
      gridInput(maze(new Rng(41), 8, 8, 20)),
      gridInput(Array.from({ length: 100 }, () => Array(100).fill(0))),
      gridInput(maze(new Rng(42), 100, 100, 5)),
    ],
  },
  {
    slug: 'd-min-path-sum',
    title: 'Minimum Path Sum',
    difficulty: 'Medium',
    topic: 'dp',
    statement: 'Each cell of an R x C grid has a cost. Starting at the top-left, move only right or down to reach the bottom-right. Print the minimum total cost of a path (including both end cells).',
    inputFormat: 'First line: R and C.\nNext R lines: C integers each.',
    outputFormat: 'A single integer: the minimum path sum.',
    constraints: ['1 <= R, C <= 200', '0 <= cost <= 1000'],
    samples: [{ input: '3 3\n1 3 1\n1 5 1\n4 2 1\n', output: '7\n', explanation: 'Path 1 -> 3 -> 1 -> 1 -> 1 = 7.' }],
    simple: `Same grid walk. Now each cell has a price and you want the CHEAPEST way to each cell.

You arrive from above or from the left. Pick the cheaper of the two, then pay for the current cell:

dp[r][c] = cost[r][c] + min(dp[r-1][c], dp[r][c-1])

- First row: you can only come from the left, so keep adding.
- First column: you can only come from above.

Changing "count" to "min" or "max" is the most common DP variation. The table shape stays identical.`,
    hints: ['Handle row 0 and column 0 separately.', 'dp[r][c] = cost + min(top, left).'],
    approach: 'Fill the grid in place or in a new table with dp[r][c] = cost[r][c] + min(dp[r-1][c], dp[r][c-1]).',
    time: 'O(R * C)',
    space: 'O(R * C)',
    python: `${PY_HEAD}R, C = int(data[0]), int(data[1])
g = [[int(data[2 + r * C + c]) for c in range(C)] for r in range(R)]
for r in range(R):
    for c in range(C):
        if r == 0 and c == 0:
            continue
        best = min(g[r - 1][c] if r else 10**18, g[r][c - 1] if c else 10**18)
        g[r][c] += best
print(g[R - 1][C - 1])
`,
    tests: ['1 1\n7\n', '1 4\n1 2 3 4\n', '4 1\n1\n2\n3\n4\n', '2 2\n1 2\n1 1\n', gridInput(rows(new Rng(51), 10, 10, 0, 100)), gridInput(rows(new Rng(52), 200, 200, 0, 1000))],
  },
  {
    slug: 'd-tiling',
    title: 'Tiling a 2 x N Board',
    difficulty: 'Medium',
    topic: 'dp',
    statement: 'You have a 2 x N board and unlimited 2 x 1 tiles (a tile can be placed vertically or horizontally). Count the number of ways to cover the whole board.',
    inputFormat: 'A single integer N.',
    outputFormat: 'A single integer: the number of ways.',
    constraints: ['1 <= N <= 50'],
    samples: [{ input: '4\n', output: '5\n' }],
    simple: `Look only at the LEFT end of the board. How can the first column be covered?

- One tile standing vertically fills column 1. The rest is a 2 x (N-1) board, so tiling(N-1) ways.
- Two tiles lying horizontally, one above the other, fill columns 1 and 2. The rest is 2 x (N-2), so tiling(N-2) ways.

tiling(N) = tiling(N-1) + tiling(N-2). Fibonacci once more!

Base: tiling(1) = 1, tiling(2) = 2.

"Look at the first (or last) decision and count what remains" is the key habit for counting DP.`,
    hints: ['Try the 2 x 1, 2 x 2, 2 x 3 boards by hand.', 'Ask what the leftmost column looks like.'],
    approach: 'dp[n] = dp[n-1] + dp[n-2] with dp[1] = 1, dp[2] = 2.',
    time: 'O(n)',
    space: 'O(n)',
    python: `${PY_HEAD}n = int(data[0])
dp = [1, 1, 2] + [0] * n
for i in range(3, n + 1):
    dp[i] = dp[i - 1] + dp[i - 2]
print(dp[n])
`,
    tests: ['1\n', '2\n', '3\n', '10\n', '30\n', '50\n'],
  },
  {
    slug: 'd-friends-pairing',
    title: 'Friends Pairing',
    difficulty: 'Medium',
    topic: 'dp',
    statement: 'N friends go to a party. Each can stay single or pair up with exactly one other friend. In how many ways can this happen? Print the answer modulo 1,000,000,007. (Pairs {A,B} and {B,A} are the same.)',
    inputFormat: 'A single integer N.',
    outputFormat: 'A single integer: the number of ways modulo 1000000007.',
    constraints: ['1 <= N <= 100000'],
    samples: [{ input: '3\n', output: '4\n', explanation: 'All single; (1,2) and 3 single; (1,3) and 2 single; (2,3) and 1 single.' }],
    simple: `Look at the LAST friend (number N). Two cases:

- Friend N stays single. The other N-1 friends arrange themselves in f(N-1) ways.
- Friend N pairs with one of the other N-1 friends. That is (N-1) choices of partner, and the remaining N-2 friends arrange in f(N-2) ways.

f(N) = f(N-1) + (N-1) x f(N-2)

Base: f(1) = 1, f(2) = 2. Use mod while adding and multiplying. It is the same "look at the last item" habit.`,
    hints: ['Two cases for the last friend: single or paired.', 'Multiply (N-1) by f(N-2) with long and take mod.'],
    approach: 'dp[i] = dp[i-1] + (i-1) * dp[i-2] mod 1e9+7.',
    time: 'O(n)',
    space: 'O(n)',
    python: `${PY_HEAD}M = 1_000_000_007
n = int(data[0])
dp = [1, 1, 2] + [0] * n
for i in range(3, n + 1):
    dp[i] = (dp[i - 1] + (i - 1) * dp[i - 2]) % M
print(dp[n] % M)
`,
    tests: ['1\n', '2\n', '4\n', '10\n', '1000\n', '100000\n'],
  },
  {
    slug: 'd-binary-strings',
    title: 'Binary Strings Without Consecutive 1s',
    difficulty: 'Medium',
    topic: 'dp',
    statement: 'Count the binary strings of length N that do not contain two 1s next to each other.',
    inputFormat: 'A single integer N.',
    outputFormat: 'A single integer: the number of valid strings.',
    constraints: ['1 <= N <= 90'],
    samples: [{ input: '3\n', output: '5\n', explanation: '000, 001, 010, 100, 101.' }],
    simple: `Build the string left to right. Track how it ENDS, because that decides what you may add:

- ends0[i]: valid strings of length i ending in 0. You may add 0 or 1 next.
- ends1[i]: valid strings of length i ending in 1. You may only add 0 next.

So:
- ends0[i] = ends0[i-1] + ends1[i-1]   (append 0 to anything)
- ends1[i] = ends0[i-1]                (append 1 only after a 0)

Answer = ends0[n] + ends1[n]. Start with length 1: one string ends in 0 ("0"), one ends in 1 ("1").

Keeping an extra "state" (how it ends) is a core DP trick you will reuse a lot.`,
    hints: ['Track strings ending in 0 and strings ending in 1 separately.', 'A 1 can only follow a 0.'],
    approach: 'zero[i] = zero[i-1] + one[i-1]; one[i] = zero[i-1]. Result zero[n] + one[n].',
    time: 'O(n)',
    space: 'O(1)',
    python: `${PY_HEAD}n = int(data[0])
zero, one = 1, 1
for _ in range(2, n + 1):
    zero, one = zero + one, zero
print(zero + one)
`,
    tests: ['1\n', '2\n', '3\n', '10\n', '40\n', '90\n'],
  },
  {
    slug: 'd-knapsack',
    title: '0/1 Knapsack',
    difficulty: 'Medium',
    topic: 'dp',
    statement: 'You have N items, each with a weight and a value, and a bag that holds at most W weight. Each item can be taken at most once. Print the maximum total value you can carry.',
    inputFormat: 'First line: N and W.\nSecond line: N weights.\nThird line: N values.',
    outputFormat: 'A single integer: the maximum value.',
    constraints: ['1 <= N <= 100', '1 <= W <= 1000', '1 <= weight, value <= 1000'],
    samples: [{ input: '3 50\n10 20 30\n60 100 120\n', output: '220\n', explanation: 'Take the items of weight 20 and 30 for value 100 + 120.' }],
    simple: `For each item you decide: take it or leave it.

Let dp[i][w] = best value using the first i items with a bag of size w.
- Leave item i: dp[i-1][w]
- Take item i (only if weight[i] <= w): value[i] + dp[i-1][w - weight[i]]

dp[i][w] = max(leave, take)

Space saving: use ONE row dp[w] and loop w from W DOWN to weight[i]. Going downwards makes sure each item is used only once. (Going upwards would let you reuse an item. That is the "unbounded" version.)`,
    hints: ['dp[w] = best value for capacity w.', 'For each item, loop w from W down to weight.'],
    approach: 'dp[w] = max(dp[w], dp[w - wt] + val) for w descending, for each item.',
    time: 'O(N * W)',
    space: 'O(W)',
    python: `${PY_HEAD}n, W = int(data[0]), int(data[1])
wt = list(map(int, data[2:2 + n]))
val = list(map(int, data[2 + n:2 + 2 * n]))
dp = [0] * (W + 1)
for i in range(n):
    for w in range(W, wt[i] - 1, -1):
        dp[w] = max(dp[w], dp[w - wt[i]] + val[i])
print(dp[W])
`,
    tests: [
      '1 5\n10\n100\n',
      '1 10\n10\n100\n',
      '4 7\n1 3 4 5\n1 4 5 7\n',
      `5 20\n${new Rng(61).ints(5, 1, 15).join(' ')}\n${new Rng(62).ints(5, 1, 50).join(' ')}\n`,
      `100 1000\n${new Rng(63).ints(100, 1, 100).join(' ')}\n${new Rng(64).ints(100, 1, 1000).join(' ')}\n`,
      `100 500\n${new Rng(65).ints(100, 1, 50).join(' ')}\n${new Rng(66).ints(100, 1, 1000).join(' ')}\n`,
    ],
  },
  {
    slug: 'd-subset-sum',
    title: 'Subset Sum',
    difficulty: 'Medium',
    topic: 'dp',
    statement: 'Given N positive integers and a target T, print YES if some subset adds up to exactly T, otherwise NO.',
    inputFormat: 'First line: N and T.\nSecond line: N positive integers.',
    outputFormat: 'YES or NO.',
    constraints: ['1 <= N <= 200', '1 <= A[i] <= 1000', '1 <= T <= 10000'],
    samples: [{ input: '5 9\n3 34 4 12 5\n', output: 'YES\n', explanation: '4 + 5 = 9.' }],
    simple: `This is knapsack with only a yes/no answer.

dp[s] = True if some subset of the numbers seen so far adds up to exactly s.

- Start: dp[0] = True (the empty subset makes 0).
- For each number x, update s from T DOWN to x: if dp[s - x] is True, then dp[s] becomes True.

Going downward again prevents using the same number twice. Final answer is dp[T].`,
    hints: ['A boolean array of size T + 1.', 'Loop s downward for each number.'],
    approach: 'Boolean knapsack: dp[0] = True; for each x, for s from T down to x: dp[s] |= dp[s - x].',
    time: 'O(N * T)',
    space: 'O(T)',
    python: `${PY_HEAD}n, T = int(data[0]), int(data[1])
a = list(map(int, data[2:2 + n]))
dp = [False] * (T + 1)
dp[0] = True
for x in a:
    for s in range(T, x - 1, -1):
        if dp[s - x]:
            dp[s] = True
print("YES" if dp[T] else "NO")
`,
    tests: ['1 5\n5\n', '1 5\n6\n', '3 7\n2 4 6\n', '4 15\n5 5 5 5\n', `30 777\n${new Rng(71).ints(30, 10, 200).join(' ')}\n`, `200 9999\n${new Rng(72).ints(200, 100, 1000).map((x) => x * 2).join(' ')}\n`],
  },
  {
    slug: 'd-coin-min',
    title: 'Minimum Coins',
    difficulty: 'Medium',
    topic: 'dp',
    statement: 'You have unlimited coins of N different values. Print the fewest coins needed to make exactly the given amount, or -1 if it is impossible.',
    inputFormat: 'First line: N and the amount.\nSecond line: N coin values.',
    outputFormat: 'A single integer: the minimum number of coins, or -1.',
    constraints: ['1 <= N <= 50', '1 <= coin <= 10000', '0 <= amount <= 10000'],
    samples: [{ input: '3 11\n1 2 5\n', output: '3\n', explanation: '5 + 5 + 1.' }],
    simple: `dp[a] = fewest coins to make amount a.

To make a, the last coin could be any coin c (as long as c <= a). Then you need 1 coin plus the best way to make a - c:

dp[a] = 1 + min over coins of dp[a - c]

- dp[0] = 0 (zero coins make zero).
- Start every other cell at "infinity" (a huge number). If it stays infinity at the end, the answer is -1.

Here coins can be reused, so loop amounts UPWARDS.`,
    hints: ['Initialise dp with a big number like amount + 1.', 'dp[0] = 0.'],
    approach: 'dp[a] = min(dp[a], dp[a - c] + 1) for all coins; answer dp[amount] or -1.',
    time: 'O(N * amount)',
    space: 'O(amount)',
    python: `${PY_HEAD}n, amount = int(data[0]), int(data[1])
coins = list(map(int, data[2:2 + n]))
INF = amount + 1
dp = [0] + [INF] * amount
for a in range(1, amount + 1):
    for c in coins:
        if c <= a and dp[a - c] + 1 < dp[a]:
            dp[a] = dp[a - c] + 1
print(dp[amount] if dp[amount] != INF else -1)
`,
    tests: ['1 0\n7\n', '1 3\n2\n', '3 11\n1 2 5\n', '2 3\n2 4\n', '4 63\n1 5 10 21\n', '5 9999\n7 13 29 101 250\n', '3 10000\n3 5 7\n'],
  },
  {
    slug: 'd-coin-ways',
    title: 'Coin Change: Count Ways',
    difficulty: 'Medium',
    topic: 'dp',
    statement: 'You have unlimited coins of N different values. Count the number of different combinations (order does not matter) that make exactly the given amount. Print it modulo 1,000,000,007.',
    inputFormat: 'First line: N and the amount.\nSecond line: N coin values.',
    outputFormat: 'A single integer: the number of combinations modulo 1000000007.',
    constraints: ['1 <= N <= 50', '1 <= coin <= 1000', '0 <= amount <= 10000'],
    samples: [{ input: '3 5\n1 2 5\n', output: '4\n', explanation: '5; 2+2+1; 2+1+1+1; 1+1+1+1+1.' }],
    simple: `The classic trap: counting 1+2 and 2+1 as different. We want COMBINATIONS, where order does not matter.

The fix is the loop order. Put the COINS in the outer loop and the AMOUNTS in the inner loop:

for each coin c:
    for a from c to amount:
        ways[a] += ways[a - c]

Handling one coin type at a time means each combination is built in only one order.

- ways[0] = 1 (one way to make 0: take nothing).
- Take mod after each addition.`,
    hints: ['Outer loop over coins, inner loop over amounts.', 'ways[0] = 1.'],
    approach: 'ways[a] = (ways[a] + ways[a - c]) % M for each coin c and a from c to amount.',
    time: 'O(N * amount)',
    space: 'O(amount)',
    python: `${PY_HEAD}M = 1_000_000_007
n, amount = int(data[0]), int(data[1])
coins = list(map(int, data[2:2 + n]))
ways = [1] + [0] * amount
for c in coins:
    for a in range(c, amount + 1):
        ways[a] = (ways[a] + ways[a - c]) % M
print(ways[amount])
`,
    tests: ['1 0\n3\n', '1 7\n3\n', '2 4\n1 2\n', '3 10\n2 5 3\n', '4 100\n1 5 10 25\n', '5 10000\n1 2 5 10 20\n', '10 10000\n1 2 3 4 5 6 7 8 9 10\n'],
  },
  {
    slug: 'd-rod-cutting',
    title: 'Rod Cutting',
    difficulty: 'Medium',
    topic: 'dp',
    statement: 'A rod of length N can be cut into pieces of integer length. A piece of length i sells for price[i]. Print the maximum total money you can get.',
    inputFormat: 'First line: N.\nSecond line: N prices, price[1] to price[N].',
    outputFormat: 'A single integer: the maximum revenue.',
    constraints: ['1 <= N <= 1000', '1 <= price <= 10000'],
    samples: [{ input: '8\n1 5 8 9 10 17 17 20\n', output: '22\n', explanation: 'Cut into lengths 2 and 6: 5 + 17 = 22.' }],
    simple: `For a rod of length i, think about the FIRST piece you cut off: it has length j (1 to i). You earn price[j] and are left with a rod of length i - j.

best[i] = max over j of ( price[j] + best[i - j] )

best[0] = 0. Fill i from 1 up to N. This is the unbounded knapsack: you can reuse any piece length again and again.`,
    hints: ['best[i] is the best money from a rod of length i.', 'Try every first cut j from 1 to i.'],
    approach: 'best[i] = max(price[j] + best[i - j]) for j in 1..i.',
    time: 'O(N^2)',
    space: 'O(N)',
    python: `${PY_HEAD}n = int(data[0])
price = [0] + list(map(int, data[1:1 + n]))
best = [0] * (n + 1)
for i in range(1, n + 1):
    best[i] = max(price[j] + best[i - j] for j in range(1, i + 1))
print(best[n])
`,
    tests: ['1\n5\n', '4\n2 5 7 8\n', '5\n3 5 8 9 10\n', arrayInput(new Rng(81).ints(200, 1, 10000)), arrayInput(new Rng(82).ints(1000, 1, 10000))],
  },
  {
    slug: 'd-lcs',
    title: 'Longest Common Subsequence',
    difficulty: 'Medium',
    topic: 'dp',
    statement: 'Given two strings, print the length of their longest common subsequence. A subsequence keeps the original order but may skip characters (not necessarily next to each other).',
    inputFormat: 'Two lines: string A and string B (lowercase letters, no spaces).',
    outputFormat: 'A single integer: the length of the LCS.',
    constraints: ['1 <= |A|, |B| <= 1000'],
    samples: [{ input: 'abcde\nace\n', output: '3\n', explanation: '"ace" appears in both.' }],
    simple: `Compare the strings one prefix at a time. dp[i][j] = LCS of the first i letters of A and the first j letters of B.

Look at the last letters A[i-1] and B[j-1]:
- Same letter: they extend the common subsequence. dp[i][j] = dp[i-1][j-1] + 1
- Different: drop one of them and take the better result. dp[i][j] = max(dp[i-1][j], dp[i][j-1])

Row 0 and column 0 are all 0 (an empty string shares nothing).

This 2-string table is the template for edit distance, longest common substring and many string problems.`,
    hints: ['Make a (n + 1) x (m + 1) table of zeros.', 'Equal letters: diagonal + 1. Otherwise max of top and left.'],
    approach: 'Standard 2D table described in the simple explanation. Answer dp[n][m].',
    time: 'O(n * m)',
    space: 'O(n * m)',
    python: `${PY_HEAD}a, b = data[0], data[1]
n, m = len(a), len(b)
dp = [[0] * (m + 1) for _ in range(n + 1)]
for i in range(1, n + 1):
    for j in range(1, m + 1):
        if a[i - 1] == b[j - 1]:
            dp[i][j] = dp[i - 1][j - 1] + 1
        else:
            dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
print(dp[n][m])
`,
    tests: ['a\nb\n', 'a\na\n', 'abc\ndef\n', 'AGGTAB\nGXTXAYB\n'.toLowerCase(), 'abcbdab\nbdcaba\n', `${new Rng(91).word(300, 'abcd')}\n${new Rng(92).word(300, 'abcd')}\n`, `${new Rng(93).word(1000, 'abc')}\n${new Rng(94).word(1000, 'abc')}\n`],
  },
  {
    slug: 'd-longest-common-substring',
    title: 'Longest Common Substring',
    difficulty: 'Medium',
    topic: 'dp',
    statement: 'Given two strings, print the length of the longest substring (letters next to each other) that appears in both.',
    inputFormat: 'Two lines: string A and string B (lowercase letters).',
    outputFormat: 'A single integer: the length.',
    constraints: ['1 <= |A|, |B| <= 1000'],
    samples: [{ input: 'abcdxyz\nxyzabcd\n', output: '4\n', explanation: '"abcd" is in both.' }],
    simple: `Looks like LCS but there is one big difference: the matching letters must be touching (a substring, not a subsequence).

dp[i][j] = length of the common substring that ENDS exactly at A[i-1] and B[j-1].

- Letters equal: dp[i][j] = dp[i-1][j-1] + 1
- Letters different: dp[i][j] = 0 (the streak is broken)

The answer is the largest value anywhere in the table, not the last cell.`,
    hints: ['Reset to 0 on a mismatch.', 'Keep the maximum seen in the whole table.'],
    approach: 'dp[i][j] = dp[i-1][j-1] + 1 if A[i-1] == B[j-1] else 0; answer = max of all cells.',
    time: 'O(n * m)',
    space: 'O(n * m)',
    python: `${PY_HEAD}a, b = data[0], data[1]
n, m = len(a), len(b)
dp = [[0] * (m + 1) for _ in range(n + 1)]
best = 0
for i in range(1, n + 1):
    for j in range(1, m + 1):
        if a[i - 1] == b[j - 1]:
            dp[i][j] = dp[i - 1][j - 1] + 1
            best = max(best, dp[i][j])
print(best)
`,
    tests: ['a\nb\n', 'aaaa\naa\n', 'abcde\nxbcdy\n', 'geeksforgeeks\ngeeksquiz\n', `${new Rng(101).word(400, 'ab')}\n${new Rng(102).word(400, 'ab')}\n`, `${new Rng(103).word(1000, 'abcde')}\n${new Rng(104).word(1000, 'abcde')}\n`],
  },
  {
    slug: 'd-lis',
    title: 'Longest Increasing Subsequence',
    difficulty: 'Medium',
    topic: 'dp',
    statement: 'Given an array, print the length of its longest strictly increasing subsequence (elements in the original order, each larger than the previous, gaps allowed).',
    inputFormat: 'First line: N.\nSecond line: N integers.',
    outputFormat: 'A single integer: the length.',
    constraints: ['1 <= N <= 1000', '-10^9 <= A[i] <= 10^9'],
    samples: [{ input: '8\n10 9 2 5 3 7 101 18\n', output: '4\n', explanation: 'For example 2, 3, 7, 101.' }],
    simple: `Let dp[i] = length of the longest increasing subsequence that ENDS at index i.

To find dp[i], look at every earlier index j. If A[j] < A[i], then A[i] can be added after that subsequence:

dp[i] = 1 + max(dp[j]) for all j < i with A[j] < A[i]
(and at least 1: the number alone)

The answer is the biggest dp[i], not the last one, because the best subsequence may end anywhere.

Two loops, so O(N^2). That is fine for N up to 1000.`,
    hints: ['dp[i] starts as 1.', 'Compare every j < i.', 'Answer = max over all dp[i].'],
    approach: 'O(n^2) DP: dp[i] = 1 + max(dp[j]) over j < i with a[j] < a[i]. Answer max(dp).',
    time: 'O(n^2)',
    space: 'O(n)',
    python: `${PY_HEAD}n = int(data[0])
a = list(map(int, data[1:1 + n]))
dp = [1] * n
for i in range(n):
    for j in range(i):
        if a[j] < a[i]:
            dp[i] = max(dp[i], dp[j] + 1)
print(max(dp))
`,
    tests: ['1\n5\n', '5\n5 4 3 2 1\n', '5\n1 2 3 4 5\n', '6\n3 3 3 3 3 3\n', '9\n0 8 4 12 2 10 6 14 1\n', arrayInput(new Rng(111).ints(200, -100, 100)), arrayInput(new Rng(112).ints(1000, -1000000000, 1000000000))],
  },
  {
    slug: 'd-edit-distance',
    title: 'Edit Distance',
    difficulty: 'Hard',
    topic: 'dp',
    statement: 'Convert string A into string B using the fewest operations. Each operation is: insert a character, delete a character, or replace a character. Print the minimum number of operations.',
    inputFormat: 'Two lines: string A and string B (lowercase letters, no spaces).',
    outputFormat: 'A single integer: the minimum number of operations.',
    constraints: ['1 <= |A|, |B| <= 500'],
    samples: [{ input: 'horse\nros\n', output: '3\n', explanation: 'horse -> rorse (replace h) -> rose (delete r) -> ros (delete e).' }],
    simple: `dp[i][j] = fewest edits to turn the first i letters of A into the first j letters of B.

Look at the last letters:
- Same letter: no cost. dp[i][j] = dp[i-1][j-1]
- Different: pay 1 and pick the best of three moves:
  - replace A's letter: dp[i-1][j-1] + 1
  - delete A's letter: dp[i-1][j] + 1
  - insert B's letter: dp[i][j-1] + 1

Borders: turning i letters into nothing costs i (delete all); turning nothing into j letters costs j (insert all).

It is the LCS table with "min + 1" instead of "max".`,
    hints: ['Fill row 0 with 0..m and column 0 with 0..n.', 'On mismatch take 1 + min(diagonal, top, left).'],
    approach: 'Standard edit-distance table.',
    time: 'O(n * m)',
    space: 'O(n * m)',
    python: `${PY_HEAD}a, b = data[0], data[1]
n, m = len(a), len(b)
dp = [[0] * (m + 1) for _ in range(n + 1)]
for i in range(n + 1):
    dp[i][0] = i
for j in range(m + 1):
    dp[0][j] = j
for i in range(1, n + 1):
    for j in range(1, m + 1):
        if a[i - 1] == b[j - 1]:
            dp[i][j] = dp[i - 1][j - 1]
        else:
            dp[i][j] = 1 + min(dp[i - 1][j - 1], dp[i - 1][j], dp[i][j - 1])
print(dp[n][m])
`,
    tests: ['a\na\n', 'a\nb\n', 'abc\nabc\n', 'intention\nexecution\n', 'sunday\nsaturday\n', `${new Rng(121).word(100, 'abc')}\n${new Rng(122).word(120, 'abc')}\n`, `${new Rng(123).word(500, 'abcd')}\n${new Rng(124).word(500, 'abcd')}\n`],
  },
  {
    slug: 'd-palindromic-subseq',
    title: 'Longest Palindromic Subsequence',
    difficulty: 'Medium',
    topic: 'dp',
    statement: 'Given a string, print the length of its longest subsequence that reads the same forwards and backwards.',
    inputFormat: 'A single string S (lowercase, no spaces).',
    outputFormat: 'A single integer: the length.',
    constraints: ['1 <= |S| <= 1000'],
    samples: [{ input: 'bbbab\n', output: '4\n', explanation: '"bbbb" is the longest palindromic subsequence.' }],
    simple: `Smart shortcut: the longest palindromic subsequence of S is the Longest Common Subsequence of S and S reversed.

Why? A palindrome reads the same in both directions, so it must appear in S and in reverse(S) in the same order.

So: reverse the string, then run the exact LCS table you already know. You reuse a solved problem. That is a very exam-friendly skill.`,
    hints: ['Reverse the string.', 'Run LCS on the string and its reverse.'],
    approach: 'LPS(S) = LCS(S, reverse(S)).',
    time: 'O(n^2)',
    space: 'O(n^2)',
    python: `${PY_HEAD}a = data[0]
b = a[::-1]
n = len(a)
dp = [[0] * (n + 1) for _ in range(n + 1)]
for i in range(1, n + 1):
    for j in range(1, n + 1):
        if a[i - 1] == b[j - 1]:
            dp[i][j] = dp[i - 1][j - 1] + 1
        else:
            dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
print(dp[n][n])
`,
    tests: ['a\n', 'ab\n', 'cbbd\n', 'agbcba\n', 'abcdef\n', `${new Rng(131).word(300, 'abc')}\n`, `${new Rng(132).word(1000, 'abcd')}\n`],
  },
  {
    slug: 'd-word-break',
    title: 'Word Break',
    difficulty: 'Medium',
    topic: 'dp',
    statement: 'You are given a dictionary of N words and a string S. Print YES if S can be split into a sequence of dictionary words (words may be reused), otherwise NO.',
    inputFormat: 'First line: N.\nSecond line: N words separated by spaces.\nThird line: the string S.',
    outputFormat: 'YES or NO.',
    constraints: ['1 <= N <= 100', '1 <= |word| <= 20', '1 <= |S| <= 1000'],
    samples: [
      { input: '3\ncat sand dog\ncatsanddog\n', output: 'YES\n' },
      { input: '2\ncats dog\ncatsdogs\n', output: 'NO\n' },
    ],
    simple: `dp[i] = True if the first i letters of S can be split into dictionary words.

To decide dp[i], try every split point j before i. If dp[j] is True (the first j letters work) AND S[j:i] is a word in the dictionary, then dp[i] is True.

- dp[0] = True (an empty string is fine).
- Put the words in a set so lookups are fast.
- Answer is dp[len(S)].`,
    hints: ['dp[0] = True.', 'Check every j < i with dp[j] and s[j:i] in the set.'],
    approach: 'Prefix DP with a word set: dp[i] = any(dp[j] and s[j:i] in words).',
    time: 'O(|S|^2)',
    space: 'O(|S|)',
    python: `${PY_HEAD}n = int(data[0])
words = set(data[1:1 + n])
s = data[1 + n]
dp = [True] + [False] * len(s)
for i in range(1, len(s) + 1):
    for j in range(i):
        if dp[j] and s[j:i] in words:
            dp[i] = True
            break
print("YES" if dp[len(s)] else "NO")
`,
    tests: ['1\na\na\n', '1\na\nb\n', '2\napple pen\napplepenapple\n', '5\ncats dog sand and cat\ncatsandog\n', '3\naa aaa aaaa\naaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaab\n', `2\nab ba\n${'ab'.repeat(400)}\n`],
  },
  {
    slug: 'd-wildcard-matching',
    title: 'Wildcard Matching',
    difficulty: 'Hard',
    topic: 'dp',
    statement:
      'Given a pattern and a text, print YES if the pattern matches the WHOLE text, otherwise NO. In the pattern, ? matches any single character and * matches any sequence of characters (including an empty one). All other characters match themselves.',
    inputFormat: 'Two lines: the pattern, then the text (no spaces).',
    outputFormat: 'YES or NO.',
    constraints: ['1 <= |pattern|, |text| <= 500'],
    samples: [
      { input: 'a*b?d\naxxbcd\n', output: 'YES\n' },
      { input: 'a?c\nabbc\n', output: 'NO\n' },
    ],
    simple: `dp[i][j] = does the first i characters of the pattern match the first j characters of the text?

Look at the last pattern character:
- It is a normal letter or "?": it must match the last text character. dp[i][j] = dp[i-1][j-1] if (same letter or "?").
- It is "*": two choices, and either may work.
  - "*" matches nothing: dp[i-1][j]
  - "*" swallows one more text character: dp[i][j-1]

Start: dp[0][0] = True. A pattern made of only "*" can match empty text, so dp[i][0] = dp[i-1][0] when the pattern char is "*".`,
    hints: ['Handle the first column (empty text) separately.', '"*" = dp[i-1][j] or dp[i][j-1].'],
    approach: 'Two-dimensional DP over pattern and text prefixes as explained.',
    time: 'O(n * m)',
    space: 'O(n * m)',
    python: `${PY_HEAD}p, t = data[0], data[1]
n, m = len(p), len(t)
dp = [[False] * (m + 1) for _ in range(n + 1)]
dp[0][0] = True
for i in range(1, n + 1):
    if p[i - 1] == "*":
        dp[i][0] = dp[i - 1][0]
    for j in range(1, m + 1):
        if p[i - 1] == "*":
            dp[i][j] = dp[i - 1][j] or dp[i][j - 1]
        elif p[i - 1] == "?" or p[i - 1] == t[j - 1]:
            dp[i][j] = dp[i - 1][j - 1]
print("YES" if dp[n][m] else "NO")
`,
    tests: ['*\nabc\n', '?\na\n', '?\nab\n', 'a*\na\n', '*a*b*\nxaxbx\n', 'a*c?b\nacdcb\n', `${'*a'.repeat(100)}\n${'a'.repeat(300)}\n`, `${'a'.repeat(250)}b*\n${'a'.repeat(250)}bxyz\n`],
  },
  {
    slug: 'd-count-bsts',
    title: 'Count Binary Search Trees',
    difficulty: 'Medium',
    topic: 'dp',
    statement: 'How many structurally different binary search trees can be built with the numbers 1 to N?',
    inputFormat: 'A single integer N.',
    outputFormat: 'A single integer: the number of trees.',
    constraints: ['1 <= N <= 19'],
    samples: [{ input: '3\n', output: '5\n' }],
    simple: `Pick any number i (1 to N) as the ROOT. Numbers smaller than i must go in the left subtree (i - 1 of them). Bigger numbers go right (N - i of them).

Number of trees with root i = trees(i - 1) x trees(N - i)

Add that up for every possible root:

trees(N) = sum over i of trees(i - 1) x trees(N - i)

- trees(0) = 1 (the empty tree counts as one way).
- This is the famous Catalan number: 1, 1, 2, 5, 14, 42, ...`,
    hints: ['trees(0) = trees(1) = 1.', 'For each root i multiply left and right counts.'],
    approach: 'dp[n] = sum(dp[i - 1] * dp[n - i]) for i in 1..n.',
    time: 'O(n^2)',
    space: 'O(n)',
    python: `${PY_HEAD}n = int(data[0])
dp = [1] + [0] * n
for k in range(1, n + 1):
    dp[k] = sum(dp[i - 1] * dp[k - i] for i in range(1, k + 1))
print(dp[n])
`,
    tests: ['1\n', '2\n', '4\n', '5\n', '10\n', '19\n'],
  },
  {
    slug: 'd-matrix-chain',
    title: 'Matrix Chain Multiplication',
    difficulty: 'Hard',
    topic: 'dp',
    statement:
      'You must multiply M matrices in a row. Matrix i has size d[i-1] x d[i]. Multiplying a (p x q) matrix by a (q x r) matrix costs p*q*r. The order of brackets changes the total cost. Print the minimum total cost.',
    inputFormat: 'First line: M, the number of matrices.\nSecond line: M + 1 integers d[0] ... d[M].',
    outputFormat: 'A single integer: the minimum cost.',
    constraints: ['1 <= M <= 100', '1 <= d[i] <= 100'],
    samples: [{ input: '3\n10 30 5 60\n', output: '4500\n', explanation: '(A1 x A2) x A3 costs 10*30*5 + 10*5*60 = 4500.' }],
    simple: `The order of brackets matters. Let dp[i][j] = cheapest cost to multiply matrices i to j.

To find it, decide where to put the LAST multiplication: split at k (i <= k < j). You first multiply the left group i..k, then the right group k+1..j, then multiply those two results:

dp[i][j] = min over k of ( dp[i][k] + dp[k+1][j] + d[i-1] x d[k] x d[j] )

- A single matrix costs 0 (dp[i][i] = 0).
- Fill by chain length: all chains of length 2 first, then 3, and so on, because longer chains need shorter ones.

This "split point" shape is called interval DP. It also solves problems like bursting balloons and optimal BST.`,
    hints: ['Loop over chain length from 2 to M.', 'Try every split k between i and j - 1.'],
    approach: 'Interval DP as described. Answer dp[1][M].',
    time: 'O(M^3)',
    space: 'O(M^2)',
    python: `${PY_HEAD}m = int(data[0])
d = list(map(int, data[1:2 + m]))
n = len(d)
dp = [[0] * n for _ in range(n)]
for length in range(2, n):
    for i in range(1, n - length + 1):
        j = i + length - 1
        dp[i][j] = min(dp[i][k] + dp[k + 1][j] + d[i - 1] * d[k] * d[j] for k in range(i, j))
print(dp[1][n - 1])
`,
    tests: ['1\n5 10\n', '2\n10 20 30\n', '4\n40 20 30 10 30\n', '5\n10 20 30 40 30 7\n', `30\n${new Rng(141).ints(31, 1, 100).join(' ')}\n`, `100\n${new Rng(142).ints(101, 1, 100).join(' ')}\n`],
  },
  {
    slug: 'd-min-partition',
    title: 'Minimum Partition Difference',
    difficulty: 'Medium',
    topic: 'dp',
    statement: 'Split an array into two groups so that the difference between the two group sums is as small as possible. Print that minimum difference.',
    inputFormat: 'First line: N.\nSecond line: N positive integers.',
    outputFormat: 'A single integer: the minimum possible difference.',
    constraints: ['1 <= N <= 100', '1 <= A[i] <= 100'],
    samples: [{ input: '4\n1 6 11 5\n', output: '1\n', explanation: '{1, 5, 6} = 12 and {11} = 11, difference 1.' }],
    simple: `If one group has sum s, the other has total - s, so the difference is |total - 2s|. We want s as close to total / 2 as possible.

So the question becomes: "which sums s (up to total/2) can I make from a subset?" That is exactly the Subset Sum table.

- Build the True/False subset-sum array up to total // 2.
- Find the LARGEST s that is True.
- Answer = total - 2 x s.`,
    hints: ['Reuse subset sum with target up to total // 2.', 'Take the biggest reachable sum <= total // 2.'],
    approach: 'Boolean subset-sum up to total // 2; answer total - 2 * best.',
    time: 'O(N * total)',
    space: 'O(total)',
    python: `${PY_HEAD}n = int(data[0])
a = list(map(int, data[1:1 + n]))
total = sum(a)
half = total // 2
dp = [False] * (half + 1)
dp[0] = True
for x in a:
    for s in range(half, x - 1, -1):
        if dp[s - x]:
            dp[s] = True
best = max(s for s in range(half + 1) if dp[s])
print(total - 2 * best)
`,
    tests: ['1\n7\n', '2\n3 3\n', '3\n1 2 7\n', '5\n3 1 4 2 2\n', arrayInput(new Rng(151).ints(30, 1, 50)), arrayInput(new Rng(152).ints(100, 1, 100))],
  },
  {
    slug: 'd-min-jumps',
    title: 'Minimum Jumps to the End',
    difficulty: 'Medium',
    topic: 'dp',
    statement: 'You stand at index 0 of an array. From index i you can jump forward 1 to A[i] positions. Print the minimum number of jumps to reach the last index, or -1 if it is impossible.',
    inputFormat: 'First line: N.\nSecond line: N non-negative integers.',
    outputFormat: 'A single integer: the minimum jumps, or -1.',
    constraints: ['1 <= N <= 1000', '0 <= A[i] <= 1000'],
    samples: [{ input: '5\n2 3 1 1 4\n', output: '2\n', explanation: 'Jump 0 -> 1 (one step), then 1 -> 4 (three steps).' }],
    simple: `dp[i] = fewest jumps needed to REACH index i. dp[0] = 0, everything else starts as infinity.

From index i you can land on any index from i + 1 to i + A[i]. For each of them, you may be able to improve the count:

dp[i + step] = min(dp[i + step], dp[i] + 1)

Process i from left to right. If dp[i] is still infinity, index i cannot be reached, so skip it. At the end, if dp[N-1] is infinity print -1.`,
    hints: ['Start with dp[0] = 0, rest infinity.', 'Push forward from every reachable index.'],
    approach: 'Forward relaxation: for i in order, for step in 1..A[i], dp[i + step] = min(dp[i + step], dp[i] + 1).',
    time: 'O(N^2)',
    space: 'O(N)',
    python: `${PY_HEAD}n = int(data[0])
a = list(map(int, data[1:1 + n]))
INF = 10**9
dp = [INF] * n
dp[0] = 0
for i in range(n):
    if dp[i] == INF:
        continue
    for step in range(1, a[i] + 1):
        if i + step < n:
            dp[i + step] = min(dp[i + step], dp[i] + 1)
print(dp[n - 1] if dp[n - 1] != INF else -1)
`,
    tests: ['1\n0\n', '2\n0 5\n', '2\n1 0\n', '6\n1 3 5 8 9 2\n', '7\n1 0 3 1 0 4 1\n', arrayInput(new Rng(161).ints(300, 0, 6)), arrayInput(new Rng(162).ints(1000, 1, 20))],
  },
];
