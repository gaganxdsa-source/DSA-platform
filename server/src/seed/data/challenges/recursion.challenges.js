import { Rng, arrayInput } from './helpers.js';

const PY_HEAD = `import sys
sys.setrecursionlimit(100000)
`;

export const recursionChallenges = [
  {
    slug: 'r-countdown',
    title: 'Countdown',
    difficulty: 'Easy',
    topic: 'recursion',
    statement: 'Given a number N, print the numbers from N down to 1, one per line. Use recursion.',
    inputFormat: 'A single integer N.',
    outputFormat: 'N lines: N, N-1, ..., 1.',
    constraints: ['1 <= N <= 1000'],
    samples: [{ input: '3\n', output: '3\n2\n1\n', explanation: 'Print 3, then do the same job for 2, then for 1.' }],
    simple: `Think of a rocket launch: "3... 2... 1...".

Say the number you are on, then hand the rest of the countdown to a smaller copy of yourself.

- Base case (when to stop): when the number reaches 0, there is nothing left to say.
- Recursive step: print n, then call countdown(n - 1).`,
    hints: ['What is the smallest countdown you can answer without thinking? (n = 0).', 'Print first, then call yourself with n - 1.'],
    approach: 'countdown(n): if n == 0 stop. Otherwise print n and call countdown(n - 1). The print happens BEFORE the call, so numbers come out in decreasing order.',
    time: 'O(n)',
    space: 'O(n) stack',
    python: `${PY_HEAD}
def countdown(n):
    if n == 0:
        return
    print(n)
    countdown(n - 1)

countdown(int(sys.stdin.read().split()[0]))
`,
    tests: ['1\n', '2\n', '5\n', '10\n', '100\n', '1000\n'],
  },
  {
    slug: 'r-count-up',
    title: 'Count Up',
    difficulty: 'Easy',
    topic: 'recursion',
    statement: 'Given N, print the numbers 1, 2, ..., N one per line using recursion (do not use a loop).',
    inputFormat: 'A single integer N.',
    outputFormat: 'N lines: 1, 2, ..., N.',
    constraints: ['1 <= N <= 1000'],
    samples: [{ input: '4\n', output: '1\n2\n3\n4\n', explanation: 'The smaller numbers must be printed before N.' }],
    simple: `Same as the countdown, but the order flips. To print 1..N you must first print 1..N-1, and only then print N.

The trick: put the print line AFTER the recursive call.

- Call count_up(n - 1) first. It prints everything smaller.
- When it comes back, print n.

The function calls pile up on the "stack", then print on the way back down. Draw it once on paper and it clicks.`,
    hints: ['Where you put the print line decides the order.', 'Call yourself first, print afterwards.'],
    approach: 'count_up(n): if n == 0 return; count_up(n - 1); print(n). The print runs while the calls unwind, smallest first.',
    time: 'O(n)',
    space: 'O(n) stack',
    python: `${PY_HEAD}
def count_up(n):
    if n == 0:
        return
    count_up(n - 1)
    print(n)

count_up(int(sys.stdin.read().split()[0]))
`,
    tests: ['1\n', '2\n', '7\n', '50\n', '1000\n'],
  },
  {
    slug: 'r-factorial',
    title: 'Factorial',
    difficulty: 'Easy',
    topic: 'recursion',
    statement: 'Print N! (N factorial), which is 1 x 2 x 3 x ... x N. By definition 0! = 1.',
    inputFormat: 'A single integer N.',
    outputFormat: 'A single integer: N!.',
    constraints: ['0 <= N <= 20'],
    samples: [{ input: '5\n', output: '120\n', explanation: '5! = 5 x 4 x 3 x 2 x 1 = 120.' }],
    simple: `Factorial has a built-in recursive pattern: 5! = 5 x 4!, and 4! = 4 x 3!, and so on.

Write it like that and you are done.

- Base case: 0! (and 1!) is 1. This stops the chain.
- Recursive step: n! = n x (n - 1)!

Note: 20! is about 2.4 x 10^18, which just fits in a 64-bit integer (long in Java, long long in C++).`,
    hints: ['What is the answer for n = 0 or 1?', 'n! = n * (n-1)!. Use long in Java/C++.'],
    approach: 'fact(n) = 1 if n <= 1 else n * fact(n - 1).',
    time: 'O(n)',
    space: 'O(n) stack',
    python: `import sys

def fact(n):
    return 1 if n <= 1 else n * fact(n - 1)

print(fact(int(sys.stdin.read().split()[0])))
`,
    tests: ['0\n', '1\n', '2\n', '10\n', '15\n', '20\n'],
  },
  {
    slug: 'r-sum-n',
    title: 'Sum of First N Numbers',
    difficulty: 'Easy',
    topic: 'recursion',
    statement: 'Print the sum 1 + 2 + ... + N using recursion.',
    inputFormat: 'A single integer N.',
    outputFormat: 'A single integer: the sum.',
    constraints: ['1 <= N <= 2000'],
    samples: [{ input: '10\n', output: '55\n', explanation: '1 + 2 + ... + 10 = 55.' }],
    simple: `Say you must add 1 to 10. Ask a friend: "add 1 to 9 for me". Then you only add 10 on top.

- sum(n) = n + sum(n - 1)
- Base case: sum(0) = 0

Every recursion problem is this: "if someone solves the smaller version for me, how do I finish the job?"`,
    hints: ['sum(n) = n + sum(n - 1).', 'sum(0) = 0 is the base case.'],
    approach: 'sum_to(n) = 0 if n == 0 else n + sum_to(n - 1).',
    time: 'O(n)',
    space: 'O(n) stack',
    python: `import sys
sys.setrecursionlimit(100000)

def total(n):
    return 0 if n == 0 else n + total(n - 1)

print(total(int(sys.stdin.read().split()[0])))
`,
    tests: ['1\n', '2\n', '10\n', '100\n', '2000\n'],
  },
  {
    slug: 'r-digit-sum',
    title: 'Sum of Digits',
    difficulty: 'Easy',
    topic: 'recursion',
    statement: 'Given a non-negative integer N, print the sum of its digits using recursion.',
    inputFormat: 'A single integer N.',
    outputFormat: 'A single integer: the sum of the digits of N.',
    constraints: ['0 <= N <= 10^18'],
    samples: [{ input: '4096\n', output: '19\n', explanation: '4 + 0 + 9 + 6 = 19.' }],
    simple: `A number is "its last digit" plus "everything before it". n % 10 gives the last digit. n // 10 chops it off.

- digit_sum(n) = (n % 10) + digit_sum(n // 10)
- Base case: when n becomes 0 there are no digits left, so the answer is 0.

Here the "smaller problem" is a shorter number, not n - 1.`,
    hints: ['n % 10 is the last digit, n / 10 removes it.', 'Stop when n == 0.'],
    approach: 'digit_sum(n) = 0 if n == 0 else n % 10 + digit_sum(n // 10). Use long (64-bit) in Java/C++.',
    time: 'O(digits)',
    space: 'O(digits) stack',
    python: `import sys

def digit_sum(n):
    return 0 if n == 0 else n % 10 + digit_sum(n // 10)

print(digit_sum(int(sys.stdin.read().split()[0])))
`,
    tests: ['0\n', '7\n', '10\n', '999\n', '1000000000000000000\n', '987654321987654321\n'],
  },
  {
    slug: 'r-fibonacci',
    title: 'Nth Fibonacci Number',
    difficulty: 'Easy',
    topic: 'recursion',
    statement: 'The Fibonacci sequence starts 0, 1, 1, 2, 3, 5, 8, ... where each number is the sum of the two before it. Print F(N) with F(0) = 0 and F(1) = 1.',
    inputFormat: 'A single integer N.',
    outputFormat: 'A single integer: F(N).',
    constraints: ['0 <= N <= 30'],
    samples: [{ input: '6\n', output: '8\n', explanation: 'Sequence: 0 1 1 2 3 5 8, so F(6) = 8.' }],
    simple: `Fibonacci is the first problem where a function calls ITSELF TWICE: F(n) = F(n-1) + F(n-2).

- Base cases: F(0) = 0 and F(1) = 1 (two of them, because the rule looks two steps back).
- Draw the calls as a tree: F(5) splits into F(4) and F(3), which split again... you will see F(3) computed many times.

That repeated work is why this is slow for large n. It is exactly the problem Dynamic Programming fixes later. For N up to 30 plain recursion is fine.`,
    hints: ['Two base cases: n = 0 and n = 1.', 'return fib(n-1) + fib(n-2).'],
    approach: 'Direct recursion from the definition. About 1.6 million calls for n = 30, which is fine. (DP later makes it linear.)',
    time: 'O(2^n)',
    space: 'O(n) stack',
    python: `import sys

def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)

print(fib(int(sys.stdin.read().split()[0])))
`,
    tests: ['0\n', '1\n', '2\n', '10\n', '20\n', '27\n', '30\n'],
  },
  {
    slug: 'r-power',
    title: 'Fast Power',
    difficulty: 'Medium',
    topic: 'recursion',
    statement: 'Given x and n, print x^n modulo 1,000,000,007. n can be as large as 10^18, so multiplying x one by one will be far too slow.',
    inputFormat: 'One line with two integers x and n.',
    outputFormat: 'A single integer: x^n mod 1000000007.',
    constraints: ['1 <= x <= 10^9', '0 <= n <= 10^18'],
    samples: [{ input: '2 10\n', output: '1024\n', explanation: '2^10 = 1024.' }],
    simple: `Normal way: multiply x by itself n times. For n = 10^18 that would take longer than your life.

Halving trick: x^10 = (x^5) x (x^5). If you know x^5 once, you only need ONE extra multiplication.

- If n is even: x^n = half x half, where half = x^(n/2)
- If n is odd: x^n = half x half x x
- Base case: x^0 = 1

Because n halves every call, only about 60 calls are needed even for 10^18. Compute half ONCE and store it. Calling the function twice brings back the slowness.

"mod" means: after each multiplication keep only the remainder when divided by 1,000,000,007, so numbers never get huge.`,
    hints: ['Compute half = power(x, n / 2) once.', 'Multiply with % MOD after each step. Use long (64-bit).'],
    approach: 'Fast exponentiation: power(x, n) = 1 if n == 0; half = power(x, n / 2); result = half * half % M; multiply by x once more if n is odd.',
    time: 'O(log n)',
    space: 'O(log n) stack',
    python: `import sys
M = 1_000_000_007

def power(x, n):
    if n == 0:
        return 1
    half = power(x, n // 2)
    result = half * half % M
    return result * x % M if n % 2 else result

x, n = map(int, sys.stdin.read().split())
print(power(x % M, n))
`,
    tests: ['2 0\n', '5 1\n', '3 5\n', '2 62\n', '10 1000000000000000000\n', '1000000000 999999999999999999\n', '7 123456789012345678\n'],
  },
  {
    slug: 'r-gcd',
    title: 'Greatest Common Divisor',
    difficulty: 'Easy',
    topic: 'recursion',
    statement: 'Given two positive integers a and b, print their greatest common divisor (the largest number that divides both).',
    inputFormat: 'One line with two integers a and b.',
    outputFormat: 'A single integer: gcd(a, b).',
    constraints: ['1 <= a, b <= 10^18'],
    samples: [{ input: '48 18\n', output: '6\n', explanation: 'gcd(48,18) -> gcd(18,12) -> gcd(12,6) -> gcd(6,0) = 6.' }],
    simple: `Euclid found a neat shortcut 2,300 years ago: gcd(a, b) = gcd(b, a % b).

You keep replacing the pair with (smaller, remainder) until the remainder is 0. The last non-zero number is the answer.

- Base case: if b == 0, the answer is a.
- Recursive step: gcd(b, a % b)

This shrinks very fast, so even 10^18 takes only about 90 steps.`,
    hints: ['gcd(a, 0) = a.', 'Otherwise gcd(a, b) = gcd(b, a % b).'],
    approach: "Euclid's algorithm: gcd(a, b) = a if b == 0 else gcd(b, a % b).",
    time: 'O(log(min(a, b)))',
    space: 'O(log(min(a, b))) stack',
    python: `import sys

def gcd(a, b):
    return a if b == 0 else gcd(b, a % b)

a, b = map(int, sys.stdin.read().split())
print(gcd(a, b))
`,
    tests: ['1 1\n', '12 8\n', '17 5\n', '100 75\n', '1000000000000000000 999999999999999999\n', '600851475143 6857\n', '270 192\n'],
  },
  {
    slug: 'r-palindrome',
    title: 'Is It a Palindrome?',
    difficulty: 'Easy',
    topic: 'recursion',
    statement: 'Given a string of lowercase letters, print YES if it reads the same forwards and backwards, otherwise print NO. Solve it with recursion.',
    inputFormat: 'A single string S (no spaces).',
    outputFormat: 'YES or NO.',
    constraints: ['1 <= |S| <= 1000'],
    samples: [
      { input: 'level\n', output: 'YES\n' },
      { input: 'coding\n', output: 'NO\n' },
    ],
    simple: `Compare the first and last letters. If they differ, it is NOT a palindrome. If they match, the question becomes: "is the middle part a palindrome?" That is the same question on a shorter string.

- Base case: 0 or 1 letters left means palindrome (nothing to compare).
- Recursive step: s[i] == s[j] and check(i + 1, j - 1)

You pass two positions (i, j) instead of cutting the string, which keeps it fast.`,
    hints: ['Use two pointers i (left) and j (right).', 'If i >= j you have crossed the middle, so answer YES.'],
    approach: 'check(i, j): if i >= j return True; if s[i] != s[j] return False; return check(i + 1, j - 1).',
    time: 'O(n)',
    space: 'O(n) stack',
    python: `import sys
sys.setrecursionlimit(100000)

def check(s, i, j):
    if i >= j:
        return True
    if s[i] != s[j]:
        return False
    return check(s, i + 1, j - 1)

s = sys.stdin.read().split()[0]
print("YES" if check(s, 0, len(s) - 1) else "NO")
`,
    tests: ['a\n', 'ab\n', 'aa\n', 'racecar\n', 'abcdba\n', 'abccba\n', `${'ab'.repeat(250)}${'ba'.repeat(250)}\n`, `${'x'.repeat(999)}y\n`],
  },
  {
    slug: 'r-array-max',
    title: 'Largest Element (Recursion)',
    difficulty: 'Easy',
    topic: 'recursion',
    statement: 'Given an array, print its largest element using recursion (no loops, no built-in max over the whole array).',
    inputFormat: 'First line: N, the size of the array.\nSecond line: N space-separated integers.',
    outputFormat: 'A single integer: the maximum.',
    constraints: ['1 <= N <= 1000', '-10^9 <= A[i] <= 10^9'],
    samples: [{ input: '5\n3 9 2 7 4\n', output: '9\n', explanation: 'The biggest of 3 9 2 7 4 is 9.' }],
    simple: `Biggest of the whole array = the bigger of (first element) and (biggest of the rest).

- Base case: only one element left, so it IS the biggest.
- Recursive step: max(a[i], biggest_from(i + 1))

This is the pattern for ANY array recursion: look at one element, ask recursion about the rest, combine.`,
    hints: ['Use an index i so you do not copy the array.', 'When i is the last index, return a[i].'],
    approach: 'best(i) = a[i] if i is last else max(a[i], best(i + 1)).',
    time: 'O(n)',
    space: 'O(n) stack',
    python: `import sys
sys.setrecursionlimit(100000)

def best(a, i):
    if i == len(a) - 1:
        return a[i]
    return max(a[i], best(a, i + 1))

data = sys.stdin.read().split()
a = list(map(int, data[1:1 + int(data[0])]))
print(best(a, 0))
`,
    tests: ['1\n-5\n', '3\n1 2 3\n', '3\n3 2 1\n', '4\n-1 -2 -3 -4\n', arrayInput(new Rng(11).ints(50, -1000000000, 1000000000)), arrayInput(new Rng(12).ints(1000, -1000, 1000))],
  },
  {
    slug: 'r-hanoi',
    title: 'Tower of Hanoi',
    difficulty: 'Medium',
    topic: 'recursion',
    statement:
      'There are three pegs A, B and C and N disks of different sizes stacked on A (smallest on top, disk 1 is the smallest). Move all disks to C. You may move one disk at a time and never put a bigger disk on a smaller one. Print the minimum number of moves, then every move.',
    inputFormat: 'A single integer N.',
    outputFormat: 'First line: the number of moves. Then one line per move in the format "disk from to", for example "1 A C".',
    constraints: ['1 <= N <= 8'],
    samples: [
      { input: '2\n', output: '3\n1 A B\n2 A C\n1 B C\n', explanation: 'Park disk 1 on B, move disk 2 to C, bring disk 1 onto C.' },
    ],
    simple: `The classic "trust the recursion" puzzle. Do not try to track every move in your head.

To move N disks from A to C:
- Step 1: move the top N-1 disks from A to B (using C as the helper). Trust recursion to do it.
- Step 2: move the biggest disk from A to C. One move.
- Step 3: move the N-1 disks from B to C (using A as the helper).

- Base case: 0 disks means nothing to do.
- Number of moves = 2^N - 1.

Notice how the roles of the pegs rotate (source, helper, target) in each call. Writing the three roles as parameters is the whole trick.`,
    hints: ['Write hanoi(n, source, helper, target).', 'Moves: hanoi(n-1, source, target, helper), print the move, then hanoi(n-1, helper, source, target).'],
    approach: 'hanoi(n, a, b, c): if n == 0 return; hanoi(n-1, a, c, b); record "n a c"; hanoi(n-1, b, a, c). Total 2^n - 1 moves.',
    time: 'O(2^n)',
    space: 'O(n) stack',
    python: `import sys

moves = []

def hanoi(n, a, b, c):
    if n == 0:
        return
    hanoi(n - 1, a, c, b)
    moves.append(f"{n} {a} {c}")
    hanoi(n - 1, b, a, c)

hanoi(int(sys.stdin.read().split()[0]), "A", "B", "C")
print(len(moves))
print("\\n".join(moves))
`,
    tests: ['1\n', '2\n', '3\n', '4\n', '6\n', '8\n'],
  },
];
