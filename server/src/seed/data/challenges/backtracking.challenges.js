import { Rng } from './helpers.js';

const SUDOKU_A = ['530070000', '600195000', '098000060', '800060003', '400803001', '700020006', '060000280', '000419005', '000080079'];
const SUDOKU_B = ['003020600', '900305001', '001806400', '008102900', '700000008', '006708200', '002609500', '800203009', '005010300'];
const SUDOKU_C = ['534678912', '672195348', '198342567', '859761423', '426853791', '713924856', '961537280', '287419605', '345286170'];
const sudokuInput = (rows) => `${rows.join('\n')}\n`;

export const backtrackingChallenges = [
  {
    slug: 'b-binary-strings',
    title: 'All Binary Strings',
    difficulty: 'Easy',
    topic: 'backtracking',
    statement: 'Given N, print every binary string of length N in increasing order, one per line.',
    inputFormat: 'A single integer N.',
    outputFormat: '2^N lines, each a string of N characters made of 0 and 1, in increasing order.',
    constraints: ['1 <= N <= 10'],
    samples: [{ input: '2\n', output: '00\n01\n10\n11\n' }],
    simple: `This is the gentlest backtracking problem. Build the string one character at a time. At each position you have exactly two choices: 0 or 1.

- Choose 0, go deeper. When that whole branch is finished, come back.
- Choose 1, go deeper.
- When the string has N characters, print it.

Draw a tree: the root is the empty string, each node has two children, the leaves are the answers. "Backtracking" just means walking this tree and stepping back up after each branch.`,
    hints: ['Keep a list (or string) of what you have chosen so far.', 'Try 0 before 1 so the output is already sorted.'],
    approach: 'build(path): if len(path) == n print it; else for c in "01": append c, build, remove c.',
    time: 'O(n * 2^n)',
    space: 'O(n)',
    python: `import sys

n = int(sys.stdin.read().split()[0])
out = []

def build(path):
    if len(path) == n:
        out.append("".join(path))
        return
    for c in "01":
        path.append(c)
        build(path)
        path.pop()

build([])
print("\\n".join(out))
`,
    tests: ['1\n', '2\n', '3\n', '4\n', '7\n', '10\n'],
  },
  {
    slug: 'b-subsets',
    title: 'All Subsets',
    difficulty: 'Medium',
    topic: 'backtracking',
    statement:
      'Given N distinct integers, print all subsets. Print each subset on its own line with elements separated by a single space; print the empty subset as EMPTY. Follow this exact order: a subset is printed as soon as it is built, then grown by adding later elements one at a time (see sample).',
    inputFormat: 'First line: N.\nSecond line: N distinct integers.',
    outputFormat: '2^N lines, one subset per line, in the order shown in the sample.',
    constraints: ['1 <= N <= 10', 'All numbers are distinct'],
    samples: [
      {
        input: '3\n1 2 3\n',
        output: 'EMPTY\n1\n1 2\n1 2 3\n1 3\n2\n2 3\n3\n',
        explanation: 'EMPTY, then everything that starts with 1, then everything that starts with 2, then 3.',
      },
    ],
    simple: `A subset means: for each number you either take it or skip it. With 3 numbers that is 2 x 2 x 2 = 8 subsets.

The backtracking recipe has three words: choose, explore, un-choose.

- Print what you have so far (that is one subset).
- For each remaining number: add it (choose), recurse with only the numbers after it (explore), then remove it again (un-choose).

Un-choose is the part beginners forget. Without it the old number stays in your list for the next branch.

Use a "start" index so you never pick an earlier number again. That avoids duplicates like {1,2} and {2,1}.`,
    hints: ['Print the current path at the start of every call.', 'Loop j from start to n-1, add a[j], call go(j + 1), then remove it.'],
    approach: 'go(start): record path; for j in start..n-1: path.append(a[j]); go(j + 1); path.pop().',
    time: 'O(n * 2^n)',
    space: 'O(n)',
    python: `import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:1 + n]))
out = []

def go(start, path):
    out.append(" ".join(map(str, path)) or "EMPTY")
    for j in range(start, n):
        path.append(a[j])
        go(j + 1, path)
        path.pop()

go(0, [])
print("\\n".join(out))
`,
    tests: ['1\n5\n', '2\n4 -7\n', '3\n3 1 2\n', '4\n10 20 30 40\n', '6\n5 -2 8 1 9 -4\n', '10\n1 2 3 4 5 6 7 8 9 10\n'],
  },
  {
    slug: 'b-subset-sum-count',
    title: 'Count Subsets With Given Sum',
    difficulty: 'Medium',
    topic: 'backtracking',
    statement: 'Given N positive integers and a target K, count how many subsets (chosen by position) add up to exactly K.',
    inputFormat: 'First line: N and K.\nSecond line: N positive integers.',
    outputFormat: 'A single integer: the number of subsets whose sum is K.',
    constraints: ['1 <= N <= 20', '1 <= A[i] <= 100', '1 <= K <= 2000'],
    samples: [{ input: '4 7\n2 3 4 5\n', output: '2\n', explanation: '{2, 5} and {3, 4} both add up to 7.' }],
    simple: `Same "take it or skip it" idea as subsets, but now we only COUNT the ones with the right sum.

At each number you have two branches:
- Take it: target becomes K - number.
- Skip it: target stays K.

- Base case: if you have used all numbers, it counts as 1 if the remaining target is exactly 0, otherwise 0.
- Answer = count from "take" + count from "skip".

Speed-up (pruning): if the remaining target goes below 0, stop early. All numbers are positive so it can never recover. That is the "back" in backtracking: abandon a branch as soon as it cannot work.`,
    hints: ['Two branches per element: take or skip.', 'When index == n, return 1 if remaining == 0.', 'Return 0 early if remaining < 0.'],
    approach: 'count(i, remaining): if remaining < 0 return 0; if i == n return remaining == 0; return count(i+1, remaining - a[i]) + count(i+1, remaining).',
    time: 'O(2^n)',
    space: 'O(n)',
    python: `import sys
sys.setrecursionlimit(10000)

data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
a = list(map(int, data[2:2 + n]))

def count(i, remaining):
    if remaining < 0:
        return 0
    if i == n:
        return 1 if remaining == 0 else 0
    return count(i + 1, remaining - a[i]) + count(i + 1, remaining)

print(count(0, k))
`,
    tests: ['1 5\n5\n', '1 4\n5\n', '3 6\n1 2 3\n', '5 10\n1 2 3 4 5\n', '6 12\n3 3 3 3 3 3\n', `20 50\n${new Rng(5).ints(20, 1, 15).join(' ')}\n`, `18 100\n${new Rng(6).ints(18, 1, 30).join(' ')}\n`],
  },
  {
    slug: 'b-permutations',
    title: 'All Permutations',
    difficulty: 'Medium',
    topic: 'backtracking',
    statement:
      'Given N distinct integers, print all N! permutations, one per line with elements separated by a space. Build each permutation by repeatedly choosing the leftmost unused element (by position) first, which gives the order shown in the sample.',
    inputFormat: 'First line: N.\nSecond line: N distinct integers.',
    outputFormat: 'N! lines, each a permutation.',
    constraints: ['1 <= N <= 6'],
    samples: [{ input: '3\n1 2 3\n', output: '1 2 3\n1 3 2\n2 1 3\n2 3 1\n3 1 2\n3 2 1\n' }],
    simple: `A permutation is an arrangement. For 3 numbers, think of filling 3 empty seats.

- Seat 1: pick any of the 3 numbers.
- Seat 2: pick any of the 2 numbers that are still unused.
- Seat 3: only 1 left.

That is 3 x 2 x 1 = 6 arrangements.

Backtracking recipe: keep a "used" flag for each number. At every seat loop over the numbers, skip used ones, mark one as used (choose), fill the next seat (explore), then un-mark it (un-choose).

When all seats are filled, print the arrangement.`,
    hints: ['Keep a used[] array.', 'When the path has N elements, print it.', 'Remember to set used[i] back to false after the recursive call.'],
    approach: 'go(path): if len(path) == n: record. for i in 0..n-1: if not used[i]: used[i] = True; path.append(a[i]); go(path); path.pop(); used[i] = False.',
    time: 'O(n * n!)',
    space: 'O(n)',
    python: `import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:1 + n]))
used = [False] * n
out = []

def go(path):
    if len(path) == n:
        out.append(" ".join(map(str, path)))
        return
    for i in range(n):
        if not used[i]:
            used[i] = True
            path.append(a[i])
            go(path)
            path.pop()
            used[i] = False

go([])
print("\\n".join(out))
`,
    tests: ['1\n7\n', '2\n9 4\n', '3\n3 1 2\n', '4\n1 2 3 4\n', '5\n5 -1 3 8 2\n', '6\n6 5 4 3 2 1\n'],
  },
  {
    slug: 'b-parentheses',
    title: 'Generate Parentheses',
    difficulty: 'Medium',
    topic: 'backtracking',
    statement: 'Given N, print all strings of N pairs of balanced parentheses, one per line. Always try "(" before ")" so the output is in the order of the sample.',
    inputFormat: 'A single integer N.',
    outputFormat: 'All valid strings of length 2N, one per line.',
    constraints: ['1 <= N <= 8'],
    samples: [{ input: '3\n', output: '((()))\n(()())\n(())()\n()(())\n()()()\n' }],
    simple: `At every position you may write "(" or ")", but not always:

- You can add "(" while you still have some left (fewer than N used).
- You can add ")" only if there are more "(" than ")" so far. Otherwise the string would be broken.

Those two small rules are the "check" in try-check-undo. They cut away every invalid string early, so you never generate junk.

- Base case: the string has 2N characters, so print it.`,
    hints: ['Track how many "(" and ")" you have used.', 'Add ")" only if close < open.'],
    approach: 'go(path, open, close): if len(path) == 2n record; if open < n add "(" ; if close < open add ")".',
    time: 'O(4^n / sqrt(n))',
    space: 'O(n)',
    python: `import sys

n = int(sys.stdin.read().split()[0])
out = []

def go(path, opened, closed):
    if len(path) == 2 * n:
        out.append("".join(path))
        return
    if opened < n:
        path.append("(")
        go(path, opened + 1, closed)
        path.pop()
    if closed < opened:
        path.append(")")
        go(path, opened, closed + 1)
        path.pop()

go([], 0, 0)
print("\\n".join(out))
`,
    tests: ['1\n', '2\n', '4\n', '5\n', '6\n', '8\n'],
  },
  {
    slug: 'b-nqueens-count',
    title: 'N-Queens: Count Ways',
    difficulty: 'Hard',
    topic: 'backtracking',
    statement: 'Place N queens on an N x N chessboard so that no two queens attack each other (same row, column or diagonal). Print how many different arrangements exist.',
    inputFormat: 'A single integer N.',
    outputFormat: 'A single integer: the number of valid arrangements.',
    constraints: ['1 <= N <= 10'],
    samples: [{ input: '4\n', output: '2\n', explanation: 'A 4 x 4 board has exactly 2 safe arrangements.' }],
    simple: `Put one queen in each row, going top to bottom. For the current row, try every column:

- Is this square safe? (no queen above in the same column, and none on either diagonal above)
- If yes: place the queen (choose), move to the next row (explore), then remove it (un-choose).
- If no square in a row is safe: go back to the previous row and move that queen. That is backtracking.

- Base case: you filled all N rows, so count 1 arrangement.

Fast safety check: keep three sets. Used columns, used "/" diagonals (row + col is constant) and used "\\" diagonals (row - col is constant).`,
    hints: ['One queen per row, so only loop over columns.', 'A square (r, c) is attacked if column c, r + c or r - c is already taken.'],
    approach: 'place(row): if row == n: count++. For col in 0..n-1: if col, row+col, row-col are free: mark, place(row+1), unmark.',
    time: 'O(n!)',
    space: 'O(n)',
    python: `import sys

n = int(sys.stdin.read().split()[0])
cols, d1, d2 = set(), set(), set()

def place(row):
    if row == n:
        return 1
    total = 0
    for col in range(n):
        if col in cols or row + col in d1 or row - col in d2:
            continue
        cols.add(col); d1.add(row + col); d2.add(row - col)
        total += place(row + 1)
        cols.remove(col); d1.remove(row + col); d2.remove(row - col)
    return total

print(place(0))
`,
    tests: ['1\n', '2\n', '3\n', '5\n', '6\n', '8\n', '9\n', '10\n'],
  },
  {
    slug: 'b-nqueens-board',
    title: 'N-Queens: Print One Solution',
    difficulty: 'Hard',
    topic: 'backtracking',
    statement:
      'Place N queens on an N x N board so none attack each other. Print the FIRST solution found when you fill rows from top to bottom and try columns from left to right. Print Q for a queen and . for an empty square. If no solution exists print No solution.',
    inputFormat: 'A single integer N.',
    outputFormat: 'N lines of N characters (Q or .), or the text No solution.',
    constraints: ['1 <= N <= 10'],
    samples: [
      { input: '4\n', output: '.Q..\n...Q\nQ...\n..Q.\n' },
      { input: '3\n', output: 'No solution\n' },
    ],
    simple: `Same idea as counting the ways, with one change: the moment you reach the last row successfully, you STOP and keep that board.

To stop early, make your recursive function return True/False:
- Return True when all rows are placed.
- When a recursive call returns True, immediately return True too (do not un-choose, the board is final).
- When no column works for a row, return False so the caller moves its own queen.

It is a "find any one answer" pattern, which is used in Sudoku too.`,
    hints: ['Return a boolean from the recursive function.', 'Stop as soon as one call returns True.', 'Store the column of the queen for each row.'],
    approach: 'place(row) returns True if rows row..n-1 can be filled. Try each safe column; if place(row + 1) is True keep it and return True; otherwise undo.',
    time: 'O(n!)',
    space: 'O(n)',
    python: `import sys

n = int(sys.stdin.read().split()[0])
queen_col = [-1] * n

def safe(row, col):
    for r in range(row):
        c = queen_col[r]
        if c == col or abs(c - col) == row - r:
            return False
    return True

def place(row):
    if row == n:
        return True
    for col in range(n):
        if safe(row, col):
            queen_col[row] = col
            if place(row + 1):
                return True
            queen_col[row] = -1
    return False

if place(0):
    print("\\n".join("".join("Q" if queen_col[r] == c else "." for c in range(n)) for r in range(n)))
else:
    print("No solution")
`,
    tests: ['1\n', '2\n', '3\n', '4\n', '5\n', '6\n', '8\n', '10\n'],
  },
  {
    slug: 'b-rat-maze',
    title: 'Count Paths in a Maze',
    difficulty: 'Medium',
    topic: 'backtracking',
    statement:
      'You are given a grid where 0 is an open cell and 1 is a wall. Starting at the top-left cell, count the number of different paths to the bottom-right cell. You can move up, down, left or right, and you cannot visit the same cell twice within one path.',
    inputFormat: 'First line: R and C (rows and columns).\nNext R lines: C integers each (0 or 1).',
    outputFormat: 'A single integer: the number of distinct paths (0 if the start or end is a wall).',
    constraints: ['1 <= R, C <= 5'],
    samples: [{ input: '3 3\n0 0 0\n0 1 0\n0 0 0\n', output: '2\n', explanation: 'Go around the wall either clockwise or anti-clockwise.' }],
    simple: `You are a rat in a maze. At each cell you can try 4 directions. Mark the cell as "visited", walk on, and when you come back UNMARK it so other paths may use it.

- Base case: you reached the bottom-right cell, so that is 1 path.
- Skip a direction if it is outside the grid, a wall, or already visited on this path.
- After exploring a direction, un-visit the cell (the backtrack step).

If you forget to un-visit, you will count too few paths because cells stay blocked forever.`,
    hints: ['Use a visited grid and four direction moves.', 'Mark visited before recursing and un-mark afterwards.'],
    approach: 'dfs(r, c): if (r, c) is the target return 1. Mark visited, sum dfs over the 4 neighbours that are open and unvisited, then unmark.',
    time: 'Exponential, fine for 5 x 5',
    space: 'O(R * C)',
    python: `import sys

data = sys.stdin.read().split()
R, C = int(data[0]), int(data[1])
grid = [[int(data[2 + r * C + c]) for c in range(C)] for r in range(R)]
seen = [[False] * C for _ in range(R)]

def dfs(r, c):
    if r == R - 1 and c == C - 1:
        return 1
    seen[r][c] = True
    total = 0
    for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        nr, nc = r + dr, c + dc
        if 0 <= nr < R and 0 <= nc < C and grid[nr][nc] == 0 and not seen[nr][nc]:
            total += dfs(nr, nc)
    seen[r][c] = False
    return total

print(0 if grid[0][0] == 1 or grid[R - 1][C - 1] == 1 else dfs(0, 0))
`,
    tests: [
      '1 1\n0\n',
      '1 1\n1\n',
      '2 2\n0 0\n0 0\n',
      '2 2\n0 1\n1 0\n',
      '3 3\n0 0 0\n0 0 0\n0 0 0\n',
      '4 4\n0 0 0 0\n0 1 0 0\n0 0 0 1\n1 0 0 0\n',
      '5 5\n0 0 0 0 0\n0 1 1 1 0\n0 0 0 0 0\n1 1 0 1 0\n0 0 0 0 0\n',
      '5 5\n0 0 0 0 0\n0 0 0 0 0\n0 0 0 0 0\n0 0 0 0 0\n0 0 0 0 0\n',
    ],
  },
  {
    slug: 'b-sudoku',
    title: 'Sudoku Solver',
    difficulty: 'Hard',
    topic: 'backtracking',
    statement:
      'Solve a 9 x 9 Sudoku. Each row, each column and each of the nine 3 x 3 boxes must contain the digits 1 to 9 exactly once. Empty cells are given as 0. The puzzle has exactly one solution.',
    inputFormat: '9 lines, each with 9 characters (digits 0 to 9, 0 means empty).',
    outputFormat: '9 lines with the completed grid.',
    constraints: ['The puzzle has a unique solution.'],
    samples: [
      {
        input: sudokuInput(SUDOKU_A),
        output: '534678912\n672195348\n198342567\n859761423\n426853791\n713924856\n961537284\n287419635\n345286179\n',
      },
    ],
    simple: `Sudoku solving is "try a number, check, undo" on a grid.

- Find the next empty cell (scan left to right, top to bottom).
- Try digits 1 to 9. A digit is allowed only if it is not already in that row, column or 3 x 3 box.
- Put the digit in (choose) and solve the rest (explore).
- If the rest fails, erase the digit (un-choose) and try the next digit.
- If no digit fits, return False. The caller will change ITS digit. This chain of "undo and try again" is backtracking.

- Base case: no empty cell is left, so the puzzle is solved. Return True.

Like N-Queens (one solution), the function returns True/False so you can stop at the first full solution.`,
    hints: ['Write a helper ok(r, c, digit) that checks row, column and box.', 'The box start is (r // 3 * 3, c // 3 * 3).', 'Return True as soon as no empty cell remains.'],
    approach: 'solve(): find an empty cell; for d in 1..9: if ok -> set, if solve() return True, reset to 0. If none works return False.',
    time: 'Exponential in the worst case, very fast in practice',
    space: 'O(1) extra',
    python: `import sys

grid = [[int(ch) for ch in line] for line in sys.stdin.read().split()[:9]]

def ok(r, c, d):
    if any(grid[r][j] == d for j in range(9)) or any(grid[i][c] == d for i in range(9)):
        return False
    br, bc = r // 3 * 3, c // 3 * 3
    return all(grid[i][j] != d for i in range(br, br + 3) for j in range(bc, bc + 3))

def solve():
    for r in range(9):
        for c in range(9):
            if grid[r][c] == 0:
                for d in range(1, 10):
                    if ok(r, c, d):
                        grid[r][c] = d
                        if solve():
                            return True
                        grid[r][c] = 0
                return False
    return True

solve()
print("\\n".join("".join(map(str, row)) for row in grid))
`,
    tests: [sudokuInput(SUDOKU_B), sudokuInput(SUDOKU_C), sudokuInput(SUDOKU_A)],
  },
];
