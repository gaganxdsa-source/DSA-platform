import { Rng, arrayInput } from './helpers.js';

const PY = `import sys
data = sys.stdin.read().split()
`;

/** Serialises a tree (nodes {v, l, r}) level by level; -1 means "no node". */
const levelOrder = (root) => {
  const out = [];
  const queue = [root];
  for (let i = 0; i < queue.length; i++) {
    const node = queue[i];
    if (!node) { out.push(-1); continue; }
    out.push(node.v);
    queue.push(node.l, node.r);
  }
  while (out.length && out[out.length - 1] === -1) out.pop();
  return `${out.length}\n${out.join(' ')}\n`;
};

/** A random binary tree with n nodes (positive values). */
const randomTree = (seed, n, valueRange = 1000) => {
  const r = new Rng(seed);
  const root = { v: r.int(1, valueRange), l: null, r: null };
  const nodes = [root];
  while (nodes.length < n) {
    const parent = nodes[r.int(0, nodes.length - 1)];
    const side = r.int(0, 1) === 0 ? 'l' : 'r';
    if (parent[side]) continue;
    const node = { v: r.int(1, valueRange), l: null, r: null };
    parent[side] = node;
    nodes.push(node);
  }
  return root;
};

/** Inserts distinct values into a BST. */
const bstFrom = (values) => {
  let root = null;
  for (const v of values) {
    const node = { v, l: null, r: null };
    if (!root) { root = node; continue; }
    let cur = root;
    for (;;) {
      const side = v < cur.v ? 'l' : 'r';
      if (!cur[side]) { cur[side] = node; break; }
      cur = cur[side];
    }
  }
  return root;
};

const distinct = (seed, n, high) => {
  const r = new Rng(seed);
  const set = new Set();
  while (set.size < n) set.add(r.int(1, high));
  return [...set];
};

const edgeInput = (n, edges, extra = '') => `${n} ${edges.length}${extra}\n${edges.map((e) => e.join(' ')).join('\n')}\n`;

const TREE_PY = `
class Node:
    def __init__(self, v):
        self.v, self.l, self.r = v, None, None

def build(tokens):
    vals = [int(t) for t in tokens]
    if not vals or vals[0] == -1:
        return None
    root = Node(vals[0])
    queue = [root]
    i = 1
    head = 0
    while head < len(queue) and i < len(vals):
        node = queue[head]
        head += 1
        if i < len(vals) and vals[i] != -1:
            node.l = Node(vals[i]); queue.append(node.l)
        i += 1
        if i < len(vals) and vals[i] != -1:
            node.r = Node(vals[i]); queue.append(node.r)
        i += 1
    return root
`;

const TREE_IN = 'First line: M, the number of entries. Second line: M integers, the tree in level order, where -1 means "no node here".';

/** Stack, queue, tree, BST, heap and graph problems. */
export const structureChallenges = [
  // ------------------------------------------------------------------ Stack
  {
    slug: 'st-next-greater',
    title: 'Next Greater Element',
    difficulty: 'Medium',
    topic: 'stack-queue',
    statement: 'For every element, find the first element to its RIGHT that is strictly greater. Print -1 if there is none.',
    inputFormat: 'First line: N. Second line: N integers.',
    outputFormat: 'N integers separated by spaces.',
    constraints: ['1 <= N <= 100000'],
    samples: [{ input: '5\n4 5 2 25 7\n', output: '5 25 25 -1 -1\n', explanation: 'For 4 it is 5, for 5 it is 25, for 2 it is 25, for 25 and 7 there is none.' }],
    simple: `The slow way: for each number, scan right until you find a bigger one. That is O(N^2).

Stack trick: go from RIGHT to LEFT and keep a stack of "candidates", the numbers that could still be somebody's answer.
- Pop everything from the stack that is smaller than or equal to the current number. They can never be the answer for anyone further left.
- If the stack is empty the answer is -1, else the answer is the top.
- Push the current number.

Each number is pushed and popped once, so it is O(N).`,
    hints: ['Walk from right to left.', 'Pop while the stack top is <= current number.'],
    approach: 'Monotonic stack from the right. O(N).',
    time: 'O(N)',
    space: 'O(N)',
    python: `${PY}n = int(data[0])
a = [int(v) for v in data[1:1 + n]]
res = [-1] * n
stack = []
for i in range(n - 1, -1, -1):
    while stack and stack[-1] <= a[i]:
        stack.pop()
    res[i] = stack[-1] if stack else -1
    stack.append(a[i])
print(*res)
`,
    tests: ['1\n5\n', '5\n4 5 2 25 7\n', '4\n9 8 7 6\n', arrayInput(new Rng(401).ints(30, 1, 20)), arrayInput(new Rng(402).ints(100000, 1, 1000000000)), arrayInput(Array.from({ length: 100000 }, (_, i) => i + 1))],
  },
  {
    slug: 'st-stock-span',
    title: 'Stock Span',
    difficulty: 'Medium',
    topic: 'stack-queue',
    statement: 'Given the price of a stock on each day, the span of a day is the number of consecutive days up to and including that day whose price is less than or equal to that day\'s price. Print the span for every day.',
    inputFormat: 'First line: N. Second line: N prices.',
    outputFormat: 'N integers separated by spaces.',
    constraints: ['1 <= N <= 100000'],
    samples: [{ input: '7\n100 80 60 70 60 75 85\n', output: '1 1 1 2 1 4 6\n', explanation: 'On the last day 85 is at least every price since day 1 except 100, so the span is 6.' }],
    simple: `For each day, look back: how many days in a row had a price not bigger than today's?

Keep a stack of the INDEXES of days whose price is still bigger than the days after them. For today:
- Pop every index whose price is <= today's price. Those days are inside today's span.
- If the stack is empty, span = i + 1 (everything before is smaller). Otherwise span = i - (index on the top).
- Push today's index.

It is the same monotonic stack idea as "next greater element", just looking to the left.`,
    hints: ['Store indexes in the stack, not prices.', 'span = i - stack.top, or i + 1 if the stack is empty.'],
    approach: 'Monotonic stack of indexes. O(N).',
    time: 'O(N)',
    space: 'O(N)',
    python: `${PY}n = int(data[0])
p = [int(v) for v in data[1:1 + n]]
stack = []
res = []
for i in range(n):
    while stack and p[stack[-1]] <= p[i]:
        stack.pop()
    res.append(i - stack[-1] if stack else i + 1)
    stack.append(i)
print(*res)
`,
    tests: ['1\n10\n', '7\n100 80 60 70 60 75 85\n', '4\n1 2 3 4\n', '4\n4 3 2 1\n', arrayInput(new Rng(411).ints(40, 1, 30)), arrayInput(new Rng(412).ints(100000, 1, 1000000))],
  },
  {
    slug: 'st-duplicate-parens',
    title: 'Duplicate Parentheses',
    difficulty: 'Medium',
    topic: 'stack-queue',
    statement: 'Given a valid expression with brackets, print YES if some pair of brackets is redundant (contains no operator, or is wrapped again by another pair), otherwise NO. Example: ((a+b)) has duplicate brackets.',
    inputFormat: 'One string with letters, + - * / and ( ). No spaces.',
    outputFormat: 'YES or NO.',
    constraints: ['1 <= length <= 100000', 'The expression is valid.'],
    samples: [{ input: '((a+b))\n', output: 'YES\n', explanation: 'The outer pair adds nothing.' }, { input: '(a+(b*c))\n', output: 'NO\n', explanation: 'Each pair holds an operator.' }],
    simple: `Push everything onto a stack until you see a closing bracket ")". Then pop until you reach the matching "(", counting how many things you popped.

- If you popped ZERO things between the brackets, like (), or only the bracket itself was directly inside another one, the brackets are useless.
- Simple rule used here: when you meet ")", if the top of the stack is "(" right away, there was nothing inside, so it is a duplicate. Otherwise pop until "(".

For ((a+b)) the inner pair is popped with a+b inside. Then the stack top is "(" and you see ")" again: nothing between them, so YES.`,
    hints: ['Push every character except ) onto the stack.', 'On ), pop until you find (. If the very first pop is already (, it is a duplicate.'],
    approach: 'Stack scan. On a closing bracket count the items popped before the opening bracket. O(N).',
    time: 'O(N)',
    space: 'O(N)',
    python: `${PY}s = data[0]
stack = []
dup = False
for ch in s:
    if ch != ')':
        stack.append(ch)
    else:
        if stack[-1] == '(':
            dup = True
            break
        while stack[-1] != '(':
            stack.pop()
        stack.pop()
print('YES' if dup else 'NO')
`,
    tests: ['a\n', '((a+b))\n', '(a+(b*c))\n', '(a)\n', '((a+b)+(c))\n', `${'('.repeat(30000)}a${')'.repeat(30000)}\n`, `${'(a+'.repeat(20000)}b${')'.repeat(20000)}\n`],
  },
  {
    slug: 'st-histogram',
    title: 'Largest Rectangle in a Histogram',
    difficulty: 'Hard',
    topic: 'stack-queue',
    statement: 'Given the heights of N bars of width 1 placed side by side, print the area of the largest rectangle that fits inside the histogram.',
    inputFormat: 'First line: N. Second line: N heights.',
    outputFormat: 'One integer.',
    constraints: ['1 <= N <= 100000', '0 <= height <= 10^9'],
    samples: [{ input: '6\n2 1 5 6 2 3\n', output: '10\n', explanation: 'The bars 5 and 6 give a rectangle of height 5 and width 2.' }],
    simple: `For each bar, ask: how far can a rectangle of this bar's height stretch to the left and to the right? Area = height x (width between the first smaller bar on the left and the first smaller bar on the right).

Finding the "first smaller on the left/right" for every bar is exactly the next-smaller-element problem, done with a stack in O(N).

One pass version: keep a stack of increasing bars. When a bar is smaller than the top, pop the top: its height is fixed, its width goes from the new top (+1) to the current index. Put a bar of height 0 at the end to empty the stack.`,
    hints: ['Use a stack of indexes with increasing heights.', 'On a smaller bar, pop and compute height x width. Add a 0 bar at the end.'],
    approach: 'Monotonic stack; width = i - stack.top - 1 after popping. O(N).',
    time: 'O(N)',
    space: 'O(N)',
    python: `${PY}n = int(data[0])
h = [int(v) for v in data[1:1 + n]] + [0]
stack = []
best = 0
for i, x in enumerate(h):
    while stack and h[stack[-1]] >= x:
        height = h[stack.pop()]
        width = i if not stack else i - stack[-1] - 1
        best = max(best, height * width)
    stack.append(i)
print(best)
`,
    tests: ['1\n7\n', '6\n2 1 5 6 2 3\n', '5\n0 0 0 0 0\n', '4\n4 4 4 4\n', arrayInput(new Rng(421).ints(50, 0, 20)), arrayInput(new Rng(422).ints(100000, 0, 1000000000)), arrayInput(Array.from({ length: 100000 }, (_, i) => i + 1))],
  },

  // ------------------------------------------------------------------ Queue
  {
    slug: 'q-first-non-repeating',
    title: 'First Non-Repeating Letter in a Stream',
    difficulty: 'Medium',
    topic: 'stack-queue',
    statement: 'Letters arrive one by one. After each letter, print the first letter seen so far that has appeared only once, or "#" if there is none.',
    inputFormat: 'One string S of lowercase letters.',
    outputFormat: 'A string of the same length: the answer after each letter.',
    constraints: ['1 <= |S| <= 100000'],
    samples: [{ input: 'aabc\n', output: 'a#bb\n', explanation: 'After "a": a. After "aa": none. After "aab": b. After "aabc": b.' }],
    simple: `Keep a queue of letters in the order they arrived, and a counter for each letter (26 boxes).

For each new letter: add 1 to its counter, and push it into the queue. Then look at the front of the queue: while the front letter's count is more than 1, remove it (it repeats, so it can never be the answer). If the queue is empty print #, else print the front.

A queue is perfect here because we always want the EARLIEST candidate.`,
    hints: ['Counter array plus a queue.', 'Pop the front while its count is above 1.'],
    approach: 'Queue + frequency array. Each letter enters and leaves once. O(N).',
    time: 'O(N)',
    space: 'O(1) (26 letters)',
    python: `${PY}from collections import deque
s = data[0]
count = {}
q = deque()
out = []
for ch in s:
    count[ch] = count.get(ch, 0) + 1
    q.append(ch)
    while q and count[q[0]] > 1:
        q.popleft()
    out.append(q[0] if q else '#')
print(''.join(out))
`,
    tests: ['a\n', 'aabc\n', 'zz\n', 'abcabc\n', `${new Rng(431).word(100, 'abcde')}\n`, `${new Rng(432).word(100000, 'abcdefghijklmnopqrstuvwxyz')}\n`],
  },
  {
    slug: 'q-interleave',
    title: 'Interleave Two Halves of a Queue',
    difficulty: 'Medium',
    topic: 'stack-queue',
    statement: 'A queue holds N elements (N is even). Rearrange it so that the first half and the second half are interleaved: first, then the first of the second half, second, and so on. Print the new queue from front to back.',
    inputFormat: 'First line: N. Second line: N integers (front first).',
    outputFormat: 'N integers.',
    constraints: ['2 <= N <= 100000, N is even'],
    samples: [{ input: '6\n1 2 3 4 5 6\n', output: '1 4 2 5 3 6\n', explanation: 'Halves are 1 2 3 and 4 5 6. Zip them together.' }],
    simple: `Cut the queue into two halves: first half and second half. Then repeatedly take one element from the front of the first half, and one from the front of the second half, and put them in the answer.

Using two queues: move the first N/2 elements into a helper queue. Then, N/2 times: take from the helper, push to the main queue, take from the main, push to the main.`,
    hints: ['Put the first half into a second queue.', 'Alternate: from helper, then from the original.'],
    approach: 'Split with a helper queue and merge alternately. O(N).',
    time: 'O(N)',
    space: 'O(N)',
    python: `${PY}n = int(data[0])
a = data[1:1 + n]
h = n // 2
out = []
for i in range(h):
    out.append(a[i])
    out.append(a[h + i])
print(*out)
`,
    tests: ['2\n1 2\n', '6\n1 2 3 4 5 6\n', arrayInput(new Rng(441).ints(10, 1, 100)), arrayInput(new Rng(442).ints(100000, 1, 1000000000))],
  },
  {
    slug: 'q-circular-queue',
    title: 'Circular Queue Class',
    difficulty: 'Medium',
    topic: 'oop',
    statement: `Write a class CircularQueue with a fixed capacity C. Process the commands:
- ENQUEUE x : add x at the back. If the queue is full print FULL.
- DEQUEUE : remove the front and print it. If empty print EMPTY.
- FRONT : print the front without removing. If empty print EMPTY.
- SIZE : print the number of items.`,
    inputFormat: 'First line: C and Q. Then Q command lines.',
    outputFormat: 'One line for every DEQUEUE, FRONT and SIZE command, and for every refused ENQUEUE.',
    constraints: ['1 <= C <= 1000', '1 <= Q <= 100000'],
    samples: [{ input: '2 6\nENQUEUE 1\nENQUEUE 2\nENQUEUE 3\nDEQUEUE\nFRONT\nSIZE\n', output: 'FULL\n1\n2\n1\n', explanation: 'The third ENQUEUE is refused because capacity is 2.' }],
    simple: `A circular queue is an array where the end wraps around to the start, so no space is wasted.

Keep: the array, the index of the front, and how many items are stored. The back position is (front + size) % capacity. When you remove, move front to (front + 1) % capacity.

The "%" is the whole trick: it turns the straight array into a circle.`,
    hints: ['Track front and size. back = (front + size) % C.', 'Do not forget the FULL and EMPTY checks.'],
    approach: 'Array with front index and size, indexes wrapped by modulo. O(1) per command.',
    time: 'O(Q)',
    space: 'O(C)',
    python: `import sys

class CircularQueue:
    def __init__(self, cap):
        self.cap = cap
        self.items = [None] * cap
        self.front = 0
        self.size = 0
    def enqueue(self, x):
        if self.size == self.cap:
            return False
        self.items[(self.front + self.size) % self.cap] = x
        self.size += 1
        return True
    def dequeue(self):
        if self.size == 0:
            return None
        x = self.items[self.front]
        self.front = (self.front + 1) % self.cap
        self.size -= 1
        return x
    def peek(self):
        return self.items[self.front] if self.size else None

lines = sys.stdin.read().split('\\n')
c, q = map(int, lines[0].split())
cq = CircularQueue(c)
out = []
for line in lines[1:1 + q]:
    p = line.split()
    if p[0] == 'ENQUEUE':
        if not cq.enqueue(p[1]):
            out.append('FULL')
    elif p[0] == 'DEQUEUE':
        v = cq.dequeue()
        out.append('EMPTY' if v is None else v)
    elif p[0] == 'FRONT':
        v = cq.peek()
        out.append('EMPTY' if v is None else v)
    else:
        out.append(str(cq.size))
print('\\n'.join(out))
`,
    tests: (() => {
      const make = (seed, cap, q) => {
        const r = new Rng(seed);
        const lines = Array.from({ length: q }, () => {
          const k = r.int(0, 5);
          return k <= 2 ? `ENQUEUE ${r.int(1, 1000)}` : k === 3 ? 'DEQUEUE' : k === 4 ? 'FRONT' : 'SIZE';
        });
        return `${cap} ${q}\n${lines.join('\n')}\n`;
      };
      return ['1 3\nDEQUEUE\nFRONT\nSIZE\n', '2 6\nENQUEUE 1\nENQUEUE 2\nENQUEUE 3\nDEQUEUE\nFRONT\nSIZE\n', make(451, 3, 50), make(452, 1000, 100000)];
    })(),
  },

  // ------------------------------------------------------------------ Binary trees
  {
    slug: 'bt-traversals',
    title: 'Tree Traversals',
    difficulty: 'Easy',
    topic: 'trees',
    statement: 'Given a binary tree, print its preorder, inorder and postorder traversals, one per line (values separated by spaces).',
    inputFormat: TREE_IN,
    outputFormat: 'Three lines: preorder, inorder, postorder.',
    constraints: ['1 <= number of nodes <= 5000'],
    samples: [{ input: '5\n1 2 3 4 5\n', output: '1 2 4 5 3\n4 2 5 1 3\n4 5 2 3 1\n', explanation: 'The tree is 1 with children 2 and 3; 2 has children 4 and 5.' }],
    simple: `A binary tree node has at most two children: left and right. The three traversals differ only in WHEN you visit the node (root):
- Preorder: root, left, right.
- Inorder: left, root, right.
- Postorder: left, right, root.

The code is the same three lines in a different order:
  visit(node): if node is null return; [print here for preorder]; visit(left); [print here for inorder]; visit(right); [print here for postorder].

The tree comes as a level-order list: node i has children at the next free positions, and -1 means there is no node. Build it with a queue.`,
    hints: ['Build the tree with a queue: for each node read its left value, then its right value.', 'Recursion depth can reach 5000, so raise the recursion limit in Python.'],
    approach: 'Build from level order, then run three recursive traversals. O(N).',
    time: 'O(N)',
    space: 'O(H)',
    python: `${PY}sys.setrecursionlimit(100000)
${TREE_PY}
root = build(data[1:])
pre, ino, post = [], [], []
def walk(node):
    if not node:
        return
    pre.append(node.v)
    walk(node.l)
    ino.append(node.v)
    walk(node.r)
    post.append(node.v)
walk(root)
print(*pre)
print(*ino)
print(*post)
`,
    tests: [levelOrder({ v: 7, l: null, r: null }), '5\n1 2 3 4 5\n', ...[501, 502, 503].map((seed, i) => levelOrder(randomTree(seed, [9, 60, 1500][i]))), levelOrder((() => { const n = 2500; const root = { v: 1, l: null, r: null }; let cur = root; for (let i = 2; i <= n; i++) { cur.l = { v: i, l: null, r: null }; cur = cur.l; } return root; })())],
  },
  {
    slug: 'bt-level-order',
    title: 'Level Order Traversal',
    difficulty: 'Medium',
    topic: 'trees',
    statement: 'Print the tree level by level, left to right. Each level goes on its own line.',
    inputFormat: TREE_IN,
    outputFormat: 'One line per level.',
    constraints: ['1 <= number of nodes <= 5000'],
    samples: [{ input: '5\n1 2 3 4 5\n', output: '1\n2 3\n4 5\n', explanation: 'Level 0: 1. Level 1: 2 3. Level 2: 4 5.' }],
    simple: `Level order is "breadth first": finish a whole row before going deeper.

Use a queue. Start with the root. Repeat: look at how many nodes are in the queue right now (that is one whole level), take that many out, print them, and push their children for the next level.`,
    hints: ['Use a queue, not recursion.', 'Take size = len(queue) at the start of each round.'],
    approach: 'BFS with a queue, processing one level per round. O(N).',
    time: 'O(N)',
    space: 'O(W)',
    python: `${PY}${TREE_PY}
root = build(data[1:])
level = [root]
while level:
    print(*[n.v for n in level])
    level = [c for n in level for c in (n.l, n.r) if c]
`,
    tests: [levelOrder({ v: 3, l: null, r: null }), '5\n1 2 3 4 5\n', ...[511, 512, 513].map((seed, i) => levelOrder(randomTree(seed, [10, 100, 3000][i])))],
  },
  {
    slug: 'bt-height-diameter',
    title: 'Height and Diameter of a Tree',
    difficulty: 'Medium',
    topic: 'trees',
    statement: 'Print the height of the tree (number of nodes on the longest root-to-leaf path) and its diameter (number of nodes on the longest path between any two nodes), on two lines.',
    inputFormat: TREE_IN,
    outputFormat: 'Line 1: height. Line 2: diameter.',
    constraints: ['1 <= number of nodes <= 5000'],
    samples: [{ input: '5\n1 2 3 4 5\n', output: '3\n4\n', explanation: 'Height 3 (1-2-4). The longest path 4-2-1-3 or 4-2-5 ... 4-2-1-3 has 4 nodes.' }],
    simple: `Height: a null tree has height 0. Otherwise height = 1 + max(height of left, height of right).

Diameter: the longest path might not pass through the root. For EVERY node, the longest path that bends at it is left height + right height + 1. The diameter is the biggest of those over all nodes.

Efficient code returns the height while updating a "best diameter" variable on the side, so the tree is visited once (O(N)). The slow way recomputes the height at every node (O(N^2)).`,
    hints: ['Write height(node) recursively.', 'Inside it, update best = max(best, left + right + 1).'],
    approach: 'One post-order pass computing heights and updating the best diameter. O(N).',
    time: 'O(N)',
    space: 'O(H)',
    python: `${PY}sys.setrecursionlimit(100000)
${TREE_PY}
root = build(data[1:])
best = 0
def height(node):
    global best
    if not node:
        return 0
    l, r = height(node.l), height(node.r)
    best = max(best, l + r + 1)
    return 1 + max(l, r)
print(height(root))
print(best)
`,
    tests: [levelOrder({ v: 3, l: null, r: null }), '5\n1 2 3 4 5\n', ...[521, 522, 523].map((seed, i) => levelOrder(randomTree(seed, [12, 200, 4000][i])))],
  },
  {
    slug: 'bt-lca',
    title: 'Lowest Common Ancestor',
    difficulty: 'Medium',
    topic: 'trees',
    statement: 'All node values in the tree are distinct. Given two values A and B that both exist in the tree, print the value of their lowest common ancestor (the deepest node that has both A and B in its subtree; a node counts as its own ancestor).',
    inputFormat: `${TREE_IN} Third line: A and B.`,
    outputFormat: 'One integer.',
    constraints: ['1 <= number of nodes <= 5000'],
    samples: [{ input: '7\n1 2 3 4 5 6 7\n4 5\n', output: '2\n', explanation: '4 and 5 are both under node 2.' }],
    simple: `The LCA of A and B is the first node where the two paths from the root split.

Recursive idea: look in the left subtree and the right subtree.
- If the current node is A or B, return it.
- If A was found on one side and B on the other, the current node is the LCA.
- If both are on the same side, the answer is whatever that side returned.

It is a single pass over the tree, O(N).`,
    hints: ['If the node is null, or equals A or B, return it.', 'If both left and right searches return something, the current node is the answer.'],
    approach: 'Recursive search returning the node found in each subtree. O(N).',
    time: 'O(N)',
    space: 'O(H)',
    python: `${PY}sys.setrecursionlimit(100000)
${TREE_PY}
m = int(data[0])
root = build(data[1:1 + m])
a, b = int(data[1 + m]), int(data[2 + m])
def lca(node):
    if not node or node.v == a or node.v == b:
        return node
    left, right = lca(node.l), lca(node.r)
    if left and right:
        return node
    return left or right
print(lca(root).v)
`,
    tests: (() => {
      const make = (n, pickA, pickB) => {
        const values = Array.from({ length: n }, (_, i) => i + 1);
        const r = new Rng(n * 7 + 3);
        const nodes = values.map((v) => ({ v, l: null, r: null }));
        const placed = [nodes[0]];
        for (let i = 1; i < n; i++) {
          for (;;) {
            const parent = placed[r.int(0, placed.length - 1)];
            const side = r.int(0, 1) === 0 ? 'l' : 'r';
            if (parent[side]) continue;
            parent[side] = nodes[i];
            placed.push(nodes[i]);
            break;
          }
        }
        return `${levelOrder(nodes[0])}${pickA} ${pickB}\n`;
      };
      return [make(1, 1, 1), '7\n1 2 3 4 5 6 7\n4 5\n', make(15, 3, 12), make(300, 17, 250), make(3000, 2999, 5)];
    })(),
  },

  // ------------------------------------------------------------------ Binary search trees
  {
    slug: 'bst-build-print',
    title: 'Build a BST and Print It',
    difficulty: 'Easy',
    topic: 'trees',
    statement: 'Insert the given distinct numbers one by one into an empty Binary Search Tree (smaller goes left, bigger goes right). Print the preorder and the height (nodes on the longest root-to-leaf path), on two lines.',
    inputFormat: 'First line: N. Second line: N distinct integers in insertion order.',
    outputFormat: 'Line 1: preorder traversal. Line 2: height.',
    constraints: ['1 <= N <= 3000'],
    samples: [{ input: '5\n5 3 7 2 4\n', output: '5 3 2 4 7\n3\n', explanation: '5 is the root, 3 and 7 are its children, 2 and 4 hang under 3.' }],
    simple: `A BST keeps the rule: everything in the LEFT subtree is smaller than the node, everything in the RIGHT subtree is bigger.

To insert a value: start at the root. If the value is smaller go left, otherwise go right. Keep going until you find an empty spot, and put the new node there.

A very useful fact: the INORDER traversal of a BST is always sorted.`,
    hints: ['Insert with a loop or recursion: smaller left, bigger right.', 'Preorder is root, left, right.'],
    approach: 'Repeated BST insertion, then preorder and height. O(N x H).',
    time: 'O(N x H)',
    space: 'O(N)',
    python: `${PY}sys.setrecursionlimit(100000)
class Node:
    def __init__(self, v):
        self.v, self.l, self.r = v, None, None
n = int(data[0])
root = None
for t in data[1:1 + n]:
    v = int(t)
    if root is None:
        root = Node(v)
        continue
    cur = root
    while True:
        if v < cur.v:
            if cur.l is None:
                cur.l = Node(v)
                break
            cur = cur.l
        else:
            if cur.r is None:
                cur.r = Node(v)
                break
            cur = cur.r
out = []
def pre(node):
    if node:
        out.append(node.v)
        pre(node.l)
        pre(node.r)
pre(root)
def h(node):
    return 0 if not node else 1 + max(h(node.l), h(node.r))
print(*out)
print(h(root))
`,
    tests: ['1\n4\n', '5\n5 3 7 2 4\n', '4\n1 2 3 4\n', arrayInput(distinct(601, 20, 100)), arrayInput(distinct(602, 3000, 1000000)), arrayInput(Array.from({ length: 2000 }, (_, i) => i + 1))],
  },
  {
    slug: 'bst-range-sum',
    title: 'Sum of Values in a Range',
    difficulty: 'Medium',
    topic: 'trees',
    statement: 'Build a BST by inserting the distinct numbers in the given order. Then print the sum of all values that lie between L and R (both included).',
    inputFormat: 'First line: N, L and R. Second line: N distinct integers in insertion order.',
    outputFormat: 'One integer.',
    constraints: ['1 <= N <= 3000'],
    samples: [{ input: '6 4 10\n8 3 10 1 6 14\n', output: '24\n', explanation: '6 + 8 + 10 = 24.' }],
    simple: `You do not need to visit every node. Use the BST rule to skip whole subtrees:
- If a node is smaller than L, everything in its left subtree is even smaller: skip the left side.
- If a node is bigger than R, skip the right side.
- Otherwise add the node and look at both sides.

Because of this the search only walks the part of the tree that can contain the range.`,
    hints: ['Skip the left subtree when node < L.', 'Skip the right subtree when node > R.'],
    approach: 'Range-restricted DFS on the BST. O(N) worst case, much faster when the range is small.',
    time: 'O(H + k)',
    space: 'O(H)',
    python: `${PY}sys.setrecursionlimit(100000)
n, lo, hi = int(data[0]), int(data[1]), int(data[2])
class Node:
    def __init__(self, v):
        self.v, self.l, self.r = v, None, None
root = None
for t in data[3:3 + n]:
    v = int(t)
    if root is None:
        root = Node(v)
        continue
    cur = root
    while True:
        side = 'l' if v < cur.v else 'r'
        nxt = getattr(cur, side)
        if nxt is None:
            setattr(cur, side, Node(v))
            break
        cur = nxt
def total(node):
    if not node:
        return 0
    if node.v < lo:
        return total(node.r)
    if node.v > hi:
        return total(node.l)
    return node.v + total(node.l) + total(node.r)
print(total(root))
`,
    tests: ['1 1 5\n3\n', '6 4 10\n8 3 10 1 6 14\n', '3 100 200\n1 2 3\n', ...[611, 612].map((seed, i) => { const v = distinct(seed, [30, 3000][i], 100000); return `${v.length} ${[20, 20000][i]} ${[60, 70000][i]}\n${v.join(' ')}\n`; })],
  },
  {
    slug: 'bst-validate',
    title: 'Is It a Valid BST?',
    difficulty: 'Medium',
    topic: 'trees',
    statement: 'Given a binary tree (values may repeat), print YES if it is a valid Binary Search Tree: for every node all values in its left subtree are strictly smaller and all values in its right subtree are strictly bigger. Otherwise print NO.',
    inputFormat: TREE_IN,
    outputFormat: 'YES or NO.',
    constraints: ['1 <= number of nodes <= 5000'],
    samples: [{ input: '3\n2 1 3\n', output: 'YES\n', explanation: '1 < 2 < 3.' }, { input: '7\n5 1 4 -1 -1 3 6\n', output: 'NO\n', explanation: 'Node 4 is in the right subtree of 5 but 4 < 5.' }],
    simple: `The common mistake: only checking that left child < node < right child. That is NOT enough, as the second sample shows (3 is inside the right side of 5 but smaller than 5).

Correct idea: pass down an allowed RANGE (low, high). Start with (-infinity, +infinity). Going left, the new high becomes the node's value. Going right, the new low becomes the node's value. Every node must be strictly inside its range.

Shortcut: the inorder traversal of a valid BST is strictly increasing.`,
    hints: ['Pass low and high down the recursion.', 'Use strict inequalities (duplicates make it invalid).'],
    approach: 'DFS with (low, high) bounds. O(N).',
    time: 'O(N)',
    space: 'O(H)',
    python: `${PY}sys.setrecursionlimit(100000)
${TREE_PY}
root = build(data[1:])
def ok(node, lo, hi):
    if not node:
        return True
    if not (lo < node.v < hi):
        return False
    return ok(node.l, lo, node.v) and ok(node.r, node.v, hi)
print('YES' if ok(root, float('-inf'), float('inf')) else 'NO')
`,
    tests: ['1\n5\n', '3\n2 1 3\n', '7\n5 1 4 -1 -1 3 6\n', '3\n2 2 3\n', levelOrder(bstFrom(distinct(621, 30, 1000))), levelOrder(randomTree(622, 40, 50)), levelOrder(bstFrom(distinct(623, 2500, 1000000))), levelOrder((() => { const t = bstFrom(distinct(624, 2500, 1000000)); let cur = t; while (cur.l) cur = cur.l; cur.l = { v: 2000000, l: null, r: null }; return t; })())],
  },

  // ------------------------------------------------------------------ Heaps
  {
    slug: 'h-kth-largest',
    title: 'K-th Largest Element',
    difficulty: 'Medium',
    topic: 'heap',
    statement: 'Print the K-th largest number in a list (counting duplicates: in 5 5 4, the 2nd largest is 5).',
    inputFormat: 'First line: N and K. Second line: N integers.',
    outputFormat: 'One integer.',
    constraints: ['1 <= K <= N <= 200000'],
    samples: [{ input: '6 2\n3 2 1 5 6 4\n', output: '5\n', explanation: 'Sorted descending: 6 5 4 3 2 1. The 2nd is 5.' }],
    simple: `Sorting everything costs O(N log N). A heap does the job with less work when K is small.

Keep a MIN-heap of size K. Go through the numbers: push each one, and if the heap grows above K, remove the smallest. At the end the heap holds the K biggest numbers, and its smallest element (the top) is exactly the K-th largest.

Time O(N log K), memory O(K).`,
    hints: ['Use a min-heap (PriorityQueue in Java, heapq in Python).', 'Keep its size at K by popping the smallest.'],
    approach: 'Min-heap of size K. O(N log K).',
    time: 'O(N log K)',
    space: 'O(K)',
    python: `${PY}import heapq
n, k = int(data[0]), int(data[1])
heap = []
for t in data[2:2 + n]:
    heapq.heappush(heap, int(t))
    if len(heap) > k:
        heapq.heappop(heap)
print(heap[0])
`,
    tests: ['1 1\n9\n', '6 2\n3 2 1 5 6 4\n', '5 5\n4 4 4 4 4\n', (() => { const a = new Rng(701).ints(30, -50, 50); return `30 7\n${a.join(' ')}\n`; })(), (() => { const a = new Rng(702).ints(200000, -1000000000, 1000000000); return `200000 100000\n${a.join(' ')}\n`; })(), (() => { const a = new Rng(703).ints(200000, 1, 1000000); return `200000 3\n${a.join(' ')}\n`; })()],
  },
  {
    slug: 'h-connect-ropes',
    title: 'Connect Ropes with Minimum Cost',
    difficulty: 'Medium',
    topic: 'heap',
    statement: 'You have N ropes with given lengths. Joining two ropes costs the sum of their lengths, and creates one longer rope. Print the minimum total cost to join all ropes into one.',
    inputFormat: 'First line: N. Second line: N lengths.',
    outputFormat: 'One integer.',
    constraints: ['1 <= N <= 100000', '1 <= length <= 10^6'],
    samples: [{ input: '4\n4 3 2 6\n', output: '29\n', explanation: '2+3=5 (cost 5), 4+5=9 (cost 9), 6+9=15 (cost 15). Total 29.' }],
    simple: `Greedy idea: always join the TWO SHORTEST ropes. A long rope gets added into the cost again and again, so you want long ropes to be joined as late as possible.

You need "give me the smallest two" over and over, while new ropes keep arriving. That is exactly a MIN-heap: pop two, add their sum to the cost, push the sum back.`,
    hints: ['Use a min-heap of lengths.', 'Repeat: pop two, add, push the sum back, add to the cost.'],
    approach: 'Greedy with a min-heap (Huffman style). O(N log N).',
    time: 'O(N log N)',
    space: 'O(N)',
    python: `${PY}import heapq
n = int(data[0])
heap = [int(v) for v in data[1:1 + n]]
heapq.heapify(heap)
cost = 0
while len(heap) > 1:
    a, b = heapq.heappop(heap), heapq.heappop(heap)
    cost += a + b
    heapq.heappush(heap, a + b)
print(cost)
`,
    tests: ['1\n5\n', '4\n4 3 2 6\n', '2\n1 1\n', arrayInput(new Rng(711).ints(20, 1, 50)), arrayInput(new Rng(712).ints(100000, 1, 1000000))],
  },
  {
    slug: 'h-sliding-window-max',
    title: 'Sliding Window Maximum',
    difficulty: 'Hard',
    topic: 'heap',
    statement: 'Given an array and a window size K, print the maximum of every window of K consecutive elements as the window slides from left to right.',
    inputFormat: 'First line: N and K. Second line: N integers.',
    outputFormat: 'N - K + 1 integers.',
    constraints: ['1 <= K <= N <= 100000'],
    samples: [{ input: '8 3\n1 3 -1 -3 5 3 6 7\n', output: '3 3 5 5 6 7\n', explanation: 'Windows: [1 3 -1] -> 3, [3 -1 -3] -> 3, [-1 -3 5] -> 5, and so on.' }],
    simple: `Checking each window by scanning all K numbers costs O(N x K). Too slow for big inputs.

Use a deque (double-ended queue) of INDEXES whose values are in decreasing order. The front of the deque is always the maximum of the current window.
- Before adding index i, drop from the BACK every index whose value is <= a[i] (they can never be a maximum while a[i] is in the window).
- Drop from the FRONT any index that has slid out of the window.
- Add i. Once i >= K - 1, print the value at the front.

Each index enters and leaves once: O(N). A heap with lazy deletion also works in O(N log N).`,
    hints: ['Store indexes in a deque.', 'Remove smaller values from the back and expired indexes from the front.'],
    approach: 'Monotonic deque. O(N).',
    time: 'O(N)',
    space: 'O(K)',
    python: `${PY}from collections import deque
n, k = int(data[0]), int(data[1])
a = [int(v) for v in data[2:2 + n]]
dq = deque()
out = []
for i in range(n):
    while dq and a[dq[-1]] <= a[i]:
        dq.pop()
    dq.append(i)
    if dq[0] <= i - k:
        dq.popleft()
    if i >= k - 1:
        out.append(a[dq[0]])
print(*out)
`,
    tests: ['1 1\n5\n', '8 3\n1 3 -1 -3 5 3 6 7\n', '5 5\n1 2 3 4 5\n', '5 1\n4 3 2 1 0\n', (() => { const a = new Rng(721).ints(40, -20, 20); return `40 6\n${a.join(' ')}\n`; })(), (() => { const a = new Rng(722).ints(100000, -1000000000, 1000000000); return `100000 500\n${a.join(' ')}\n`; })(), (() => { const a = Array.from({ length: 100000 }, (_, i) => 100000 - i); return `100000 50000\n${a.join(' ')}\n`; })()],
  },

  // ------------------------------------------------------------------ Graphs
  {
    slug: 'gr-components',
    title: 'Number of Connected Components',
    difficulty: 'Easy',
    topic: 'graphs',
    statement: 'An undirected graph has N nodes (numbered 0 to N-1) and M edges. Print how many connected components it has (a component is a group of nodes that can reach each other).',
    inputFormat: 'First line: N and M. Then M lines, each with two nodes u and v.',
    outputFormat: 'One integer.',
    constraints: ['1 <= N <= 100000', '0 <= M <= 200000'],
    samples: [{ input: '5 3\n0 1\n1 2\n3 4\n', output: '2\n', explanation: '{0,1,2} and {3,4}.' }],
    simple: `Think of friend groups. Two people are in the same group if you can walk from one to the other along friendships.

Method: keep a visited list. For each node that is not visited yet, start a DFS or BFS from it: it marks the whole group as visited. Each time you START a new search, you found a new component. Count them.

To store the graph, use an adjacency list: for every node, the list of its neighbours. Use a loop or a queue instead of deep recursion when N is large.`,
    hints: ['Build an adjacency list.', 'Count how many times you start a fresh BFS/DFS.'],
    approach: 'BFS from every unvisited node. O(N + M).',
    time: 'O(N + M)',
    space: 'O(N + M)',
    python: `import sys
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
adj = [[] for _ in range(n)]
for i in range(m):
    u, v = int(data[2 + 2 * i]), int(data[3 + 2 * i])
    adj[u].append(v)
    adj[v].append(u)
seen = [False] * n
count = 0
for s in range(n):
    if seen[s]:
        continue
    count += 1
    seen[s] = True
    stack = [s]
    while stack:
        x = stack.pop()
        for y in adj[x]:
            if not seen[y]:
                seen[y] = True
                stack.append(y)
print(count)
`,
    tests: ['1 0\n', '5 3\n0 1\n1 2\n3 4\n', '4 0\n', (() => { const r = new Rng(801); const e = Array.from({ length: 30 }, () => [r.int(0, 24), r.int(0, 24)]); return edgeInput(25, e); })(), (() => { const r = new Rng(802); const e = Array.from({ length: 60000 }, () => [r.int(0, 99999), r.int(0, 99999)]); return edgeInput(100000, e); })(), (() => { const e = Array.from({ length: 99999 }, (_, i) => [i, i + 1]); return edgeInput(100000, e); })()],
  },
  {
    slug: 'gr-cycle-undirected',
    title: 'Cycle in an Undirected Graph',
    difficulty: 'Medium',
    topic: 'graphs',
    statement: 'Print YES if the undirected graph contains a cycle, otherwise NO. The graph has no self loops or repeated edges.',
    inputFormat: 'First line: N and M. Then M edges (u v), nodes numbered 0 to N-1.',
    outputFormat: 'YES or NO.',
    constraints: ['1 <= N <= 100000', '0 <= M <= 200000'],
    samples: [{ input: '4 4\n0 1\n1 2\n2 3\n3 1\n', output: 'YES\n', explanation: '1-2-3-1 is a cycle.' }, { input: '3 2\n0 1\n1 2\n', output: 'NO\n', explanation: 'A simple chain.' }],
    simple: `Walk the graph with DFS or BFS. If you meet a node that is ALREADY visited and it is not the node you just came from (your parent), you have found a cycle: there are two different ways to reach it.

Careful: in an undirected graph every edge appears in both directions, so the parent always looks "visited". That is why you remember the parent and ignore it.

Another way: a graph with no cycle (a forest) has at most N - 1 edges per... exactly N - (number of components) edges. If M is more than that, there is a cycle.`,
    hints: ['Track the parent of each node during the search.', 'A visited neighbour that is not the parent means a cycle.'],
    approach: 'DFS with parent tracking over every component. O(N + M).',
    time: 'O(N + M)',
    space: 'O(N + M)',
    python: `import sys
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
adj = [[] for _ in range(n)]
for i in range(m):
    u, v = int(data[2 + 2 * i]), int(data[3 + 2 * i])
    adj[u].append(v)
    adj[v].append(u)
seen = [False] * n
cycle = False
for s in range(n):
    if seen[s] or cycle:
        continue
    seen[s] = True
    stack = [(s, -1)]
    while stack and not cycle:
        x, parent = stack.pop()
        for y in adj[x]:
            if y == parent:
                continue
            if seen[y]:
                cycle = True
                break
            seen[y] = True
            stack.append((y, x))
print('YES' if cycle else 'NO')
`,
    tests: (() => {
      const tree = (seed, n) => { const r = new Rng(seed); return Array.from({ length: n - 1 }, (_, i) => [i + 1, r.int(0, i)]); };
      return ['1 0\n', '4 4\n0 1\n1 2\n2 3\n3 1\n', '3 2\n0 1\n1 2\n', edgeInput(30, tree(811, 30)), edgeInput(30, [...tree(812, 30), [3, 20]].filter((e, i, arr) => !arr.slice(0, i).some((f) => (f[0] === e[0] && f[1] === e[1]) || (f[0] === e[1] && f[1] === e[0])))), edgeInput(100000, tree(813, 100000)), edgeInput(100000, [...tree(814, 99990).map((e) => e), [99990, 99991], [99991, 99992], [99992, 99990]])];
    })(),
  },
  {
    slug: 'gr-dijkstra',
    title: 'Shortest Path (Dijkstra)',
    difficulty: 'Medium',
    topic: 'graphs',
    statement: 'A directed graph has N nodes (1 to N) and M weighted edges. Print the shortest distance from node 1 to every node (in order 1..N). Print -1 for nodes that cannot be reached.',
    inputFormat: 'First line: N and M. Then M lines: u v w (an edge from u to v with weight w).',
    outputFormat: 'N integers separated by spaces.',
    constraints: ['1 <= N <= 100000', '0 <= M <= 200000', '1 <= w <= 10^6'],
    samples: [{ input: '4 4\n1 2 5\n1 3 1\n3 2 2\n2 4 1\n', output: '0 3 1 4\n', explanation: '1 -> 3 -> 2 costs 3, which beats the direct edge of 5.' }],
    simple: `Dijkstra finds the cheapest way from one start node to all others, when all weights are positive.

Idea: always expand the closest not-yet-finished node.
1. dist[start] = 0, every other dist = infinity.
2. Keep a MIN-heap of (distance, node). Pop the smallest.
3. For each outgoing edge (node -> next, w): if dist[node] + w < dist[next], update it and push (new distance, next).
4. If the popped distance is bigger than dist[node], it is out of date: skip it.

The heap is what makes it fast: O((N + M) log N).`,
    hints: ['Use a min-heap of (dist, node).', 'Skip stale heap entries.'],
    approach: 'Dijkstra with a binary heap. O((N + M) log N).',
    time: 'O((N + M) log N)',
    space: 'O(N + M)',
    python: `import sys, heapq
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
adj = [[] for _ in range(n + 1)]
for i in range(m):
    u, v, w = int(data[2 + 3 * i]), int(data[3 + 3 * i]), int(data[4 + 3 * i])
    adj[u].append((v, w))
INF = float('inf')
dist = [INF] * (n + 1)
dist[1] = 0
heap = [(0, 1)]
while heap:
    d, x = heapq.heappop(heap)
    if d > dist[x]:
        continue
    for y, w in adj[x]:
        if d + w < dist[y]:
            dist[y] = d + w
            heapq.heappush(heap, (dist[y], y))
print(*[-1 if dist[i] == INF else dist[i] for i in range(1, n + 1)])
`,
    tests: (() => {
      const make = (seed, n, m, wMax) => {
        const r = new Rng(seed);
        const edges = Array.from({ length: m }, () => [r.int(1, n), r.int(1, n), r.int(1, wMax)]);
        return edgeInput(n, edges);
      };
      return ['1 0\n', '4 4\n1 2 5\n1 3 1\n3 2 2\n2 4 1\n', '3 1\n2 3 4\n', make(821, 10, 25, 20), make(822, 100000, 200000, 1000000), make(823, 50000, 60000, 5)];
    })(),
  },
  {
    slug: 'gr-topo-sort',
    title: 'Topological Order (Smallest First)',
    difficulty: 'Medium',
    topic: 'graphs',
    statement: 'A directed graph has N tasks (1 to N). An edge u -> v means task u must be done before task v. Print an order that does all tasks respecting every edge. If several orders exist print the lexicographically smallest one. If it is impossible (there is a cycle) print -1.',
    inputFormat: 'First line: N and M. Then M lines: u v.',
    outputFormat: 'N integers, or -1.',
    constraints: ['1 <= N <= 100000', '0 <= M <= 200000'],
    samples: [{ input: '4 3\n1 2\n1 3\n3 4\n', output: '1 2 3 4\n', explanation: '1 first; then 2 and 3 are both free, take 2; then 3, then 4.' }],
    simple: `Topological order = the order you would do tasks if some tasks need others first, like course prerequisites.

Kahn's algorithm:
1. Count the incoming edges (indegree) of every node.
2. Put every node with indegree 0 (no prerequisites) in a queue.
3. Take a node from the queue, add it to the answer, and reduce the indegree of its neighbours by 1. Any neighbour reaching 0 joins the queue.
4. If the answer has fewer than N nodes, a cycle blocked the rest: print -1.

To get the SMALLEST order use a min-heap instead of a normal queue.`,
    hints: ['Compute indegrees, start from indegree 0.', 'Use a min-heap to always take the smallest available node.'],
    approach: "Kahn's algorithm with a min-heap. O((N + M) log N).",
    time: 'O((N + M) log N)',
    space: 'O(N + M)',
    python: `import sys, heapq
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
adj = [[] for _ in range(n + 1)]
indeg = [0] * (n + 1)
for i in range(m):
    u, v = int(data[2 + 2 * i]), int(data[3 + 2 * i])
    adj[u].append(v)
    indeg[v] += 1
heap = [i for i in range(1, n + 1) if indeg[i] == 0]
heapq.heapify(heap)
order = []
while heap:
    x = heapq.heappop(heap)
    order.append(x)
    for y in adj[x]:
        indeg[y] -= 1
        if indeg[y] == 0:
            heapq.heappush(heap, y)
print(*order if len(order) == n else [-1])
`,
    tests: (() => {
      const dag = (seed, n, m) => {
        const r = new Rng(seed);
        const perm = Array.from({ length: n }, (_, i) => i + 1);
        for (let i = n - 1; i > 0; i--) { const j = r.int(0, i); [perm[i], perm[j]] = [perm[j], perm[i]]; }
        const edges = [];
        for (let i = 0; i < m; i++) {
          const a = r.int(0, n - 2);
          const b = r.int(a + 1, n - 1);
          edges.push([perm[a], perm[b]]);
        }
        return edges;
      };
      return ['1 0\n', '4 3\n1 2\n1 3\n3 4\n', '3 3\n1 2\n2 3\n3 1\n', edgeInput(10, dag(831, 10, 15)), edgeInput(100000, dag(832, 100000, 200000)), edgeInput(50000, [...dag(833, 50000, 90000), [1, 2], [2, 1]])];
    })(),
  },
  {
    slug: 'gr-mst',
    title: 'Minimum Spanning Tree Cost',
    difficulty: 'Hard',
    topic: 'graphs',
    statement: 'A connected, undirected, weighted graph has N nodes and M edges. Print the total weight of its minimum spanning tree (the cheapest set of edges that connects all nodes).',
    inputFormat: 'First line: N and M. Then M lines: u v w (nodes 1 to N).',
    outputFormat: 'One integer.',
    constraints: ['1 <= N <= 100000', 'N - 1 <= M <= 200000', '1 <= w <= 10^6', 'The graph is connected.'],
    samples: [{ input: '4 5\n1 2 1\n2 3 2\n3 4 3\n1 4 4\n1 3 5\n', output: '6\n', explanation: 'Take edges 1, 2 and 3.' }],
    simple: `A spanning tree connects all N nodes using exactly N - 1 edges and no cycle. The MST is the cheapest one.

Kruskal's algorithm (greedy):
1. Sort all edges by weight, smallest first.
2. Take an edge only if it joins two nodes that are not yet connected (otherwise it would make a cycle).
3. Stop after N - 1 edges.

To check "are these already connected?" quickly, use Disjoint Set Union (union-find): find(a) != find(b) means they are in different groups, so union them.`,
    hints: ['Sort edges by weight.', 'Use union-find to skip edges that would form a cycle.'],
    approach: "Kruskal's algorithm with DSU. O(M log M).",
    time: 'O(M log M)',
    space: 'O(N + M)',
    python: `import sys
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
edges = []
for i in range(m):
    u, v, w = int(data[2 + 3 * i]), int(data[3 + 3 * i]), int(data[4 + 3 * i])
    edges.append((w, u, v))
edges.sort()
parent = list(range(n + 1))
def find(x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x
total = 0
for w, u, v in edges:
    a, b = find(u), find(v)
    if a != b:
        parent[a] = b
        total += w
print(total)
`,
    tests: (() => {
      const make = (seed, n, extra, wMax) => {
        const r = new Rng(seed);
        const edges = [];
        for (let i = 2; i <= n; i++) edges.push([i, r.int(1, i - 1), r.int(1, wMax)]);
        for (let i = 0; i < extra; i++) edges.push([r.int(1, n), r.int(1, n), r.int(1, wMax)]);
        return edgeInput(n, edges);
      };
      return ['1 0\n', '4 5\n1 2 1\n2 3 2\n3 4 3\n1 4 4\n1 3 5\n', make(841, 12, 15, 30), make(842, 100000, 100000, 1000000), make(843, 5000, 150000, 1000)];
    })(),
  },
];
