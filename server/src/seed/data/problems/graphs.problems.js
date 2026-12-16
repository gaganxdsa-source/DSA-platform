/** Trees, graphs and greedy problems. TreeNode has val, left, right. */
export const graphProblems = [
  {
    slug: 'maximum-depth-binary-tree',
    title: 'Maximum Depth of Binary Tree',
    difficulty: 'Easy',
    topic: 'trees',
    statement: 'Given the root of a binary tree (TreeNode has val, left, right), return its maximum depth: the number of nodes on the longest path from the root down to a leaf.',
    examples: [{ input: 'root = [3, 9, 20, null, null, 15, 7]', output: '3' }],
    constraints: ['0 <= n <= 10^4'],
    hints: ['The depth of an empty tree is 0.', 'depth(node) = 1 + max(depth(left), depth(right)).'],
    approach: 'Recursive DFS (postorder): compute the heights of both subtrees and take the larger one plus 1.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(h) recursion',
    solutions: {
      java: `public int maxDepth(TreeNode root) {
    if (root == null) return 0;
    return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}`,
      python: `def max_depth(root):
    if not root:
        return 0
    return 1 + max(max_depth(root.left), max_depth(root.right))`,
    },
  },
  {
    slug: 'binary-tree-level-order',
    title: 'Binary Tree Level Order Traversal',
    difficulty: 'Medium',
    topic: 'trees',
    statement: 'Return the level order traversal of a binary tree as a list of levels (left to right, top to bottom).',
    examples: [{ input: 'root = [3, 9, 20, null, null, 15, 7]', output: '[[3], [9, 20], [15, 7]]' }],
    constraints: ['0 <= n <= 2000'],
    hints: ['Level by level means BFS with a queue.', 'At the start of each round, queue.size() is exactly the number of nodes in the current level.'],
    approach: 'BFS. For each round take size = queue.size(), poll that many nodes into a level list while enqueueing their children.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    solutions: {
      java: `public List<List<Integer>> levelOrder(TreeNode root) {
    List<List<Integer>> out = new ArrayList<>();
    if (root == null) return out;
    Queue<TreeNode> q = new ArrayDeque<>();
    q.offer(root);
    while (!q.isEmpty()) {
        int size = q.size();
        List<Integer> level = new ArrayList<>();
        for (int i = 0; i < size; i++) {
            TreeNode node = q.poll();
            level.add(node.val);
            if (node.left != null) q.offer(node.left);
            if (node.right != null) q.offer(node.right);
        }
        out.add(level);
    }
    return out;
}`,
      python: `from collections import deque

def level_order(root):
    out = []
    if not root:
        return out
    q = deque([root])
    while q:
        level = []
        for _ in range(len(q)):
            node = q.popleft()
            level.append(node.val)
            if node.left:
                q.append(node.left)
            if node.right:
                q.append(node.right)
        out.append(level)
    return out`,
    },
  },
  {
    slug: 'lowest-common-ancestor',
    title: 'Lowest Common Ancestor of a Binary Tree',
    difficulty: 'Medium',
    topic: 'trees',
    statement: 'Given a binary tree and two nodes p and q that both exist in it, return their lowest common ancestor: the deepest node that has both p and q as descendants (a node may be a descendant of itself).',
    examples: [{ input: 'root = [3,5,1,6,2,0,8], p = 5, q = 1', output: '3' }],
    constraints: ['2 <= n <= 10^5', 'All values are unique'],
    hints: ['Recurse into both subtrees and ask: did you find p or q?', 'If both sides return a non-null node, the current node is the LCA.'],
    approach: 'Postorder DFS. Return the node itself if it equals p or q (or null). If left and right results are both non-null, this node is the LCA; otherwise pass up whichever is non-null.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(h)',
    solutions: {
      java: `public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
    if (root == null || root == p || root == q) return root;
    TreeNode left = lowestCommonAncestor(root.left, p, q);
    TreeNode right = lowestCommonAncestor(root.right, p, q);
    if (left != null && right != null) return root;
    return left != null ? left : right;
}`,
      python: `def lowest_common_ancestor(root, p, q):
    if root is None or root is p or root is q:
        return root
    left = lowest_common_ancestor(root.left, p, q)
    right = lowest_common_ancestor(root.right, p, q)
    if left and right:
        return root
    return left or right`,
    },
  },
  {
    slug: 'validate-bst',
    title: 'Validate Binary Search Tree',
    difficulty: 'Medium',
    topic: 'trees',
    statement: 'Determine whether a binary tree is a valid BST: every left subtree value is strictly less than the node, every right subtree value strictly greater, recursively.',
    examples: [{ input: 'root = [5, 1, 4, null, null, 3, 6]', output: 'false', explanation: 'The right child 4 is smaller than the root 5.' }],
    constraints: ['1 <= n <= 10^4', '-2^31 <= val <= 2^31 - 1'],
    hints: ['Comparing a node only with its parent is not enough.', 'Pass down the allowed (low, high) range; shrink it as you go left or right.'],
    approach: 'DFS with exclusive bounds. Going left sets hi = node.val; going right sets lo = node.val. Use Integer or Long bounds (null = unbounded) to survive extreme values.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(h)',
    solutions: {
      java: `public boolean isValidBST(TreeNode root) {
    return check(root, null, null);
}
private boolean check(TreeNode node, Integer lo, Integer hi) {
    if (node == null) return true;
    if ((lo != null && node.val <= lo) || (hi != null && node.val >= hi)) return false;
    return check(node.left, lo, node.val) && check(node.right, node.val, hi);
}`,
      python: `def is_valid_bst(root):
    def check(node, lo, hi):
        if not node:
            return True
        if (lo is not None and node.val <= lo) or (hi is not None and node.val >= hi):
            return False
        return check(node.left, lo, node.val) and check(node.right, node.val, hi)
    return check(root, None, None)`,
    },
  },
  {
    slug: 'number-of-islands',
    title: 'Number of Islands',
    difficulty: 'Medium',
    topic: 'graphs',
    statement: 'Given an m x n grid of "1" (land) and "0" (water), count the islands. An island is formed by connecting adjacent lands horizontally or vertically.',
    examples: [{ input: 'grid = [["1","1","0"],["0","1","0"],["0","0","1"]]', output: '2' }],
    constraints: ['1 <= m, n <= 300'],
    hints: ['When you meet an unvisited land cell, you have found a new island.', 'Flood-fill the whole island so it is never counted again (sink it to "0").'],
    approach: 'Scan the grid. On each "1", increment the count and run DFS (or BFS) that turns every connected "1" into "0".',
    timeComplexity: 'O(m * n)',
    spaceComplexity: 'O(m * n) worst-case recursion',
    solutions: {
      java: `public int numIslands(char[][] grid) {
    int count = 0;
    for (int r = 0; r < grid.length; r++)
        for (int c = 0; c < grid[0].length; c++)
            if (grid[r][c] == '1') {
                count++;
                sink(grid, r, c);
            }
    return count;
}
private void sink(char[][] g, int r, int c) {
    if (r < 0 || c < 0 || r >= g.length || c >= g[0].length || g[r][c] != '1') return;
    g[r][c] = '0';
    sink(g, r + 1, c); sink(g, r - 1, c); sink(g, r, c + 1); sink(g, r, c - 1);
}`,
      python: `def num_islands(grid):
    rows, cols = len(grid), len(grid[0])
    def sink(r, c):
        if r < 0 or c < 0 or r >= rows or c >= cols or grid[r][c] != '1':
            return
        grid[r][c] = '0'
        sink(r + 1, c); sink(r - 1, c); sink(r, c + 1); sink(r, c - 1)
    count = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == '1':
                count += 1
                sink(r, c)
    return count`,
    },
  },
  {
    slug: 'rotting-oranges',
    title: 'Rotting Oranges (Multi-source BFS)',
    difficulty: 'Medium',
    topic: 'graphs',
    statement:
      'In a grid, 0 is empty, 1 is a fresh orange, 2 is a rotten orange. Every minute a fresh orange adjacent (4 directions) to a rotten one becomes rotten. Return the minimum minutes until no fresh orange remains, or -1 if impossible.',
    examples: [{ input: 'grid = [[2,1,1],[1,1,0],[0,1,1]]', output: '4' }],
    constraints: ['1 <= m, n <= 10'],
    hints: ['All rotten oranges spread at the same time: start BFS from all of them together.', 'Process the queue level by level; each level is one minute.'],
    approach: 'Push every rotten orange into the queue, count fresh ones. BFS by levels, rotting neighbours and decrementing the fresh count. If fresh remains afterwards, return -1.',
    timeComplexity: 'O(m * n)',
    spaceComplexity: 'O(m * n)',
    solutions: {
      java: `public int orangesRotting(int[][] grid) {
    int rows = grid.length, cols = grid[0].length, fresh = 0;
    Queue<int[]> q = new ArrayDeque<>();
    for (int r = 0; r < rows; r++)
        for (int c = 0; c < cols; c++) {
            if (grid[r][c] == 2) q.offer(new int[]{r, c});
            else if (grid[r][c] == 1) fresh++;
        }
    int[][] dirs = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
    int minutes = 0;
    while (!q.isEmpty() && fresh > 0) {
        for (int size = q.size(); size > 0; size--) {
            int[] cur = q.poll();
            for (int[] d : dirs) {
                int nr = cur[0] + d[0], nc = cur[1] + d[1];
                if (nr < 0 || nc < 0 || nr >= rows || nc >= cols || grid[nr][nc] != 1) continue;
                grid[nr][nc] = 2;
                fresh--;
                q.offer(new int[]{nr, nc});
            }
        }
        minutes++;
    }
    return fresh == 0 ? minutes : -1;
}`,
      python: `from collections import deque

def oranges_rotting(grid):
    rows, cols = len(grid), len(grid[0])
    q, fresh = deque(), 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 2:
                q.append((r, c))
            elif grid[r][c] == 1:
                fresh += 1
    minutes = 0
    while q and fresh:
        for _ in range(len(q)):
            r, c = q.popleft()
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nr, nc = r + dr, c + dc
                if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 1:
                    grid[nr][nc] = 2
                    fresh -= 1
                    q.append((nr, nc))
        minutes += 1
    return minutes if fresh == 0 else -1`,
    },
  },
  {
    slug: 'course-schedule',
    title: 'Course Schedule (Topological Sort)',
    difficulty: 'Medium',
    topic: 'graphs',
    statement: 'There are numCourses courses labelled 0..n-1. prerequisites[i] = [a, b] means you must take b before a. Return true if you can finish all courses (the dependency graph has no cycle).',
    examples: [{ input: 'numCourses = 2, prerequisites = [[1, 0]]', output: 'true' }, { input: 'numCourses = 2, prerequisites = [[1, 0], [0, 1]]', output: 'false' }],
    constraints: ['1 <= numCourses <= 2000', '0 <= prerequisites.length <= 5000'],
    hints: ['Model b -> a as a directed edge. A valid order exists iff the graph is a DAG.', 'Kahn: repeatedly remove nodes with indegree 0.'],
    approach: 'Kahn algorithm: compute indegrees, queue all zero-indegree courses, pop and decrement neighbours. If you processed all courses there is no cycle.',
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V + E)',
    solutions: {
      java: `public boolean canFinish(int n, int[][] prerequisites) {
    List<List<Integer>> adj = new ArrayList<>();
    for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
    int[] indegree = new int[n];
    for (int[] p : prerequisites) {
        adj.get(p[1]).add(p[0]);
        indegree[p[0]]++;
    }
    Queue<Integer> q = new ArrayDeque<>();
    for (int i = 0; i < n; i++) if (indegree[i] == 0) q.offer(i);
    int taken = 0;
    while (!q.isEmpty()) {
        int cur = q.poll();
        taken++;
        for (int next : adj.get(cur)) if (--indegree[next] == 0) q.offer(next);
    }
    return taken == n;
}`,
      python: `from collections import deque

def can_finish(n, prerequisites):
    adj = [[] for _ in range(n)]
    indegree = [0] * n
    for a, b in prerequisites:
        adj[b].append(a)
        indegree[a] += 1
    q = deque(i for i in range(n) if indegree[i] == 0)
    taken = 0
    while q:
        cur = q.popleft()
        taken += 1
        for nxt in adj[cur]:
            indegree[nxt] -= 1
            if indegree[nxt] == 0:
                q.append(nxt)
    return taken == n`,
    },
  },
  {
    slug: 'network-delay-time',
    title: 'Network Delay Time (Dijkstra)',
    difficulty: 'Medium',
    topic: 'graphs',
    statement: 'A network has n nodes labelled 1..n. times[i] = [u, v, w] is a directed edge u -> v taking w time. A signal is sent from node k. Return the time until all nodes receive it, or -1 if some node is unreachable.',
    examples: [{ input: 'times = [[2,1,1],[2,3,1],[3,4,1]], n = 4, k = 2', output: '2' }],
    constraints: ['1 <= k <= n <= 100', '1 <= times.length <= 6000', '0 <= w <= 100'],
    hints: ['Single-source shortest path with non-negative weights: Dijkstra.', 'The answer is the maximum shortest distance, if every node is reachable.'],
    approach: 'Dijkstra with a min-heap of (node, distance). Skip stale heap entries. After the run, return max(dist) or -1 if any node is still at infinity.',
    timeComplexity: 'O((V + E) log V)',
    spaceComplexity: 'O(V + E)',
    solutions: {
      java: `public int networkDelayTime(int[][] times, int n, int k) {
    List<List<int[]>> g = new ArrayList<>();
    for (int i = 0; i <= n; i++) g.add(new ArrayList<>());
    for (int[] t : times) g.get(t[0]).add(new int[]{t[1], t[2]});
    int[] dist = new int[n + 1];
    Arrays.fill(dist, Integer.MAX_VALUE);
    dist[k] = 0;
    PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> Integer.compare(a[1], b[1]));
    pq.offer(new int[]{k, 0});
    while (!pq.isEmpty()) {
        int[] cur = pq.poll();
        if (cur[1] > dist[cur[0]]) continue;
        for (int[] e : g.get(cur[0])) {
            int nd = cur[1] + e[1];
            if (nd < dist[e[0]]) {
                dist[e[0]] = nd;
                pq.offer(new int[]{e[0], nd});
            }
        }
    }
    int ans = 0;
    for (int i = 1; i <= n; i++) ans = Math.max(ans, dist[i]);
    return ans == Integer.MAX_VALUE ? -1 : ans;
}`,
      python: `import heapq

def network_delay_time(times, n, k):
    graph = [[] for _ in range(n + 1)]
    for u, v, w in times:
        graph[u].append((v, w))
    dist = [float('inf')] * (n + 1)
    dist[k] = 0
    heap = [(0, k)]
    while heap:
        d, u = heapq.heappop(heap)
        if d > dist[u]:
            continue
        for v, w in graph[u]:
            if d + w < dist[v]:
                dist[v] = d + w
                heapq.heappush(heap, (dist[v], v))
    ans = max(dist[1:])
    return -1 if ans == float('inf') else ans`,
    },
  },
  {
    slug: 'number-of-provinces',
    title: 'Number of Provinces (Union-Find)',
    difficulty: 'Medium',
    topic: 'graphs',
    statement: 'isConnected is an n x n matrix where isConnected[i][j] = 1 means city i and city j are directly connected. A province is a group of directly or indirectly connected cities. Return the number of provinces.',
    examples: [{ input: 'isConnected = [[1,1,0],[1,1,0],[0,0,1]]', output: '2' }],
    constraints: ['1 <= n <= 200'],
    hints: ['Count connected components.', 'Start with n components; each successful union of two different roots merges two components into one.'],
    approach: 'Disjoint Set Union with path compression. For every pair i < j with an edge, union them. The answer is n minus the number of successful unions.',
    timeComplexity: 'O(n^2 * alpha(n))',
    spaceComplexity: 'O(n)',
    solutions: {
      java: `int[] parent;
int find(int x) { return parent[x] == x ? x : (parent[x] = find(parent[x])); }

public int findCircleNum(int[][] g) {
    int n = g.length, components = n;
    parent = new int[n];
    for (int i = 0; i < n; i++) parent[i] = i;
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
            if (g[i][j] == 1) {
                int a = find(i), b = find(j);
                if (a != b) { parent[a] = b; components--; }
            }
    return components;
}`,
      python: `def find_circle_num(g):
    n = len(g)
    parent = list(range(n))
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x
    components = n
    for i in range(n):
        for j in range(i + 1, n):
            if g[i][j] == 1:
                a, b = find(i), find(j)
                if a != b:
                    parent[a] = b
                    components -= 1
    return components`,
    },
  },
  {
    slug: 'jump-game',
    title: 'Jump Game',
    difficulty: 'Medium',
    topic: 'greedy',
    statement: 'nums[i] is the maximum jump length from index i. Starting at index 0, return true if you can reach the last index.',
    examples: [{ input: 'nums = [2, 3, 1, 1, 4]', output: 'true' }, { input: 'nums = [3, 2, 1, 0, 4]', output: 'false' }],
    constraints: ['1 <= n <= 10^4', '0 <= nums[i] <= 10^5'],
    hints: ['You do not need the exact path, only whether the end is reachable.', 'Track the farthest index reachable so far.'],
    approach: 'Greedy: iterate i; if i exceeds the farthest reachable index, you are stuck. Otherwise farthest = max(farthest, i + nums[i]).',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    solutions: {
      java: `public boolean canJump(int[] nums) {
    int farthest = 0;
    for (int i = 0; i < nums.length; i++) {
        if (i > farthest) return false;
        farthest = Math.max(farthest, i + nums[i]);
    }
    return true;
}`,
      python: `def can_jump(nums):
    farthest = 0
    for i, jump in enumerate(nums):
        if i > farthest:
            return False
        farthest = max(farthest, i + jump)
    return True`,
    },
  },
  {
    slug: 'non-overlapping-intervals',
    title: 'Non-overlapping Intervals (Activity Selection)',
    difficulty: 'Medium',
    topic: 'greedy',
    statement: 'Given intervals [start, end], return the minimum number of intervals to remove so that the rest do not overlap (touching at an endpoint is fine).',
    examples: [{ input: 'intervals = [[1,2],[2,3],[3,4],[1,3]]', output: '1', explanation: 'Remove [1,3].' }],
    constraints: ['1 <= n <= 10^5'],
    hints: ['Equivalent to keeping the MAXIMUM number of compatible intervals.', 'Which interval should you keep first: the one that starts earliest, or the one that ends earliest?'],
    approach: 'Sort by end time. Keep an interval if its start >= the end of the last kept one. Answer = n - kept.',
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(1)',
    solutions: {
      java: `public int eraseOverlapIntervals(int[][] iv) {
    Arrays.sort(iv, (a, b) -> Integer.compare(a[1], b[1]));
    int kept = 0, end = Integer.MIN_VALUE;
    for (int[] cur : iv) {
        if (cur[0] >= end) {
            kept++;
            end = cur[1];
        }
    }
    return iv.length - kept;
}`,
      python: `def erase_overlap_intervals(iv):
    iv.sort(key=lambda x: x[1])
    kept, end = 0, float('-inf')
    for s, e in iv:
        if s >= end:
            kept += 1
            end = e
    return len(iv) - kept`,
    },
  },
  {
    slug: 'gas-station',
    title: 'Gas Station',
    difficulty: 'Medium',
    topic: 'greedy',
    statement: 'There are n stations on a circular route. gas[i] is the fuel at station i and cost[i] the fuel needed to reach the next one. Starting with an empty tank, return the index of the station from which you can complete the circuit once, or -1. The answer is unique if it exists.',
    examples: [{ input: 'gas = [1,2,3,4,5], cost = [3,4,5,1,2]', output: '3' }],
    constraints: ['1 <= n <= 10^5'],
    hints: ['If total gas < total cost, it is impossible.', 'If the tank goes negative at station i, no station between the start and i can be the answer: restart from i + 1.'],
    approach: 'One pass: keep the running tank and the overall balance. When the tank drops below zero, set the start to i + 1 and reset the tank. If the overall balance is non-negative, the last candidate start works.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    solutions: {
      java: `public int canCompleteCircuit(int[] gas, int[] cost) {
    int total = 0, tank = 0, start = 0;
    for (int i = 0; i < gas.length; i++) {
        int diff = gas[i] - cost[i];
        total += diff;
        tank += diff;
        if (tank < 0) {
            start = i + 1;
            tank = 0;
        }
    }
    return total >= 0 ? start : -1;
}`,
      python: `def can_complete_circuit(gas, cost):
    total = tank = start = 0
    for i in range(len(gas)):
        diff = gas[i] - cost[i]
        total += diff
        tank += diff
        if tank < 0:
            start = i + 1
            tank = 0
    return start if total >= 0 else -1`,
    },
  },
];
