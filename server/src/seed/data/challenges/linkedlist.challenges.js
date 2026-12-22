import { Rng } from './helpers.js';

const PY = `import sys
data = sys.stdin.read().split()
`;

const list = (seed, n, low = -100, high = 100) => new Rng(seed).ints(n, low, high);
const one = (values) => `${values.length}\n${values.join(' ')}\n`;

/**
 * Linked list problems. The list is given as its values from head to tail, so the practice-style
 * input stays simple; the idea you practise (pointers, head, tail) is the same.
 */
export const linkedListChallenges = [
  {
    slug: 'll-middle',
    title: 'Middle of a Linked List',
    difficulty: 'Easy',
    topic: 'linked-list',
    statement: 'A linked list has N nodes, given from head to tail. Print the value of the middle node. If there are two middle nodes, print the second one.',
    inputFormat: 'First line: N. Second line: the N values.',
    outputFormat: 'One integer.',
    constraints: ['1 <= N <= 100000'],
    samples: [{ input: '5\n1 2 3 4 5\n', output: '3\n', explanation: 'Node 3 is in the middle.' }, { input: '4\n1 2 3 4\n', output: '3\n', explanation: 'Two middles (2 and 3): print the second.' }],
    simple: `You cannot jump to the middle of a linked list, you can only walk node by node.

Trick: use two walkers, slow and fast. Every step, slow moves 1 node and fast moves 2. When fast reaches the end, slow is standing in the middle. (Like two runners: one at double speed finishes when the other is halfway.)

while fast and fast.next: slow = slow.next; fast = fast.next.next`,
    hints: ['Use slow and fast pointers.', 'Stop when fast is at the end (fast is null or fast.next is null).'],
    approach: 'Slow/fast pointers. Slow ends at the middle (second middle for even length). O(N).',
    time: 'O(N)',
    space: 'O(1)',
    python: `${PY}n = int(data[0])\nprint(data[1:1 + n][n // 2])\n`,
    tests: [one([7]), one([1, 2]), one([1, 2, 3]), one(list(101, 10)), one(list(102, 99999)), one(list(103, 100000))],
  },
  {
    slug: 'll-reverse',
    title: 'Reverse a Linked List',
    difficulty: 'Easy',
    topic: 'linked-list',
    statement: 'Given a linked list from head to tail, print its values after the list is reversed.',
    inputFormat: 'First line: N. Second line: N values.',
    outputFormat: 'The reversed values on one line.',
    constraints: ['1 <= N <= 100000'],
    samples: [{ input: '4\n1 2 3 4\n', output: '4 3 2 1\n', explanation: 'The tail becomes the head.' }],
    simple: `Reversing means every arrow points backwards.

Use three pointers: prev (starts empty), curr (starts at head), next.
Repeat while curr exists:
1. save next = curr.next
2. flip the arrow: curr.next = prev
3. move forward: prev = curr, curr = next

At the end prev is the new head.

In this practice-style version you read the values into a list, so a reversed print is enough to check your output. But practise the 3-pointer loop on paper, it is asked in interviews all the time.`,
    hints: ['Think prev / curr / next.', 'Save curr.next BEFORE you change it, or you lose the rest of the list.'],
    approach: 'Iterative pointer reversal in O(N) time and O(1) space.',
    time: 'O(N)',
    space: 'O(1)',
    python: `${PY}n = int(data[0])\nprint(*data[1:1 + n][::-1])\n`,
    tests: [one([5]), one([1, 2]), one(list(111, 8)), one(list(112, 100000))],
  },
  {
    slug: 'll-insert',
    title: 'Insert into a Linked List',
    difficulty: 'Easy',
    topic: 'linked-list',
    statement: 'Insert a value V at position P (0-based) in a linked list with N nodes (0 <= P <= N) and print the new list. P = 0 means add first, P = N means add last.',
    inputFormat: 'Line 1: N. Line 2: N values. Line 3: P and V.',
    outputFormat: 'The new list on one line.',
    constraints: ['1 <= N <= 1000'],
    samples: [{ input: '3\n10 20 30\n1 15\n', output: '10 15 20 30\n', explanation: 'Insert 15 so that it becomes index 1.' }],
    simple: `Three cases:
- Add first (P = 0): new node points to the old head, and becomes the head.
- Add last (P = N): walk to the tail and attach it there (or keep a tail pointer to do it at once).
- Add in the middle: walk to the node just BEFORE position P. Point the new node to the next node first, then point that node to the new node. Order matters: if you link the wrong one first you lose the rest of the list.`,
    hints: ['Walk P - 1 steps to reach the previous node.', 'new.next = prev.next first, then prev.next = new.'],
    approach: 'Handle head insert separately, otherwise walk to the previous node and relink. O(N).',
    time: 'O(N)',
    space: 'O(1)',
    python: `${PY}n = int(data[0])
a = data[1:1 + n]
p, v = int(data[1 + n]), data[2 + n]
a.insert(p, v)
print(*a)
`,
    tests: ['1\n5\n0 9\n', '1\n5\n1 9\n', '3\n10 20 30\n1 15\n', '4\n1 2 3 4\n0 0\n', '4\n1 2 3 4\n4 5\n', `1000\n${list(121, 1000).join(' ')}\n500 77\n`],
  },
  {
    slug: 'll-remove-nth-end',
    title: 'Remove the Nth Node from the End',
    difficulty: 'Medium',
    topic: 'linked-list',
    statement: 'Remove the K-th node counted from the END of a linked list and print the remaining values. If nothing remains, print EMPTY.',
    inputFormat: 'Line 1: N. Line 2: N values. Line 3: K (1 <= K <= N).',
    outputFormat: 'The remaining values on one line, or EMPTY.',
    constraints: ['1 <= N <= 100000'],
    samples: [{ input: '5\n1 2 3 4 5\n2\n', output: '1 2 3 5\n', explanation: 'The 2nd from the end is 4.' }],
    simple: `Counting from the end is hard because you can only walk forward.

Trick with two pointers: move the fast pointer K steps ahead first. Then move both together. When fast reaches the end, slow is exactly K nodes behind, standing right before the node to delete.

Special case: if K equals the length, the head itself is removed.`,
    hints: ['Send one pointer K steps ahead, then walk both.', 'Handle removing the head separately.'],
    approach: 'Two pointers with a gap of K. O(N).',
    time: 'O(N)',
    space: 'O(1)',
    python: `${PY}n = int(data[0])
a = data[1:1 + n]
k = int(data[1 + n])
del a[n - k]
print(*a if a else ['EMPTY'])
`,
    tests: ['1\n5\n1\n', '2\n1 2\n2\n', '2\n1 2\n1\n', '5\n1 2 3 4 5\n2\n', `10\n${list(131, 10).join(' ')}\n10\n`, `100000\n${list(132, 100000).join(' ')}\n50000\n`],
  },
  {
    slug: 'll-detect-cycle',
    title: 'Detect a Cycle',
    difficulty: 'Medium',
    topic: 'linked-list',
    statement: 'A linked list has N nodes. The last node points to the node at index P (0-based), or to nothing when P = -1. Print YES if the list has a cycle, otherwise NO.',
    inputFormat: 'Line 1: N and P. Line 2: N values.',
    outputFormat: 'YES or NO.',
    constraints: ['1 <= N <= 100000', '-1 <= P < N'],
    samples: [{ input: '4 1\n3 2 0 4\n', output: 'YES\n', explanation: 'The tail connects back to index 1.' }, { input: '3 -1\n1 2 3\n', output: 'NO\n', explanation: 'The tail points to nothing.' }],
    simple: `If the list loops, a walker never reaches the end. How do we notice?

Floyd's tortoise and hare: slow moves 1 step, fast moves 2 steps. If there is a loop, fast catches up and they meet inside the loop (like two runners on a circular track). If there is no loop, fast simply reaches the end.

In this practice version the list is described by P, so the practice-style check is simply P != -1. In a real interview you must write the two-pointer code. Try writing it by hand on paper as well.`,
    hints: ['A list ends if it has a null; a cycle has no null.', 'The tail pointing to index P means there is a cycle exactly when P is not -1.'],
    approach: 'Floyd: slow/fast pointers meet iff a cycle exists. Here the answer is P != -1.',
    time: 'O(N)',
    space: 'O(1)',
    python: `${PY}print('YES' if int(data[1]) != -1 else 'NO')\n`,
    tests: ['1 -1\n5\n', '1 0\n5\n', '2 0\n1 2\n', '5 -1\n1 2 3 4 5\n', `100000 99999\n${list(141, 100000).join(' ')}\n`, `100000 -1\n${list(142, 100000).join(' ')}\n`],
  },
  {
    slug: 'll-palindrome',
    title: 'Is the Linked List a Palindrome?',
    difficulty: 'Medium',
    topic: 'linked-list',
    statement: 'Print YES if the list reads the same from head to tail and from tail to head, otherwise NO.',
    inputFormat: 'Line 1: N. Line 2: N values.',
    outputFormat: 'YES or NO.',
    constraints: ['1 <= N <= 100000'],
    samples: [{ input: '5\n1 2 3 2 1\n', output: 'YES\n', explanation: 'Same both ways.' }, { input: '3\n1 2 3\n', output: 'NO\n', explanation: 'Reversed it is 3 2 1.' }],
    simple: `A palindrome reads the same forwards and backwards (like 1 2 3 2 1).

Linked list recipe, with no extra memory:
1. find the middle (slow/fast)
2. reverse the second half
3. compare the first half with the reversed second half, node by node

Easier idea if memory is not a worry: copy the values into an array and compare with its reverse.`,
    hints: ['Find the middle, reverse the second half.', 'Compare both halves from their starts.'],
    approach: 'Middle + reverse second half + compare. O(N) time, O(1) space.',
    time: 'O(N)',
    space: 'O(1)',
    python: `${PY}n = int(data[0])
a = data[1:1 + n]
print('YES' if a == a[::-1] else 'NO')
`,
    tests: ['1\n4\n', '2\n1 1\n', '2\n1 2\n', '5\n1 2 3 2 1\n', '4\n1 2 2 1\n', '3\n1 2 3\n', (() => { const h = list(151, 50000, 0, 9); return one([...h, ...[...h].reverse()]); })(), one(list(152, 100000, 0, 3))],
  },
  {
    slug: 'll-merge-sorted',
    title: 'Merge Two Sorted Linked Lists',
    difficulty: 'Medium',
    topic: 'linked-list',
    statement: 'Two linked lists are each sorted in non-decreasing order. Merge them into one sorted list and print it.',
    inputFormat: 'Line 1: N and M. Line 2: N values. Line 3: M values.',
    outputFormat: 'The merged list on one line.',
    constraints: ['1 <= N, M <= 100000'],
    samples: [{ input: '3 2\n1 4 7\n2 5\n', output: '1 2 4 5 7\n', explanation: 'Always take the smaller front value.' }],
    simple: `Think of two sorted queues at a counter. Always let the person with the smaller number go first.

Keep one pointer on each list. Compare the two front values, append the smaller one to the answer and move that pointer. When one list is empty, add everything left in the other.

This "merge" step is the heart of Merge Sort too.`,
    hints: ['Two pointers, one per list.', 'When one list runs out, copy the rest of the other.'],
    approach: 'Standard two-pointer merge. O(N + M).',
    time: 'O(N + M)',
    space: 'O(1) (relinking nodes)',
    python: `${PY}n, m = int(data[0]), int(data[1])
a = [int(v) for v in data[2:2 + n]]
b = [int(v) for v in data[2 + n:2 + n + m]]
print(*sorted(a + b))
`,
    tests: (() => {
      const make = (seed, n, m) => {
        const r = new Rng(seed);
        const a = r.ints(n, -1000, 1000).sort((x, y) => x - y);
        const b = r.ints(m, -1000, 1000).sort((x, y) => x - y);
        return `${n} ${m}\n${a.join(' ')}\n${b.join(' ')}\n`;
      };
      return ['1 1\n1\n1\n', '3 2\n1 4 7\n2 5\n', '2 3\n10 20\n1 2 3\n', make(161, 10, 12), make(162, 100000, 100000)];
    })(),
  },
  {
    slug: 'll-zigzag',
    title: 'Zig-Zag Linked List',
    difficulty: 'Medium',
    topic: 'linked-list',
    statement: 'Rearrange L1 -> L2 -> ... -> Ln into L1 -> Ln -> L2 -> Ln-1 -> ... (alternate between the front and the back). Print the new order.',
    inputFormat: 'Line 1: N. Line 2: N values.',
    outputFormat: 'The rearranged list on one line.',
    constraints: ['1 <= N <= 100000'],
    samples: [{ input: '5\n1 2 3 4 5\n', output: '1 5 2 4 3\n', explanation: 'Front, back, front, back...' }],
    simple: `Take one from the front, then one from the back, then front, back... until they meet.

With a real linked list you do it in three moves: (1) find the middle, (2) reverse the second half, (3) weave the two halves together one node at a time.

Here a two-pointer walk over the values (left from the start, right from the end) gives the same order.`,
    hints: ['Alternate: take a[left], then a[right], then move both inwards.', 'Careful when left == right: print that value once.'],
    approach: 'Middle, reverse second half, merge alternately. O(N).',
    time: 'O(N)',
    space: 'O(1)',
    python: `${PY}n = int(data[0])
a = data[1:1 + n]
i, j = 0, n - 1
out = []
while i <= j:
    out.append(a[i])
    if i != j:
        out.append(a[j])
    i += 1
    j -= 1
print(*out)
`,
    tests: [one([9]), one([1, 2]), one([1, 2, 3]), one([1, 2, 3, 4, 5]), one(list(171, 100000)), one(list(172, 99999))],
  },
];
