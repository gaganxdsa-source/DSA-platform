import { Rng, arrayInput, gridInput } from './helpers.js';

const PY = `import sys
data = sys.stdin.read().split()
`;

const grid = (seed, rows, cols, low = -50, high = 50) => {
  const r = new Rng(seed);
  return gridInput(Array.from({ length: rows }, () => r.ints(cols, low, high)));
};

/** 2D arrays and ArrayList / two-pointer problems. */
export const arrayChallenges = [
  {
    slug: 'a2-row-col-sums',
    title: 'Row and Column Sums',
    difficulty: 'Easy',
    topic: 'arrays-hashing',
    statement: 'Given an R x C matrix, print the sum of every row on the first line and the sum of every column on the second line (numbers separated by spaces).',
    inputFormat: 'First line: R and C. Then R lines with C integers each.',
    outputFormat: 'Line 1: R row sums. Line 2: C column sums.',
    constraints: ['1 <= R, C <= 500', '-1000 <= value <= 1000'],
    samples: [{ input: '2 3\n1 2 3\n4 5 6\n', output: '6 15\n5 7 9\n', explanation: 'Rows: 1+2+3=6, 4+5+6=15. Columns: 1+4=5, 2+5=7, 3+6=9.' }],
    simple: `A 2D array is a table. matrix[i][j] means "row i, column j".

To add a row, keep i fixed and run j across. To add a column, keep j fixed and run i down.

Two loops, one inside the other, visit every cell. That is the pattern for almost every 2D array question.`,
    hints: ['Outer loop over rows, inner loop over columns.', 'Keep two lists: rowSum[i] and colSum[j]. Add each cell to both.'],
    approach: 'Nested loops. rowSum[i] += a[i][j]; colSum[j] += a[i][j].',
    time: 'O(R x C)',
    space: 'O(R + C)',
    python: `${PY}r, c = int(data[0]), int(data[1])
a = [[int(data[2 + i * c + j]) for j in range(c)] for i in range(r)]
print(*[sum(row) for row in a])
print(*[sum(a[i][j] for i in range(r)) for j in range(c)])
`,
    tests: [grid(31, 1, 1), grid(32, 3, 3), grid(33, 1, 7), grid(34, 7, 1), grid(35, 20, 30), grid(36, 500, 500, -1000, 1000)],
  },
  {
    slug: 'a2-transpose',
    title: 'Transpose a Matrix',
    difficulty: 'Easy',
    topic: 'arrays-hashing',
    statement: 'Print the transpose of an R x C matrix (rows become columns). The output has C rows and R columns.',
    inputFormat: 'First line: R and C. Then R lines with C integers each.',
    outputFormat: 'C lines with R integers each, separated by spaces.',
    constraints: ['1 <= R, C <= 300'],
    samples: [{ input: '2 3\n1 2 3\n4 5 6\n', output: '1 4\n2 5\n3 6\n', explanation: 'Row 1 of the answer is column 1 of the input.' }],
    simple: `Transpose means flip the matrix over its diagonal: the cell at (i, j) moves to (j, i).

Easiest way: build a new matrix with C rows and R columns, and set new[j][i] = old[i][j].

Do not mix the sizes up: the new matrix has the OLD number of columns as its rows.`,
    hints: ['The new matrix is C x R.', 'new[j][i] = old[i][j].'],
    approach: 'Create C x R result, copy a[i][j] into result[j][i]. Print row by row.',
    time: 'O(R x C)',
    space: 'O(R x C)',
    python: `${PY}r, c = int(data[0]), int(data[1])
a = [[data[2 + i * c + j] for j in range(c)] for i in range(r)]
for j in range(c):
    print(*[a[i][j] for i in range(r)])
`,
    tests: [grid(41, 1, 1), grid(42, 2, 3), grid(43, 3, 2), grid(44, 4, 4), grid(45, 1, 9), grid(46, 300, 300)],
  },
  {
    slug: 'a2-spiral',
    title: 'Spiral Order',
    difficulty: 'Medium',
    topic: 'arrays-hashing',
    statement: 'Print all elements of an R x C matrix in spiral order: left to right along the top, down the right side, right to left along the bottom, up the left side, then repeat inside.',
    inputFormat: 'First line: R and C. Then R lines with C integers each.',
    outputFormat: 'One line with R x C integers separated by spaces.',
    constraints: ['1 <= R, C <= 300'],
    samples: [{ input: '3 3\n1 2 3\n4 5 6\n7 8 9\n', output: '1 2 3 6 9 8 7 4 5\n', explanation: 'Walk around the outside, then the centre.' }],
    simple: `Imagine peeling an orange: take the outer ring, then the next ring inside.

Keep four borders: top, bottom, left, right. In each round:
1. go left to right along the top row, then top++
2. go down the right column, then right--
3. go right to left along the bottom row (only if top <= bottom), then bottom--
4. go up the left column (only if left <= right), then left++

Stop when the borders cross. The two "only if" checks matter for single rows or columns.`,
    hints: ['Use four variables: top, bottom, left, right.', 'After each side shrink that border, and check borders still make sense before the 3rd and 4th side.'],
    approach: 'Peel the matrix layer by layer, shrinking four borders.',
    time: 'O(R x C)',
    space: 'O(1) extra',
    python: `${PY}r, c = int(data[0]), int(data[1])
a = [[data[2 + i * c + j] for j in range(c)] for i in range(r)]
top, bottom, left, right = 0, r - 1, 0, c - 1
out = []
while top <= bottom and left <= right:
    out.extend(a[top][left:right + 1])
    top += 1
    for i in range(top, bottom + 1):
        out.append(a[i][right])
    right -= 1
    if top <= bottom:
        out.extend(reversed(a[bottom][left:right + 1]))
        bottom -= 1
    if left <= right:
        for i in range(bottom, top - 1, -1):
            out.append(a[i][left])
        left += 1
print(*out)
`,
    tests: [grid(51, 1, 1), grid(52, 3, 3), grid(53, 1, 6), grid(54, 6, 1), grid(55, 4, 7), grid(56, 7, 4), grid(57, 300, 300)],
  },
  {
    slug: 'a2-diagonal-sum',
    title: 'Diagonal Sum',
    difficulty: 'Easy',
    topic: 'arrays-hashing',
    statement: 'Given an N x N matrix, print the sum of the primary diagonal and the secondary diagonal. If the centre cell lies on both, count it once.',
    inputFormat: 'First line: N. Then N lines with N integers each.',
    outputFormat: 'One integer.',
    constraints: ['1 <= N <= 500'],
    samples: [{ input: '3\n1 2 3\n4 5 6\n7 8 9\n', output: '25\n', explanation: '1+5+9 = 15 and 3+5+7 = 15. The centre 5 is counted once: 15 + 15 - 5 = 25.' }],
    simple: `In an N x N matrix, the main diagonal cells are (i, i). The other diagonal cells are (i, N - 1 - i).

Add both for every row i. When N is odd, the middle cell is in both diagonals, so subtract it once.

You do not need a nested loop: one loop over i is enough. That is O(N), much better than visiting all N x N cells.`,
    hints: ['One loop over i.', 'If N is odd, remove the middle cell a[N//2][N//2] once.'],
    approach: 'sum a[i][i] + a[i][n-1-i] for all i, subtract centre when n is odd.',
    time: 'O(N)',
    space: 'O(1)',
    python: `${PY}n = int(data[0])
a = [[int(data[1 + i * n + j]) for j in range(n)] for i in range(n)]
total = sum(a[i][i] + a[i][n - 1 - i] for i in range(n))
if n % 2 == 1:
    total -= a[n // 2][n // 2]
print(total)
`,
    tests: [(() => { const t = grid(61, 1, 1).replace('1 1\n', '1\n'); return t; })(), grid(62, 2, 2).replace('2 2\n', '2\n'), grid(63, 3, 3).replace('3 3\n', '3\n'), grid(64, 4, 4).replace('4 4\n', '4\n'), grid(65, 9, 9).replace('9 9\n', '9\n'), grid(66, 500, 500, -1000, 1000).replace('500 500\n', '500\n')],
  },
  {
    slug: 'a2-search-matrix',
    title: 'Search in a Sorted Matrix',
    difficulty: 'Medium',
    topic: 'arrays-hashing',
    statement: 'Every row of the R x C matrix is sorted left to right, and every column is sorted top to bottom (all values are distinct). Given a target, print its row and column (0-indexed) separated by a space, or "-1 -1" if it is not present.',
    inputFormat: 'First line: R, C and the target X. Then R lines with C integers.',
    outputFormat: 'Two integers, or -1 -1.',
    constraints: ['1 <= R, C <= 500'],
    samples: [{ input: '3 3 5\n1 4 7\n2 5 8\n3 6 9\n', output: '1 1\n', explanation: '5 is at row 1, column 1.' }],
    simple: `Checking every cell is O(R x C). We can do better because the matrix is sorted.

Start at the TOP-RIGHT corner. That cell is the biggest in its row and the smallest in its column.
- If it equals the target: found.
- If the target is smaller, nothing below it in this column can help, so move LEFT.
- If the target is bigger, nothing left of it in this row can help, so move DOWN.

Each move throws away a whole row or column. At most R + C moves.`,
    hints: ['Start at row 0, last column.', 'Smaller target -> go left. Bigger target -> go down.'],
    approach: 'Staircase search from the top-right corner. O(R + C).',
    time: 'O(R + C)',
    space: 'O(1)',
    python: `${PY}r, c, x = int(data[0]), int(data[1]), int(data[2])
a = [[int(data[3 + i * c + j]) for j in range(c)] for i in range(r)]
i, j = 0, c - 1
ans = (-1, -1)
while i < r and j >= 0:
    if a[i][j] == x:
        ans = (i, j)
        break
    if x < a[i][j]:
        j -= 1
    else:
        i += 1
print(*ans)
`,
    tests: (() => {
      const make = (rows, cols, pick) => {
        // distinct and increasing along every row and column
        const a = Array.from({ length: rows }, (_, i) => Array.from({ length: cols }, (_, j) => (i * cols + j) * 2 + 1));
        const flat = a.flat();
        const target = pick === 'missing' ? 0 : pick === 'last' ? flat[flat.length - 1] : flat[Math.floor(flat.length / 3)];
        return `${rows} ${cols} ${target}\n${a.map((row) => row.join(' ')).join('\n')}\n`;
      };
      return [make(1, 1, 'last'), make(3, 3, 'mid'), make(3, 4, 'missing'), make(5, 2, 'last'), make(50, 60, 'mid'), make(500, 500, 'last')];
    })(),
  },
  {
    slug: 'al-reverse',
    title: 'Print the List Backwards',
    difficulty: 'Easy',
    topic: 'arrays-hashing',
    statement: 'Given a list of N integers, print them in reverse order on one line.',
    inputFormat: 'First line: N. Second line: N integers.',
    outputFormat: 'N integers separated by spaces, in reverse.',
    constraints: ['1 <= N <= 50000'],
    samples: [{ input: '4\n1 2 3 4\n', output: '4 3 2 1\n', explanation: 'Read from the last element to the first.' }],
    simple: `Start at the last index (N - 1) and walk back to index 0.

In Java: for (int i = list.size() - 1; i >= 0; i--) print list.get(i).
In Python: just use a[::-1], or loop with range(n - 1, -1, -1).

An ArrayList is a list that grows by itself. get(i), set(i, x), add(x), remove(i) and size() are all you need for most questions.`,
    hints: ['The last index is N - 1.', 'Loop from N - 1 down to 0.'],
    approach: 'Iterate indices from n-1 down to 0 and print.',
    time: 'O(N)',
    space: 'O(1)',
    python: `${PY}n = int(data[0])\nprint(*data[1:1 + n][::-1])\n`,
    tests: ['1\n7\n', '2\n-1 5\n', arrayInput(new Rng(71).ints(10, -100, 100)), arrayInput(new Rng(72).ints(50000, -1000000000, 1000000000))],
  },
  {
    slug: 'al-second-largest',
    title: 'Second Largest Number',
    difficulty: 'Easy',
    topic: 'arrays-hashing',
    statement: 'Print the second largest DISTINCT value in the list. If there is no such value, print -1.',
    inputFormat: 'First line: N. Second line: N integers.',
    outputFormat: 'One integer.',
    constraints: ['1 <= N <= 100000'],
    samples: [{ input: '5\n3 9 9 4 1\n', output: '4\n', explanation: 'The largest is 9. The next different value is 4.' }, { input: '3\n5 5 5\n', output: '-1\n', explanation: 'Every value is the same.' }],
    simple: `Keep two boxes while scanning: "biggest so far" and "second biggest so far".

For each number x:
- if x is bigger than biggest: second = biggest, biggest = x
- else if x is different from biggest and bigger than second: second = x

"Distinct" is the catch: a second 9 must NOT become the second largest.`,
    hints: ['Track the best and the second best while scanning once.', 'Ignore values equal to the current best.'],
    approach: 'One pass with two variables. O(N).',
    time: 'O(N)',
    space: 'O(1)',
    python: `${PY}n = int(data[0])
values = sorted(set(int(v) for v in data[1:1 + n]))
print(values[-2] if len(values) >= 2 else -1)
`,
    tests: ['1\n4\n', '3\n5 5 5\n', '2\n1 2\n', '5\n3 9 9 4 1\n', arrayInput(new Rng(73).ints(20, -5, 5)), arrayInput(new Rng(74).ints(100000, -1000000000, 1000000000))],
  },
  {
    slug: 'al-pair-sum',
    title: 'Pair Sum in a Sorted List',
    difficulty: 'Easy',
    topic: 'two-pointers-window',
    statement: 'A sorted list of DISTINCT integers and a target K are given. Print YES if two different numbers in the list add up to K, otherwise print NO.',
    inputFormat: 'First line: N and K. Second line: N sorted distinct integers.',
    outputFormat: 'YES or NO.',
    constraints: ['2 <= N <= 200000'],
    samples: [{ input: '5 9\n1 3 4 6 8\n', output: 'YES\n', explanation: '1 + 8 = 9 (and 3 + 6 = 9).' }],
    simple: `Put one finger (pointer) at the smallest number and another at the largest.

- sum too big? Move the right finger left (smaller number).
- sum too small? Move the left finger right (bigger number).
- sum equal to K? Done.

The list is sorted, so every move safely removes a number that can never be part of the answer. One pass, O(N), no extra memory.`,
    hints: ['Use i = 0 and j = n - 1.', 'Decide which pointer to move by comparing the sum with K.'],
    approach: 'Two pointers from both ends. O(N).',
    time: 'O(N)',
    space: 'O(1)',
    python: `${PY}n, k = int(data[0]), int(data[1])
a = [int(v) for v in data[2:2 + n]]
i, j = 0, n - 1
found = False
while i < j:
    s = a[i] + a[j]
    if s == k:
        found = True
        break
    if s < k:
        i += 1
    else:
        j -= 1
print('YES' if found else 'NO')
`,
    tests: (() => {
      const make = (seed, n, hit) => {
        const r = new Rng(seed);
        const set = new Set();
        while (set.size < n) set.add(r.int(-1000000, 1000000));
        const a = [...set].sort((x, y) => x - y);
        const k = hit ? a[Math.floor(n / 4)] + a[Math.floor(n / 2)] : 2000001;
        return `${n} ${k}\n${a.join(' ')}\n`;
      };
      return ['2 3\n1 2\n', '2 10\n1 2\n', make(81, 10, true), make(82, 10, false), make(83, 200000, true), make(84, 200000, false)];
    })(),
  },
  {
    slug: 'al-pair-sum-rotated',
    title: 'Pair Sum in a Rotated Sorted List',
    difficulty: 'Medium',
    topic: 'two-pointers-window',
    statement: 'A list of distinct integers was sorted ascending and then rotated (for example 6 8 1 3 4). Print YES if two different elements add up to K, otherwise NO.',
    inputFormat: 'First line: N and K. Second line: the rotated list.',
    outputFormat: 'YES or NO.',
    constraints: ['2 <= N <= 200000'],
    samples: [{ input: '5 9\n6 8 1 3 4\n', output: 'YES\n', explanation: '6 + 3 = 9.' }],
    simple: `The idea is the same as the sorted pair sum, but the list "wraps around".

1. Find the pivot: the place where the biggest number is followed by the smallest one.
2. Put the left pointer on the smallest number and the right pointer on the biggest.
3. Move the pointers circularly: moving "right" means index = (index + 1) % n and moving "left" means index = (index - 1 + n) % n.
4. Stop after n - 1 moves in total, or when the pointers meet.

Still O(N) with no extra memory.`,
    hints: ['The pivot is the index i where a[i] > a[i + 1].', 'Use modulo n to move the pointers around the circle.'],
    approach: 'Find the smallest index, then run two pointers circularly. O(N).',
    time: 'O(N)',
    space: 'O(1)',
    python: `${PY}n, k = int(data[0]), int(data[1])
a = [int(v) for v in data[2:2 + n]]
pivot = a.index(max(a))
left = (pivot + 1) % n
right = pivot
found = False
while left != right:
    s = a[left] + a[right]
    if s == k:
        found = True
        break
    if s < k:
        left = (left + 1) % n
    else:
        right = (right - 1 + n) % n
print('YES' if found else 'NO')
`,
    tests: (() => {
      const make = (seed, n, shift, hit) => {
        const r = new Rng(seed);
        const set = new Set();
        while (set.size < n) set.add(r.int(-1000000, 1000000));
        const sorted = [...set].sort((x, y) => x - y);
        const rotated = [...sorted.slice(shift), ...sorted.slice(0, shift)];
        const k = hit ? sorted[1] + sorted[n - 2] : 3000001;
        return `${n} ${k}\n${rotated.join(' ')}\n`;
      };
      return ['5 9\n6 8 1 3 4\n', '2 3\n2 1\n', '3 100\n1 2 3\n', make(91, 10, 4, true), make(92, 10, 7, false), make(93, 200000, 77777, true), make(94, 200000, 1, false)];
    })(),
  },
];
