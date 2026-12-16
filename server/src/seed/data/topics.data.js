/**
 * Revision cheat sheets. `priority` 3 = highest weight for the Infosys SP/DSE coding test.
 * Code samples are Java unless `lang` says otherwise.
 */
export const topics = [
  {
    slug: 'complexity',
    title: 'Time & Space Complexity',
    group: 'DSA',
    order: 1,
    priority: 3,
    estMinutes: 30,
    summary: 'Know in seconds whether your idea can pass the limits. Constraints tell you the target complexity.',
    sections: [
      {
        title: 'Constraint -> target complexity (1 second, about 10^8 simple operations)',
        points: [
          'n <= 10: O(n!) or O(2^n * n) is fine (permutations, brute-force backtracking).',
          'n <= 20: O(2^n) bitmask / subsets.',
          'n <= 500: O(n^3) (Floyd-Warshall, 3 nested loops).',
          'n <= 5,000: O(n^2) (2D DP, pair loops).',
          'n <= 10^5: O(n log n) (sorting, heap, binary search, segment tree).',
          'n <= 10^6 to 10^7: O(n) (hashing, two pointers, prefix sums).',
          'n up to 10^18: O(log n) or O(1) (binary exponentiation, math).',
        ],
      },
      {
        title: 'Rules of thumb',
        points: [
          'Drop constants and lower-order terms: 3n^2 + 5n + 2 is O(n^2).',
          'Sequential blocks add, nested blocks multiply.',
          'Loop where the variable doubles or halves each step is O(log n).',
          'Recursion: T(n) = 2T(n/2) + n is O(n log n) (merge sort); T(n) = T(n-1) + T(n-2) is O(2^n); T(n) = T(n/2) + 1 is O(log n).',
          'Big-O is an upper bound, Big-Omega a lower bound, Theta a tight bound.',
          'Space complexity counts extra memory, including the recursion stack (depth of recursion).',
          'Amortised O(1): ArrayList add, hash-map insert, dynamic array doubling.',
        ],
      },
      {
        title: 'Common complexities',
        points: [
          'Binary search O(log n); linear scan O(n); merge sort O(n log n) time / O(n) space.',
          'Quick sort average O(n log n), worst O(n^2) (already sorted with bad pivot).',
          'Heap push/pop O(log n); build heap O(n).',
          'BFS/DFS on a graph O(V + E). Dijkstra with a heap O((V + E) log V).',
          'Hash map get/put average O(1), worst O(n).',
          'String concatenation in a loop with + is O(n^2); use StringBuilder.',
        ],
      },
    ],
    pitfalls: [
      'Calling s.substring() or list.contains() inside a loop quietly makes your solution O(n^2).',
      'Forgetting that recursion depth uses O(depth) stack space.',
      'Using int when the answer or intermediate sum can exceed 2 * 10^9: use long.',
    ],
  },
  {
    slug: 'arrays-hashing',
    title: 'Arrays, Prefix Sums & Hashing',
    group: 'DSA',
    order: 2,
    priority: 3,
    estMinutes: 40,
    summary: 'Most "easy" and many "medium" problems are a hash map or a prefix sum in disguise.',
    sections: [
      {
        title: 'Patterns',
        points: [
          'Need to find a pair or complement: store seen values in a HashMap while scanning once.',
          'Need a subarray sum: prefix[i] - prefix[j] = k, so look up prefix - k in a map of counts.',
          'Frequency questions (anagram, majority, top-k): HashMap or an int[26] / int[256] array.',
          'Kadane: best ending here = max(a[i], best ending here + a[i]).',
          'Sort first when order does not matter and you need neighbours (intervals, 3-sum).',
          'In-place tricks: use the array indices as a hash (values in 1..n), or swap to partition.',
        ],
        lang: 'java',
        code: `// Prefix sum + hashmap: number of subarrays with sum == k
Map<Integer, Integer> seen = new HashMap<>();
seen.put(0, 1);
int sum = 0, count = 0;
for (int x : nums) {
    sum += x;
    count += seen.getOrDefault(sum - k, 0);
    seen.merge(sum, 1, Integer::sum);
}`,
      },
    ],
    pitfalls: [
      'Negative numbers break sliding-window ideas for subarray sums: use prefix sums and a map.',
      'Initialise the prefix map with {0: 1} so subarrays starting at index 0 are counted.',
      'Integer overflow when summing: use long.',
    ],
  },
  {
    slug: 'two-pointers-window',
    title: 'Two Pointers & Sliding Window',
    group: 'DSA',
    order: 3,
    priority: 3,
    estMinutes: 30,
    summary: 'Turn O(n^2) pair or substring searches into O(n) by moving two indices intelligently.',
    sections: [
      {
        title: 'When to use which',
        points: [
          'Sorted array + pair with a target: left and right pointers moving inward.',
          'Longest or shortest subarray or substring with a condition: sliding window (expand right, shrink left while invalid).',
          'Fixed window size k: add the entering element, remove the leaving element.',
          'Partitioning (Dutch flag, move zeroes, remove duplicates): slow and fast pointers.',
          'Need the window to be monotonic: adding elements only makes the condition "more violated" (no negatives for sums).',
        ],
        lang: 'java',
        code: `// Longest substring without repeating characters
int[] last = new int[128];
Arrays.fill(last, -1);
int best = 0, left = 0;
for (int right = 0; right < s.length(); right++) {
    char c = s.charAt(right);
    if (last[c] >= left) left = last[c] + 1;
    last[c] = right;
    best = Math.max(best, right - left + 1);
}`,
      },
    ],
    pitfalls: [
      'Updating the answer before the window is valid again.',
      'Off-by-one on window length: it is right - left + 1.',
    ],
  },
  {
    slug: 'strings',
    title: 'Strings',
    group: 'DSA',
    order: 4,
    priority: 2,
    estMinutes: 30,
    summary: 'Strings are arrays of characters with immutability traps. Frequency arrays and two pointers solve most of them.',
    sections: [
      {
        title: 'Java essentials',
        points: [
          'Strings are immutable: every + creates a new object. Use StringBuilder in loops (append, reverse, insert, setCharAt).',
          'Compare with equals(), not ==. compareTo() returns negative, zero or positive.',
          'charAt(i), length(), substring(begin, endExclusive), indexOf, toCharArray(), String.valueOf(char[]).',
          'char arithmetic: c - \'a\' gives 0..25; (char)(c + 1) gives the next letter.',
          'Palindrome: two pointers from both ends, or expand around centre for the longest palindromic substring (O(n^2)).',
          'Anagram: compare sorted strings or int[26] counts.',
          'Compression: count runs and append char plus count.',
        ],
      },
      {
        title: 'Python essentials',
        points: [
          's[::-1] reverses; s.split(), \' \'.join(list), collections.Counter for frequencies.',
          'Slicing makes copies (O(k)); avoid it inside tight loops.',
          'Strings are immutable: build lists of characters, then join.',
        ],
      },
    ],
    pitfalls: [
      'substring end index is exclusive.',
      'Forgetting to flush the last run when compressing a string.',
      'Using == on Strings in Java.',
    ],
  },
  {
    slug: 'binary-search',
    title: 'Binary Search',
    group: 'DSA',
    order: 5,
    priority: 3,
    estMinutes: 30,
    summary: 'Not only for sorted arrays: any time the answer space is monotonic (false...false true...true), binary search it.',
    sections: [
      {
        title: 'Templates',
        points: [
          'Classic: lo = 0, hi = n - 1, while (lo <= hi), mid = lo + (hi - lo) / 2.',
          'First true / lower bound: while (lo < hi) { mid = lo + (hi - lo) / 2; if (ok(mid)) hi = mid; else lo = mid + 1; } answer = lo.',
          'Search on answer: minimum speed, minimum capacity, smallest max-sum. Write ok(x) as a greedy feasibility check, then binary search x.',
          'Rotated sorted array: one half is always sorted; decide which half the target lies in.',
          'First/last occurrence: keep searching after a hit (move hi = mid - 1 or lo = mid + 1).',
        ],
        lang: 'java',
        code: `// Smallest x in [lo, hi] where ok(x) is true (monotonic)
int lo = 1, hi = max;
while (lo < hi) {
    int mid = lo + (hi - lo) / 2;
    if (ok(mid)) hi = mid;
    else lo = mid + 1;
}
return lo;`,
      },
    ],
    pitfalls: [
      '(lo + hi) / 2 can overflow: use lo + (hi - lo) / 2.',
      'Infinite loop when lo = mid with lo < hi: use the mid rounding that matches your update.',
    ],
  },
  {
    slug: 'sorting',
    title: 'Sorting & Intervals',
    group: 'DSA',
    order: 6,
    priority: 2,
    estMinutes: 30,
    summary: 'Know the sorts, their complexity and stability, and the "sort then sweep" pattern for intervals.',
    sections: [
      {
        title: 'Comparison table',
        points: [
          'Bubble, Selection, Insertion: O(n^2) time, O(1) space. Insertion is great for nearly sorted data. Bubble and Insertion are stable; Selection is not.',
          'Merge sort: O(n log n) always, O(n) extra space, stable.',
          'Quick sort: O(n log n) average, O(n^2) worst, in-place (O(log n) stack), not stable.',
          'Heap sort: O(n log n), O(1) space, not stable.',
          'Counting sort: O(n + k), good when the value range k is small.',
          'Java: Arrays.sort(int[]) is dual-pivot quicksort; Arrays.sort(Object[]) and Collections.sort are stable (TimSort).',
        ],
      },
      {
        title: 'Interval pattern',
        points: [
          'Sort by start. Sweep, keeping the current merged interval; overlap if next.start <= current.end.',
          'Minimum rooms / maximum overlap: sort starts and ends separately, or use a min-heap of end times.',
          'Maximum non-overlapping (activity selection): sort by END time, take greedily.',
        ],
        lang: 'java',
        code: `// Merge intervals
Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));
List<int[]> merged = new ArrayList<>();
for (int[] cur : intervals) {
    if (merged.isEmpty() || merged.get(merged.size() - 1)[1] < cur[0]) merged.add(cur);
    else merged.get(merged.size() - 1)[1] = Math.max(merged.get(merged.size() - 1)[1], cur[1]);
}`,
      },
    ],
    pitfalls: [
      'Comparator subtraction (a - b) overflows for large values: use Integer.compare.',
      'Sorting by start when the greedy needs end time (activity selection).',
    ],
  },
  {
    slug: 'recursion',
    title: 'Recursion',
    group: 'DSA',
    order: 7,
    priority: 3,
    estMinutes: 30,
    summary: 'Every recursive solution has a base case, a smaller subproblem and a way to combine results. It is the foundation of backtracking, trees and DP.',
    sections: [
      {
        title: 'Mental model',
        points: [
          'Trust the function: assume f(n - 1) works, then express f(n) in terms of it.',
          'Always write the base case first. Missing or wrong base cases cause StackOverflowError.',
          'Think of the call stack: each call waits for its children. Depth = space complexity.',
          'Overlapping subproblems (fib(n) calls fib(n-1) and fib(n-2)): add memoisation, which is top-down DP.',
          'Fast power: x^n = (x^(n/2))^2, times x if n is odd. O(log n) instead of O(n).',
          'Tail recursion does not save stack in Java: convert to a loop for very deep recursion.',
        ],
        lang: 'java',
        code: `static long power(long x, int n) {
    if (n == 0) return 1;                 // base case
    long half = power(x, n / 2);          // one recursive call, reused
    return (n % 2 == 0) ? half * half : half * half * x;
}`,
      },
    ],
    pitfalls: [
      'Calling power(x, n/2) twice in the same expression makes it O(n).',
      'Default Java stack handles roughly 10^4 to 10^5 frames: deep recursion (n = 10^6) needs iteration.',
    ],
  },
  {
    slug: 'backtracking',
    title: 'Backtracking',
    group: 'DSA',
    order: 8,
    priority: 3,
    estMinutes: 40,
    summary: 'Choose, explore, un-choose. Build a solution step by step and abandon any path that cannot lead to a valid answer.',
    sections: [
      {
        title: 'The template',
        points: [
          'State: the partial answer (path), position or used[] flags.',
          'For each choice: make it, recurse, undo it (this undo is the "backtrack").',
          'Prune early: stop as soon as a constraint fails (N-Queens attack, Sudoku conflict, sum exceeds target).',
          'Subsets: include/exclude each element, 2^n results. Permutations: n! results, use a used[] array or swap.',
          'Combinations with repeats allowed (Combination Sum): recurse with the same index; no repeats: index + 1.',
          'Skip duplicates: sort first, then skip nums[i] == nums[i-1] when i > start.',
        ],
        lang: 'java',
        code: `void backtrack(int start, List<Integer> path, int[] nums, List<List<Integer>> out) {
    out.add(new ArrayList<>(path));             // copy! path keeps changing
    for (int i = start; i < nums.length; i++) {
        path.add(nums[i]);                      // choose
        backtrack(i + 1, path, nums, out);      // explore
        path.remove(path.size() - 1);           // un-choose
    }
}`,
      },
      {
        title: 'N-Queens idea',
        points: [
          'Place one queen per row. Track used columns, and the two diagonals: row - col and row + col.',
          'Checking safety in O(1) with three boolean arrays gives roughly O(n!) overall instead of O(n^n).',
          'Sudoku: find the next empty cell, try 1..9 that satisfy row, column and 3x3 box, recurse, reset to empty on failure.',
        ],
      },
    ],
    pitfalls: [
      'Adding the same list reference to the results instead of a copy.',
      'Forgetting to undo the choice (path.remove or resetting the board cell).',
    ],
  },
  {
    slug: 'stack-queue',
    title: 'Stacks, Queues & Monotonic Stack',
    group: 'DSA',
    order: 9,
    priority: 2,
    estMinutes: 25,
    summary: 'Stacks handle nesting and "nearest greater/smaller" questions; queues drive BFS and sliding windows.',
    sections: [
      {
        title: 'Key ideas',
        points: [
          'Balanced brackets: push openers, on a closer check the top matches.',
          'Next greater element: iterate and keep a stack of indices with decreasing values; pop while current is greater.',
          'Evaluate expressions: two stacks (values and operators) or convert to postfix.',
          'Deque (ArrayDeque) gives O(1) at both ends: sliding-window maximum keeps indices in decreasing value order.',
          'Implement a queue with two stacks (amortised O(1)); a stack with two queues.',
          'Java: prefer ArrayDeque over Stack and LinkedList.',
        ],
        lang: 'java',
        code: `// Next greater element to the right (indices of answers)
int[] res = new int[n];
Arrays.fill(res, -1);
Deque<Integer> st = new ArrayDeque<>();
for (int i = 0; i < n; i++) {
    while (!st.isEmpty() && nums[st.peek()] < nums[i]) res[st.pop()] = nums[i];
    st.push(i);
}`,
      },
    ],
    pitfalls: ['Popping from an empty stack: always check isEmpty().'],
  },
  {
    slug: 'linked-list',
    title: 'Linked Lists',
    group: 'DSA',
    order: 10,
    priority: 2,
    estMinutes: 25,
    summary: 'Pointer manipulation under pressure. A dummy head and the slow/fast technique remove most edge cases.',
    sections: [
      {
        title: 'Techniques',
        points: [
          'Reverse: keep prev, cur, next; rewire cur.next = prev.',
          'Middle node / cycle detection: slow moves 1, fast moves 2. If they meet there is a cycle.',
          'Cycle start: after meeting, reset one pointer to the head and move both one step at a time.',
          'Dummy node before head simplifies deleting or inserting at the head.',
          'Merge two sorted lists: compare heads, attach the smaller.',
          'Nth from the end: advance one pointer n steps, then move both.',
        ],
        lang: 'java',
        code: `ListNode prev = null, cur = head;
while (cur != null) {
    ListNode next = cur.next;
    cur.next = prev;
    prev = cur;
    cur = next;
}
return prev;`,
      },
    ],
    pitfalls: ['Losing the rest of the list by overwriting next before saving it.', 'NullPointerException on fast.next.next: check fast != null && fast.next != null.'],
  },
  {
    slug: 'trees',
    title: 'Binary Trees & BST',
    group: 'DSA',
    order: 11,
    priority: 3,
    estMinutes: 40,
    summary: 'Almost every tree problem is a DFS that returns something from its children, or a BFS by levels.',
    sections: [
      {
        title: 'Traversals',
        points: [
          'Inorder (left, node, right): sorted order for a BST.',
          'Preorder (node, left, right): copy or serialise a tree. Postorder (left, right, node): compute from children (height, diameter).',
          'Level order: BFS with a queue; process queue.size() nodes per level.',
          'Height = 1 + max(left, right). Diameter: at each node, left height + right height, track the max.',
          'LCA in a binary tree: if both sides return non-null, the current node is the LCA.',
          'Validate BST: pass (min, max) bounds down; do not just compare with the immediate children.',
          'BST search/insert is O(h): O(log n) balanced, O(n) skewed.',
        ],
        lang: 'java',
        code: `int maxDepth(TreeNode root) {
    if (root == null) return 0;
    return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}`,
      },
    ],
    pitfalls: ['Using int bounds for BST validation when node values can be Integer.MIN_VALUE: use Long or null bounds.', 'Forgetting the null base case.'],
  },
  {
    slug: 'graphs',
    title: 'Graphs',
    group: 'DSA',
    order: 12,
    priority: 3,
    estMinutes: 50,
    summary: 'Model the problem as nodes and edges, then pick BFS, DFS, topological sort, Dijkstra or union-find.',
    sections: [
      {
        title: 'Which algorithm?',
        points: [
          'Grid problems (islands, flood fill): DFS/BFS over 4 directions, mark visited in place.',
          'Shortest path in an unweighted graph or grid: BFS. Multi-source BFS: push all sources first (rotting oranges).',
          'Weighted non-negative edges: Dijkstra with a min-heap. Negative edges: Bellman-Ford.',
          'Ordering with dependencies, cycle detection in a directed graph: topological sort (Kahn: indegree + queue).',
          'Connected components, "are these connected?", Kruskal MST: Disjoint Set Union (find with path compression, union by size).',
          'Adjacency list: List<List<Integer>>. Edges are O(E), grids implicit.',
          'Bipartite check: BFS/DFS with two colours.',
        ],
        lang: 'java',
        code: `// Number of islands: DFS flood fill
void dfs(char[][] g, int r, int c) {
    if (r < 0 || c < 0 || r >= g.length || c >= g[0].length || g[r][c] != '1') return;
    g[r][c] = '0';
    dfs(g, r + 1, c); dfs(g, r - 1, c); dfs(g, r, c + 1); dfs(g, r, c - 1);
}`,
      },
      {
        title: 'Union-Find skeleton',
        points: ['find(x) with path compression; union(a, b) joins roots; components = n - successful unions.'],
        lang: 'java',
        code: `int[] parent = new int[n];
for (int i = 0; i < n; i++) parent[i] = i;
int find(int x) { return parent[x] == x ? x : (parent[x] = find(parent[x])); }
boolean union(int a, int b) {
    int ra = find(a), rb = find(b);
    if (ra == rb) return false;
    parent[ra] = rb;
    return true;
}`,
      },
    ],
    pitfalls: ['Not marking visited when pushing to the BFS queue (causes duplicates and TLE).', 'Treating an undirected edge as one-directional.'],
  },
  {
    slug: 'heap',
    title: 'Heaps & Priority Queue',
    group: 'DSA',
    order: 13,
    priority: 2,
    estMinutes: 20,
    summary: 'Use a heap whenever you repeatedly need the current smallest or largest item.',
    sections: [
      {
        title: 'Uses',
        points: [
          'Kth largest: min-heap of size k; the top is the answer. O(n log k).',
          'Top-k frequent: count with a map, then a heap of size k.',
          'Merge k sorted lists: min-heap of the current heads.',
          'Running median: max-heap for the lower half plus min-heap for the upper half.',
          'Dijkstra and scheduling problems (always take the earliest or cheapest next).',
          'Java: PriorityQueue is a min-heap; max-heap via Collections.reverseOrder() or (a, b) -> b - a.',
        ],
        lang: 'java',
        code: `PriorityQueue<Integer> heap = new PriorityQueue<>();
for (int x : nums) {
    heap.offer(x);
    if (heap.size() > k) heap.poll();
}
return heap.peek();   // kth largest`,
      },
    ],
    pitfalls: ['PriorityQueue.remove(Object) is O(n).', 'Iterating a PriorityQueue does not give sorted order.'],
  },
  {
    slug: 'greedy',
    title: 'Greedy',
    group: 'DSA',
    order: 14,
    priority: 3,
    estMinutes: 30,
    summary: 'Make the locally best choice and never look back. It works only when you can argue why (exchange argument).',
    sections: [
      {
        title: 'Classic greedy problems',
        points: [
          'Activity selection / non-overlapping intervals: sort by finish time.',
          'Jump Game: track the farthest reachable index; fail if i > farthest.',
          'Gas Station: if total gas < total cost, impossible; otherwise reset the start whenever the tank goes negative.',
          'Fractional knapsack: sort by value/weight. (0/1 knapsack is NOT greedy: use DP.)',
          'Minimum platforms, meeting rooms: sort starts and ends, or a heap.',
          'Huffman coding, Dijkstra, Prim and Kruskal are greedy algorithms.',
          'Coin change is greedy only for canonical coin systems (1, 5, 10, 25). Otherwise DP.',
        ],
      },
      {
        title: 'How to decide: greedy or DP?',
        points: [
          'Try to find a counter-example for the greedy rule on small input. If you find one, use DP.',
          'If the best choice now never hurts later (exchange argument), greedy is safe.',
        ],
      },
    ],
    pitfalls: ['Choosing the wrong sort key (start vs end, ratio vs value).'],
  },
  {
    slug: 'dp',
    title: 'Dynamic Programming',
    group: 'DSA',
    order: 15,
    priority: 3,
    estMinutes: 90,
    summary: 'The highest-value topic for the SP coding test. Define the state, write the transition, set the base cases, choose the order.',
    sections: [
      {
        title: 'Five-step method',
        points: [
          '1. State: what does dp[i] (or dp[i][j]) mean in words? Write it down.',
          '2. Transition: how does dp[i] depend on smaller states?',
          '3. Base cases: dp[0] or the empty input.',
          '4. Order: fill so that dependencies are computed first (or use memoised recursion).',
          '5. Answer: which cell holds it? Then compress space if only the last row or two are needed.',
          'Recognise DP: counting ways, min/max cost, "is it possible", choices at each step with overlapping subproblems.',
        ],
      },
      {
        title: 'Patterns to recognise',
        points: [
          '1D linear: climbing stairs dp[i] = dp[i-1] + dp[i-2]; house robber dp[i] = max(dp[i-1], dp[i-2] + a[i]).',
          'Knapsack 0/1: dp[w] = max(dp[w], dp[w - wt] + val), iterate w DOWNWARDS. Unbounded (coin change): iterate UPWARDS.',
          'Coin change min coins: dp[x] = min(dp[x - c] + 1). Ways: dp[x] += dp[x - c] with coins in the OUTER loop for combinations.',
          'Subsequences: LIS O(n^2) dp[i] = 1 + max(dp[j]) for a[j] < a[i], or O(n log n) with patience sorting. LCS dp[i][j] = a[i-1]==b[j-1] ? 1 + dp[i-1][j-1] : max(dp[i-1][j], dp[i][j-1]).',
          'Strings: edit distance dp[i][j] = a[i-1]==b[j-1] ? dp[i-1][j-1] : 1 + min(insert, delete, replace). Word break: dp[i] true if some dp[j] true and s[j..i] in dictionary.',
          'Grid: unique paths dp[r][c] = dp[r-1][c] + dp[r][c-1]. Min path sum adds the cell cost.',
          'Partition / subset sum: boolean dp over sums (0/1 knapsack).',
          'Counting arrangements (tiling, friends pairing, binary strings without consecutive 1s) are Fibonacci-like recurrences.',
        ],
        lang: 'java',
        code: `// Coin change (minimum coins), unbounded knapsack style
int[] dp = new int[amount + 1];
Arrays.fill(dp, Integer.MAX_VALUE);
dp[0] = 0;
for (int x = 1; x <= amount; x++)
    for (int c : coins)
        if (c <= x && dp[x - c] != Integer.MAX_VALUE)
            dp[x] = Math.min(dp[x], dp[x - c] + 1);
return dp[amount] == Integer.MAX_VALUE ? -1 : dp[amount];`,
      },
      {
        title: 'Memoisation template',
        points: ['Top-down is often faster to write: recurse, cache by state, return the cached value if present.'],
        lang: 'java',
        code: `long[] memo = new long[n + 1];
long ways(int n) {
    if (n <= 1) return 1;
    if (memo[n] != 0) return memo[n];
    return memo[n] = ways(n - 1) + ways(n - 2);
}`,
      },
    ],
    pitfalls: [
      'Writing the transition before defining what the state means.',
      '0/1 knapsack 1D: iterating weights upward lets one item be used multiple times.',
      'Overflow: counting problems often need modulo 1_000_000_007 and long.',
      'Greedy-looking problems with counter-examples (coin change with odd coins) are DP.',
    ],
  },
  {
    slug: 'divide-conquer',
    title: 'Divide & Conquer',
    group: 'DSA',
    order: 16,
    priority: 2,
    estMinutes: 20,
    summary: 'Split into independent halves, solve each, combine. The recurrence decides the complexity.',
    sections: [
      {
        title: 'Key ideas',
        points: [
          'Merge sort: T(n) = 2T(n/2) + O(n) = O(n log n). Counting inversions piggybacks on the merge step.',
          'Quick sort / quickselect: partition around a pivot. Quickselect finds the kth element in O(n) average.',
          'Binary search and fast exponentiation: T(n) = T(n/2) + O(1) = O(log n).',
          'Master theorem T(n) = aT(n/b) + f(n): compare f(n) with n^(log_b a).',
          'Divide and conquer differs from DP: the subproblems do not overlap.',
        ],
      },
    ],
    pitfalls: ['Allocating new arrays in every merge call without need: use one auxiliary array.'],
  },
  {
    slug: 'bits-math',
    title: 'Bit Manipulation & Math',
    group: 'DSA',
    order: 17,
    priority: 1,
    estMinutes: 20,
    summary: 'A handful of bit tricks and number-theory formulas come up repeatedly.',
    sections: [
      {
        title: 'Cheat sheet',
        points: [
          'x & (x - 1) clears the lowest set bit; x & -x isolates it. Power of two: x > 0 && (x & (x - 1)) == 0.',
          'XOR: a ^ a = 0, a ^ 0 = a. Single number in pairs: XOR everything.',
          'Count set bits: Integer.bitCount(x) or loop x &= x - 1.',
          'Check bit i: (x >> i) & 1. Set: x | (1 << i). Clear: x & ~(1 << i). Toggle: x ^ (1 << i).',
          'GCD: Euclid gcd(a, b) = b == 0 ? a : gcd(b, a % b). LCM = a / gcd * b.',
          'Sieve of Eratosthenes: O(n log log n). Prime check up to sqrt(n).',
          'Modular arithmetic: (a + b) % m, (a * b) % m; use long to avoid overflow; modulus 1_000_000_007.',
          'Sum 1..n = n(n+1)/2. Number of subsets = 2^n.',
        ],
      },
    ],
    pitfalls: ['1 << 31 overflows int: use 1L << i for long masks.'],
  },
  {
    slug: 'oop',
    title: 'OOP Concepts (Java)',
    group: 'Core CS',
    order: 18,
    priority: 2,
    estMinutes: 30,
    summary: 'Interviewers ask these after the coding round. Answer with a definition plus a one-line example.',
    sections: [
      {
        title: 'The four pillars',
        points: [
          'Encapsulation: bundle data and methods, hide fields behind private plus getters/setters.',
          'Abstraction: expose what an object does, hide how. Abstract classes and interfaces.',
          'Inheritance: a subclass reuses and extends a superclass (IS-A). Java has single class inheritance, multiple via interfaces.',
          'Polymorphism: compile-time (method overloading) and run-time (overriding, dynamic dispatch).',
        ],
      },
      {
        title: 'Frequently asked differences',
        points: [
          'Abstract class vs interface: abstract classes hold state and constructors, one can be extended; interfaces define contracts, a class can implement many (default and static methods allowed since Java 8).',
          'Overloading vs overriding: same name different parameters (compile time) vs same signature in subclass (run time).',
          '== vs equals(): reference equality vs logical equality. Override hashCode() whenever you override equals().',
          'final: variable cannot be reassigned, method cannot be overridden, class cannot be extended.',
          'static: belongs to the class, shared by all instances.',
          'String vs StringBuilder vs StringBuffer: immutable, mutable and fast, mutable and thread-safe.',
          'ArrayList vs LinkedList: random access O(1) vs O(n); insert in the middle O(n) vs O(1) once the node is found.',
          'HashMap vs TreeMap vs LinkedHashMap: O(1) unordered, O(log n) sorted, insertion-ordered.',
          'Checked vs unchecked exceptions: checked must be handled or declared (IOException); unchecked extend RuntimeException.',
          'Constructor: same name as the class, no return type, can be overloaded, not inherited. super() is called first.',
        ],
      },
      {
        title: 'SOLID in one line each',
        points: [
          'S: a class has one reason to change. O: open for extension, closed for modification.',
          'L: subclasses must be usable wherever the parent is. I: many small interfaces beat one big one.',
          'D: depend on abstractions, not concrete classes.',
        ],
      },
    ],
    pitfalls: ['Saying Java supports multiple inheritance of classes (it does not).', 'Static methods cannot be overridden, only hidden.'],
  },
  {
    slug: 'dbms-sql',
    title: 'DBMS & SQL',
    group: 'Core CS',
    order: 19,
    priority: 2,
    estMinutes: 35,
    summary: 'Know ACID, normalisation, keys, indexes, joins and be able to write GROUP BY / JOIN queries on paper.',
    sections: [
      {
        title: 'Theory',
        points: [
          'ACID: Atomicity (all or nothing), Consistency (valid state to valid state), Isolation (concurrent transactions do not interfere), Durability (committed data survives crashes).',
          'Keys: primary (unique, not null), candidate, super, foreign (references another table), composite, unique.',
          '1NF: atomic values. 2NF: 1NF plus no partial dependency on part of a composite key. 3NF: 2NF plus no transitive dependency. BCNF: every determinant is a candidate key.',
          'Index: speeds up reads (B+ tree), slows writes, uses space. Clustered index defines physical order (one per table).',
          'Transaction isolation levels: read uncommitted, read committed, repeatable read, serializable (dirty read, non-repeatable read, phantom read).',
          'DELETE removes rows (can be rolled back, WHERE allowed); TRUNCATE removes all rows quickly (DDL); DROP removes the table.',
          'SQL vs NoSQL: fixed schema and joins vs flexible schema and horizontal scale.',
        ],
      },
      {
        title: 'SQL patterns',
        points: [
          'WHERE filters rows before grouping; HAVING filters groups after aggregation.',
          'INNER JOIN: matching rows only. LEFT JOIN: all left rows plus matches (NULL otherwise).',
          'Second highest salary: SELECT MAX(salary) FROM emp WHERE salary < (SELECT MAX(salary) FROM emp).',
          'Duplicates: SELECT name, COUNT(*) FROM t GROUP BY name HAVING COUNT(*) > 1.',
          'Nth highest: ORDER BY salary DESC LIMIT 1 OFFSET n-1, or DENSE_RANK() window function.',
          'NULL is never equal to anything: use IS NULL, not = NULL.',
        ],
        lang: 'sql',
        code: `SELECT d.name, COUNT(e.id) AS headcount, AVG(e.salary) AS avg_salary
FROM department d
LEFT JOIN employee e ON e.dept_id = d.id
GROUP BY d.name
HAVING COUNT(e.id) > 3
ORDER BY avg_salary DESC;`,
      },
    ],
    pitfalls: ['Using WHERE with an aggregate function (use HAVING).', 'COUNT(*) counts NULLs, COUNT(column) does not.'],
  },
  {
    slug: 'os',
    title: 'Operating Systems',
    group: 'Core CS',
    order: 20,
    priority: 1,
    estMinutes: 30,
    summary: 'Processes, threads, scheduling, deadlocks, memory management. Short crisp definitions win interviews.',
    sections: [
      {
        title: 'Essentials',
        points: [
          'Process: program in execution with its own address space. Thread: lightweight unit inside a process sharing code, data and heap but with its own stack and registers.',
          'Context switch: saving and restoring CPU state when switching processes. It is pure overhead.',
          'Scheduling: FCFS (convoy effect), SJF (optimal average waiting time, starvation), Round Robin (time quantum), Priority (starvation, fix by aging).',
          'Deadlock needs all four: mutual exclusion, hold and wait, no preemption, circular wait. Break any one to prevent it. Banker\'s algorithm avoids it.',
          'Semaphore: counter for synchronisation (wait/signal). Mutex: lock with ownership. Race condition: outcome depends on timing.',
          'Paging splits memory into fixed-size frames/pages (no external fragmentation); segmentation uses variable logical segments.',
          'Virtual memory: process sees a large address space; page fault loads a page from disk. Page replacement: FIFO (Belady\'s anomaly), LRU, Optimal.',
          'Thrashing: too many page faults, CPU spends its time swapping.',
          'Process states: new, ready, running, waiting, terminated. Zombie: finished but not yet reaped by its parent.',
        ],
      },
    ],
    pitfalls: ['Mixing up mutex (locking) and semaphore (signalling).'],
  },
  {
    slug: 'cn',
    title: 'Computer Networks',
    group: 'Core CS',
    order: 21,
    priority: 1,
    estMinutes: 25,
    summary: 'OSI and TCP/IP layers, TCP vs UDP, HTTP, DNS, IP addressing.',
    sections: [
      {
        title: 'Essentials',
        points: [
          'OSI layers: Physical, Data Link, Network, Transport, Session, Presentation, Application (Please Do Not Throw Sausage Pizza Away).',
          'TCP/IP layers: Link, Internet (IP), Transport (TCP/UDP), Application (HTTP, DNS, SMTP).',
          'TCP: connection-oriented, reliable, ordered, congestion and flow control, three-way handshake (SYN, SYN-ACK, ACK). UDP: connectionless, fast, no guarantee (DNS, streaming, gaming).',
          'HTTP is stateless; HTTPS = HTTP over TLS. Methods: GET (read), POST (create), PUT (replace), PATCH (partial update), DELETE. Status: 2xx success, 3xx redirect, 4xx client error (404, 401, 403), 5xx server error.',
          'DNS translates domain names to IP addresses (hierarchical, cached).',
          'IPv4 is 32-bit, IPv6 is 128-bit. Subnet mask splits network and host bits. Private ranges: 10.x.x.x, 172.16-31.x.x, 192.168.x.x.',
          'Router works at the network layer, switch at the data link layer (MAC addresses), hub at the physical layer.',
          'ARP maps IP to MAC. DHCP assigns IPs automatically. NAT lets many private hosts share one public IP.',
        ],
      },
    ],
    pitfalls: ['Confusing the layer of a router (Network) and a switch (Data Link).'],
  },
  {
    slug: 'exam-strategy',
    title: 'Exam-day Strategy & IO Templates',
    group: 'Exam',
    order: 22,
    priority: 3,
    estMinutes: 25,
    summary: 'Three problems in three hours with sectional cut-offs: manage time, secure partial marks, avoid silly mistakes.',
    sections: [
      {
        title: 'Time plan (3 hours, 3 problems)',
        points: [
          'First 5 minutes: read all three problems, rank them. Solve the easiest first to bank marks.',
          'Reported weights are roughly 20 / 30 / 50 for easy / medium / hard, with sectional cut-offs. You need a working solution on EVERY problem, not perfection on one.',
          'Budget: easy 25 min, medium 45 min, hard 80 min, 30 min buffer for testing and edge cases.',
          'Stuck for 10 minutes? Write the brute force first. A correct O(n^2) passes many test cases and earns partial marks.',
          'Always run the sample, then three edge cases: empty or size 1, all equal, maximum size.',
          'Check constraints for overflow (use long) and for time (n = 10^5 means no O(n^2)).',
        ],
      },
      {
        title: 'Fast input and output (Java)',
        points: ['BufferedReader is much faster than Scanner for large input. Print with StringBuilder or PrintWriter.'],
        lang: 'java',
        code: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = Integer.parseInt(st.nextToken());
        StringBuilder out = new StringBuilder();
        out.append(a[0]).append('\\n');
        System.out.print(out);
    }
}`,
      },
      {
        title: 'Fast input and output (Python)',
        points: ['sys.stdin.readline is faster than input(). Raise the recursion limit if you recurse deeply.'],
        lang: 'python',
        code: `import sys
input = sys.stdin.readline
sys.setrecursionlimit(10**6)

def main():
    n = int(input())
    a = list(map(int, input().split()))
    print(sum(a))

main()`,
      },
      {
        title: 'Logistics from your Infosys email',
        points: [
          'Reporting time 08:45 AM; the assessment is in person at the venue named in the email.',
          'Carry a printed admit card and a valid government photo ID. Admit card and credentials arrive in a separate email.',
          'No phones, calculators or smart watches in the hall. Bring stationery for rough work.',
          'Read the Assessment Guidelines PDF attached to the email: do not switch screens during the test, login window is 15 minutes.',
          'Sleep at least 7 hours the night before. Revision on exam morning should be only templates and the checklist.',
        ],
      },
    ],
    pitfalls: ['Spending the whole test on the hardest problem and leaving easy marks unattempted.'],
  },
];
