import { Rng, arrayInput, gridInput } from './helpers.js';

const mk = (o) => ({ constraints: [], hints: [], space: 'O(n)', ...o });
const list = (seed, n, low, high) => `${n}\n${new Rng(seed).ints(n, low, high).join(' ')}\n`;
const distinct = (seed, n, high) => {
  const g = new Rng(seed);
  const set = new Set();
  while (set.size < n) set.add(g.int(1, high));
  return [...set];
};
const klists = (seed, k, maxLen) => {
  const g = new Rng(seed);
  const lines = Array.from({ length: k }, () => {
    const n = g.int(1, maxLen);
    return `${n} ${g.ints(n, 0, 1000).sort((a, b) => a - b).join(' ')}`;
  });
  return `${k}\n${lines.join('\n')}\n`;
};
const jobs = (seed, n, maxDeadline) => {
  const g = new Rng(seed);
  const profits = distinct(seed + 1, n, 100000);
  return `${n}\n${profits.map((p, i) => `j${String(i).padStart(3, '0')} ${g.int(1, maxDeadline)} ${p}`).join('\n')}\n`;
};
const grid = (seed, r, c, low, high) => {
  const g = new Rng(seed);
  return gridInput(Array.from({ length: r }, () => g.ints(c, low, high)));
};

/** Coding versions of the questions in the course PDFs for: linked list, stack, queue, greedy and heap. */
export const pdfStructureChallenges = [
  /* ---- Linked List Questions ---- */
  mk({
    slug: 'pdf-ll-intersection',
    title: 'Intersection of Two Linked Lists',
    difficulty: 'Medium',
    topic: 'linked-list',
    statement: 'Two singly linked lists join into one shared tail, like a Y. List A is its own first part followed by the shared tail; list B is its own first part followed by the same shared tail. Print the value of the first node of the shared tail (the point where they merge), or -1 if they never merge.',
    inputFormat: 'Line 1: a, b and c: the number of nodes only in A, only in B, and in the shared tail. Then the a values, then the b values, then the c values (they may span several lines).',
    outputFormat: 'The value of the node where the lists merge, or -1 when c is 0.',
    constraints: ['0 <= a, b <= 10000', '0 <= c <= 10000'],
    samples: [{ input: '3 2 2\n1 2 3\n4 5\n6 7\n', output: '6\n', explanation: 'A is 1-2-3-6-7 and B is 4-5-6-7. They meet at 6.' }, { input: '2 2 0\n1 2\n3 4\n', output: '-1\n', explanation: 'No shared tail.' }],
    simple: 'Because the tails are shared, the lists end together. Cut the longer list so both have the same number of nodes left, then step both pointers forward together until they point at the same node.',
    hints: ['Find the length of each list first.', 'Advance the pointer of the longer list by the difference.'],
    approach: 'Length difference method: skip |lenA - lenB| nodes in the longer list, then walk both until the nodes are the same. In this input form that node is the first shared value.',
    time: 'O(a + b + c)',
    python: `import sys
data = sys.stdin.read().split()
a, b, c = int(data[0]), int(data[1]), int(data[2])
rest = data[3:]
shared = rest[a + b:a + b + c]
print(shared[0] if c > 0 else -1)
`,
    tests: ['0 0 1\n9\n', '0 0 0\n', '3 2 2\n1 2 3\n4 5\n6 7\n', '2 2 0\n1 2\n3 4\n', '0 3 2\n7 8 9\n4 5\n', '1 4 3\n1\n2 3 4 5\n6 7 8\n', `500 700 300\n${new Rng(201).ints(1500, 1, 1000).join(' ')}\n`],
  }),
  mk({
    slug: 'pdf-ll-delete-after',
    title: 'Delete N Nodes After M Nodes',
    difficulty: 'Easy',
    topic: 'linked-list',
    statement: 'Walk through a linked list: keep the first M nodes, delete the next N nodes, keep the next M, delete the next N, and so on to the end. Print the list that is left.',
    inputFormat: 'Line 1: length L, M and N. Line 2: the L values.',
    outputFormat: 'The remaining values separated by spaces.',
    constraints: ['1 <= L <= 100000', '1 <= M', '1 <= N'],
    samples: [{ input: '8 2 2\n1 2 3 4 5 6 7 8\n', output: '1 2 5 6\n', explanation: 'Keep 1 2, delete 3 4, keep 5 6, delete 7 8.' }, { input: '10 3 2\n1 2 3 4 5 6 7 8 9 10\n', output: '1 2 3 6 7 8\n', explanation: 'Keep 1 2 3, delete 4 5, keep 6 7 8, delete 9 10.' }],
    simple: 'Use a counter that cycles: the first M positions are kept, the next N are skipped, then it starts again. With a real linked list you walk M nodes, then re-link past the next N nodes.',
    hints: ['Position p (from 0) is kept when p % (M + N) < M.'],
    approach: 'Walk with a pointer: move M - 1 steps, remove the next N nodes by pointing next past them, repeat.',
    time: 'O(L)',
    python: `import sys
data = sys.stdin.read().split()
l, m, n = int(data[0]), int(data[1]), int(data[2])
a = data[3:3 + l]
print(*[x for p, x in enumerate(a) if p % (m + n) < m])
`,
    tests: ['1 1 1\n5\n', '8 2 2\n1 2 3 4 5 6 7 8\n', '10 3 2\n1 2 3 4 5 6 7 8 9 10\n', '5 10 1\n1 2 3 4 5\n', '5 1 10\n1 2 3 4 5\n', `1000 7 3\n${new Rng(211).ints(1000, 1, 100).join(' ')}\n`, `100000 5 4\n${new Rng(212).ints(100000, 1, 100).join(' ')}\n`],
  }),
  mk({
    slug: 'pdf-ll-swap-nodes',
    title: 'Swap Two Nodes in a Linked List',
    difficulty: 'Medium',
    topic: 'linked-list',
    statement: 'Given a linked list of distinct values and two keys x and y, swap the two NODES that hold them (by changing links, not by copying data) and print the list. If x or y is not in the list, or x equals y, the list stays as it is.',
    inputFormat: 'Line 1: length L, x and y. Line 2: the L distinct values.',
    outputFormat: 'The list after the swap, values separated by spaces.',
    constraints: ['1 <= L <= 100000'],
    samples: [{ input: '4 2 4\n1 2 3 4\n', output: '1 4 3 2\n', explanation: 'The nodes holding 2 and 4 trade places.' }, { input: '4 1 2\n1 2 3 4\n', output: '2 1 3 4\n', explanation: 'Neighbouring nodes swap too.' }],
    simple: 'Walk the list and remember each key\'s node and the node BEFORE it. Then fix the links: the previous node of x must point to y and the previous node of y must point to x, and the two "next" pointers swap. Take care when the two nodes are neighbours or one is the head.',
    hints: ['Keep prevX, currX, prevY, currY.', 'If prevX is empty, the swapped node becomes the new head.'],
    approach: 'Find both nodes with their predecessors, fix predecessor links (or the head), then swap the next pointers.',
    time: 'O(L)',
    python: `import sys
data = sys.stdin.read().split()
l, x, y = int(data[0]), data[1], data[2]
a = data[3:3 + l]
if x != y and x in a and y in a:
    i, j = a.index(x), a.index(y)
    a[i], a[j] = a[j], a[i]
print(*a)
`,
    tests: ['1 5 5\n5\n', '4 2 4\n1 2 3 4\n', '4 1 2\n1 2 3 4\n', '4 4 1\n1 2 3 4\n', '4 7 2\n1 2 3 4\n', '4 3 3\n1 2 3 4\n', `10 3 8\n${distinct(221, 10, 50).join(' ')}\n`, `6 1 6\n1 2 3 4 5 6\n`, `1000 5 900\n${Array.from({ length: 1000 }, (_, i) => i + 1).join(' ')}\n`],
  }),
  mk({
    slug: 'pdf-ll-odd-even',
    title: 'Even Numbers First in a Linked List',
    difficulty: 'Medium',
    topic: 'linked-list',
    statement: 'Rearrange a linked list so that all even numbers come before all odd numbers. The even numbers keep their original order and so do the odd numbers. Print the new list.',
    inputFormat: 'Line 1: N. Line 2: N integers.',
    outputFormat: 'The rearranged values separated by spaces.',
    constraints: ['1 <= N <= 50000', '-10^9 <= value <= 10^9'],
    samples: [{ input: '7\n8 12 10 5 4 1 6\n', output: '8 12 10 4 6 5 1\n', explanation: 'Evens 8 12 10 4 6 in order, then odds 5 1.' }, { input: '4\n1 3 5 7\n', output: '1 3 5 7\n', explanation: 'No even numbers, so nothing moves.' }],
    simple: 'Make two chains while walking the list: one for even values and one for odd values (each keeps the order it was met). At the end, link the tail of the even chain to the head of the odd chain.',
    hints: ['Keep a head and a tail for each of the two chains.', 'Be careful when one chain is empty.'],
    approach: 'Split into an even list and an odd list in one pass, then join even + odd.',
    time: 'O(N)',
    python: `import sys
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
print(*([x for x in a if x % 2 == 0] + [x for x in a if x % 2 != 0]))
`,
    tests: ['1\n3\n', '1\n4\n', '7\n8 12 10 5 4 1 6\n', '4\n1 3 5 7\n', '4\n2 4 6 8\n', '6\n-3 -2 -1 0 1 2\n', list(231, 50, -100, 100), list(232, 50000, -1000000000, 1000000000)],
  }),
  mk({
    slug: 'pdf-ll-merge-k-sorted',
    title: 'Merge K Sorted Lists',
    difficulty: 'Hard',
    topic: 'linked-list',
    statement: 'You are given K sorted linked lists. Merge them into one sorted list (non-decreasing order) and print it.',
    inputFormat: 'Line 1: K. Then K lines; each starts with the length n of that list followed by its n sorted values.',
    outputFormat: 'All the values in sorted order, separated by spaces.',
    constraints: ['1 <= K <= 1000', '1 <= total number of nodes <= 100000'],
    samples: [{ input: '3\n3 1 3 7\n3 2 4 8\n3 9 10 11\n', output: '1 2 3 4 7 8 9 10 11\n', explanation: 'Always take the smallest front value among the K lists.' }],
    simple: 'Put the first node of every list in a min-heap. Take the smallest out, then push the next node of that same list. The heap holds at most K nodes, so each step costs O(log K).',
    hints: ['A min-heap (priority queue) of (value, list number) works.', 'Merging two lists at a time also works, in pairs.'],
    approach: 'Min-heap of the current front of each list: pop the smallest, push its successor. O(N log K).',
    time: 'O(N log K)',
    space: 'O(K)',
    python: `import sys, heapq
data = sys.stdin.read().split()
k = int(data[0])
pos = 1
lists = []
for _ in range(k):
    n = int(data[pos])
    lists.append([int(x) for x in data[pos + 1:pos + 1 + n]])
    pos += 1 + n
print(*heapq.merge(*lists))
`,
    tests: ['1\n1 5\n', '2\n2 1 3\n2 6 8\n', '3\n3 1 3 7\n3 2 4 8\n3 9 10 11\n', klists(241, 4, 5), klists(242, 20, 30), klists(243, 1000, 100)],
  }),

  /* ---- Stack Questions ---- */
  mk({
    slug: 'pdf-st-simplify-path',
    title: 'Simplify a Unix Path',
    difficulty: 'Medium',
    topic: 'stack-queue',
    statement: 'Given an absolute Unix-style path, print its simplest form. The path starts with "/". A single dot "." means the current folder, a double dot ".." means go up one folder (the root has no parent, so ".." there does nothing), and several slashes in a row count as one. The answer starts with "/", has single slashes between folder names and no slash at the end (except for the root, which is just "/").',
    inputFormat: 'A single line with the path (no spaces).',
    outputFormat: 'The simplified path.',
    constraints: ['1 <= length <= 3000'],
    samples: [{ input: '/apnacollege/\n', output: '/apnacollege\n', explanation: 'The trailing slash is dropped.' }, { input: '/a/..\n', output: '/\n', explanation: 'Go into a, then back up to the root.' }],
    simple: 'Cut the path at every "/". Walk through the pieces with a stack of folder names: a name is pushed, ".." pops (if there is anything), and "." or an empty piece is ignored. At the end, join the stack with "/".',
    hints: ['path.split("/") gives empty pieces for double slashes; skip them.'],
    approach: 'Stack of folder names: push names, pop on "..", skip "" and ".". Answer "/" + "/".join(stack).',
    time: 'O(n)',
    python: `p = input().strip()
stack = []
for part in p.split("/"):
    if part == "..":
        if stack:
            stack.pop()
    elif part and part != ".":
        stack.append(part)
print("/" + "/".join(stack))
`,
    tests: ['/\n', '/a/\n', '/apnacollege/\n', '/a/..\n', '/../\n', '/home//foo/\n', '/a/./b/../../c/\n', '/a/b/c/../../../..\n', '/.../a/..hidden/./b\n'],
  }),
  mk({
    slug: 'pdf-st-decode-string',
    title: 'Decode an Encoded String',
    difficulty: 'Hard',
    topic: 'stack-queue',
    statement: 'A string is encoded as k[text], which means the text inside the brackets is repeated k times. Encodings can be nested, and plain letters can sit anywhere. Decode it. k is a positive whole number (it can have several digits).',
    inputFormat: 'A single line with the encoded string (lowercase and uppercase letters, digits and brackets only).',
    outputFormat: 'The decoded string.',
    constraints: ['1 <= length <= 100', 'the decoded string has at most 100000 characters'],
    samples: [{ input: '2[cv]\n', output: 'cvcv\n', explanation: 'cv twice.' }, { input: '3[b2[v]]L\n', output: 'bvvbvvbvvL\n', explanation: '2[v] is vv, so b2[v] is bvv, repeated 3 times, then L.' }],
    simple: 'Use two stacks (or one stack of pairs): when you see "[" save what you have built so far and the repeat count, and start a fresh piece. When you see "]" repeat the fresh piece count times and glue it after the saved one.',
    hints: ['Read digits into a number (more than one digit is possible).', 'On "[" push the current text and the number; on "]" pop them.'],
    approach: 'Stack of (previous text, count). Letters extend the current text, "[" saves it, "]" restores it plus current x count.',
    time: 'O(output length)',
    python: `s = input().strip()
stack = []
cur, num = "", 0
for ch in s:
    if ch.isdigit():
        num = num * 10 + int(ch)
    elif ch == "[":
        stack.append((cur, num))
        cur, num = "", 0
    elif ch == "]":
        prev, k = stack.pop()
        cur = prev + cur * k
    else:
        cur += ch
print(cur)
`,
    tests: ['a\n', '2[cv]\n', '3[b2[v]]L\n', '10[a]\n', 'x2[y]z\n', '2[a2[b2[c]]]\n', '12[ab]3[c]\n', '2[3[4[5[z]]]]\n'],
  }),
  mk({
    slug: 'pdf-st-trapping-rain-water',
    title: 'Trapping Rain Water (with a Stack)',
    difficulty: 'Hard',
    topic: 'stack-queue',
    statement: 'An elevation map is given as N non-negative bar heights, each bar one unit wide. After it rains, how much water is trapped between the bars? Solve it with a stack.',
    inputFormat: 'Line 1: N. Line 2: N heights.',
    outputFormat: 'The total units of water trapped.',
    constraints: ['1 <= N <= 100000', '0 <= height <= 10000'],
    samples: [{ input: '12\n0 1 0 2 1 0 1 3 2 1 2 1\n', output: '6\n', explanation: 'Water sits in the dips between taller bars.' }, { input: '10\n7 0 4 2 5 0 6 4 0 6\n', output: '27\n', explanation: 'The example in the PDF. Adding up each dip gives 27 (the PDF says 25, which does not match its own bars).' }],
    simple: 'Keep a stack of bar positions with falling heights. When a taller bar arrives, the bar on top of the stack is the bottom of a pit: the water above it is limited by the shorter of its two walls, and as wide as the gap between them. Pop it and add that water.',
    hints: ['Pit water = (min(left wall, right wall) - bottom) x width.', 'Width = right position - left position - 1.'],
    approach: 'Monotonic stack of indices. For each bar i, while the top is shorter than bar i, pop it as the bottom; the new top is the left wall; add (min(h[left], h[i]) - h[bottom]) x (i - left - 1).',
    time: 'O(N)',
    python: `import sys
data = sys.stdin.read().split()
n = int(data[0])
h = [int(x) for x in data[1:1 + n]]
stack, water = [], 0
for i, height in enumerate(h):
    while stack and h[stack[-1]] < height:
        bottom = stack.pop()
        if not stack:
            break
        left = stack[-1]
        water += (min(h[left], height) - h[bottom]) * (i - left - 1)
    stack.append(i)
print(water)
`,
    tests: ['1\n5\n', '2\n3 4\n', '3\n2 0 2\n', '10\n7 0 4 2 5 0 6 4 0 6\n', '6\n0 1 0 2 1 0\n', list(251, 50, 0, 20), list(252, 1000, 0, 10000), `100000\n${Array.from({ length: 100000 }, (_, i) => (i % 2 ? 0 : 10000)).join(' ')}\n`],
  }),

  /* ---- Queue Questions ---- */
  mk({
    slug: 'pdf-q-binary-numbers',
    title: 'Generate Binary Numbers 1 to N',
    difficulty: 'Easy',
    topic: 'stack-queue',
    statement: 'Print the binary form of every number from 1 to N, in order. Try to do it with a queue instead of converting each number separately.',
    inputFormat: 'A single integer N.',
    outputFormat: 'The N binary numbers separated by spaces.',
    constraints: ['1 <= N <= 20000'],
    samples: [{ input: '2\n', output: '1 10\n', explanation: '1 and 2 in binary.' }, { input: '5\n', output: '1 10 11 100 101\n', explanation: 'Binary forms of 1 to 5.' }],
    simple: 'Start the queue with "1". Repeatedly take the front string s, print it, and add s+"0" and s+"1" to the back. The strings come out in increasing order.',
    hints: ['Queue of strings.'],
    approach: 'queue = ["1"]; N times: s = pop front; output s; push s+"0", s+"1".',
    time: 'O(N)',
    python: `n = int(input())
print(*[bin(i)[2:] for i in range(1, n + 1)])
`,
    tests: ['1\n', '2\n', '5\n', '10\n', '16\n', '1000\n', '20000\n'],
  }),
  mk({
    slug: 'pdf-q-job-sequencing',
    title: 'Job Sequencing with Deadlines',
    difficulty: 'Hard',
    topic: 'greedy',
    statement:
      'Every job takes one unit of time, has a deadline (the latest time slot it may use, slots start at 1) and gives a profit if it finishes by its deadline. Only one job can run in each slot. Choose jobs to get the maximum total profit. Print the chosen job ids in alphabetical order on the first line and the total profit on the second. All profits are different, so the best set of jobs is unique.',
    inputFormat: 'Line 1: N. Then N lines: id deadline profit.',
    outputFormat: 'Line 1: the chosen ids in alphabetical order, separated by spaces. Line 2: the total profit.',
    constraints: ['1 <= N <= 1000', '1 <= deadline <= 1000', 'ids are short words without spaces, all different'],
    samples: [{ input: '4\na 4 20\nb 1 10\nc 1 40\nd 1 30\n', output: 'a c\n60\n', explanation: 'Only one job fits in slot 1: take c (40). Slot 4 is free for a (20).' }],
    simple: 'Look at the jobs from the biggest profit down. Put each one in the LATEST free slot at or before its deadline (that leaves early slots free for other jobs). If no slot is free, skip it.',
    hints: ['Sort by profit descending.', 'A boolean array of slots (or a union-find) tells you the latest free slot.'],
    approach: 'Greedy: sort by profit descending, for each job scan down from min(deadline, maxDeadline) to 1 for a free slot and take it.',
    time: 'O(N^2) simple, O(N log N) with union-find',
    python: `import sys
data = sys.stdin.read().split()
n = int(data[0])
jobs = [(data[1 + 3 * i], int(data[2 + 3 * i]), int(data[3 + 3 * i])) for i in range(n)]
jobs.sort(key=lambda j: -j[2])
slots = {}
chosen, total = [], 0
for jid, deadline, profit in jobs:
    for t in range(min(deadline, n), 0, -1):
        if t not in slots:
            slots[t] = jid
            chosen.append(jid)
            total += profit
            break
print(*sorted(chosen))
print(total)
`,
    tests: ['1\nx 1 5\n', '4\na 4 20\nb 1 10\nc 1 40\nd 1 30\n', '5\na 2 100\nb 1 19\nc 2 27\nd 1 25\ne 3 15\n', jobs(261, 8, 4), jobs(262, 50, 10), jobs(263, 300, 100), jobs(264, 1000, 1000)],
  }),
  mk({
    slug: 'pdf-q-reverse-first-k',
    title: 'Reverse the First K Elements of a Queue',
    difficulty: 'Easy',
    topic: 'stack-queue',
    statement: 'Given a queue of N numbers (front first) and a number K, reverse the order of the first K elements and leave the rest as they are. Print the queue from front to back.',
    inputFormat: 'Line 1: N and K. Line 2: the N numbers from front to back.',
    outputFormat: 'The new queue, front first, separated by spaces.',
    constraints: ['1 <= K <= N <= 100000'],
    samples: [{ input: '10 5\n10 20 30 40 50 60 70 80 90 100\n', output: '50 40 30 20 10 60 70 80 90 100\n', explanation: 'The first five numbers are reversed.' }],
    simple: 'Take K numbers off the front of the queue and push them on a stack. Pop the stack back into the queue (they come out reversed). Then move the remaining N - K numbers from the front to the back.',
    hints: ['A stack reverses order.', 'After putting K reversed numbers at the back, rotate the other N - K to the back too.'],
    approach: 'Dequeue K items into a stack, enqueue them back by popping, then dequeue and enqueue the remaining N - K items.',
    time: 'O(N)',
    python: `import sys
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
a = data[2:2 + n]
print(*(a[:k][::-1] + a[k:]))
`,
    tests: ['1 1\n5\n', '3 3\n1 2 3\n', '3 1\n1 2 3\n', '10 5\n10 20 30 40 50 60 70 80 90 100\n', `50 17\n${new Rng(271).ints(50, 1, 99).join(' ')}\n`, `100000 50000\n${new Rng(272).ints(100000, 1, 1000000).join(' ')}\n`],
  }),

  /* ---- Greedy Questions ---- */
  mk({
    slug: 'pdf-gr-balanced-partitions',
    title: 'Maximum Balanced String Partitions',
    difficulty: 'Medium',
    topic: 'greedy',
    statement: 'A string of the letters L and R is balanced if it has the same number of L and R. You are given a balanced string. Cut it into as many balanced pieces as possible (every character must belong to exactly one piece, and each piece is a continuous part of the string). Print the largest number of pieces.',
    inputFormat: 'A single balanced string of L and R.',
    outputFormat: 'A single integer.',
    constraints: ['2 <= length <= 100000', 'the string has equally many L and R'],
    samples: [{ input: 'LRRRRLLRLLRL\n', output: '3\n', explanation: 'LR | RRRLLRLL | RL.' }, { input: 'LLRR\n', output: '1\n', explanation: 'It cannot be cut anywhere.' }],
    simple: 'Count L as +1 and R as -1 while walking along the string. Every time the running total comes back to 0 you can cut: that piece is balanced. Cut as often as you can.',
    hints: ['Counting the zeros of the running total is the whole solution.'],
    approach: 'Greedy: balance = 0, pieces = 0; for each character update balance; when it is 0, pieces++.',
    time: 'O(n)',
    python: `s = input().strip()
bal = pieces = 0
for ch in s:
    bal += 1 if ch == "L" else -1
    if bal == 0:
        pieces += 1
print(pieces)
`,
    tests: ['LR\n', 'RL\n', 'LLRR\n', 'LRRRRLLRLLRL\n', 'LRLRLRLR\n', `${'LR'.repeat(50000)}\n`, `${'L'.repeat(50000)}${'R'.repeat(50000)}\n`, `${'LLRR'.repeat(100)}${'RL'.repeat(100)}\n`],
  }),
  mk({
    slug: 'pdf-gr-kth-largest-odd',
    title: 'K-th Largest Odd Number in a Range',
    difficulty: 'Easy',
    topic: 'greedy',
    statement: 'Given a range of integers from L to R (both included) and a number K, print the K-th largest odd number in the range. If the range has fewer than K odd numbers, print 0.',
    inputFormat: 'A single line with L, R and K.',
    outputFormat: 'A single integer.',
    constraints: ['-10^9 <= L <= R <= 10^9', '1 <= K <= 10^9'],
    samples: [{ input: '-3 3 1\n', output: '3\n', explanation: 'The odd numbers are -3 -1 1 3; the largest is 3.' }, { input: '-3 3 5\n', output: '0\n', explanation: 'Only four odd numbers.' }],
    simple: 'Start from the largest odd number in the range (R if R is odd, else R - 1). Each next odd number is 2 less. The K-th one is largest - 2(K - 1). If that falls below L there are not enough odd numbers.',
    hints: ['Careful with negative numbers: use R % 2 != 0 in a language that handles negatives, or R & 1.'],
    approach: 'top = R if R is odd else R - 1; answer = top - 2(K-1); if answer < L print 0.',
    time: 'O(1)',
    python: `l, r, k = map(int, input().split())
top = r if r % 2 else r - 1
ans = top - 2 * (k - 1)
print(ans if ans >= l else 0)
`,
    tests: ['-3 3 1\n', '-3 3 5\n', '-3 3 4\n', '2 2 1\n', '1 1 1\n', '-10 -1 2\n', '0 10 3\n', '1 1000000000 1000000\n', '-1000000000 1000000000 1000000000\n'],
  }),
  mk({
    slug: 'pdf-gr-smallest-string-sum',
    title: 'Smallest String with Given Length and Sum',
    difficulty: 'Medium',
    topic: 'greedy',
    statement: 'Give each lowercase letter a value: a = 1, b = 2, ..., z = 26. Find the dictionary-smallest string of exactly N letters whose values add up to K, and print it. It is guaranteed that such a string exists (N <= K <= 26 x N).',
    inputFormat: 'A single line with N and K.',
    outputFormat: 'The string.',
    constraints: ['1 <= N <= 100000', 'N <= K <= 26 N'],
    samples: [{ input: '5 42\n', output: 'aaamz\n', explanation: 'a+a+a+m+z = 1+1+1+13+26 = 42.' }, { input: '3 25\n', output: 'aaw\n', explanation: '1 + 1 + 23 = 25.' }],
    simple: 'To make the string small we want as many a\'s at the FRONT as possible, so push the big values to the END. Fill from the last position backwards: give each position the biggest value it can take while leaving at least 1 for every position before it.',
    hints: ['For position i (from the end), the most you can give is min(26, remaining - (positions left before it)).'],
    approach: 'Greedy from the back: for i from N-1 down to 0: v = min(26, K - i); place that letter; K -= v. The front fills up with the remaining small values.',
    time: 'O(N)',
    python: `n, k = map(int, input().split())
res = []
for i in range(n - 1, -1, -1):
    v = min(26, k - i)
    res.append(chr(96 + v))
    k -= v
print("".join(reversed(res)))
`,
    tests: ['1 1\n', '1 26\n', '5 42\n', '3 25\n', '3 3\n', '3 78\n', '10 100\n', '100000 100000\n', '100000 2600000\n', '100000 1234567\n'],
  }),
  mk({
    slug: 'pdf-gr-stock-one-transaction',
    title: 'Best Time to Buy and Sell Stock (One Transaction)',
    difficulty: 'Easy',
    topic: 'greedy',
    statement: 'Given the price of a stock on each day, print the maximum profit from buying on one day and selling on a LATER day (at most one transaction). If no profit is possible, print 0.',
    inputFormat: 'Line 1: N. Line 2: N prices.',
    outputFormat: 'A single integer.',
    constraints: ['1 <= N <= 100000', '0 <= price <= 10000'],
    samples: [{ input: '5\n7 6 4 3 1\n', output: '0\n', explanation: 'Prices only go down.' }, { input: '6\n7 1 5 3 6 4\n', output: '5\n', explanation: 'Buy at 1, sell at 6.' }],
    simple: 'Walk through the days remembering the lowest price so far. On each day, the best profit if you sell today is (today - lowest so far). Keep the biggest of those.',
    hints: ['One pass, two variables.'],
    approach: 'minPrice = infinity; for each price: profit = max(profit, price - minPrice); minPrice = min(minPrice, price).',
    time: 'O(N)',
    space: 'O(1)',
    python: `import sys
data = sys.stdin.read().split()
n = int(data[0])
p = [int(x) for x in data[1:1 + n]]
low, best = p[0], 0
for x in p:
    best = max(best, x - low)
    low = min(low, x)
print(best)
`,
    tests: ['1\n5\n', '5\n7 6 4 3 1\n', '6\n7 1 5 3 6 4\n', '2\n1 2\n', '5\n3 3 3 3 3\n', list(281, 30, 0, 100), list(282, 100000, 0, 10000)],
  }),
  mk({
    slug: 'pdf-gr-split-array-k',
    title: 'Split an Array into K Parts (Smallest Largest Sum)',
    difficulty: 'Hard',
    topic: 'greedy',
    statement: 'Split an array of N non-negative numbers into exactly K continuous parts (every element belongs to one part). The sum of a part is the total of its elements. Choose the split that makes the LARGEST part sum as small as possible, and print that sum.',
    inputFormat: 'Line 1: N and K. Line 2: N numbers.',
    outputFormat: 'A single integer.',
    constraints: ['1 <= K <= N <= 100000', '0 <= value <= 10000'],
    samples: [{ input: '3 2\n1 1 2\n', output: '2\n', explanation: '[1, 1] and [2] give sums 2 and 2.' }, { input: '4 3\n1 2 3 4\n', output: '4\n', explanation: '[1, 2], [3], [4] give 3, 3, 4. The largest is 4.' }],
    simple: 'Guess the answer S. Can you cut the array into at most K parts with every part at most S? Walk along, adding numbers to the current part, and start a new part when the next number would pass S. If it needs more than K parts, S is too small. The answer is the smallest S that works, so binary search S between max(element) and sum(array).',
    hints: ['Lowest possible answer is the biggest single element; highest is the total.', 'The check for one S is a single pass.'],
    approach: 'Binary search on S in [max, sum]; feasible(S) counts the parts greedily; the smallest feasible S is the answer.',
    time: 'O(N log(sum))',
    python: `import sys
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]

def parts(limit):
    count, cur = 1, 0
    for x in a:
        if cur + x > limit:
            count += 1
            cur = 0
        cur += x
    return count

lo, hi = max(a), sum(a)
while lo < hi:
    mid = (lo + hi) // 2
    if parts(mid) <= k:
        hi = mid
    else:
        lo = mid + 1
print(lo)
`,
    tests: ['1 1\n5\n', '3 2\n1 1 2\n', '4 3\n1 2 3 4\n', '5 5\n4 3 2 1 9\n', '5 1\n4 3 2 1 9\n', `20 4\n${new Rng(291).ints(20, 0, 100).join(' ')}\n`, `1000 7\n${new Rng(292).ints(1000, 0, 10000).join(' ')}\n`, `100000 300\n${new Rng(293).ints(100000, 0, 10000).join(' ')}\n`],
  }),

  /* ---- Heap Questions ---- */
  mk({
    slug: 'pdf-hp-kth-largest-stream',
    title: 'K-th Largest Element in a Stream',
    difficulty: 'Medium',
    topic: 'heap',
    statement: 'Numbers arrive one by one. After each number, print the K-th largest number seen so far (duplicates count separately). If fewer than K numbers have arrived, print -1 instead.',
    inputFormat: 'Line 1: N and K. Line 2: the N numbers in the order they arrive.',
    outputFormat: 'N values separated by spaces.',
    constraints: ['1 <= K <= N <= 50000', '0 <= value <= 10^9'],
    samples: [{ input: '8 3\n10 20 11 70 50 40 100 5\n', output: '-1 -1 10 11 20 40 50 50\n', explanation: 'After 3 numbers the 3rd largest of {10, 20, 11} is 10. After 4 numbers {70, 20, 11, 10} it is 11.' }],
    simple: 'Keep a MIN-heap that holds only the K biggest numbers so far. Its smallest element (the top) is then exactly the K-th largest. When a new number arrives push it; if the heap has more than K elements, remove the smallest.',
    hints: ['A min-heap of size K.', 'Print -1 until the heap has K elements.'],
    approach: 'Min-heap of size at most K: push x, pop if size > K, answer = heap top when size == K.',
    time: 'O(N log K)',
    space: 'O(K)',
    python: `import sys, heapq
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
h, out = [], []
for x in data[2:2 + n]:
    heapq.heappush(h, int(x))
    if len(h) > k:
        heapq.heappop(h)
    out.append(h[0] if len(h) == k else -1)
print(*out)
`,
    tests: ['1 1\n5\n', '8 3\n10 20 11 70 50 40 100 5\n', '5 5\n1 2 3 4 5\n', '5 2\n5 5 5 5 5\n', `30 4\n${new Rng(301).ints(30, 0, 100).join(' ')}\n`, `50000 1000\n${new Rng(302).ints(50000, 0, 1000000000).join(' ')}\n`],
  }),
  mk({
    slug: 'pdf-hp-fill-slots',
    title: 'Minimum Time to Fill All Slots',
    difficulty: 'Medium',
    topic: 'heap',
    statement: 'There are N slots numbered 1 to N in a row. K of them are already filled at time 0. In every unit of time, each filled slot fills its empty neighbours on the left and on the right. Print the minimum time until all slots are filled (0 if they all are filled already).',
    inputFormat: 'Line 1: N and K. Line 2: the K filled slot numbers.',
    outputFormat: 'A single integer.',
    constraints: ['1 <= K <= N <= 100000'],
    samples: [{ input: '6 2\n2 6\n', output: '2\n', explanation: 'Slot 4 is two steps from slot 2, slot 1 is one step from slot 2, slot 5 is one step from slot 6.' }],
    simple: 'Every empty slot is filled by whichever filled slot is closest to it. The answer is the largest of those distances. The longest wait is at the very ends (distance to the nearest filled slot) or in the middle of a gap between two filled slots (half the gap, rounded up).',
    hints: ['Sort the filled slots.', 'Check the front gap, the back gap and each gap in between.'],
    approach: 'Sorted positions p. answer = max(p[0] - 1, N - p[-1], max over gaps of (p[i+1] - p[i]) // 2). (A breadth-first search from all filled slots also works.)',
    time: 'O(K log K)',
    python: `import sys
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
p = sorted(int(x) for x in data[2:2 + k])
best = max(p[0] - 1, n - p[-1])
for i in range(k - 1):
    best = max(best, (p[i + 1] - p[i]) // 2)
print(best)
`,
    tests: ['1 1\n1\n', '5 5\n1 2 3 4 5\n', '6 2\n2 6\n', '10 1\n1\n', '10 1\n10\n', '10 1\n5\n', '11 2\n1 11\n', `1000 5\n${[3, 100, 400, 401, 998].join(' ')}\n`, '100000 2\n50000 50001\n'],
  }),
  mk({
    slug: 'pdf-hp-min-effort-path',
    title: 'Path With Minimum Cost in a Grid',
    difficulty: 'Hard',
    topic: 'heap',
    statement: 'Each cell of an R x C grid has a cost to walk through it. Starting at the top-left cell, you want to reach the bottom-right cell. You may move up, down, left or right. The cost of a path is the sum of the costs of every cell on it, including the first and the last. Print the smallest possible cost.',
    inputFormat: 'Line 1: R and C. Then R lines with C integers each.',
    outputFormat: 'A single integer.',
    constraints: ['1 <= R, C <= 300', '0 <= cost <= 1000'],
    samples: [{ input: '5 5\n31 100 65 12 18\n10 13 47 157 6\n100 113 174 11 33\n88 124 41 20 140\n99 32 111 41 20\n', output: '327\n', explanation: 'The cheapest path is 31, 10, 13, 47, 65, 12, 18, 6, 33, 11, 20, 41, 20 = 327. It goes up and down as well as right.' }],
    simple: 'This is the shortest path problem on a grid where every cell has a price. Use Dijkstra: always expand the cell that is cheapest to reach so far, using a min-heap, and update the neighbours.',
    hints: ['A priority queue of (cost so far, row, column).', 'Stop when the bottom-right cell comes out of the queue.'],
    approach: 'Dijkstra from the top-left with dist = its own cost; relax the 4 neighbours with dist + neighbour cost. Answer dist at the bottom-right.',
    time: 'O(R C log(R C))',
    space: 'O(R C)',
    python: `import sys, heapq
data = sys.stdin.read().split()
r, c = int(data[0]), int(data[1])
g = [[int(data[2 + i * c + j]) for j in range(c)] for i in range(r)]
INF = float("inf")
dist = [[INF] * c for _ in range(r)]
dist[0][0] = g[0][0]
h = [(g[0][0], 0, 0)]
while h:
    d, i, j = heapq.heappop(h)
    if d > dist[i][j]:
        continue
    for di, dj in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        ni, nj = i + di, j + dj
        if 0 <= ni < r and 0 <= nj < c and d + g[ni][nj] < dist[ni][nj]:
            dist[ni][nj] = d + g[ni][nj]
            heapq.heappush(h, (dist[ni][nj], ni, nj))
print(dist[r - 1][c - 1])
`,
    tests: ['1 1\n7\n', '1 3\n1 2 3\n', '2 2\n1 100\n1 1\n', grid(311, 4, 4, 0, 50), grid(312, 10, 12, 0, 1000), grid(313, 60, 60, 0, 1000), grid(314, 300, 300, 0, 1000)],
  }),
  mk({
    slug: 'pdf-hp-halve-array-sum',
    title: 'Minimum Operations to Halve the Array Sum',
    difficulty: 'Hard',
    topic: 'heap',
    statement: 'In one operation you may choose any number in the array and replace it with half of its value (the result can be a fraction). Print the minimum number of operations needed to make the sum of the array less than or equal to half of its ORIGINAL sum.',
    inputFormat: 'Line 1: N. Line 2: N positive integers.',
    outputFormat: 'A single integer.',
    constraints: ['1 <= N <= 100000', '1 <= value <= 10^7'],
    samples: [{ input: '4\n1 5 8 19\n', output: '3\n', explanation: 'Original sum 33, so the target is 16.5. Halve 19: sum 23.5. Halve 9.5: sum 18.75. Halve 8: sum 14.75, which is at most 16.5. That is 3 operations.' }],
    simple: 'The best operation always halves the CURRENT biggest number, because that removes the most from the sum. A max-heap gives you the biggest number fast; after halving, push the smaller value back. Count operations until the sum is small enough.',
    hints: ['A max-heap (in many languages: a min-heap of negatives).', 'Track the running sum and compare it with half the original sum.'],
    approach: 'Max-heap greedy: pop the largest x, subtract x/2 from the sum, push x/2, count++, repeat while sum > target.',
    time: 'O(N log N)',
    python: `import sys, heapq
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
total = float(sum(a))
target = total / 2
h = [-float(x) for x in a]
heapq.heapify(h)
ops = 0
while total > target:
    x = -heapq.heappop(h)
    total -= x / 2
    heapq.heappush(h, -(x / 2))
    ops += 1
print(ops)
`,
    tests: ['1\n7\n', '4\n1 5 8 19\n', '2\n10 10\n', '5\n1 1 1 1 1\n', list(321, 20, 1, 100), list(322, 1000, 1, 10000000), list(323, 100000, 1, 10000000)],
  }),
];
