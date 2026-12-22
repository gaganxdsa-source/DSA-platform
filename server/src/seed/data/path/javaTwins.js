/**
 * Java versions of the Python code examples in the lessons.
 * Key: "<step slug> | <title of the Python block>". Each Java block is placed right after its Python block;
 * the lesson page shows the pair as one example with Java selected first.
 */
const TWINS = {
  'rec-numbers | Factorial': `static long fact(int n) {
    if (n <= 1) return 1;            // base case
    return n * fact(n - 1);
}`,
  'rec-fibonacci | Code': `static int fib(int n) {
    if (n < 2) return n;             // fib(0)=0, fib(1)=1
    return fib(n - 1) + fib(n - 2);
}`,
  'rec-arrays-strings | Largest element': `static int best(int[] a, int i) {
    if (i == a.length - 1) return a[i];          // one element left
    return Math.max(a[i], best(a, i + 1));
}`,
  'bt-subsets | Loop style': `static void go(int start, List<Integer> path) {
    System.out.println(path);                     // every path is a subset
    for (int j = start; j < a.length; j++) {
        path.add(a[j]);                           // choose
        go(j + 1, path);                          // explore (only LATER numbers)
        path.remove(path.size() - 1);             // un-choose
    }
}

go(0, new ArrayList<>());`,
  'bt-subsets | Take / skip style (counting)': `static int count(int i, int remaining) {
    if (remaining < 0) return 0;                  // pruning (positive numbers)
    if (i == a.length) return remaining == 0 ? 1 : 0;
    int take = count(i + 1, remaining - a[i]);
    int skip = count(i + 1, remaining);
    return take + skip;
}`,
  'bt-permutations | Permutations': `static void go(List<Integer> path) {
    if (path.size() == n) {
        System.out.println(path);
        return;
    }
    for (int i = 0; i < n; i++) {
        if (used[i]) continue;
        used[i] = true;
        path.add(a[i]);
        go(path);
        path.remove(path.size() - 1);
        used[i] = false;
    }
}`,
  'bt-nqueens | Count the solutions': `static int place(int row) {
    if (row == n) return 1;
    int total = 0;
    for (int col = 0; col < n; col++) {
        if (cols[col] || d1[row + col] || d2[row - col + n]) continue;
        cols[col] = d1[row + col] = d2[row - col + n] = true;     // choose
        total += place(row + 1);                                   // explore
        cols[col] = d1[row + col] = d2[row - col + n] = false;    // un-choose
    }
    return total;
}`,
  'bt-grid | Template': `static int dfs(int r, int c) {
    if (r == tr && c == tc) return 1;
    seen[r][c] = true;                              // choose
    int total = 0;
    int[][] moves = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
    for (int[] m : moves) {
        int nr = r + m[0], nc = c + m[1];
        if (inside(nr, nc) && openCell(nr, nc) && !seen[nr][nc])
            total += dfs(nr, nc);                   // explore
    }
    seen[r][c] = false;                             // un-choose
    return total;
}`,
  'bt-sudoku | The box check': `static boolean ok(int r, int c, int d) {
    for (int j = 0; j < 9; j++) if (grid[r][j] == d) return false;   // row
    for (int i = 0; i < 9; i++) if (grid[i][c] == d) return false;   // column
    int br = r / 3 * 3, bc = c / 3 * 3;                              // top-left of the box
    for (int i = br; i < br + 3; i++)
        for (int j = bc; j < bc + 3; j++)
            if (grid[i][j] == d) return false;
    return true;
}`,
  'dp-why | Way 1: memoization (top-down). Keep recursion, add a notebook': `static Map<Integer, Long> memo = new HashMap<>();

static long fib(int n) {
    if (n < 2) return n;
    if (memo.containsKey(n)) return memo.get(n);   // already solved? reuse it
    long result = fib(n - 1) + fib(n - 2);
    memo.put(n, result);
    return result;
}`,
  'dp-stairs | Three versions of the same idea': `// 1. Plain recursion (slow, about 2^n calls)
static int ways(int n) {
    if (n <= 2) return n;
    return ways(n - 1) + ways(n - 2);
}

// 2. Memoization (fast, O(n))
static int[] memo = new int[n + 1];
static int waysMemo(int n) {
    if (n <= 2) return n;
    if (memo[n] == 0) memo[n] = waysMemo(n - 1) + waysMemo(n - 2);
    return memo[n];
}

// 3. Tabulation (fast, no recursion)
int[] dp = new int[n + 3];
dp[1] = 1; dp[2] = 2;
for (int i = 3; i <= n; i++) dp[i] = dp[i - 1] + dp[i - 2];`,
  'dp-counting | Binary strings with no two consecutive 1s': `long zero = 1, one = 1;               // length 1: "0" and "1"
for (int i = 2; i <= n; i++) {
    long newZero = zero + one;        // append 0 to anything
    long newOne = zero;               // append 1 only after a 0
    zero = newZero;
    one = newOne;
}
System.out.println(zero + one);`,
  'dp-coins-rod | Count combinations (note the loop order)': `long[] ways = new long[amount + 1];
ways[0] = 1;
for (int c : coins)                              // coins OUTSIDE
    for (int a = c; a <= amount; a++)            // amounts inside
        ways[a] = (ways[a] + ways[a - c]) % MOD;`,
  'dp-advanced | Word break': `boolean[] dp = new boolean[s.length() + 1];
dp[0] = true;
for (int i = 1; i <= s.length(); i++) {
    for (int j = 0; j < i; j++) {
        if (dp[j] && words.contains(s.substring(j, i))) {
            dp[i] = true;
            break;
        }
    }
}`,
  'dp-interval | Matrix chain multiplication': `for (int length = 2; length < n; length++) {
    for (int i = 1; i <= n - length; i++) {
        int j = i + length - 1;
        dp[i][j] = Integer.MAX_VALUE;
        for (int k = i; k < j; k++) {
            int cost = dp[i][k] + dp[k + 1][j] + d[i - 1] * d[k] * d[j];
            dp[i][j] = Math.min(dp[i][j], cost);
        }
    }
}`,
  'tc-loops | Spot the complexity': `// O(N)
for (int i = 0; i < n; i++) {
    System.out.println(i);
}

// O(N^2)
for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) {
        System.out.println(i + " " + j);
    }
}

// O(log N)  (i doubles each time)
for (int i = 1; i < n; i *= 2) {
    // constant work
}`,
  'bit-basics | Try it': `int a = 12, b = 10;               // 1100 and 1010
System.out.println(a & b);        // 8   (1000)
System.out.println(a | b);        // 14  (1110)
System.out.println(a ^ b);        // 6   (0110)
System.out.println(1 << 3);       // 8
System.out.println(20 >> 2);      // 5
System.out.println(n & 1);        // 1 if n is odd, 0 if even`,
  'bit-tricks | Count set bits': `static int countBits(int n) {
    int count = 0;
    while (n != 0) {
        n &= n - 1;        // drop the lowest 1
        count++;
    }
    return count;
}`,
  'a2-search | Code': `int i = 0, j = cols - 1;
while (i < rows && j >= 0) {
    if (a[i][j] == x) return new int[]{i, j};
    if (x < a[i][j]) j--;
    else i++;
}
return new int[]{-1, -1};`,
  'al-rotated | Code': `int pivot = 0;
for (int i = 1; i < n; i++) if (a[i] > a[pivot]) pivot = i;   // index of the largest
int left = (pivot + 1) % n, right = pivot;
while (left != right) {
    int s = a[left] + a[right];
    if (s == k) return true;
    if (s < k) left = (left + 1) % n;
    else       right = (right - 1 + n) % n;
}
return false;`,
  'str-operations | Count letters': `int[] count = new int[26];
for (char ch : s.toCharArray()) {
    count[ch - 'a']++;
}`,
  'sort-basic | Bubble sort': `for (int i = 0; i < n - 1; i++) {
    for (int j = 0; j < n - 1 - i; j++) {
        if (a[j] > a[j + 1]) {
            int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;
        }
    }
}`,
  'sort-binary-search | The template': `int lo = 0, hi = n - 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] == x) return mid;
    if (a[mid] < x) lo = mid + 1;
    else hi = mid - 1;
}
return -1;`,
  'stack-monotonic | Next greater element (right to left)': `int[] res = new int[n];
Deque<Integer> stack = new ArrayDeque<>();
for (int i = n - 1; i >= 0; i--) {
    while (!stack.isEmpty() && stack.peek() <= a[i])
        stack.pop();                           // useless for everyone on the left
    res[i] = stack.isEmpty() ? -1 : stack.peek();
    stack.push(a[i]);
}`,
  'graph-basics | BFS and DFS': `static void bfs(int start) {                 // level by level, uses a QUEUE
    boolean[] seen = new boolean[n + 1];
    Queue<Integer> q = new ArrayDeque<>();
    seen[start] = true;
    q.add(start);
    while (!q.isEmpty()) {
        int x = q.poll();
        for (int y : adj.get(x)) {
            if (!seen[y]) {
                seen[y] = true;
                q.add(y);
            }
        }
    }
}

static void dfs(int x) {                     // go deep first, uses RECURSION (a stack)
    seen[x] = true;
    for (int y : adj.get(x)) {
        if (!seen[y]) dfs(y);
    }
}`,
  'graph-shortest-paths | Dijkstra': `long[] dist = new long[n + 1];
Arrays.fill(dist, Long.MAX_VALUE);
dist[src] = 0;
PriorityQueue<long[]> heap = new PriorityQueue<>((p, q) -> Long.compare(p[0], q[0]));
heap.add(new long[]{0, src});
while (!heap.isEmpty()) {
    long[] top = heap.poll();
    long d = top[0];
    int x = (int) top[1];
    if (d > dist[x]) continue;                 // stale entry
    for (int[] edge : adj.get(x)) {            // edge = {neighbour, weight}
        int y = edge[0], w = edge[1];
        if (d + w < dist[y]) {
            dist[y] = d + w;
            heap.add(new long[]{dist[y], y});
        }
    }
}`,
  'graph-mst-dsu | Disjoint Set Union (union-find)': `static int[] parent = new int[n + 1];       // parent[i] = i at the start

static int find(int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];        // path compression
        x = parent[x];
    }
    return x;
}

static boolean union(int a, int b) {
    a = find(a);
    b = find(b);
    if (a == b) return false;                 // already connected
    parent[a] = b;
    return true;
}`,
};

/** Puts each Java twin right after its Python block (never twice, and never where a Java block already sits beside it). */
export function withJavaTwins(steps) {
  return steps.map((step) => {
    const blocks = [];
    const source = step.blocks || [];
    source.forEach((block, index) => {
      blocks.push(block);
      if (block.type !== 'code' || block.lang !== 'python') return;
      const twin = TWINS[`${step.slug} | ${block.title}`];
      const neighbour = source[index + 1];
      if (twin && !(neighbour && neighbour.type === 'code' && neighbour.lang === 'java')) {
        blocks.push({ type: 'code', title: `${block.title} (Java)`, lang: 'java', code: twin });
      }
    });
    return { ...step, blocks };
  });
}
