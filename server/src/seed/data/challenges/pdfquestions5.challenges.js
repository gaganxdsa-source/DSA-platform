import { Rng, gridInput } from './helpers.js';

const mk = (o) => ({ constraints: [], hints: [], space: 'O(n)', ...o });

/** A random binary tree as level-order tokens ("N" = missing child), e.g. "1 2 3 N 4". */
const tree = (seed, nodes, low, high) => {
  const g = new Rng(seed);
  const items = Array.from({ length: nodes }, () => ({ v: g.int(low, high), l: null, r: null }));
  for (let i = 1; i < nodes; i += 1) {
    for (;;) {
      const parent = items[g.int(0, i - 1)];
      const side = g.int(0, 1) ? 'l' : 'r';
      if (!parent[side]) {
        parent[side] = items[i];
        break;
      }
    }
  }
  const out = [];
  const queue = [items[0]];
  while (queue.length) {
    const node = queue.shift();
    if (!node) {
      out.push('N');
      continue;
    }
    out.push(node.v);
    queue.push(node.l, node.r);
  }
  while (out[out.length - 1] === 'N') out.pop();
  return `${out.length}\n${out.join(' ')}\n`;
};
const treeX = (seed, nodes, low, high, x) => {
  const [first, rest] = tree(seed, nodes, low, high).split('\n');
  return `${first} ${x}\n${rest}\n`;
};
/** All values equal, to test univalued trees. */
const sameTree = (seed, nodes, value, odd) => {
  const base = tree(seed, nodes, 1, 1).split('\n');
  const toks = base[1].split(' ').map((t) => (t === 'N' ? t : String(value)));
  if (odd !== undefined) toks[toks.findLastIndex((t) => t !== 'N')] = String(odd);
  return `${toks.length}\n${toks.join(' ')}\n`;
};
const insertOrder = (seed, n, high) => {
  const g = new Rng(seed);
  const set = new Set();
  while (set.size < n) set.add(g.int(1, high));
  return [...set];
};
const bst = (seed, n, k, high) => `${n} ${k}\n${insertOrder(seed, n, high).join(' ')}\n`;
const grid = (seed, r, c, values) => {
  const g = new Rng(seed);
  return gridInput(Array.from({ length: r }, () => Array.from({ length: c }, () => values[g.int(0, values.length - 1)])));
};
const TREE_READER = `class Node:
    def __init__(self, v):
        self.v, self.l, self.r = v, None, None

def build(tokens):
    if not tokens or tokens[0] == "N":
        return None
    root = Node(int(tokens[0]))
    queue, i = [root], 1
    while queue and i < len(tokens):
        node = queue.pop(0)
        if i < len(tokens) and tokens[i] != "N":
            node.l = Node(int(tokens[i]))
            queue.append(node.l)
        i += 1
        if i < len(tokens) and tokens[i] != "N":
            node.r = Node(int(tokens[i]))
            queue.append(node.r)
        i += 1
    return root
`;
const TREE_INPUT = 'Line 1: M, the number of tokens. Line 2: the tree in level order, written as M tokens; "N" stands for a missing child. For example "1 2 3 N 4" is a root 1 with children 2 and 3, and 2 has no left child and a right child 4.';
const LEVELS = 'Print each level of the tree on its own line, left to right, values separated by spaces.';

/** Coding versions of the questions in the course PDFs for: binary trees, BST, graphs and OOPS. */
export const pdfTreeGraphChallenges = [
  /* ---- Binary Tree Questions ---- */
  mk({
    slug: 'pdf-bt-univalued',
    title: 'Is the Binary Tree Univalued?',
    difficulty: 'Easy',
    topic: 'trees',
    statement: 'A binary tree is univalued if every node holds the same value. Print YES if it is and NO if it is not.',
    inputFormat: TREE_INPUT,
    outputFormat: 'YES or NO.',
    constraints: ['1 <= number of nodes <= 100000'],
    samples: [{ input: '5\n2 2 2 5 2\n', output: 'NO\n', explanation: 'The picture in the PDF: one node holds 5.' }, { input: '3\n7 7 7\n', output: 'YES\n', explanation: 'All nodes are 7.' }],
    simple: 'Remember the value of the root. Visit every node (any traversal) and check it equals that value. One different value is enough to say NO.',
    hints: ['Recursion: a node is fine if its value equals the root value and both children are fine.'],
    approach: 'DFS or BFS comparing every node with the root value.',
    time: 'O(n)',
    python: `import sys
tokens = sys.stdin.read().split()[1:]
vals = {t for t in tokens if t != "N"}
print("YES" if len(vals) == 1 else "NO")
`,
    tests: ['1\n5\n', '5\n2 2 2 5 2\n', '3\n7 7 7\n', '3\n7 7 8\n', sameTree(401, 30, 4), sameTree(402, 30, 4, 9), sameTree(403, 2000, 1), sameTree(404, 2000, 1, 2)],
  }),
  mk({
    slug: 'pdf-bt-invert',
    title: 'Invert (Mirror) a Binary Tree',
    difficulty: 'Easy',
    topic: 'trees',
    statement: `Swap the left and right child of every node in a binary tree, so the tree becomes its own mirror image. Then print the new tree level by level. ${LEVELS}`,
    inputFormat: TREE_INPUT,
    outputFormat: LEVELS,
    constraints: ['1 <= number of nodes <= 10000'],
    samples: [{ input: '7\n1 2 3 4 5 6 7\n', output: '1\n3 2\n7 6 5 4\n', explanation: 'The tree from the PDF and its mirror.' }],
    simple: 'Recursion: invert(node) swaps node.left and node.right, then inverts both children. A null node is the base case.',
    hints: ['Swap first, then recurse (or recurse then swap, either works).'],
    approach: 'DFS that swaps children at every node, then a level-order traversal to print.',
    time: 'O(n)',
    python: `import sys
${TREE_READER}
def mirror(n):
    if n:
        n.l, n.r = n.r, n.l
        mirror(n.l)
        mirror(n.r)

tokens = sys.stdin.read().split()[1:]
root = build(tokens)
mirror(root)
level = [root]
while level:
    print(*[n.v for n in level])
    level = [c for n in level for c in (n.l, n.r) if c]
`,
    tests: ['1\n5\n', '3\n1 2 N\n', '7\n1 2 3 4 5 6 7\n', tree(411, 12, 1, 99), tree(412, 100, 1, 99), tree(413, 1000, 1, 1000)],
  }),
  mk({
    slug: 'pdf-bt-delete-leaves',
    title: 'Delete Leaf Nodes with a Given Value',
    difficulty: 'Medium',
    topic: 'trees',
    statement: `Given a binary tree and a number x, delete every leaf (a node with no children) whose value is x. After a leaf is deleted, its parent may become a leaf; if its value is x as well, delete it too, and keep going. Print what is left of the tree level by level (${LEVELS.toLowerCase()}). If nothing is left, print EMPTY.`,
    inputFormat: `Line 1: M and x. Line 2: the tree in level order as M tokens (N = missing child, as in "1 2 3 N 4").`,
    outputFormat: `${LEVELS} Or the word EMPTY.`,
    constraints: ['1 <= number of nodes <= 10000'],
    samples: [{ input: '5 3\n1 3 3 3 2\n', output: '1\n3\n2\n', explanation: 'The two leaves with value 3 go. The left 3 keeps its child 2, so it stays.' }],
    simple: 'Handle the children FIRST, then decide about the node itself (post-order). After cleaning both subtrees, if this node has no children left and its value is x, remove it by returning "nothing" to its parent.',
    hints: ['Recursion: node.left = clean(node.left); node.right = clean(node.right); then check.'],
    approach: 'Post-order DFS: clean children, then return None if the node became a leaf with value x. Print levels of the result.',
    time: 'O(n)',
    python: `import sys
${TREE_READER}
def clean(n, x):
    if not n:
        return None
    n.l = clean(n.l, x)
    n.r = clean(n.r, x)
    if not n.l and not n.r and n.v == x:
        return None
    return n

data = sys.stdin.read().split()
x = int(data[1])
root = clean(build(data[2:]), x)
if not root:
    print("EMPTY")
level = [root] if root else []
while level:
    print(*[n.v for n in level])
    level = [c for n in level for c in (n.l, n.r) if c]
`,
    tests: ['1 5\n5\n', '1 5\n4\n', '5 3\n1 3 3 3 2\n', '3 2\n2 2 2\n', treeX(421, 15, 1, 3, 2), treeX(422, 200, 1, 3, 3), treeX(423, 2000, 1, 2, 1)],
  }),
  mk({
    slug: 'pdf-bt-duplicate-subtrees',
    title: 'Find All Duplicate Subtrees',
    difficulty: 'Hard',
    topic: 'trees',
    statement: 'Two subtrees are duplicates if they have the same shape and the same values. Count the different duplicate subtrees (a shape that appears 3 times is counted once). Print that count on the first line. On the second line print the root values of those duplicate subtrees in increasing order (skip the second line when the count is 0).',
    inputFormat: TREE_INPUT,
    outputFormat: 'Line 1: the count. Line 2: the root values of the duplicate subtrees, in increasing order, separated by spaces (only when the count is not 0).',
    constraints: ['1 <= number of nodes <= 5000'],
    samples: [{ input: '13\n1 4 3 3 N 4 3 N N 3 N N N\n', output: '2\n3 4\n', explanation: 'The leaf 3 appears several times, and the subtree "4 with left child 3" appears twice.' }],
    simple: 'Turn every subtree into a short text (its serialization, such as "4(3,#)" ). Two subtrees are duplicates exactly when their texts are equal. Keep a map from text to how often it was seen, and note a subtree the SECOND time you see it.',
    hints: ['Post-order: serialize = value + "(" + left + "," + right + ")".', 'Use "#" for a missing child.'],
    approach: 'DFS returning the serialization of each subtree; count them in a hash map; collect the root value of each serialization whose count reaches 2.',
    time: 'O(n^2) worst case with strings',
    python: `import sys
sys.setrecursionlimit(100000)
${TREE_READER}
seen = {}
dups = []

def ser(n):
    if not n:
        return "#"
    s = f"{n.v}({ser(n.l)},{ser(n.r)})"
    seen[s] = seen.get(s, 0) + 1
    if seen[s] == 2:
        dups.append(n.v)
    return s

ser(build(sys.stdin.read().split()[1:]))
print(len(dups))
if dups:
    print(*sorted(dups))
`,
    tests: ['1\n5\n', '3\n1 2 2\n', '13\n1 4 3 3 N 4 3 N N 3 N N N\n', '7\n2 1 1 N N N N\n', tree(431, 20, 1, 2), tree(432, 200, 1, 3), tree(433, 1000, 1, 2)],
  }),
  mk({
    slug: 'pdf-bt-max-path-sum',
    title: 'Maximum Path Sum in a Binary Tree',
    difficulty: 'Hard',
    topic: 'trees',
    statement: 'A path in a binary tree is a chain of nodes where each neighbouring pair is joined by an edge. A path may start and end at ANY nodes, but it cannot visit a node twice. Print the biggest possible sum of the values on a path (a path with a single node is allowed).',
    inputFormat: TREE_INPUT,
    outputFormat: 'A single integer.',
    constraints: ['1 <= number of nodes <= 10000', '-1000 <= value <= 1000'],
    samples: [{ input: '3\n4 2 7\n', output: '13\n', explanation: '2 + 4 + 7.' }, { input: '7\n-10 9 20 N N 15 7\n', output: '42\n', explanation: '15 + 20 + 7 (the path bends at 20).' }],
    simple: 'For each node compute the best sum of a path that goes DOWN from it (it takes the node plus the better child side, or just the node if both are negative). At each node the best path that BENDS there is the node plus the best left side plus the best right side. Keep the largest of these.',
    hints: ['Ignore a child side if it would be negative: use max(0, side).', 'Return only one side to the parent, but use both sides for the answer at this node.'],
    approach: 'Post-order DFS returning the best downward path; update a global best with node + left + right (sides clamped at 0).',
    time: 'O(n)',
    python: `import sys
sys.setrecursionlimit(100000)
${TREE_READER}
best = -10**18

def down(n):
    global best
    if not n:
        return 0
    l = max(0, down(n.l))
    r = max(0, down(n.r))
    best = max(best, n.v + l + r)
    return n.v + max(l, r)

down(build(sys.stdin.read().split()[1:]))
print(best)
`,
    tests: ['1\n-5\n', '3\n4 2 7\n', '7\n-10 9 20 N N 15 7\n', '3\n-3 -2 -1\n', tree(441, 15, -20, 20), tree(442, 200, -1000, 1000), tree(443, 3000, -1000, 1000), tree(444, 3000, -1000, -1)],
  }),

  /* ---- BST Questions ---- */
  mk({
    slug: 'pdf-bst-closest',
    title: 'Closest Value in a BST',
    difficulty: 'Medium',
    topic: 'trees',
    statement: 'Build a binary search tree by inserting the given distinct numbers in order. Then, for a target K, print the value in the tree whose distance |value - K| is smallest. If two values are equally close, print the smaller one.',
    inputFormat: 'Line 1: N and K. Line 2: N distinct integers in insertion order.',
    outputFormat: 'A single integer.',
    constraints: ['1 <= N <= 100000', '1 <= value, K <= 10^9'],
    samples: [{ input: '6 5\n8 5 11 3 6 20\n', output: '5\n', explanation: '5 is in the tree, difference 0.' }, { input: '6 19\n8 5 11 3 6 20\n', output: '20\n', explanation: '20 is only 1 away from 19.' }],
    simple: 'Walk down from the root like a normal BST search for K. At every node you pass, remember it if it is closer to K than the best so far. Go left if K is smaller than the node, right if bigger. The closest value is always on that path.',
    hints: ['Only one root-to-leaf path needs to be checked.'],
    approach: 'Iterate from the root: update best by |node - K| (ties to the smaller value), then go left or right by comparing K with the node.',
    time: 'O(height)',
    space: 'O(1) after building',
    python: `import sys
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
vals = [int(x) for x in data[2:2 + n]]
print(min(vals, key=lambda v: (abs(v - k), v)))
`,
    tests: ['1 100\n7\n', '6 5\n8 5 11 3 6 20\n', '6 19\n8 5 11 3 6 20\n', '6 1\n8 5 11 3 6 20\n', '4 7\n6 8 4 10\n', bst(451, 30, 500, 1000), bst(452, 1000, 123456, 1000000), bst(453, 20000, 777777, 1000000000)],
  }),
  mk({
    slug: 'pdf-bst-kth-smallest',
    title: 'K-th Smallest Element in a BST',
    difficulty: 'Medium',
    topic: 'trees',
    statement: 'Build a binary search tree by inserting the given distinct numbers in order, then print its K-th smallest value (K = 1 is the smallest).',
    inputFormat: 'Line 1: N and K. Line 2: N distinct integers in insertion order.',
    outputFormat: 'A single integer.',
    constraints: ['1 <= K <= N <= 100000'],
    samples: [{ input: '6 3\n8 5 11 3 6 20\n', output: '6\n', explanation: 'In sorted order the values are 3 5 6 8 11 20. The 3rd is 6.' }, { input: '6 1\n8 5 11 3 6 20\n', output: '3\n', explanation: 'The smallest.' }],
    simple: 'An in-order walk (left, node, right) of a BST visits the values in increasing order. Count the nodes as you visit them and stop at the K-th.',
    hints: ['Inorder traversal with a counter.'],
    approach: 'Inorder traversal; the K-th visited node is the answer. O(height + K).',
    time: 'O(height + K)',
    python: `import sys
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
print(sorted(int(x) for x in data[2:2 + n])[k - 1])
`,
    tests: ['1 1\n9\n', '6 3\n8 5 11 3 6 20\n', '6 1\n8 5 11 3 6 20\n', '6 6\n8 5 11 3 6 20\n', bst(461, 25, 7, 100), bst(462, 1000, 500, 100000), bst(463, 20000, 20000, 1000000000)],
  }),
  mk({
    slug: 'pdf-bst-two-sum',
    title: 'Two Sum BSTs (Count Pairs)',
    difficulty: 'Medium',
    topic: 'trees',
    statement: 'You are given two binary search trees (built by inserting the numbers in the order given) and a number x. Count the pairs (a, b) where a is a value of the first tree, b is a value of the second tree, and a + b = x.',
    inputFormat: 'Line 1: N1, N2 and x. Line 2: the N1 distinct values of the first tree in insertion order. Line 3: the N2 distinct values of the second tree.',
    outputFormat: 'The number of pairs.',
    constraints: ['1 <= N1, N2 <= 100000'],
    samples: [{ input: '7 7 16\n5 3 7 2 4 6 8\n10 6 15 3 8 11 18\n', output: '3\n', explanation: 'The pairs are (5, 11), (6, 10) and (8, 8).' }],
    simple: 'Put all values of one tree in a set. For every value a of the other tree, look up x - a in the set. Each hit is one pair. (A neat O(1)-space way: walk one tree upwards and the other downwards at the same time, like two pointers.)',
    hints: ['A hash set of the first tree\'s values makes each lookup O(1).'],
    approach: 'Store tree 1 in a set; for each value b in tree 2 count x - b in the set.',
    time: 'O(N1 + N2)',
    python: `import sys
data = sys.stdin.read().split()
n1, n2, x = int(data[0]), int(data[1]), int(data[2])
a = {int(v) for v in data[3:3 + n1]}
b = [int(v) for v in data[3 + n1:3 + n1 + n2]]
print(sum(1 for v in b if x - v in a))
`,
    tests: ['1 1 10\n4\n6\n', '1 1 10\n4\n5\n', '7 7 16\n5 3 7 2 4 6 8\n10 6 15 3 8 11 18\n', `20 20 50\n${insertOrder(471, 20, 60).join(' ')}\n${insertOrder(472, 20, 60).join(' ')}\n`, `1000 1000 1000\n${insertOrder(473, 1000, 1000).join(' ')}\n${insertOrder(474, 1000, 1000).join(' ')}\n`, `20000 20000 100000\n${insertOrder(475, 20000, 100000).join(' ')}\n${insertOrder(476, 20000, 100000).join(' ')}\n`],
  }),
  mk({
    slug: 'pdf-bst-max-sum-subtree',
    title: 'Maximum Sum BST in a Binary Tree',
    difficulty: 'Hard',
    topic: 'trees',
    statement: 'You are given an ordinary binary tree (it need not be a BST). Among all subtrees that are binary search trees, print the largest sum of node values. Print 0 if every such sum would be negative. (A subtree is a node together with ALL of its descendants. A BST has every left value smaller and every right value bigger than the node, all the way down.)',
    inputFormat: TREE_INPUT,
    outputFormat: 'A single integer.',
    constraints: ['1 <= number of nodes <= 10000', '-1000 <= value <= 1000'],
    samples: [{ input: '9\n5 9 2 6 N N 3 8 7\n', output: '8\n', explanation: 'The node 6 has a left child 8, which is bigger, so that subtree is not a BST. The best BST subtree is the single node 8.' }],
    simple: 'Process each node after its children (post-order). From each child you need: is it a BST, its sum, its smallest value and its largest value. The node forms a BST when both children are BSTs, the left maximum is below the node and the right minimum is above it. Then its sum is left + right + value; keep the best.',
    hints: ['Return (isBST, sum, min, max) from every call.', 'An empty child is a BST with sum 0, min = infinity and max = -infinity.'],
    approach: 'Post-order DFS with (isBST, sum, min, max); update the best sum whenever the node forms a BST.',
    time: 'O(n)',
    python: `import sys
sys.setrecursionlimit(100000)
${TREE_READER}
INF = float("inf")
best = 0

def go(n):
    global best
    if not n:
        return True, 0, INF, -INF
    lb, ls, lmin, lmax = go(n.l)
    rb, rs, rmin, rmax = go(n.r)
    if lb and rb and lmax < n.v < rmin:
        total = ls + rs + n.v
        best = max(best, total)
        return True, total, min(lmin, n.v), max(rmax, n.v)
    return False, 0, -INF, INF

go(build(sys.stdin.read().split()[1:]))
print(best)
`,
    tests: ['1\n-4\n', '1\n4\n', '9\n5 9 2 6 N N 3 8 7\n', '5\n4 8 N 6 1\n', '7\n2 1 3 N N N N\n', tree(481, 15, -20, 20), tree(482, 200, -1000, 1000), tree(483, 3000, 1, 1000)],
  }),

  /* ---- Graph Questions ---- */
  mk({
    slug: 'pdf-gr-min-depth',
    title: 'Minimum Depth of a Binary Tree',
    difficulty: 'Easy',
    topic: 'graphs',
    statement: 'The minimum depth of a binary tree is the number of nodes on the shortest path from the root down to the nearest leaf (a node with no children). Print it. A tree with only a root has depth 1.',
    inputFormat: TREE_INPUT,
    outputFormat: 'A single integer.',
    constraints: ['1 <= number of nodes <= 100000'],
    samples: [{ input: '7\n1 8 2 6 5 9 N\n', output: '3\n', explanation: 'Every leaf (6, 5 and 9) is three nodes down from the root 1.' }, { input: '3\n1 2 3\n', output: '2\n', explanation: 'The leaves 2 and 3 are two nodes down.' }],
    simple: 'Search level by level (breadth-first). The first node you meet that has no children is the nearest leaf, and its level number is the answer. That is faster than visiting the whole tree.',
    hints: ['BFS with a queue, counting levels.'],
    approach: 'BFS from the root; return the level of the first leaf found.',
    time: 'O(n)',
    python: `import sys
${TREE_READER}
root = build(sys.stdin.read().split()[1:])
level, depth = [root], 1
while level:
    if any(not n.l and not n.r for n in level):
        break
    level = [c for n in level for c in (n.l, n.r) if c]
    depth += 1
print(depth)
`,
    tests: ['1\n5\n', '3\n1 2 3\n', '7\n1 8 2 6 5 9 N\n', '3\n1 N 2\n', tree(491, 15, 1, 9), tree(492, 500, 1, 9), tree(493, 20000, 1, 9)],
  }),
  mk({
    slug: 'pdf-gr-rotten-oranges',
    title: 'Minimum Time to Rot All Oranges',
    difficulty: 'Medium',
    topic: 'graphs',
    statement: 'A grid has cells with 0 (empty), 1 (fresh orange) or 2 (rotten orange). Every minute, each fresh orange that touches a rotten orange (up, down, left or right) becomes rotten. Print the minimum number of minutes until no fresh orange is left, or -1 if some fresh orange can never rot. If there are no fresh oranges to begin with, print 0.',
    inputFormat: 'Line 1: R and C. Then R lines with C numbers each (0, 1 or 2).',
    outputFormat: 'A single integer.',
    constraints: ['1 <= R, C <= 300'],
    samples: [{ input: '3 5\n2 1 0 2 1\n0 0 1 2 1\n1 0 0 2 1\n', output: '-1\n', explanation: 'The fresh orange in the bottom-left corner has no rotten neighbour path to it.' }, { input: '2 2\n2 1\n1 1\n', output: '2\n', explanation: 'Minute 1 rots two oranges, minute 2 rots the last one.' }],
    simple: 'Rot spreads outward like a wave: all rotten oranges start together. Use breadth-first search with ALL rotten oranges in the queue at the beginning. Each round of the queue is one minute. At the end, if any fresh orange remains, answer -1.',
    hints: ['Put every rotten orange in the queue first (multi-source BFS).', 'Count fresh oranges so you can tell if all were reached.'],
    approach: 'Multi-source BFS by levels; the number of levels needed is the time. Unreached fresh oranges mean -1.',
    time: 'O(R C)',
    python: `import sys
from collections import deque
data = sys.stdin.read().split()
r, c = int(data[0]), int(data[1])
g = [[int(data[2 + i * c + j]) for j in range(c)] for i in range(r)]
q = deque((i, j) for i in range(r) for j in range(c) if g[i][j] == 2)
fresh = sum(row.count(1) for row in g)
minutes = 0
while q and fresh:
    for _ in range(len(q)):
        i, j = q.popleft()
        for di, dj in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            ni, nj = i + di, j + dj
            if 0 <= ni < r and 0 <= nj < c and g[ni][nj] == 1:
                g[ni][nj] = 2
                fresh -= 1
                q.append((ni, nj))
    minutes += 1
print(-1 if fresh else minutes)
`,
    tests: ['1 1\n0\n', '1 1\n1\n', '1 1\n2\n', '3 5\n2 1 0 2 1\n0 0 1 2 1\n1 0 0 2 1\n', '2 2\n2 1\n1 1\n', grid(501, 5, 5, [0, 1, 1, 1, 2]), grid(502, 20, 20, [0, 1, 1, 1, 1, 2]), grid(503, 300, 300, [1, 1, 1, 1, 1, 1, 1, 1, 1, 2])],
  }),
  mk({
    slug: 'pdf-gr-largest-region',
    title: 'Largest Region in a Boolean Matrix',
    difficulty: 'Medium',
    topic: 'graphs',
    statement: 'A matrix has cells with 0 or 1; a cell with 1 is "filled". Two filled cells are connected if they touch horizontally, vertically OR diagonally. A group of connected filled cells is a region. Print the size (number of cells) of the largest region, or 0 if there is none.',
    inputFormat: 'Line 1: R and C. Then R lines with C numbers each (0 or 1).',
    outputFormat: 'A single integer.',
    constraints: ['1 <= R, C <= 300'],
    samples: [{ input: '4 5\n0 0 1 1 0\n0 0 1 1 0\n0 0 0 0 0\n0 0 0 0 1\n', output: '4\n', explanation: 'The 2 x 2 block at the top right has four cells. The single 1 at the bottom is its own region.' }],
    simple: 'Scan the matrix. When you find a filled cell that you have not visited, start a flood fill (DFS or BFS) that visits all its 8 neighbours that are filled, counting cells. Keep the biggest count.',
    hints: ['Use 8 directions (including the 4 diagonals).', 'Mark cells as visited so they are counted once.'],
    approach: 'Flood fill from every unvisited 1; track the size of each region.',
    time: 'O(R C)',
    python: `import sys
data = sys.stdin.read().split()
r, c = int(data[0]), int(data[1])
g = [[int(data[2 + i * c + j]) for j in range(c)] for i in range(r)]
best = 0
for i in range(r):
    for j in range(c):
        if g[i][j] == 1:
            g[i][j] = 0
            stack, size = [(i, j)], 0
            while stack:
                x, y = stack.pop()
                size += 1
                for dx in (-1, 0, 1):
                    for dy in (-1, 0, 1):
                        nx, ny = x + dx, y + dy
                        if 0 <= nx < r and 0 <= ny < c and g[nx][ny] == 1:
                            g[nx][ny] = 0
                            stack.append((nx, ny))
            best = max(best, size)
print(best)
`,
    tests: ['1 1\n0\n', '1 1\n1\n', '4 5\n0 0 1 1 0\n0 0 1 1 0\n0 0 0 0 0\n0 0 0 0 1\n', '3 3\n1 0 1\n0 1 0\n1 0 1\n', grid(511, 6, 6, [0, 1]), grid(512, 30, 30, [0, 0, 1]), grid(513, 300, 300, [0, 1, 1])],
  }),
  mk({
    slug: 'pdf-gr-word-ladder',
    title: 'Word Ladder (Shortest Chain)',
    difficulty: 'Hard',
    topic: 'graphs',
    statement: 'You are given a dictionary of words, all of the same length, a start word and a target word (the target is in the dictionary; the start word does not have to be). In one step you may change exactly one letter, and the new word must be in the dictionary. Print the number of words in the shortest chain from the start word to the target word, counting both ends. Print 0 if there is no such chain.',
    inputFormat: 'Line 1: N, the size of the dictionary. Line 2: the N dictionary words. Line 3: the start word and the target word.',
    outputFormat: 'The length of the shortest chain, or 0.',
    constraints: ['1 <= N <= 2000', '1 <= word length <= 10'],
    samples: [{ input: '7\nPOON PLEE SAME POIE PLEA PLIE POIN\nTOON PLEA\n', output: '7\n', explanation: 'TOON, POON, POIN, POIE, PLIE, PLEE, PLEA: seven words.' }],
    simple: 'Think of every word as a dot, and join two dots when the words differ in exactly one letter. The shortest chain is then a shortest path in this graph, so use breadth-first search starting from the start word. Count the words on the path.',
    hints: ['Two words differ by one letter if exactly one position is different.', 'Mark words as used when you first reach them.'],
    approach: 'BFS over words: from a word, try every dictionary word one letter away. Return the level at which the target is reached (counting the start as 1).',
    time: 'O(N^2 L) or O(N L x 26) with a set',
    python: `import sys
from collections import deque
data = sys.stdin.read().split()
n = int(data[0])
words = set(data[1:1 + n])
start, target = data[1 + n], data[2 + n]
seen = {start}
q = deque([(start, 1)])
ans = 0
while q:
    w, d = q.popleft()
    if w == target:
        ans = d
        break
    for i in range(len(w)):
        for ch in "ABCDEFGHIJKLMNOPQRSTUVWXYZ":
            nw = w[:i] + ch + w[i + 1:]
            if nw in words and nw not in seen:
                seen.add(nw)
                q.append((nw, d + 1))
print(ans)
`,
    tests: ['1\nAB\nAB AB\n', '2\nAB AC\nAB AC\n', '7\nPOON PLEE SAME POIE PLEA PLIE POIN\nTOON PLEA\n', '3\nHOT DOT DOG\nHIT DOG\n', '4\nABC ABD ACD ZZZ\nABC ZZZ\n', `${60}\n${Array.from({ length: 60 }, (_, i) => `${'ABC'[(i >> 4) & 3 || 0]}${'ABCD'[(i >> 2) & 3]}${'ABCD'[i & 3]}`).join(' ')}\nAAA ACD\n`],
  }),

  /* ---- OOPS Questions ---- */
  mk({
    slug: 'pdf-oop-complex-numbers',
    title: 'Complex Numbers: Sum, Difference and Product',
    difficulty: 'Easy',
    topic: 'oop',
    statement: 'Make a class Complex with a real part and an imaginary part, and a separate method for adding, subtracting and multiplying two complex numbers. Read two complex numbers (a + bi) and (c + di), and print the sum, the difference (first minus second) and the product, each on its own line as "real imaginary".',
    inputFormat: 'A single line with four integers: a, b, c, d.',
    outputFormat: 'Three lines, each with the real and imaginary part separated by a space: the sum, the difference, the product.',
    constraints: ['-1000 <= a, b, c, d <= 1000'],
    samples: [{ input: '1 2 3 4\n', output: '4 6\n-2 -2\n-5 10\n', explanation: '(1+2i) + (3+4i) = 4+6i. (1+2i) - (3+4i) = -2-2i. (1+2i)(3+4i) = 3 + 4i + 6i + 8i^2 = -5 + 10i.' }],
    simple: 'A class keeps related data together. Complex stores re and im. add returns a new Complex(re + other.re, im + other.im). Multiplying uses (a+bi)(c+di) = (ac - bd) + (ad + bc)i because i x i = -1.',
    hints: ['Put the three operations in three methods.', 'Product: real = a*c - b*d, imaginary = a*d + b*c.'],
    approach: 'Class Complex(re, im) with add, subtract and multiply methods returning new Complex objects.',
    time: 'O(1)',
    space: 'O(1)',
    python: `a, b, c, d = map(int, input().split())
print(a + c, b + d)
print(a - c, b - d)
print(a * c - b * d, a * d + b * c)
`,
    tests: ['1 2 3 4\n', '0 0 0 0\n', '5 0 0 5\n', '-3 4 2 -7\n', '1000 -1000 -1000 1000\n', '1 1 1 -1\n'],
  }),
];
