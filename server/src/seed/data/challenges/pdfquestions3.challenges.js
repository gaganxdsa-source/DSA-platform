import { Rng, arrayInput, gridInput } from './helpers.js';

const arr = (seed, n, low, high) => arrayInput(new Rng(seed).ints(n, low, high));
const grid = (seed, r, c, low, high) => {
  const g = new Rng(seed);
  return gridInput(Array.from({ length: r }, () => g.ints(c, low, high)));
};
const words = (seed, n, len) => {
  const g = new Rng(seed);
  return `${n}\n${Array.from({ length: n }, () => g.word(g.int(1, len), 'abcdefghijklmnopqrstuvwxyz')).join(' ')}\n`;
};
const mk = (o) => ({ constraints: [], hints: [], space: 'O(1)', ...o });

/** Coding versions of the questions in the course PDFs for: time complexity, sorting, divide and conquer, strings, 2D arrays, bits and ArrayList. */
export const pdfBasicsChallenges = [
  /* ---- Time Complexity Questions ---- */
  mk({
    slug: 'pdf-tc-nested-doubling',
    title: 'Count the Work: Loop with a Doubling Inner Loop',
    difficulty: 'Easy',
    topic: 'complexity',
    statement: 'Run this code for a given n and print the final value of k (all divisions are integer divisions):\n\nk = 0\nfor i from n/2 to n:\n    for j = 2; j <= n; j = j * 2:\n        k = k + n/2\n\nThe PDF asks for its time complexity. Here you count the work for real, then you can see the pattern.',
    inputFormat: 'A single integer n.',
    outputFormat: 'The final value of k.',
    constraints: ['1 <= n <= 1000000'],
    samples: [{ input: '8\n', output: '60\n', explanation: 'i runs 4..8 (5 values). j takes 2, 4, 8 (3 values). k grows by 4 each time: 5 x 3 x 4 = 60.' }],
    simple: 'The outer loop runs about n/2 times. The inner loop doubles j, so it runs about log n times. Together that is about (n/2) x log n steps, which is O(n log n).',
    hints: ['You do not have to run the inner loop: count how many times j can double before passing n.', 'Number of inner steps = how many of 2, 4, 8, ... are at most n.'],
    approach: 'Outer count = n - n/2 + 1. Inner count = floor(log2 n). k = outer x inner x (n/2). The loops give O(n log n) steps.',
    time: 'O(n log n) for the loops; O(1) with the formula',
    python: `n = int(input())
outer = n - n // 2 + 1
inner = 0
j = 2
while j <= n:
    inner += 1
    j *= 2
print(outer * inner * (n // 2))
`,
    tests: ['1\n', '2\n', '3\n', '8\n', '10\n', '100\n', '1000\n', '65536\n', '1000000\n'],
  }),
  mk({
    slug: 'pdf-tc-multiply-loop',
    title: 'Count the Work: Multiplying Loop',
    difficulty: 'Easy',
    topic: 'complexity',
    statement: 'Run this code and print how many times the loop body runs:\n\ni = 1\nwhile i < n:\n    i = i * k\n\nGiven n and a constant k (at least 2).',
    inputFormat: 'A single line with n and k.',
    outputFormat: 'The number of times the loop body runs.',
    constraints: ['1 <= n <= 10^18', '2 <= k <= 100'],
    samples: [{ input: '100 2\n', output: '7\n', explanation: 'i takes 1, 2, 4, 8, 16, 32, 64 before reaching 128.' }, { input: '81 3\n', output: '4\n', explanation: 'i takes 1, 3, 9, 27 before reaching 81.' }],
    simple: 'i is multiplied by k each time, so after t steps it is k^t. The loop stops when k^t reaches n, so t is about log base k of n. That is O(log n).',
    hints: ['Just run the loop: it is short even for n = 10^18.'],
    approach: 'Simulate the loop and count. It runs about log_k(n) times.',
    time: 'O(log n)',
    python: `n, k = map(int, input().split())
i, count = 1, 0
while i < n:
    i *= k
    count += 1
print(count)
`,
    tests: ['1 2\n', '2 2\n', '100 2\n', '81 3\n', '82 3\n', '1000000000000000000 2\n', '1000000000000000000 100\n', '999 10\n'],
  }),
  mk({
    slug: 'pdf-tc-floor-sqrt',
    title: 'Floor of a Square Root (Fast)',
    difficulty: 'Medium',
    topic: 'complexity',
    statement: 'Print the largest integer r such that r x r <= x. The PDF shows a loop that finds it in O(sqrt x) steps. Here x can be so big that you need a faster, O(log x) way.',
    inputFormat: 'A single integer x.',
    outputFormat: 'The floor of the square root.',
    constraints: ['0 <= x <= 10^18'],
    samples: [{ input: '11\n', output: '3\n', explanation: '3 x 3 = 9 <= 11 and 4 x 4 = 16 > 11.' }, { input: '16\n', output: '4\n', explanation: 'A perfect square.' }],
    simple: 'Guess a number r. If r x r is too big, the answer is smaller; if it fits, the answer is r or bigger. Keep halving the range of guesses (binary search). That takes about log x steps instead of sqrt x.',
    hints: ['Search between 0 and x.', 'Use big enough integers: r x r can pass 10^18 in some languages, so use long or check with division.'],
    approach: 'Binary search on r in [0, 10^9]. Keep the largest r with r*r <= x.',
    time: 'O(log x)',
    python: `import math
print(math.isqrt(int(input())))
`,
    tests: ['0\n', '1\n', '2\n', '3\n', '4\n', '11\n', '16\n', '99\n', '1000000\n', '999999999999999999\n', '1000000000000000000\n'],
  }),
  mk({
    slug: 'pdf-tc-triangle-loop',
    title: 'Count the Work: Nested Triangle Loop',
    difficulty: 'Easy',
    topic: 'complexity',
    statement: 'Run this code and print the final value of a:\n\na = 0\nfor i = 0; i < n; i++:\n    for j = n; j > i; j--:\n        a = a + i + j',
    inputFormat: 'A single integer n.',
    outputFormat: 'The final value of a.',
    constraints: ['1 <= n <= 2000'],
    samples: [{ input: '3\n', output: '18\n', explanation: 'i = 0: j = 3, 2, 1 adds 3+2+1 = 6. i = 1: j = 3, 2 adds 1+3 + 1+2 = 7. i = 2: j = 3 adds 2+3 = 5. Total 18.' }],
    simple: 'For each i the inner loop runs (n - i) times, so the body runs n + (n-1) + ... + 1 = n(n+1)/2 times. That is O(n^2) time and O(1) extra space.',
    hints: ['Two loops is fine for n up to 2000.'],
    approach: 'Simulate both loops. The body runs n(n+1)/2 times, so the time is O(n^2) and the space O(1).',
    time: 'O(n^2)',
    python: `n = int(input())
a = 0
for i in range(n):
    for j in range(n, i, -1):
        a += i + j
print(a)
`,
    tests: ['1\n', '2\n', '3\n', '10\n', '100\n', '500\n', '2000\n'],
  }),

  /* ---- Basic Sorting Questions ---- */
  mk({
    slug: 'pdf-sort-descending',
    title: 'Sort in Descending Order (Bubble, Selection, Insertion)',
    difficulty: 'Easy',
    topic: 'sorting',
    statement: 'Sort an array in DESCENDING order. The PDF asks you to do it with bubble sort, selection sort and insertion sort: write all three (try each one, Submit the one you like) instead of calling a built-in sort.',
    inputFormat: 'Line 1: N. Line 2: N integers.',
    outputFormat: 'The numbers from biggest to smallest, separated by spaces.',
    constraints: ['1 <= N <= 2000', '-10^9 <= value <= 10^9'],
    samples: [{ input: '10\n3 6 2 1 8 7 4 5 3 1\n', output: '8 7 6 5 4 3 3 2 1 1\n', explanation: 'The same array as in the PDF.' }],
    simple: 'Bubble: swap neighbours that are in the wrong order, again and again. Selection: pick the biggest of the rest and put it next. Insertion: take the next card and slide it left into place. For descending order just flip the comparison.',
    hints: ['Flip the comparison from < to >.'],
    approach: 'Any of the three sorts with the comparison reversed. All are O(n^2).',
    time: 'O(n^2)',
    space: 'O(1)',
    python: `import sys
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
print(*sorted(a, reverse=True))
`,
    tests: ['1\n5\n', '2\n1 2\n', '5\n5 4 3 2 1\n', '5\n1 1 1 1 1\n', arr(101, 20, -50, 50), arr(102, 200, -1000000000, 1000000000), arr(103, 2000, -1000000000, 1000000000)],
  }),
  mk({
    slug: 'pdf-sort-counting-desc',
    title: 'Counting Sort in Descending Order',
    difficulty: 'Medium',
    topic: 'sorting',
    statement: 'Sort N numbers, each between 0 and 1000, in DESCENDING order using counting sort. N can be large, so count how many times each value appears instead of comparing pairs.',
    inputFormat: 'Line 1: N. Line 2: N integers.',
    outputFormat: 'The numbers from biggest to smallest, separated by spaces.',
    constraints: ['1 <= N <= 100000', '0 <= value <= 1000'],
    samples: [{ input: '10\n3 6 2 1 8 7 4 5 3 1\n', output: '8 7 6 5 4 3 3 2 1 1\n', explanation: 'Count: 1 appears twice, 3 appears twice, the rest once. Then write 8 down to 0 with their counts.' }],
    simple: 'Keep a table count[0..1000]. For each number add 1 to its slot. Then walk the table from 1000 down to 0 and write each value as many times as its count.',
    hints: ['A table of 1001 counters is enough.'],
    approach: 'count[v]++ for every number, then for v from 1000 down to 0 print v count[v] times.',
    time: 'O(N + 1000)',
    space: 'O(1000)',
    python: `import sys
data = sys.stdin.read().split()
n = int(data[0])
count = [0] * 1001
for x in data[1:1 + n]:
    count[int(x)] += 1
out = []
for v in range(1000, -1, -1):
    out.extend([str(v)] * count[v])
print(" ".join(out))
`,
    tests: ['1\n0\n', '3\n1000 0 500\n', arr(111, 30, 0, 10), arr(112, 1000, 0, 1000), arr(113, 100000, 0, 1000), arr(114, 50000, 990, 1000)],
  }),

  /* ---- Divide & Conquer Questions ---- */
  mk({
    slug: 'pdf-dc-merge-sort-strings',
    title: 'Merge Sort on Strings',
    difficulty: 'Easy',
    topic: 'divide-conquer',
    statement: 'Sort an array of lowercase words in dictionary order using merge sort: split the array in half, sort each half, then merge the two sorted halves.',
    inputFormat: 'Line 1: N. Line 2: N words separated by spaces.',
    outputFormat: 'The sorted words separated by spaces.',
    constraints: ['1 <= N <= 5000', 'each word has 1 to 12 lowercase letters'],
    samples: [{ input: '4\nsun earth mars mercury\n', output: 'earth mars mercury sun\n', explanation: 'e comes before m, and "mars" before "mercury" because a comes before e.' }],
    simple: 'Merge sort for numbers and for words is the same code. Only the comparison changes: words are compared letter by letter, like in a dictionary (a < b works on strings in most languages).',
    hints: ['Write merge(left, right) that repeatedly takes the smaller front word.', 'sort(a): if the array has 1 word it is sorted; otherwise sort both halves and merge.'],
    approach: 'Recursively split, sort the two halves and merge. O(n log n) comparisons.',
    time: 'O(n log n)',
    space: 'O(n)',
    python: `import sys
data = sys.stdin.read().split()
n = int(data[0])
print(*sorted(data[1:1 + n]))
`,
    tests: ['1\nzebra\n', '2\nb a\n', '3\nabc abc ab\n', words(121, 10, 6), words(122, 200, 8), words(123, 5000, 12)],
  }),
  mk({
    slug: 'pdf-dc-majority-element',
    title: 'Majority Element',
    difficulty: 'Medium',
    topic: 'divide-conquer',
    statement: 'Given an array of N numbers, print the majority element: the value that appears more than N/2 times. It is guaranteed to exist.',
    inputFormat: 'Line 1: N. Line 2: N integers.',
    outputFormat: 'The majority element.',
    constraints: ['1 <= N <= 50000', '-10^9 <= value <= 10^9'],
    samples: [{ input: '3\n3 2 3\n', output: '3\n', explanation: '3 appears twice out of three.' }, { input: '7\n2 2 1 1 1 2 2\n', output: '2\n', explanation: '2 appears four times out of seven.' }],
    simple: 'Divide and conquer: find the majority of the left half and of the right half. The overall majority must be one of those two. Count each in the whole range and keep the one that wins. (There is also a neat one-pass trick called Boyer-Moore voting.)',
    hints: ['If the same value is the majority of both halves, it is the answer.', 'Otherwise count both candidates over the whole range.'],
    approach: 'Recursive: majority(lo, hi) compares the majorities of the two halves by counting. Or Boyer-Moore: keep a candidate and a counter.',
    time: 'O(n log n) or O(n)',
    space: 'O(log n)',
    python: `import sys
data = sys.stdin.read().split()
n = int(data[0])
a = data[1:1 + n]
cand, cnt = None, 0
for x in a:
    if cnt == 0:
        cand = x
    cnt += 1 if x == cand else -1
print(cand)
`,
    tests: ['1\n7\n', '3\n3 2 3\n', '7\n2 2 1 1 1 2 2\n', '5\n-1 -1 -1 2 3\n', `9\n${[5, 1, 5, 2, 5, 3, 5, 4, 5].join(' ')}\n`, `101\n${[...Array(51).fill(7), ...new Rng(131).ints(50, -9, 9)].join(' ')}\n`, `50000\n${[...new Rng(132).ints(24999, 1, 1000000000), ...Array(25001).fill(424242)].join(' ')}\n`],
  }),

  /* ---- Strings Questions ---- */
  mk({
    slug: 'pdf-str-count-vowels',
    title: 'Count Lowercase Vowels',
    difficulty: 'Easy',
    topic: 'strings',
    statement: 'Read a line of text and print how many lowercase vowels (a, e, i, o, u) it has. Capital letters do not count.',
    inputFormat: 'One line of text (it can contain spaces and capital letters).',
    outputFormat: 'A single integer.',
    constraints: ['1 <= length <= 1000'],
    samples: [{ input: 'ApnaCollege\n', output: '4\n', explanation: 'The lowercase vowels are a, o, e, e. The capital A does not count.' }],
    simple: 'Look at each character once. If it is one of a, e, i, o, u add 1.',
    hints: ['Read the whole line, spaces included.'],
    approach: 'Loop over the characters and count those in "aeiou".',
    time: 'O(n)',
    python: `s = input()
print(sum(1 for ch in s if ch in "aeiou"))
`,
    tests: ['a\n', 'xyz\n', 'AEIOU\n', 'aeiou AEIOU\n', 'the quick brown fox jumps over the lazy dog\n', `${'aeiou'.repeat(200)}\n`, 'Shradha Didi teaches Java and C++\n'],
  }),
  mk({
    slug: 'pdf-str-equals',
    title: 'Are Two Strings Equal?',
    difficulty: 'Easy',
    topic: 'strings',
    statement: 'Given two strings on two lines, print true if they are exactly equal (same letters, same capitals) and false otherwise. In Java this is a.equals(b); never compare strings with == (that checks if they are the same object, not the same text).',
    inputFormat: 'Line 1: the first string. Line 2: the second string.',
    outputFormat: 'true or false.',
    constraints: ['1 <= length <= 100'],
    samples: [{ input: 'ShradhaDidi\nApnaCollege\n', output: 'false\n', explanation: 'Different text.' }, { input: 'ShradhaDidi\nShradhaDidi\n', output: 'true\n', explanation: 'Identical text.' }],
    simple: 'Equal means the same length and every character matches, capitals included: "Apna" and "apna" are NOT equal.',
    hints: ['Use your language\'s string equality (== in Python and C++, equals in Java).'],
    approach: 'Compare the two strings exactly.',
    time: 'O(n)',
    python: `a = input()
b = input()
print("true" if a == b else "false")
`,
    tests: ['a\na\n', 'a\nA\n', 'ShradhaDidi\nApnaCollege\n', 'ShradhaDidi\nShradhaDidi\n', 'abc\nabcd\n', 'hello world\nhello world\n', 'hello world\nhello  world\n'],
  }),
  mk({
    slug: 'pdf-str-remove-char',
    title: 'Remove a Letter from a String',
    difficulty: 'Easy',
    topic: 'strings',
    statement: 'Given a string and one character, print the string with every occurrence of that character removed (like "ApnaCollege".replace("l", "") in Java).',
    inputFormat: 'Line 1: the string. Line 2: a single character.',
    outputFormat: 'The string without that character. Print an empty line if nothing is left.',
    constraints: ['1 <= length <= 1000'],
    samples: [{ input: 'ApnaCollege\nl\n', output: 'ApnaCoege\n', explanation: 'Both l letters are removed. Capital letters are different characters from lowercase ones.' }],
    simple: 'Build a new string from every character that is not the one to remove.',
    hints: ['Case matters: "L" and "l" are different.'],
    approach: 'Keep each character that differs from the given one.',
    time: 'O(n)',
    python: `s = input()
c = input()
print(s.replace(c, ""))
`,
    tests: ['hello\nl\n', 'hello\nz\n', 'aaaa\na\n', 'ApnaCollege\nl\n', 'ApnaCollege\nL\n', 'x\nx\n', 'the quick brown fox\n \n'],
  }),

  /* ---- 2D Arrays Questions ---- */
  mk({
    slug: 'pdf-2d-count-sevens',
    title: 'Count the 7s in a Matrix',
    difficulty: 'Easy',
    topic: 'arrays-hashing',
    statement: 'Print how many times the number 7 appears in a 2D array.',
    inputFormat: 'Line 1: R and C. Then R lines with C integers each.',
    outputFormat: 'A single integer.',
    constraints: ['1 <= R, C <= 300'],
    samples: [{ input: '2 3\n4 7 8\n8 8 7\n', output: '2\n', explanation: 'There is a 7 in each row.' }],
    simple: 'Two loops visit every cell. Add 1 whenever the cell holds a 7.',
    hints: ['Outer loop over rows, inner loop over columns.'],
    approach: 'Nested loops with a counter.',
    time: 'O(R x C)',
    space: 'O(1)',
    python: `import sys
data = sys.stdin.read().split()
r, c = int(data[0]), int(data[1])
print(sum(1 for x in data[2:2 + r * c] if int(x) == 7))
`,
    tests: ['1 1\n7\n', '1 1\n3\n', '2 2\n7 7\n7 7\n', grid(141, 3, 4, 5, 9), grid(142, 20, 20, 1, 10), grid(143, 300, 300, 0, 9)],
  }),
  mk({
    slug: 'pdf-2d-second-row-sum',
    title: 'Sum of the Second Row',
    difficulty: 'Easy',
    topic: 'arrays-hashing',
    statement: 'Print the sum of the numbers in the second row (row number 1 when counting from 0) of a 2D array.',
    inputFormat: 'Line 1: R and C (R is at least 2). Then R lines with C integers each.',
    outputFormat: 'A single integer.',
    constraints: ['2 <= R <= 300', '1 <= C <= 300', '-1000 <= value <= 1000'],
    samples: [{ input: '3 3\n1 4 9\n11 4 3\n2 2 3\n', output: '18\n', explanation: '11 + 4 + 3 = 18.' }],
    simple: 'matrix[1] is the second row. Add up its C numbers.',
    hints: ['Rows are counted from 0, so the second row is row 1.'],
    approach: 'Sum matrix[1][0..C-1].',
    time: 'O(C)',
    python: `import sys
data = sys.stdin.read().split()
r, c = int(data[0]), int(data[1])
print(sum(int(x) for x in data[2 + c:2 + 2 * c]))
`,
    tests: ['2 1\n5\n-4\n', '3 3\n1 4 9\n11 4 3\n2 2 3\n', grid(151, 2, 5, -1000, 1000), grid(152, 10, 10, -1000, 1000), grid(153, 300, 300, -1000, 1000)],
  }),

  /* ---- Bit Manipulation Questions ---- */
  mk({
    slug: 'pdf-bit-xor-itself',
    title: 'x XOR x',
    difficulty: 'Easy',
    topic: 'bits-math',
    statement: 'Given an integer x, print the value of x ^ x (x XOR x). Then think about why it is always the same.',
    inputFormat: 'A single integer x.',
    outputFormat: 'A single integer.',
    constraints: ['-10^9 <= x <= 10^9'],
    samples: [{ input: '5\n', output: '0\n', explanation: 'XOR gives 1 only where the two bits differ. A number never differs from itself, so every bit becomes 0.' }],
    simple: 'XOR compares bit by bit and keeps a 1 only where the bits differ. Both numbers are identical, so the answer is always 0.',
    hints: ['Use the ^ operator.'],
    approach: 'x ^ x = 0 for every x.',
    time: 'O(1)',
    python: `x = int(input())
print(x ^ x)
`,
    tests: ['0\n', '1\n', '5\n', '-1\n', '1000000000\n', '-1000000000\n'],
  }),
  mk({
    slug: 'pdf-bit-swap-xor',
    title: 'Swap Two Numbers Without a Third Variable',
    difficulty: 'Easy',
    topic: 'bits-math',
    statement: 'Given two integers a and b, swap them without using a third variable (use XOR) and print them as "a b" after the swap.',
    inputFormat: 'A single line with a and b.',
    outputFormat: 'The two numbers after swapping, separated by a space.',
    constraints: ['-10^9 <= a, b <= 10^9'],
    samples: [{ input: '3 8\n', output: '8 3\n', explanation: 'a = a ^ b; b = a ^ b; a = a ^ b.' }],
    simple: 'a ^= b, then b ^= a, then a ^= b swaps them. After the first step a holds "a XOR b"; XOR with b gives the old a; XOR that with a gives the old b.',
    hints: ['Three XOR lines are enough.'],
    approach: 'a ^= b; b ^= a; a ^= b.',
    time: 'O(1)',
    python: `a, b = map(int, input().split())
a ^= b
b ^= a
a ^= b
print(a, b)
`,
    tests: ['3 8\n', '5 5\n', '0 7\n', '-4 9\n', '1000000000 -1000000000\n', '-1 -2\n'],
  }),
  mk({
    slug: 'pdf-bit-add-one',
    title: 'Add One Using Bitwise NOT',
    difficulty: 'Medium',
    topic: 'bits-math',
    statement: 'Print n + 1 without using the + operator, using the bitwise NOT operator (~) and a minus sign. Hint: -(~n) equals n + 1.',
    inputFormat: 'A single integer n.',
    outputFormat: 'n + 1.',
    constraints: ['-10^9 <= n <= 10^9'],
    samples: [{ input: '5\n', output: '6\n', explanation: '~5 = -6 and -(-6) = 6.' }],
    simple: 'In two\'s complement, ~n = -n - 1. So -(~n) = n + 1.',
    hints: ['~n flips every bit of n.'],
    approach: 'print(-(~n)).',
    time: 'O(1)',
    python: `n = int(input())
print(-(~n))
`,
    tests: ['0\n', '5\n', '-1\n', '-5\n', '999999999\n', '-1000000000\n'],
  }),
  mk({
    slug: 'pdf-bit-to-lower',
    title: 'Uppercase to Lowercase Using Bits',
    difficulty: 'Medium',
    topic: 'bits-math',
    statement: 'Given a word made of English letters, print it with every letter in lowercase. The trick: in ASCII an uppercase letter and its lowercase form differ only in one bit (the value 32), so ch | 32 gives the lowercase letter and ch | 32 leaves a lowercase letter unchanged.',
    inputFormat: 'A single word of English letters (upper or lower case).',
    outputFormat: 'The word in lowercase.',
    constraints: ['1 <= length <= 1000'],
    samples: [{ input: 'ApnaCollege\n', output: 'apnacollege\n', explanation: '"A" is 65 and "a" is 97. 65 | 32 = 97.' }],
    simple: 'A is 01000001 and a is 01100001. Setting the 32 bit turns a capital into a small letter.',
    hints: ['Use ord() or the char code, OR it with 32, and turn it back into a character.'],
    approach: 'For each letter: chr(ord(ch) | 32).',
    time: 'O(n)',
    python: `s = input().strip()
print("".join(chr(ord(ch) | 32) for ch in s))
`,
    tests: ['A\n', 'a\n', 'ApnaCollege\n', 'HELLO\n', 'hello\n', 'MiXeDcAsE\n', `${'Zz'.repeat(300)}\n`],
  }),

  /* ---- ArrayList Questions ---- */
  mk({
    slug: 'pdf-al-monotonic',
    title: 'Monotonic ArrayList',
    difficulty: 'Easy',
    topic: 'arrays-hashing',
    statement: 'A list is monotonic if it is entirely non-decreasing or entirely non-increasing. Print true if the given list is monotonic, otherwise false.',
    inputFormat: 'Line 1: N. Line 2: N integers.',
    outputFormat: 'true or false.',
    constraints: ['1 <= N <= 100000', '-10^5 <= value <= 10^5'],
    samples: [{ input: '4\n1 2 2 3\n', output: 'true\n', explanation: 'Never goes down.' }, { input: '4\n6 5 4 4\n', output: 'true\n', explanation: 'Never goes up.' }, { input: '3\n1 3 2\n', output: 'false\n', explanation: 'Goes up, then down.' }],
    simple: 'Walk through neighbours. If you ever see a rise AND ever see a fall, the list is not monotonic.',
    hints: ['Keep two flags: seenRise and seenFall.'],
    approach: 'One pass: compare each pair of neighbours and note if there was an increase and a decrease. Monotonic if not both.',
    time: 'O(n)',
    python: `import sys
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
up = any(a[i] < a[i + 1] for i in range(n - 1))
down = any(a[i] > a[i + 1] for i in range(n - 1))
print("false" if up and down else "true")
`,
    tests: ['1\n5\n', '4\n1 2 2 3\n', '4\n6 5 4 4\n', '3\n1 3 2\n', '3\n5 5 5\n', `5\n${[1, 2, 3, 2, 1].join(' ')}\n`, arrayInput(Array.from({ length: 1000 }, (_, i) => i * 2)), arr(161, 1000, -100000, 100000)],
  }),
  mk({
    slug: 'pdf-al-lonely-numbers',
    title: 'Lonely Numbers',
    difficulty: 'Medium',
    topic: 'arrays-hashing',
    statement: 'A number x is lonely if it appears exactly once in the list, and neither x - 1 nor x + 1 appears in the list. Print all lonely numbers in increasing order. If there are none, print -1.',
    inputFormat: 'Line 1: N. Line 2: N integers.',
    outputFormat: 'The lonely numbers in increasing order, separated by spaces, or -1.',
    constraints: ['1 <= N <= 100000', '0 <= value <= 10^6'],
    samples: [{ input: '4\n10 6 5 8\n', output: '8 10\n', explanation: '10 and 8 appear once and have no neighbour values. 5 and 6 are neighbours of each other.' }, { input: '4\n1 3 5 3\n', output: '1 5\n', explanation: '3 appears twice so it is not lonely.' }],
    simple: 'Count how many times each value appears (a hash map). Then for each value that appears once, check that value-1 and value+1 are not in the map.',
    hints: ['Use a map from value to count.'],
    approach: 'Count occurrences. A value is lonely if count == 1 and neither neighbour value is present. Sort the result.',
    time: 'O(n log n)',
    space: 'O(n)',
    python: `import sys
from collections import Counter
data = sys.stdin.read().split()
n = int(data[0])
c = Counter(int(x) for x in data[1:1 + n])
res = sorted(x for x, k in c.items() if k == 1 and x - 1 not in c and x + 1 not in c)
print(*res) if res else print(-1)
`,
    tests: ['1\n4\n', '4\n10 6 5 8\n', '4\n1 3 5 3\n', '3\n1 2 3\n', '2\n4 4\n', arr(171, 20, 0, 40), arr(172, 1000, 0, 100000), arr(173, 100000, 0, 1000000)],
  }),
  mk({
    slug: 'pdf-al-most-frequent-after-key',
    title: 'Most Frequent Number Following a Key',
    difficulty: 'Easy',
    topic: 'arrays-hashing',
    statement: 'You are given a list and a number key that appears in it. For every value target, count how many times target comes IMMEDIATELY after key (positions i and i+1 with list[i] == key and list[i+1] == target). Print the target with the largest count. If two targets tie, print the smaller one.',
    inputFormat: 'Line 1: N and key. Line 2: N integers.',
    outputFormat: 'A single integer.',
    constraints: ['2 <= N <= 1000', '1 <= value <= 1000', 'key appears at least once before the last position'],
    samples: [{ input: '5 1\n1 100 200 1 100\n', output: '100\n', explanation: '100 follows a 1 twice.' }, { input: '5 2\n2 2 2 2 3\n', output: '2\n', explanation: '2 follows a 2 three times; 3 follows a 2 once.' }],
    simple: 'Walk through the list. Whenever list[i] equals the key, add 1 to the count of list[i+1]. At the end pick the value with the biggest count.',
    hints: ['A map from value to count works well; stop at the second-to-last position.'],
    approach: 'for i in 0..n-2: if a[i] == key, count[a[i+1]]++. Answer: the largest count (smallest value on a tie).',
    time: 'O(n)',
    space: 'O(n)',
    python: `import sys
from collections import Counter
data = sys.stdin.read().split()
n, key = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
c = Counter(a[i + 1] for i in range(n - 1) if a[i] == key)
print(min(c, key=lambda t: (-c[t], t)))
`,
    tests: ['2 1\n1 9\n', '5 1\n1 100 200 1 100\n', '5 2\n2 2 2 2 3\n', `20 3\n${new Rng(181).ints(18, 1, 4).concat([3, 2]).join(' ')}\n`, `200 5\n${new Rng(182).ints(199, 1, 6).concat([5]).join(' ')}\n`, `1000 7\n${[7, ...new Rng(183).ints(998, 1, 12), 7].join(' ')}\n`],
  }),
];
