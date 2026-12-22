/** Recursion track: from "what is it" to power, Hanoi and recursion on arrays. */
export const recursionSteps = [
  {
    slug: 'rec-what-is',
    track: 'recursion',
    order: 1,
    level: 'Basic',
    title: 'What is recursion?',
    goal: 'Explain recursion in one sentence, and write a function that calls itself and stops correctly.',
    blocks: [
      {
        type: 'analogy',
        title: 'Think of it like this',
        text: `Imagine standing in a long queue and wanting to know your position. You ask the person in front: "What is your position?" They ask the person in front of them, and so on, until the first person says "I am number 1".

Then the answers travel back: 2, 3, 4... until it reaches you.

That is recursion. You solve a problem by asking a smaller copy of the same problem, until the problem is so small that the answer is obvious.`,
      },
      {
        type: 'recipe',
        title: 'Every recursive function has exactly 2 parts',
        text: `- Base case: the smallest problem, where you return the answer directly. This is where the calls STOP.
- Recursive case: make the problem a little smaller and call yourself.

If you forget the base case the function never stops. The computer runs out of stack memory and you get a Stack Overflow error (the video shows it).`,
      },
      {
        type: 'code',
        title: 'The smallest example: a countdown',
        lang: 'python',
        code: `def countdown(n):
    if n == 0:          # base case: stop here
        return
    print(n)
    countdown(n - 1)    # smaller problem

countdown(3)`,
      },
      {
        type: 'code',
        title: 'Same thing in Java',
        lang: 'java',
        code: `static void countdown(int n) {
    if (n == 0) return;        // base case
    System.out.println(n);
    countdown(n - 1);          // smaller problem
}`,
      },
      {
        type: 'trace',
        title: 'What the computer does (the call stack)',
        text: `countdown(3)  prints 3, calls countdown(2)
  countdown(2)  prints 2, calls countdown(1)
    countdown(1)  prints 1, calls countdown(0)
      countdown(0)  base case: returns
    countdown(1) finishes
  countdown(2) finishes
countdown(3) finishes

Output: 3 2 1`,
      },
      {
        type: 'tip',
        title: 'Habit to build',
        text: 'Before writing any recursion, say the two sentences out loud: "The smallest case is ___" and "To solve n I first solve ___ then I ___".',
      },
    ],
    mistakes: [
      'No base case, or a base case that is never reached (for example calling f(n + 1) while counting down).',
      'Printing before the recursive call when you wanted the opposite order (you will see this in the next problem).',
      'Trying to follow every call in your head. Trust the smaller call to work and only check one level.',
    ],
    watch: [
      ['What is Recursion', 'Watch the first 5 minutes. Focus on the definition and the two parts (base case, recursive case).'],
      ['Stack Overflow', 'See what happens with a missing base case.'],
    ],
    challenges: ['r-countdown', 'r-count-up'],
  },
  {
    slug: 'rec-numbers',
    track: 'recursion',
    order: 2,
    level: 'Basic',
    title: 'Recursion on numbers',
    goal: 'Solve factorial, sum of N numbers and digit sum by shrinking the number each call.',
    blocks: [
      {
        type: 'idea',
        title: 'The pattern',
        text: `Almost every number problem looks like: "the answer for n = something simple + the answer for a smaller number".

- Factorial: n! = n x (n - 1)!
- Sum to n: sum(n) = n + sum(n - 1)
- Digit sum: digits(n) = last digit + digits(n / 10)`,
      },
      {
        type: 'code',
        title: 'Factorial',
        lang: 'python',
        code: `def fact(n):
    if n <= 1:           # base case
        return 1
    return n * fact(n - 1)`,
      },
      {
        type: 'trace',
        title: 'Trace fact(4)',
        text: `fact(4) = 4 * fact(3)
          fact(3) = 3 * fact(2)
                    fact(2) = 2 * fact(1)
                              fact(1) = 1   <- base case

Now the answers come back up:
fact(2) = 2 * 1 = 2
fact(3) = 3 * 2 = 6
fact(4) = 4 * 6 = 24`,
      },
      {
        type: 'recipe',
        title: 'Print before or after?',
        text: `- Print BEFORE the recursive call: output goes in the order of the calls (n, n-1, ..., 1).
- Print AFTER the recursive call: output goes in the order of the returns (1, 2, ..., n).

That one line position is the whole difference between counting down and counting up.`,
      },
    ],
    mistakes: [
      'Forgetting the return in front of the recursive call (the function returns nothing).',
      'Using int for factorial. 13! already overflows a 32-bit int. Use long.',
      'Digit sum of 0 should be 0. Make sure your base case handles it.',
    ],
    watch: [
      ['Print Numbers in Decreasing Order', 'Notice where the print line sits.'],
      ['Print Numbers in Increasing Order', 'Compare with the decreasing version: only the line order changes.'],
      ['Find Factorial of N', 'The first "return value" recursion.'],
      ['Print sum of N Natural Numbers', 'Same pattern: n + sum(n - 1).'],
    ],
    challenges: ['r-factorial', 'r-sum-n', 'r-digit-sum'],
  },
  {
    slug: 'rec-fibonacci',
    track: 'recursion',
    order: 3,
    level: 'Basic',
    title: 'Two calls at once: Fibonacci',
    goal: 'Handle a function that calls itself twice and understand why it gets slow.',
    blocks: [
      {
        type: 'idea',
        title: 'The new thing',
        text: `Fibonacci: each number is the sum of the two before it: 0, 1, 1, 2, 3, 5, 8...

fib(n) = fib(n - 1) + fib(n - 2)

Two recursive calls means two base cases: fib(0) = 0 and fib(1) = 1.`,
      },
      {
        type: 'code',
        title: 'Code',
        lang: 'python',
        code: `def fib(n):
    if n < 2:            # fib(0)=0, fib(1)=1
        return n
    return fib(n - 1) + fib(n - 2)`,
      },
      {
        type: 'trace',
        title: 'The call tree for fib(5)',
        text: `                fib(5)
              /        \\
         fib(4)          fib(3)
        /     \\          /    \\
    fib(3)   fib(2)   fib(2)  fib(1)
    /   \\     /  \\     /  \\
fib(2) fib(1) ...   ...

fib(3) is computed 2 times, fib(2) is computed 3 times.`,
      },
      {
        type: 'tip',
        title: 'Why this matters for DP',
        text: 'The same small problem is solved again and again. The number of calls doubles roughly each step (about 2^n). In the DP track you will fix this by saving answers. Remember this picture.',
      },
    ],
    mistakes: ['Only one base case. fib(1) would call fib(0) and fib(-1) forever.', 'Trying n = 50 with this version. It will take minutes. Use the DP version.'],
    watch: [
      ['Print Nth Fibonacci Number', 'Write the code along with the video.'],
      ['Fibonacci Analysis', 'Why the time is exponential.'],
    ],
    challenges: ['r-fibonacci'],
  },
  {
    slug: 'rec-power',
    track: 'recursion',
    order: 4,
    level: 'Intermediate',
    title: 'Halve the problem: fast power and GCD',
    goal: 'Use "cut the problem in half" (or shrink it very quickly) to turn slow recursion into fast recursion.',
    blocks: [
      {
        type: 'idea',
        title: 'Slow way vs smart way',
        text: `Slow: x^n = x * x^(n-1). That makes n calls.

Smart: x^n = (x^(n/2))^2. That makes only log2(n) calls. For n = 1,000,000 that is about 20 calls instead of a million.

Odd n needs one extra x: x^7 = x^3 * x^3 * x.`,
      },
      {
        type: 'code',
        title: 'Fast power with mod',
        lang: 'python',
        code: `MOD = 1_000_000_007

def power(x, n):
    if n == 0:
        return 1
    half = power(x, n // 2)      # compute ONCE
    result = half * half % MOD
    if n % 2 == 1:
        result = result * x % MOD
    return result`,
      },
      {
        type: 'code',
        title: 'Same in Java',
        lang: 'java',
        code: `static final long MOD = 1_000_000_007L;

static long power(long x, long n) {
    if (n == 0) return 1;
    long half = power(x, n / 2);     // compute ONCE
    long result = half * half % MOD;
    if (n % 2 == 1) result = result * x % MOD;
    return result;
}`,
      },
      {
        type: 'recipe',
        title: 'Two big warnings',
        text: `- Never write power(x, n/2) * power(x, n/2). That calls twice and you lose all the speed. Store it in a variable first.
- Use the modulus. Without it the numbers overflow. Take % MOD after every multiplication.`,
      },
      {
        type: 'idea',
        title: 'GCD: another recursion that shrinks fast',
        text: 'gcd(a, b) = gcd(b, a % b) and gcd(a, 0) = a. The second number drops quickly, so even huge inputs finish in a handful of calls.',
      },
    ],
    mistakes: ['Calling the function twice instead of storing half.', 'Overflow: use long and reduce with % MOD each step.', 'Not handling n = 0 (the answer is 1, even for x = 0 in most problems).'],
    watch: [
      ['Print x to the power n', 'The slow version.'],
      ['Print x to the power n (Optimized)', 'The halving trick.'],
      ['Power Function I - Analysis', 'Count how many calls the slow version makes.'],
      ['Power Function II - Analysis', 'Now the optimised one.'],
      ['Power Function III - Analysis', 'Space used on the stack.'],
    ],
    challenges: ['r-power', 'r-gcd'],
  },
  {
    slug: 'rec-complexity',
    track: 'recursion',
    order: 5,
    level: 'Intermediate',
    title: 'How slow is my recursion?',
    goal: 'Estimate the running time of a recursive function by looking at how many calls it makes and how deep it goes.',
    blocks: [
      {
        type: 'recipe',
        title: 'The 2-question method',
        text: `- How many calls are made in total? (time)
- How deep does the call stack get? (space)

Time = (number of calls) x (work done inside each call).
Space = depth of the stack (the deepest chain of calls).`,
      },
      {
        type: 'idea',
        title: 'Cheat sheet',
        text: `- One call, shrinking by 1 (factorial, sum): n calls. Time O(n), space O(n).
- One call, halving (fast power, binary search): log n calls. Time O(log n), space O(log n).
- Two calls, shrinking by 1 (fib, subsets): about 2^n calls. Time O(2^n).
- Branching with a loop of n choices (permutations): n! calls.`,
      },
      {
        type: 'tip',
        title: 'Where it is used',
        text: 'The constraints tell you what is allowed. N up to 20 means 2^N is fine. N up to 10 means N! is fine. N up to 10^5 or more means you need O(n) or O(n log n), so plain recursion with branching will time out and you should think DP.',
      },
    ],
    mistakes: ['Forgetting that the stack also uses memory (deep recursion of 10^5 or more can overflow).', 'Counting the work in a call as zero when it has a loop inside.'],
    watch: [
      ['Recursive Complexity Analysis (Factorial)', 'Learn the recurrence T(n) = T(n-1) + 1.'],
      ['Sum of N Numbers Analysis', 'Same idea on another example.'],
      ['Recursion (Basics) Questions', 'Open the PDF, or solve its questions right here by writing the code.'],
    ],
    challenges: [],
  },
  {
    slug: 'rec-arrays-strings',
    track: 'recursion',
    order: 6,
    level: 'Intermediate',
    title: 'Recursion on arrays, strings and puzzles',
    goal: 'Use an index to walk through an array or string, and solve a classic puzzle (Tower of Hanoi) by trusting the recursion.',
    blocks: [
      {
        type: 'recipe',
        title: 'The index pattern',
        text: `For arrays and strings, pass a position i (or two positions i and j) instead of cutting the array. Each call looks at ONE element and asks recursion about the rest.

- Base case: i is past the end (or i >= j for a palindrome).
- Recursive step: combine a[i] with the answer for i + 1.`,
      },
      {
        type: 'code',
        title: 'Largest element',
        lang: 'python',
        code: `def best(a, i):
    if i == len(a) - 1:          # one element left
        return a[i]
    return max(a[i], best(a, i + 1))`,
      },
      {
        type: 'idea',
        title: 'Tower of Hanoi: trust the recursion',
        text: `Moving N disks from A to C using B:
1. Move N-1 disks from A to B.
2. Move the big disk from A to C.
3. Move N-1 disks from B to C.

Do not try to simulate it by hand for N = 5. Believe that steps 1 and 3 work, because they are the same problem with one disk less.`,
      },
    ],
    mistakes: ['Copying a sub-array in every call (slow). Pass an index instead.', 'Wrong base case when the string has an even or odd length.', 'In Hanoi, mixing up the roles of source, helper and target in the recursive calls.'],
    watch: [
      ['Recursion (Basics) Solutions', 'Check your PDF answers.'],
    ],
    challenges: ['r-palindrome', 'r-array-max', 'r-hanoi'],
  },
];
