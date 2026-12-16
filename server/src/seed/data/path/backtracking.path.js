/** Backtracking track: choose, explore, un-choose. */
export const backtrackingSteps = [
  {
    slug: 'bt-idea',
    track: 'backtracking',
    order: 1,
    level: 'Basic',
    title: 'The idea: try, check, undo',
    goal: 'Understand backtracking as "explore every choice, and step back when a choice is wrong".',
    blocks: [
      {
        type: 'analogy',
        title: 'Think of it like this',
        text: `You are in a maze with many forks. At each fork you pick a path. If you hit a dead end, you walk back to the last fork and take a different path.

Backtracking is exactly that, done with recursion: each call makes a choice, and when the choice fails (or finishes) you UNDO it and try the next one.`,
      },
      {
        type: 'recipe',
        title: 'The 3-word recipe',
        text: `- Choose: pick one option (add it to your path).
- Explore: call the function for the next decision.
- Un-choose: remove the option so the next loop iteration starts clean.

Plus two checks:
- Base case: you made all decisions, so record or count the answer.
- Pruning: if the current path can never work, stop early and go back.`,
      },
      {
        type: 'code',
        title: 'The universal template',
        lang: 'python',
        code: `def solve(path):
    if is_complete(path):          # base case
        record(path)
        return
    for option in options(path):
        if not allowed(option):    # pruning
            continue
        path.append(option)        # choose
        solve(path)                # explore
        path.pop()                 # un-choose`,
      },
      {
        type: 'code',
        title: 'Same template in Java',
        lang: 'java',
        code: `void solve(List<Integer> path) {
    if (isComplete(path)) { record(path); return; }
    for (int option : options(path)) {
        if (!allowed(option)) continue;
        path.add(option);                 // choose
        solve(path);                      // explore
        path.remove(path.size() - 1);     // un-choose
    }
}`,
      },
      {
        type: 'tip',
        title: 'Types of backtracking problems',
        text: 'Count how many solutions (N-Queens count), print all solutions (permutations), or find any ONE solution (Sudoku). Only the base case and the return value change. The template stays the same.',
      },
    ],
    mistakes: ['Forgetting the un-choose line. The old option stays and corrupts every other branch.', 'Appending the same list object to the answers instead of a copy (in Java use new ArrayList<>(path)).'],
    watch: [['Types of Backtracking', 'Learn the three kinds: count, print all, find one.']],
    challenges: ['b-binary-strings'],
  },
  {
    slug: 'bt-subsets',
    track: 'backtracking',
    order: 2,
    level: 'Basic',
    title: 'Subsets: take it or skip it',
    goal: 'Generate all subsets and count subsets with a target sum.',
    blocks: [
      {
        type: 'idea',
        title: 'Two ways to see it',
        text: `Way 1: for every number, either take it or skip it. That gives 2^n subsets, shown as a binary tree.

Way 2 (loop style): record the current subset, then for each later number j add it, recurse from j + 1, and remove it.

Both are valid. The loop style produces each subset exactly once and needs no extra base case.`,
      },
      {
        type: 'code',
        title: 'Loop style',
        lang: 'python',
        code: `def go(start, path):
    print(path)                       # every path is a subset
    for j in range(start, len(a)):
        path.append(a[j])             # choose
        go(j + 1, path)               # explore (only LATER numbers)
        path.pop()                    # un-choose

go(0, [])`,
      },
      {
        type: 'code',
        title: 'Take / skip style (counting)',
        lang: 'python',
        code: `def count(i, remaining):
    if remaining < 0:                 # pruning (positive numbers)
        return 0
    if i == len(a):
        return 1 if remaining == 0 else 0
    take = count(i + 1, remaining - a[i])
    skip = count(i + 1, remaining)
    return take + skip`,
      },
      {
        type: 'trace',
        title: 'Subsets of [1, 2] in order',
        text: `go(0, [])        prints []
  add 1 -> go(1, [1])      prints [1]
    add 2 -> go(2, [1,2])  prints [1,2]
    (undo 2)
  (undo 1)
  add 2 -> go(2, [2])      prints [2]
  (undo 2)`,
      },
    ],
    mistakes: ['Recursing with j instead of j + 1, which reuses the same number again.', 'Printing the list after the loop instead of at the start of each call.'],
    watch: [
      ['Backtracking on Arrays', 'How the tree looks on an array.'],
      ['Find Subsets', 'The idea.'],
      ['Find Subsets Code', 'Type the code while watching.'],
    ],
    challenges: ['b-subsets', 'b-subset-sum-count'],
  },
  {
    slug: 'bt-permutations',
    track: 'backtracking',
    order: 3,
    level: 'Intermediate',
    title: 'Permutations and valid brackets',
    goal: 'Arrange items in every possible order, and build strings under rules (generate parentheses).',
    blocks: [
      {
        type: 'idea',
        title: 'Permutations',
        text: `Fill the seats one by one. At each seat try every item that is not used yet. Keep a used[] array: mark it (choose), recurse (explore), unmark it (un-choose).

n items give n x (n-1) x ... x 1 = n! arrangements. For n = 6 that is 720, for n = 10 it is 3.6 million, which is why n is small in these problems.`,
      },
      {
        type: 'code',
        title: 'Permutations',
        lang: 'python',
        code: `def go(path):
    if len(path) == n:
        print(path)
        return
    for i in range(n):
        if used[i]:
            continue
        used[i] = True
        path.append(a[i])
        go(path)
        path.pop()
        used[i] = False`,
      },
      {
        type: 'idea',
        title: 'Rules while building: valid parentheses',
        text: `You do not have to try everything. Add rules so wrong strings are never built (pruning):
- Add "(" only if you have used fewer than N.
- Add ")" only if the number of ")" is less than the number of "(".

Pruning is what separates a good backtracking solution from a slow one.`,
      },
    ],
    mistakes: ['Forgetting to reset used[i] = false.', 'Allowing ")" when there is no matching "(" yet.'],
    watch: [
      ['Find Permutations', 'Understand the tree of choices.'],
      ['Find Permutations Code', 'Code it.'],
    ],
    challenges: ['b-permutations', 'b-parentheses'],
  },
  {
    slug: 'bt-nqueens',
    track: 'backtracking',
    order: 4,
    level: 'Intermediate',
    title: 'N-Queens',
    goal: 'Place queens row by row, check safety quickly, and stop at the first solution when needed.',
    blocks: [
      {
        type: 'idea',
        title: 'One queen per row',
        text: `Two queens in the same row attack each other, so every row has exactly one queen. That means you only decide the COLUMN for each row. Go row by row from the top.

A square (row, col) is unsafe if there is a queen already in:
- the same column,
- the same "/" diagonal (row + col is equal),
- the same "\\" diagonal (row - col is equal).`,
      },
      {
        type: 'code',
        title: 'Count the solutions',
        lang: 'python',
        code: `def place(row):
    if row == n:
        return 1
    total = 0
    for col in range(n):
        if col in cols or row + col in d1 or row - col in d2:
            continue
        cols.add(col); d1.add(row + col); d2.add(row - col)   # choose
        total += place(row + 1)                               # explore
        cols.remove(col); d1.remove(row + col); d2.remove(row - col)  # un-choose
    return total`,
      },
      {
        type: 'recipe',
        title: 'Find ONE solution: return True / False',
        text: `Change the function to return True when it succeeds. Once a recursive call returns True, return True immediately without un-choosing. The board stays filled with the answer.

N-Queens (one), Sudoku and "word search" all use this exact pattern.`,
      },
    ],
    mistakes: ['Checking diagonals with the wrong formula. Use row + col and row - col.', 'Un-choosing after a success, which erases the solution you found.'],
    watch: [
      ['N Queens - all ways', 'The idea and the safety check.'],
      ['N Queens - Time Complexity', 'Why it is about n!.'],
      ['N Queens - count ways', 'Counting version.'],
      ['N Queens - print one solution', 'The return-True pattern.'],
    ],
    challenges: ['b-nqueens-count', 'b-nqueens-board'],
  },
  {
    slug: 'bt-grid',
    track: 'backtracking',
    order: 5,
    level: 'Intermediate',
    title: 'Walking a grid (maze paths)',
    goal: 'Mark a cell as visited, explore the 4 directions, then un-mark it.',
    blocks: [
      {
        type: 'idea',
        title: 'Why un-visit?',
        text: `On one path a cell must not be used twice. But another path may use that same cell later. So you mark it visited on the way in and UN-mark it on the way out. That un-mark is the backtracking.

If you never un-mark, you count far fewer paths than the truth.`,
      },
      {
        type: 'code',
        title: 'Template',
        lang: 'python',
        code: `def dfs(r, c):
    if (r, c) == target:
        return 1
    seen[r][c] = True                         # choose
    total = 0
    for dr, dc in ((1,0), (-1,0), (0,1), (0,-1)):
        nr, nc = r + dr, c + dc
        if inside(nr, nc) and open_cell(nr, nc) and not seen[nr][nc]:
            total += dfs(nr, nc)              # explore
    seen[r][c] = False                        # un-choose
    return total`,
      },
      {
        type: 'tip',
        title: 'Which technique do I use?',
        text: 'If the question asks to COUNT paths that can only go right or down, use DP (it is much faster). If paths can go in all 4 directions and may not revisit cells, use backtracking.',
      },
    ],
    mistakes: ['Not checking the borders before reading grid[nr][nc].', 'Forgetting that start or end might itself be a wall.'],
    watch: [['Backtracking Questions', 'Open the PDF and try the maze questions.']],
    challenges: ['b-rat-maze'],
  },
  {
    slug: 'bt-sudoku',
    track: 'backtracking',
    order: 6,
    level: 'Advanced',
    title: 'Sudoku',
    goal: 'Put the whole template together: find an empty cell, try digits, recurse, undo, return True or False.',
    blocks: [
      {
        type: 'recipe',
        title: 'The plan',
        text: `1. Find the first empty cell. If there is none, the puzzle is solved: return True.
2. For each digit 1 to 9: if it does not break the row, column or 3 x 3 box rules, place it.
3. Recurse. If the recursion returns True, return True.
4. Otherwise erase the digit and try the next one.
5. If no digit works, return False. The caller will change its own digit.`,
      },
      {
        type: 'code',
        title: 'The box check',
        lang: 'python',
        code: `def ok(r, c, d):
    if any(grid[r][j] == d for j in range(9)):      # row
        return False
    if any(grid[i][c] == d for i in range(9)):      # column
        return False
    br, bc = r // 3 * 3, c // 3 * 3                 # top-left of the box
    return all(grid[i][j] != d
               for i in range(br, br + 3)
               for j in range(bc, bc + 3))`,
      },
      {
        type: 'tip',
        title: 'Why it is fast enough',
        text: 'Each placement is checked against the rules, so wrong digits are pruned immediately. Real puzzles finish in well under a second.',
      },
    ],
    mistakes: ['Computing the box start incorrectly. It is (r // 3) * 3.', 'Not returning False when no digit fits, so the loop above never backs up.'],
    watch: [
      ['Sudoku', 'The idea.'],
      ['Sudoku Code', 'The code.'],
      ['Backtracking Solutions', 'Check your answers for the whole chapter.'],
    ],
    challenges: ['b-sudoku'],
  },
];
