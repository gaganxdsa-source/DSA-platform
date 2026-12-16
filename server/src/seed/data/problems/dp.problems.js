/** Dynamic programming problems, including the ones taught in the student's course. */
export const dpProblems = [
  {
    slug: 'climbing-stairs',
    title: 'Climbing Stairs',
    difficulty: 'Easy',
    topic: 'dp',
    statement: 'You climb a staircase of n steps taking 1 or 2 steps at a time. In how many distinct ways can you reach the top?',
    examples: [{ input: 'n = 3', output: '3', explanation: '1+1+1, 1+2, 2+1' }],
    constraints: ['1 <= n <= 45'],
    hints: ['To stand on step n you came from n - 1 or n - 2.', 'That is the Fibonacci recurrence. You only need the last two values.'],
    approach: 'dp[i] = dp[i-1] + dp[i-2] with dp[1] = 1, dp[2] = 2. Keep two variables instead of an array.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    solutions: {
      java: `public int climbStairs(int n) {
    if (n <= 2) return n;
    int a = 1, b = 2;
    for (int i = 3; i <= n; i++) {
        int c = a + b;
        a = b;
        b = c;
    }
    return b;
}`,
      python: `def climb_stairs(n):
    if n <= 2:
        return n
    a, b = 1, 2
    for _ in range(3, n + 1):
        a, b = b, a + b
    return b`,
    },
  },
  {
    slug: 'tiling-problem',
    title: 'Tiling Problem (2 x n board)',
    difficulty: 'Easy',
    topic: 'dp',
    statement: 'Given a 2 x n board and tiles of size 2 x 1, count the ways to tile the whole board. A tile can be placed horizontally or vertically.',
    examples: [{ input: 'n = 4', output: '5' }],
    constraints: ['1 <= n <= 50 (fits in long)'],
    hints: ['Look at the last column: one vertical tile leaves a 2 x (n-1) board.', 'Two horizontal tiles stacked fill the last two columns and leave 2 x (n-2).'],
    approach: 'ways(n) = ways(n - 1) + ways(n - 2) with ways(0) = 1 and ways(1) = 1. This is Fibonacci again.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    solutions: {
      java: `public long tilingWays(int n) {
    long a = 1, b = 1;          // ways(0), ways(1)
    for (int i = 2; i <= n; i++) {
        long c = a + b;
        a = b;
        b = c;
    }
    return b;
}`,
      python: `def tiling_ways(n):
    a, b = 1, 1
    for _ in range(2, n + 1):
        a, b = b, a + b
    return b`,
    },
  },
  {
    slug: 'binary-strings-no-consecutive-ones',
    title: 'Binary Strings Without Consecutive 1s',
    difficulty: 'Medium',
    topic: 'dp',
    statement: 'Count the binary strings of length n that contain no two consecutive 1s.',
    examples: [{ input: 'n = 3', output: '5', explanation: '000, 001, 010, 100, 101' }],
    constraints: ['1 <= n <= 60 (fits in long)'],
    hints: ['Track how many valid strings of length i end in 0 and how many end in 1.', 'A string ending in 1 must have been extended from one ending in 0.'],
    approach: 'end0[i] = end0[i-1] + end1[i-1]; end1[i] = end0[i-1]. The answer is end0[n] + end1[n]. It is the Fibonacci sequence again.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    solutions: {
      java: `public long countStrings(int n) {
    long end0 = 1, end1 = 1;        // length 1: "0" and "1"
    for (int i = 2; i <= n; i++) {
        long nextEnd0 = end0 + end1;
        long nextEnd1 = end0;
        end0 = nextEnd0;
        end1 = nextEnd1;
    }
    return end0 + end1;
}`,
      python: `def count_strings(n):
    end0 = end1 = 1
    for _ in range(2, n + 1):
        end0, end1 = end0 + end1, end0
    return end0 + end1`,
    },
  },
  {
    slug: 'unique-paths',
    title: 'Unique Paths (Grid Ways)',
    difficulty: 'Medium',
    topic: 'dp',
    statement: 'A robot starts at the top-left cell of an m x n grid and can only move right or down. How many distinct paths lead to the bottom-right cell?',
    examples: [{ input: 'm = 3, n = 7', output: '28' }],
    constraints: ['1 <= m, n <= 100', 'The answer fits in a 64-bit integer'],
    hints: ['paths(r, c) = paths(r - 1, c) + paths(r, c - 1).', 'The first row and first column each have exactly one path. You can compress to one row.'],
    approach: 'dp[c] += dp[c - 1] as you sweep each row. Alternative closed form: C(m + n - 2, m - 1) (the "Grid Ways Trick" from your course).',
    timeComplexity: 'O(m * n)',
    spaceComplexity: 'O(n)',
    solutions: {
      java: `public int uniquePaths(int m, int n) {
    int[] dp = new int[n];
    Arrays.fill(dp, 1);
    for (int r = 1; r < m; r++)
        for (int c = 1; c < n; c++)
            dp[c] += dp[c - 1];
    return dp[n - 1];
}`,
      python: `def unique_paths(m, n):
    dp = [1] * n
    for _ in range(1, m):
        for c in range(1, n):
            dp[c] += dp[c - 1]
    return dp[-1]`,
    },
  },
  {
    slug: 'friends-pairing',
    title: 'Friends Pairing Problem',
    difficulty: 'Medium',
    topic: 'dp',
    statement: 'n friends go to a party. Each can stay single or be paired with exactly one other friend. Count the number of ways the friends can remain single or be paired up.',
    examples: [{ input: 'n = 3', output: '4', explanation: 'All single; or (1,2) and 3 single; (1,3) and 2 single; (2,3) and 1 single' }],
    constraints: ['1 <= n <= 30 (fits in long)'],
    hints: ['Consider the n-th friend: either single, or paired with one of the other n - 1 friends.', 'f(n) = f(n - 1) + (n - 1) * f(n - 2).'],
    approach: 'Single: f(n - 1) ways for the rest. Paired: choose a partner in (n - 1) ways, the remaining n - 2 friends arrange in f(n - 2) ways. Iterate with two variables.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    solutions: {
      java: `public long friendsPairing(int n) {
    if (n <= 2) return n;
    long a = 1, b = 2;               // f(1), f(2)
    for (int i = 3; i <= n; i++) {
        long c = b + (long) (i - 1) * a;
        a = b;
        b = c;
    }
    return b;
}`,
      python: `def friends_pairing(n):
    if n <= 2:
        return n
    a, b = 1, 2
    for i in range(3, n + 1):
        a, b = b, b + (i - 1) * a
    return b`,
    },
  },
  {
    slug: 'house-robber',
    title: 'House Robber',
    difficulty: 'Medium',
    topic: 'dp',
    statement: 'Houses in a line hold nums[i] money each. You cannot rob two adjacent houses. Return the maximum you can rob.',
    examples: [{ input: 'nums = [2, 7, 9, 3, 1]', output: '12', explanation: 'Rob houses 0, 2 and 4: 2 + 9 + 1' }],
    constraints: ['1 <= n <= 100', '0 <= nums[i] <= 400'],
    hints: ['For house i you either skip it (best up to i - 1) or rob it (best up to i - 2 plus its value).'],
    approach: 'dp[i] = max(dp[i-1], dp[i-2] + nums[i]). Only the last two values are needed.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    solutions: {
      java: `public int rob(int[] nums) {
    int skip = 0, take = 0;
    for (int x : nums) {
        int next = Math.max(take, skip + x);
        skip = take;
        take = next;
    }
    return take;
}`,
      python: `def rob(nums):
    skip = take = 0
    for x in nums:
        skip, take = take, max(take, skip + x)
    return take`,
    },
  },
  {
    slug: 'coin-change',
    title: 'Coin Change (minimum coins)',
    difficulty: 'Medium',
    topic: 'dp',
    statement: 'Given coin denominations and a target amount, return the fewest coins needed to make that amount (unlimited coins of each type), or -1 if impossible.',
    examples: [{ input: 'coins = [1, 2, 5], amount = 11', output: '3', explanation: '5 + 5 + 1' }],
    constraints: ['1 <= coins.length <= 12', '0 <= amount <= 10^4'],
    hints: ['Greedy (largest coin first) fails for coins like [1, 3, 4] and amount 6.', 'dp[x] = 1 + min(dp[x - c]) over coins c <= x.'],
    approach: 'Bottom-up unbounded knapsack. dp[0] = 0, others infinity. For each amount from 1 to target, try every coin.',
    timeComplexity: 'O(amount * coins)',
    spaceComplexity: 'O(amount)',
    solutions: {
      java: `public int coinChange(int[] coins, int amount) {
    int[] dp = new int[amount + 1];
    Arrays.fill(dp, Integer.MAX_VALUE);
    dp[0] = 0;
    for (int x = 1; x <= amount; x++)
        for (int c : coins)
            if (c <= x && dp[x - c] != Integer.MAX_VALUE)
                dp[x] = Math.min(dp[x], dp[x - c] + 1);
    return dp[amount] == Integer.MAX_VALUE ? -1 : dp[amount];
}`,
      python: `def coin_change(coins, amount):
    INF = float('inf')
    dp = [0] + [INF] * amount
    for x in range(1, amount + 1):
        for c in coins:
            if c <= x and dp[x - c] + 1 < dp[x]:
                dp[x] = dp[x - c] + 1
    return -1 if dp[amount] == INF else dp[amount]`,
    },
  },
  {
    slug: 'longest-increasing-subsequence',
    title: 'Longest Increasing Subsequence',
    difficulty: 'Medium',
    topic: 'dp',
    statement: 'Return the length of the longest strictly increasing subsequence (elements need not be contiguous).',
    examples: [{ input: 'nums = [10, 9, 2, 5, 3, 7, 101, 18]', output: '4', explanation: '[2, 3, 7, 101]' }],
    constraints: ['1 <= n <= 2500 for O(n^2); 10^5 for O(n log n)'],
    hints: ['O(n^2): dp[i] = 1 + max(dp[j]) for j < i with nums[j] < nums[i].', 'O(n log n): keep tails[k] = smallest tail of an increasing subsequence of length k + 1, and binary-search where each number goes.'],
    approach: 'Patience sorting: for each x find the first tail >= x with binary search and replace it; if none, append. The tails array length is the answer.',
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(n)',
    solutions: {
      java: `public int lengthOfLIS(int[] nums) {
    int[] tails = new int[nums.length];
    int size = 0;
    for (int x : nums) {
        int lo = 0, hi = size;
        while (lo < hi) {
            int mid = (lo + hi) >>> 1;
            if (tails[mid] < x) lo = mid + 1;
            else hi = mid;
        }
        tails[lo] = x;
        if (lo == size) size++;
    }
    return size;
}`,
      python: `from bisect import bisect_left

def length_of_lis(nums):
    tails = []
    for x in nums:
        i = bisect_left(tails, x)
        if i == len(tails):
            tails.append(x)
        else:
            tails[i] = x
    return len(tails)`,
    },
  },
  {
    slug: 'longest-common-subsequence',
    title: 'Longest Common Subsequence',
    difficulty: 'Medium',
    topic: 'dp',
    statement: 'Return the length of the longest subsequence common to two strings (characters in the same relative order, not necessarily contiguous).',
    examples: [{ input: 'a = "abcde", b = "ace"', output: '3', explanation: '"ace"' }],
    constraints: ['1 <= a.length, b.length <= 1000'],
    hints: ['dp[i][j] = LCS length of the first i characters of a and the first j of b.', 'If the characters match, take diagonal + 1; otherwise max(up, left).'],
    approach: 'Fill a (m + 1) x (n + 1) table. dp[i][j] = a[i-1] == b[j-1] ? dp[i-1][j-1] + 1 : max(dp[i-1][j], dp[i][j-1]).',
    timeComplexity: 'O(m * n)',
    spaceComplexity: 'O(m * n), or O(n) with two rows',
    solutions: {
      java: `public int longestCommonSubsequence(String a, String b) {
    int m = a.length(), n = b.length();
    int[][] dp = new int[m + 1][n + 1];
    for (int i = 1; i <= m; i++)
        for (int j = 1; j <= n; j++)
            dp[i][j] = a.charAt(i - 1) == b.charAt(j - 1)
                ? dp[i - 1][j - 1] + 1
                : Math.max(dp[i - 1][j], dp[i][j - 1]);
    return dp[m][n];
}`,
      python: `def longest_common_subsequence(a, b):
    m, n = len(a), len(b)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if a[i - 1] == b[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    return dp[m][n]`,
    },
  },
  {
    slug: 'knapsack-01',
    title: '0/1 Knapsack',
    difficulty: 'Medium',
    topic: 'dp',
    statement: 'Given n items with weights wt[i] and values val[i] and a bag of capacity W, return the maximum total value you can carry. Each item can be taken at most once.',
    examples: [{ input: 'wt = [1, 3, 4, 5], val = [1, 4, 5, 7], W = 7', output: '9', explanation: 'Take weights 3 and 4 for value 4 + 5 = 9' }],
    constraints: ['1 <= n <= 100', '1 <= W <= 10^4'],
    hints: ['For each item choose: leave it, or take it and reduce the capacity.', 'In the 1D version iterate the capacity from high to low so an item is not reused.'],
    approach: 'dp[w] = best value with capacity w. For each item, for w from W down to wt[i]: dp[w] = max(dp[w], dp[w - wt[i]] + val[i]).',
    timeComplexity: 'O(n * W)',
    spaceComplexity: 'O(W)',
    solutions: {
      java: `public int knapsack(int[] wt, int[] val, int W) {
    int[] dp = new int[W + 1];
    for (int i = 0; i < wt.length; i++)
        for (int w = W; w >= wt[i]; w--)
            dp[w] = Math.max(dp[w], dp[w - wt[i]] + val[i]);
    return dp[W];
}`,
      python: `def knapsack(wt, val, W):
    dp = [0] * (W + 1)
    for i in range(len(wt)):
        for w in range(W, wt[i] - 1, -1):
            dp[w] = max(dp[w], dp[w - wt[i]] + val[i])
    return dp[W]`,
    },
  },
  {
    slug: 'partition-equal-subset-sum',
    title: 'Partition Equal Subset Sum',
    difficulty: 'Medium',
    topic: 'dp',
    statement: 'Given an array of positive integers, can it be split into two subsets with equal sums?',
    examples: [{ input: 'nums = [1, 5, 11, 5]', output: 'true', explanation: '[1, 5, 5] and [11]' }],
    constraints: ['1 <= n <= 200', '1 <= nums[i] <= 100'],
    hints: ['If the total is odd, the answer is false.', 'It becomes: is there a subset with sum total / 2? That is 0/1 knapsack on booleans.'],
    approach: 'boolean dp[s] = a subset sums to s. Start with dp[0] = true; for each number x, for s from target down to x: dp[s] |= dp[s - x].',
    timeComplexity: 'O(n * sum)',
    spaceComplexity: 'O(sum)',
    solutions: {
      java: `public boolean canPartition(int[] nums) {
    int total = 0;
    for (int x : nums) total += x;
    if (total % 2 != 0) return false;
    int target = total / 2;
    boolean[] dp = new boolean[target + 1];
    dp[0] = true;
    for (int x : nums)
        for (int s = target; s >= x; s--)
            dp[s] = dp[s] || dp[s - x];
    return dp[target];
}`,
      python: `def can_partition(nums):
    total = sum(nums)
    if total % 2:
        return False
    target = total // 2
    dp = [True] + [False] * target
    for x in nums:
        for s in range(target, x - 1, -1):
            dp[s] = dp[s] or dp[s - x]
    return dp[target]`,
    },
  },
  {
    slug: 'word-break',
    title: 'Word Break',
    difficulty: 'Medium',
    topic: 'dp',
    statement: 'Given a string s and a dictionary of words, return true if s can be split into a sequence of one or more dictionary words (words may be reused).',
    examples: [{ input: 's = "leetcode", wordDict = ["leet", "code"]', output: 'true' }],
    constraints: ['1 <= s.length <= 300', '1 <= wordDict.length <= 1000'],
    hints: ['dp[i] = can the first i characters be segmented?', 'dp[i] is true if some dp[j] is true and s[j..i) is in the dictionary.'],
    approach: 'Put the words in a HashSet. dp[0] = true. For each i, test every j < i. Optionally limit j using the maximum word length.',
    timeComplexity: 'O(n^2) substring checks',
    spaceComplexity: 'O(n)',
    solutions: {
      java: `public boolean wordBreak(String s, List<String> wordDict) {
    Set<String> words = new HashSet<>(wordDict);
    boolean[] dp = new boolean[s.length() + 1];
    dp[0] = true;
    for (int i = 1; i <= s.length(); i++)
        for (int j = 0; j < i; j++)
            if (dp[j] && words.contains(s.substring(j, i))) {
                dp[i] = true;
                break;
            }
    return dp[s.length()];
}`,
      python: `def word_break(s, word_dict):
    words = set(word_dict)
    dp = [True] + [False] * len(s)
    for i in range(1, len(s) + 1):
        for j in range(i):
            if dp[j] and s[j:i] in words:
                dp[i] = True
                break
    return dp[len(s)]`,
    },
  },
  {
    slug: 'edit-distance',
    title: 'Edit Distance',
    difficulty: 'Hard',
    topic: 'dp',
    statement: 'Return the minimum number of operations (insert, delete, replace one character) to convert word1 into word2.',
    examples: [{ input: 'word1 = "horse", word2 = "ros"', output: '3', explanation: 'horse -> rorse -> rose -> ros' }],
    constraints: ['0 <= word1.length, word2.length <= 500'],
    hints: ['dp[i][j] = cost to convert the first i characters of word1 into the first j of word2.', 'Base cases: dp[i][0] = i (delete all), dp[0][j] = j (insert all).'],
    approach: 'If the characters match, dp[i][j] = dp[i-1][j-1]. Otherwise 1 + min(dp[i-1][j] delete, dp[i][j-1] insert, dp[i-1][j-1] replace).',
    timeComplexity: 'O(m * n)',
    spaceComplexity: 'O(m * n)',
    solutions: {
      java: `public int minDistance(String a, String b) {
    int m = a.length(), n = b.length();
    int[][] dp = new int[m + 1][n + 1];
    for (int i = 0; i <= m; i++) dp[i][0] = i;
    for (int j = 0; j <= n; j++) dp[0][j] = j;
    for (int i = 1; i <= m; i++)
        for (int j = 1; j <= n; j++)
            dp[i][j] = a.charAt(i - 1) == b.charAt(j - 1)
                ? dp[i - 1][j - 1]
                : 1 + Math.min(dp[i - 1][j - 1], Math.min(dp[i - 1][j], dp[i][j - 1]));
    return dp[m][n];
}`,
      python: `def min_distance(a, b):
    m, n = len(a), len(b)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m + 1):
        dp[i][0] = i
    for j in range(n + 1):
        dp[0][j] = j
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if a[i - 1] == b[j - 1]:
                dp[i][j] = dp[i - 1][j - 1]
            else:
                dp[i][j] = 1 + min(dp[i - 1][j - 1], dp[i - 1][j], dp[i][j - 1])
    return dp[m][n]`,
    },
  },
];
