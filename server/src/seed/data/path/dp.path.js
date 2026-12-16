/** Dynamic Programming track: from "remember answers" to interval DP. */
export const dpSteps = [
  {
    slug: 'dp-why',
    track: 'dp',
    order: 1,
    level: 'Basic',
    title: 'Why DP? Remember your answers',
    goal: 'Know what DP is, when to use it, and the two ways to write it (memoization and tabulation).',
    blocks: [
      {
        type: 'analogy',
        title: 'Think of it like this',
        text: `A teacher asks "what is 17 x 24?" ten times. A smart student calculates it once, writes it on a sticky note, and reads the note for the other nine questions.

DP is recursion plus sticky notes. If the same small problem appears again and again, solve it once and store the answer.`,
      },
      {
        type: 'recipe',
        title: 'When should I think DP?',
        text: `Both of these must be true:
- Overlapping subproblems: the recursion solves the same small problem many times (like fib(3) in the call tree).
- Optimal substructure: the answer for a big problem is built from answers of smaller ones.

Words in the question that often signal DP: "count the number of ways", "minimum / maximum cost", "longest", "is it possible".`,
      },
      {
        type: 'code',
        title: 'Way 1: memoization (top-down). Keep recursion, add a notebook',
        lang: 'python',
        code: `memo = {}
def fib(n):
    if n < 2:
        return n
    if n in memo:                 # already solved? reuse it
        return memo[n]
    memo[n] = fib(n - 1) + fib(n - 2)
    return memo[n]`,
      },
      {
        type: 'code',
        title: 'Way 2: tabulation (bottom-up). Fill a table, no recursion',
        lang: 'python',
        code: `f = [0] * (n + 1)
f[1] = 1
for i in range(2, n + 1):
    f[i] = f[i - 1] + f[i - 2]`,
      },
      {
        type: 'code',
        title: 'Tabulation in Java',
        lang: 'java',
        code: `long[] f = new long[n + 1];
if (n >= 1) f[1] = 1;
for (int i = 2; i <= n; i++) f[i] = f[i - 1] + f[i - 2];`,
      },
      {
        type: 'recipe',
        title: 'The 4-step DP recipe (use it on every problem)',
        text: `1. State: say in words what dp[i] (or dp[i][j]) means.
2. Transition: write dp[i] using smaller dp values.
3. Base case: fill the starting cells.
4. Order and answer: decide the loop order and which cell is the final answer.`,
      },
    ],
    mistakes: ['Writing the loop before you can state what dp[i] means in plain words.', 'Using int when the answer needs long.', 'Mixing the memo notebook with global state between test cases.'],
    watch: [
      ['Introduction to DP', 'The big picture.'],
      ['What is DP (Definition)', 'The definition.'],
      ['Ways of DP', 'Memoization versus tabulation.'],
      ['7 Important Concepts', 'A quick list to revise before the exam.'],
    ],
    challenges: ['d-fibonacci-memo'],
  },
  {
    slug: 'dp-stairs',
    track: 'dp',
    order: 2,
    level: 'Basic',
    title: 'Climbing stairs: recursion, memo, table',
    goal: 'See one problem solved three ways, then use the same idea for min cost and "no two neighbours".',
    blocks: [
      {
        type: 'idea',
        title: 'Find the last move',
        text: `To stand on step n, your last move was a 1-step from n-1 or a 2-step from n-2:

ways(n) = ways(n - 1) + ways(n - 2)

This "ask what the last move was" trick builds most DP formulas.`,
      },
      {
        type: 'code',
        title: 'Three versions of the same idea',
        lang: 'python',
        code: `# 1. Plain recursion (slow, about 2^n calls)
def ways(n):
    if n <= 2: return n
    return ways(n - 1) + ways(n - 2)

# 2. Memoization (fast, O(n))
def ways_memo(n, memo={}):
    if n <= 2: return n
    if n not in memo:
        memo[n] = ways_memo(n - 1) + ways_memo(n - 2)
    return memo[n]

# 3. Tabulation (fast, no recursion)
dp = [0, 1, 2] + [0] * n
for i in range(3, n + 1):
    dp[i] = dp[i - 1] + dp[i - 2]`,
      },
      {
        type: 'idea',
        title: 'Same shape, different question',
        text: `- Min cost stairs: dp[i] = min(dp[i-1] + cost[i-1], dp[i-2] + cost[i-2]). The word "count" became "min".
- House robber (no two neighbours): dp[i] = max(dp[i-1], dp[i-2] + a[i]). Skip it or take it.

Only the combining operation changes (+, min, max). The structure is the same.`,
      },
      {
        type: 'tip',
        title: 'Save memory',
        text: 'If dp[i] only needs the last two values, keep just two variables. It turns O(n) space into O(1).',
      },
    ],
    mistakes: ['Wrong base cases (check n = 1 and n = 2 by hand).', 'In house robber, forgetting that taking a house means jumping back TWO places, not one.'],
    watch: [
      ['Climbing Stairs (Recursion)', 'Start with the plain recursion.'],
      ['Climbing Stairs (Memoization DP)', 'Add the notebook.'],
      ['Climbing Stairs Variation', 'What if you may jump 1, 2 or 3 steps?'],
      ['Climbing Stairs (Tabulation DP)', 'The table version.'],
    ],
    challenges: ['d-climb-stairs', 'd-min-cost-stairs', 'd-house-robber'],
  },
  {
    slug: 'dp-counting',
    track: 'dp',
    order: 3,
    level: 'Basic',
    title: 'Counting patterns: tiling, pairing, binary strings',
    goal: 'Count arrangements by looking at the first or last decision.',
    blocks: [
      {
        type: 'recipe',
        title: 'How to find the formula',
        text: `Look at the LAST (or first) element and list what it can be. Count what is left for each case. Add the cases up.

- Tiling 2 x N: last column is one vertical tile (left over: N-1) or two horizontal tiles (left over: N-2). tile(N) = tile(N-1) + tile(N-2)
- Friends pairing: friend N is single (f(N-1)) or pairs with one of N-1 friends (then f(N-2)). f(N) = f(N-1) + (N-1) f(N-2)
- Binary strings with no "11": track how it ends. Ending in 1 needs the previous char to be 0.`,
      },
      {
        type: 'code',
        title: 'Binary strings with no two consecutive 1s',
        lang: 'python',
        code: `zero, one = 1, 1                 # length 1: "0" and "1"
for _ in range(2, n + 1):
    zero, one = zero + one, zero # append 0 to anything; append 1 only after a 0
print(zero + one)`,
      },
      {
        type: 'tip',
        title: 'Why this step matters',
        text: 'Infosys loves "count the number of ways modulo 1000000007" questions. They are almost always one of these shapes. Practise writing the formula in words before the code.',
      },
    ],
    mistakes: ['Forgetting the mod, or applying it only at the end (the number overflows before that).', 'Not testing N = 1, N = 2 by hand.'],
    watch: [
      ['Tiling Problem', 'Understand the leftmost-column idea.'],
      ['Tiling Problem Code', 'Code it.'],
      ['Friends Pairing Problem', 'Single or paired.'],
      ['Binary Strings Problem', 'Track how the string ends.'],
      ['Binary Strings Problem Code', 'Code it.'],
      ['Stack Analysis - Binary Strings', 'Time and space analysis.'],
    ],
    challenges: ['d-tiling', 'd-friends-pairing', 'd-binary-strings'],
  },
  {
    slug: 'dp-grid',
    track: 'dp',
    order: 4,
    level: 'Intermediate',
    title: 'Grid DP',
    goal: 'Fill a 2D table where each cell depends on the cell above and the cell to the left.',
    blocks: [
      {
        type: 'idea',
        title: 'The shape',
        text: `You can only enter a cell from above or from the left, so:

- Count paths: dp[r][c] = dp[r-1][c] + dp[r][c-1]
- Cheapest path: dp[r][c] = cost[r][c] + min(dp[r-1][c], dp[r][c-1])
- With walls: a wall cell is simply 0 ways.

First row and first column have only one neighbour, so handle them on their own.`,
      },
      {
        type: 'code',
        title: 'Minimum path sum',
        lang: 'python',
        code: `for r in range(R):
    for c in range(C):
        if r == 0 and c == 0:
            continue
        up   = g[r-1][c] if r > 0 else float("inf")
        left = g[r][c-1] if c > 0 else float("inf")
        g[r][c] += min(up, left)
print(g[R-1][C-1])`,
      },
      {
        type: 'code',
        title: 'Same in Java',
        lang: 'java',
        code: `for (int r = 0; r < R; r++)
    for (int c = 0; c < C; c++) {
        if (r == 0 && c == 0) continue;
        int up = r > 0 ? g[r-1][c] : Integer.MAX_VALUE;
        int left = c > 0 ? g[r][c-1] : Integer.MAX_VALUE;
        g[r][c] += Math.min(up, left);
    }`,
      },
    ],
    mistakes: ['Reading g[-1][c] or g[r][-1] on the borders.', 'Adding to Integer.MAX_VALUE and overflowing in Java. Guard the border cases first.'],
    watch: [
      ['Grid Ways', 'The idea.'],
      ['Grid Ways Code', 'Code it.'],
      ['Grid Ways Trick', 'A shortcut with combinations.'],
    ],
    challenges: ['d-grid-paths', 'd-grid-obstacles', 'd-min-path-sum'],
  },
  {
    slug: 'dp-knapsack',
    track: 'dp',
    order: 5,
    level: 'Intermediate',
    title: 'Knapsack family',
    goal: 'Solve "pick items under a limit" problems: 0/1 knapsack and subset sum.',
    blocks: [
      {
        type: 'analogy',
        title: 'Think of it like this',
        text: `You are packing a bag that can carry 50 kg. Each item has a weight and a value. For every item you decide: take it or leave it. You want the highest total value.`,
      },
      {
        type: 'recipe',
        title: 'State and transition',
        text: `- dp[w] = best value with a bag of size w.
- For each item: take it (value + dp[w - weight]) or leave it (dp[w]). Keep the better one.
- Loop w from W DOWN to weight. Going down means each item is used at most once.
- If items may be reused (unbounded), loop w UP instead.`,
      },
      {
        type: 'code',
        title: '0/1 knapsack',
        lang: 'python',
        code: `dp = [0] * (W + 1)
for i in range(n):
    for w in range(W, wt[i] - 1, -1):      # downwards!
        dp[w] = max(dp[w], dp[w - wt[i]] + val[i])
print(dp[W])`,
      },
      {
        type: 'code',
        title: 'Same in Java',
        lang: 'java',
        code: `int[] dp = new int[W + 1];
for (int i = 0; i < n; i++)
    for (int w = W; w >= wt[i]; w--)
        dp[w] = Math.max(dp[w], dp[w - wt[i]] + val[i]);`,
      },
      {
        type: 'idea',
        title: 'Subset sum is knapsack with yes / no',
        text: 'dp[s] = True if some subset sums to s. Start with dp[0] = True. For each number x, for s from T down to x: dp[s] = dp[s] or dp[s - x].',
      },
    ],
    mistakes: ['Looping upward in 0/1 knapsack (it silently becomes unbounded).', 'Mixing up the order of the weights line and values line in the input.'],
    watch: [
      ['Types of Knapsack problems', 'Know the family before the details.'],
      ['0-1 Knapsack (Recursion)', 'Recursion first.'],
      ['0-1 Knapsack (Memoization)', 'Add memory.'],
      ['0-1 Knapsack (Tabulation)', 'The table.'],
      ['Target Sum Subset (Tabulation)', 'Subset sum as a table.'],
      ['Target Sum Subset (Code)', 'Code it.'],
      ['Unbounded Knapsack (Tabulation)', 'Items can be reused.'],
      ['Very Important PDF (Knapsack)', 'Read this before the exam.'],
    ],
    challenges: ['d-knapsack', 'd-subset-sum'],
  },
  {
    slug: 'dp-coins-rod',
    track: 'dp',
    order: 6,
    level: 'Intermediate',
    title: 'Coins and rod cutting (unbounded)',
    goal: 'Handle problems where items can be reused. Know the difference between counting combinations and finding the minimum.',
    blocks: [
      {
        type: 'recipe',
        title: 'Three coin questions, three small differences',
        text: `- Minimum coins: dp[a] = min(dp[a - c] + 1). Start dp[0] = 0, others infinity. Answer -1 if still infinity.
- Number of combinations: ways[a] += ways[a - c]. Coins in the OUTER loop, amounts in the inner loop, so order does not matter.
- Rod cutting: best[i] = max(price[j] + best[i - j]) for every first cut j.`,
      },
      {
        type: 'code',
        title: 'Count combinations (note the loop order)',
        lang: 'python',
        code: `ways = [1] + [0] * amount
for c in coins:                       # coins OUTSIDE
    for a in range(c, amount + 1):    # amounts inside
        ways[a] = (ways[a] + ways[a - c]) % MOD`,
      },
      {
        type: 'tip',
        title: 'The loop order trap',
        text: 'If you swap the loops (amounts outside, coins inside) you count PERMUTATIONS: 1+2 and 2+1 become different. That is a different problem. Pick the loop order that matches the question.',
      },
    ],
    mistakes: ['Initialising dp with 0 instead of infinity in the minimum version.', 'Swapping the loop order and counting permutations by mistake.'],
    watch: [
      ['Coin Change (Live Class)', 'Long, but it covers both coin questions. Watch at 1.5x.'],
      ['Rod Cutting', 'Try cuts, keep the best.'],
    ],
    challenges: ['d-coin-min', 'd-coin-ways', 'd-rod-cutting'],
  },
  {
    slug: 'dp-strings',
    track: 'dp',
    order: 7,
    level: 'Intermediate',
    title: 'Two strings: LCS, substring, LIS, edit distance',
    goal: 'Use a 2D table over the prefixes of two strings, and the 1D "ends at i" table for LIS.',
    blocks: [
      {
        type: 'idea',
        title: 'The two-string table',
        text: `dp[i][j] describes the first i letters of A and the first j letters of B. Always compare the LAST letters A[i-1] and B[j-1].

- LCS (subsequence): equal -> dp[i-1][j-1] + 1; different -> max(dp[i-1][j], dp[i][j-1]).
- Longest common SUBSTRING: equal -> dp[i-1][j-1] + 1; different -> 0. Take the max cell.
- Edit distance: equal -> dp[i-1][j-1]; different -> 1 + min(replace, delete, insert).`,
      },
      {
        type: 'code',
        title: 'LCS',
        lang: 'python',
        code: `dp = [[0] * (m + 1) for _ in range(n + 1)]
for i in range(1, n + 1):
    for j in range(1, m + 1):
        if a[i-1] == b[j-1]:
            dp[i][j] = dp[i-1][j-1] + 1
        else:
            dp[i][j] = max(dp[i-1][j], dp[i][j-1])
print(dp[n][m])`,
      },
      {
        type: 'code',
        title: 'LCS in Java',
        lang: 'java',
        code: `int[][] dp = new int[n + 1][m + 1];
for (int i = 1; i <= n; i++)
    for (int j = 1; j <= m; j++)
        dp[i][j] = a.charAt(i-1) == b.charAt(j-1)
            ? dp[i-1][j-1] + 1
            : Math.max(dp[i-1][j], dp[i][j-1]);`,
      },
      {
        type: 'idea',
        title: 'LIS: dp[i] ends at index i',
        text: 'dp[i] = 1 + max(dp[j]) for every j < i with a[j] < a[i]. The answer is the largest dp[i] anywhere, not the last one.',
      },
    ],
    mistakes: ['Mixing up subsequence (gaps allowed) and substring (must touch).', 'For LIS, printing dp[n-1] instead of max(dp).', 'Off-by-one: the table has n + 1 rows and m + 1 columns.'],
    watch: [
      ['Longest Common Subsequence (Recursion)', 'The recursive view.'],
      ['LCS (Memoization)', 'Add memory.'],
      ['LCS (Tabulation)', 'The table.'],
      ['Longest Common Substring', 'What changes versus LCS.'],
      ['Longest Increasing Subsequence', 'The 1D table.'],
      ['Edit Distance (Explanation)', 'The three operations.'],
      ['Edit Distance (Code)', 'Code it.'],
      ['String Conversion', 'A variation using LCS.'],
      ['Very Important PDF (Strings)', 'Read before the exam.'],
    ],
    challenges: ['d-lcs', 'd-longest-common-substring', 'd-lis', 'd-edit-distance'],
  },
  {
    slug: 'dp-advanced',
    track: 'dp',
    order: 8,
    level: 'Advanced',
    title: 'Advanced strings and Catalan',
    goal: 'Reuse known patterns for harder problems: palindromic subsequence, word break, wildcard matching and counting BSTs.',
    blocks: [
      {
        type: 'recipe',
        title: 'Spot the pattern',
        text: `- Longest palindromic subsequence = LCS of the string and its reverse.
- Word break: dp[i] is True if some j < i has dp[j] True and s[j:i] is a word.
- Wildcard matching: "*" is dp[i-1][j] (matches empty) OR dp[i][j-1] (swallows one more character). "?" and letters use the diagonal.
- Counting BSTs (Catalan): trees(n) = sum over roots i of trees(i-1) x trees(n-i).`,
      },
      {
        type: 'code',
        title: 'Word break',
        lang: 'python',
        code: `dp = [True] + [False] * len(s)
for i in range(1, len(s) + 1):
    for j in range(i):
        if dp[j] and s[j:i] in words:
            dp[i] = True
            break`,
      },
      {
        type: 'tip',
        title: 'How to get unstuck in the exam',
        text: 'Ask: "Does this look like a problem I already solved with a table over prefixes?" Most hard DP questions are a known pattern wearing a disguise. Write the state in words first.',
      },
    ],
    mistakes: ['Forgetting the first column in wildcard matching (a pattern of only "*" matches an empty text).', 'Catalan base: trees(0) = 1, not 0.'],
    watch: [
      ['Wildcard Matching - Hard (Explanation)', 'The hardest string DP in your course.'],
      ['Wildcard Matching (Code)', 'Code it.'],
      ["Catalan's Number (Recursion + Memoization)", 'The Catalan formula.'],
      ["Catalan's Number (Tabulation)", 'Table version.'],
      ['Count BSTs', 'The tree interpretation.'],
      ['Mountain Ranges', 'A Catalan variation.'],
    ],
    challenges: ['d-palindromic-subseq', 'd-word-break', 'd-wildcard-matching', 'd-count-bsts'],
  },
  {
    slug: 'dp-interval',
    track: 'dp',
    order: 9,
    level: 'Advanced',
    title: 'Interval DP and exam-level mix',
    goal: 'Handle matrix chain multiplication, minimum partition and minimum jumps.',
    blocks: [
      {
        type: 'idea',
        title: 'Interval DP',
        text: `dp[i][j] = answer for the segment from i to j. Try every split point k between them and combine the two halves:

dp[i][j] = min over k of ( dp[i][k] + dp[k+1][j] + cost of joining )

Fill by segment length: short segments first, because longer ones depend on them.`,
      },
      {
        type: 'code',
        title: 'Matrix chain multiplication',
        lang: 'python',
        code: `for length in range(2, n):
    for i in range(1, n - length + 1):
        j = i + length - 1
        dp[i][j] = min(dp[i][k] + dp[k+1][j] + d[i-1] * d[k] * d[j]
                       for k in range(i, j))`,
      },
      {
        type: 'recipe',
        title: 'Two more patterns',
        text: `- Minimum partition: the best split makes one group close to total / 2. Run subset sum up to total / 2 and take the biggest reachable sum s. Answer = total - 2s.
- Minimum jumps: dp[i] = fewest jumps to reach i. From i push forward to i+1 ... i+a[i].`,
      },
    ],
    mistakes: ['Filling by i then j instead of by length, so a needed cell is still empty.', 'Matrix i has size d[i-1] x d[i]. Off-by-one here breaks every answer.'],
    watch: [
      ['Basics of Matrices (Math)', 'Quick maths refresher.'],
      ['Matrix Chain Multiplication (Recursion)', 'The idea.'],
      ['MCM (Memoization)', 'Memoised.'],
      ['MCM (Tabulation)', 'Table version.'],
      ['Minimum Partitioning', 'Subset sum in disguise.'],
      ['Minimum Array Jumps (Explanation)', 'The idea.'],
      ['Minimum Array Jumps (Code)', 'Code it.'],
      ['DP Questions', 'Practice questions PDF.'],
      ['DP Solutions', 'Check your answers.'],
      ['Very Important PDF (Matrix and Jumps)', 'Read before the exam.'],
    ],
    challenges: ['d-matrix-chain', 'd-min-partition', 'd-min-jumps'],
  },
];
