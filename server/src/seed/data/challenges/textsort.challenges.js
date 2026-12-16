import { Rng } from './helpers.js';

const PY = `import sys
data = sys.stdin.read().split()
`;

const words = (seed, n, len, alphabet = 'abcd') => {
  const r = new Rng(seed);
  return Array.from({ length: n }, () => r.word(r.int(1, len), alphabet));
};
const nums = (seed, n, low, high) => new Rng(seed).ints(n, low, high);
const arr = (values) => `${values.length}\n${values.join(' ')}\n`;

/** Strings, sorting and searching problems. */
export const textSortChallenges = [
  {
    slug: 's-palindrome',
    title: 'Is the String a Palindrome?',
    difficulty: 'Easy',
    topic: 'strings',
    statement: 'Given a word (lowercase letters only), print YES if it reads the same forwards and backwards, otherwise NO.',
    inputFormat: 'One string S.',
    outputFormat: 'YES or NO.',
    constraints: ['1 <= |S| <= 100000'],
    samples: [{ input: 'level\n', output: 'YES\n', explanation: 'level reversed is level.' }, { input: 'code\n', output: 'NO\n', explanation: 'code reversed is edoc.' }],
    simple: `Put one finger on the first letter and another on the last. If they match, move both inwards and check again. If any pair does not match, it is not a palindrome.

You only need to check half the word. Two pointers, O(N).`,
    hints: ['Compare s[i] with s[n - 1 - i].', 'Stop at the first mismatch.'],
    approach: 'Two pointers from both ends. O(N).',
    time: 'O(N)',
    space: 'O(1)',
    python: `${PY}s = data[0]\nprint('YES' if s == s[::-1] else 'NO')\n`,
    tests: ['a\n', 'ab\n', 'aa\n', 'level\n', 'code\n', `${'ab'.repeat(50000)}\n`, `${'a'.repeat(99999)}b\n`, `${'abc'.repeat(16666)}${'cba'.repeat(16666)}\n`],
  },
  {
    slug: 's-largest-string',
    title: 'Largest Word in the Dictionary',
    difficulty: 'Easy',
    topic: 'strings',
    statement: 'Given N lowercase words, print the one that comes last in dictionary (alphabetical) order.',
    inputFormat: 'First line: N. Second line: N words separated by spaces.',
    outputFormat: 'One word.',
    constraints: ['1 <= N <= 1000', '1 <= length <= 20'],
    samples: [{ input: '3\napple banana cherry\n', output: 'cherry\n', explanation: 'cherry is last alphabetically.' }],
    simple: `Words are compared like in a dictionary: letter by letter from the left. "apple" < "banana" because a comes before b. If one word is the start of another, the shorter one is smaller ("car" < "card").

Keep a variable "best". For each word, if it is bigger than best, replace best. Most languages compare strings directly: compareTo() in Java, > in Python.`,
    hints: ['Keep a running maximum.', 'Use string comparison (compareTo / >).'],
    approach: 'Linear scan keeping the lexicographic maximum.',
    time: 'O(N x L)',
    space: 'O(1)',
    python: `${PY}n = int(data[0])\nprint(max(data[1:1 + n]))\n`,
    tests: ['1\nz\n', '2\nab a\n', '3\napple banana cherry\n', `5\ncar card cart ca c\n`, ...[181, 182, 183].map((seed) => `50\n${words(seed, 50, 8).join(' ')}\n`)],
  },
  {
    slug: 's-compress',
    title: 'String Compression',
    difficulty: 'Easy',
    topic: 'strings',
    statement: 'Compress a string by replacing each run of the same letter with the letter followed by its count. A letter that appears once in a row has no count.',
    inputFormat: 'One string S of lowercase letters.',
    outputFormat: 'The compressed string.',
    constraints: ['1 <= |S| <= 100000'],
    samples: [{ input: 'aaabbc\n', output: 'a3b2c\n', explanation: 'aaa -> a3, bb -> b2, c -> c.' }],
    simple: `Walk along the string. For each letter, count how many times in a row it repeats.

Write the letter. If the count is more than 1, write the count too. Then jump to the first different letter.

Careful: counts can be 2 digits (like a12), so write the whole number, not one character.`,
    hints: ['Use an inner loop that counts equal neighbours.', 'Only append the number when the run length is above 1.'],
    approach: 'Single pass counting runs. O(N).',
    time: 'O(N)',
    space: 'O(N)',
    python: `${PY}s = data[0]
out = []
i = 0
while i < len(s):
    j = i
    while j < len(s) and s[j] == s[i]:
        j += 1
    out.append(s[i] + (str(j - i) if j - i > 1 else ''))
    i = j
print(''.join(out))
`,
    tests: ['a\n', 'aa\n', 'abc\n', 'aaabbc\n', `${'a'.repeat(12)}b\n`, 'aabbaabb\n', `${'xy'.repeat(1000)}\n`, `${'z'.repeat(100000)}\n`],
  },
  {
    slug: 's-remove-duplicates',
    title: 'Remove Duplicate Letters',
    difficulty: 'Easy',
    topic: 'strings',
    statement: 'Remove repeated letters from a string, keeping only the FIRST occurrence of each letter.',
    inputFormat: 'One string S of lowercase letters.',
    outputFormat: 'The new string.',
    constraints: ['1 <= |S| <= 100000'],
    samples: [{ input: 'appnnacollege\n', output: 'apncoleg\n', explanation: 'Keep only the first a, p, n, c, o, l, e, g.' }],
    simple: `Keep a "seen" table of 26 boxes (one per letter). Go through the string: if a letter is not seen yet, add it to the answer and mark it seen. Otherwise skip it.`,
    hints: ['A boolean array of size 26 works.', 'Append a letter only the first time you see it.'],
    approach: 'Seen-array scan. O(N).',
    time: 'O(N)',
    space: 'O(1)',
    python: `${PY}s = data[0]
seen = set()
out = []
for ch in s:
    if ch not in seen:
        seen.add(ch)
        out.append(ch)
print(''.join(out))
`,
    tests: ['a\n', 'aaaa\n', 'abcabc\n', 'appnnacollege\n', `${'abcdefghijklmnopqrstuvwxyz'.repeat(3846)}\n`, `${'q'.repeat(100000)}\n`],
  },
  {
    slug: 's-reverse-words',
    title: 'Reverse the Words',
    difficulty: 'Easy',
    topic: 'strings',
    statement: 'Given a sentence, print its words in reverse order (the letters of each word stay the same).',
    inputFormat: 'One line: words separated by single spaces.',
    outputFormat: 'The words in reverse order, separated by single spaces.',
    constraints: ['1 <= number of words <= 10000'],
    samples: [{ input: 'i love coding\n', output: 'coding love i\n', explanation: 'Last word first.' }],
    simple: `Split the sentence at the spaces to get a list of words. Walk that list from the end to the start and join the words back with spaces.

Do not reverse the letters, only the order of the words.`,
    hints: ['Split on spaces.', 'Walk the words from last to first.'],
    approach: 'split, reverse, join. O(N).',
    time: 'O(N)',
    space: 'O(N)',
    python: `import sys
print(' '.join(sys.stdin.readline().split()[::-1]))
`,
    tests: ['hello\n', 'i love coding\n', `${words(191, 10, 6).join(' ')}\n`, `${words(192, 10000, 8).join(' ')}\n`],
  },
  {
    slug: 's-anagram',
    title: 'Are They Anagrams?',
    difficulty: 'Easy',
    topic: 'strings',
    statement: 'Two words are anagrams if one can be rearranged into the other. Print YES or NO.',
    inputFormat: 'Two strings A and B (lowercase), on separate lines.',
    outputFormat: 'YES or NO.',
    constraints: ['1 <= |A|, |B| <= 100000'],
    samples: [{ input: 'listen\nsilent\n', output: 'YES\n', explanation: 'Same letters, different order.' }],
    simple: `If two words are anagrams, they have exactly the same letters in the same quantities.

Count the letters of each word (26 boxes) and compare the boxes. Or sort both words and compare them. Counting is O(N), sorting is O(N log N).`,
    hints: ['Different lengths can never be anagrams.', 'Compare letter counts.'],
    approach: 'Frequency arrays of size 26. O(N).',
    time: 'O(N)',
    space: 'O(1)',
    python: `${PY}print('YES' if sorted(data[0]) == sorted(data[1]) else 'NO')\n`,
    tests: ['a\na\n', 'a\nb\n', 'listen\nsilent\n', 'abc\nabcd\n', 'aab\nabb\n', `${'ab'.repeat(50000)}\n${'ba'.repeat(50000)}\n`, `${'a'.repeat(100000)}\n${'a'.repeat(99999)}b\n`],
  },
  {
    slug: 'so-bubble-swaps',
    title: 'Count Bubble Sort Swaps',
    difficulty: 'Easy',
    topic: 'sorting',
    statement: 'Run bubble sort (compare neighbours, swap if the left one is bigger, repeat) on the list and print how many swaps it makes in total.',
    inputFormat: 'First line: N. Second line: N integers.',
    outputFormat: 'One integer.',
    constraints: ['1 <= N <= 2000'],
    samples: [{ input: '4\n4 3 2 1\n', output: '6\n', explanation: 'Every pair is out of order, so 6 swaps.' }],
    simple: `Bubble sort sweeps through the list again and again. In each sweep it compares neighbours and swaps them if they are in the wrong order. The biggest value "bubbles" to the end after each sweep.

Just write it and add 1 to a counter every time you swap. You will see that the number of swaps equals the number of pairs that were out of order.`,
    hints: ['Two loops: sweeps, and neighbour comparisons.', 'Increase the counter only when you swap.'],
    approach: 'Plain bubble sort with a swap counter. O(N^2).',
    time: 'O(N^2)',
    space: 'O(1)',
    python: `${PY}n = int(data[0])
a = [int(v) for v in data[1:1 + n]]
swaps = 0
for i in range(n - 1):
    for j in range(n - 1 - i):
        if a[j] > a[j + 1]:
            a[j], a[j + 1] = a[j + 1], a[j]
            swaps += 1
print(swaps)
`,
    tests: [arr([5]), arr([1, 2, 3]), '4\n4 3 2 1\n', arr(nums(201, 15, -20, 20)), arr(nums(202, 2000, -1000, 1000)), arr(Array.from({ length: 2000 }, (_, i) => 2000 - i))],
  },
  {
    slug: 'so-counting-sort',
    title: 'Counting Sort',
    difficulty: 'Easy',
    topic: 'sorting',
    statement: 'Sort N small numbers (each between 0 and 1000) in increasing order, using counting. N can be large.',
    inputFormat: 'First line: N. Second line: N integers.',
    outputFormat: 'The sorted numbers on one line.',
    constraints: ['1 <= N <= 200000', '0 <= value <= 1000'],
    samples: [{ input: '6\n4 1 3 1 0 4\n', output: '0 1 1 3 4 4\n', explanation: '1 appears twice, 4 appears twice.' }],
    simple: `When all numbers are small, you can sort without comparing anything.

Make a box for every possible value (0 to 1000). Walk the list once and add 1 to the box of each number you see. Then read the boxes from 0 upwards, printing each value as many times as its box says.

That is O(N + range) which beats O(N log N) when the range is small.`,
    hints: ['count[v] += 1 for every number.', 'Then print v, count[v] times, for v from 0 to 1000.'],
    approach: 'Frequency array of size 1001, then rebuild. O(N + 1001).',
    time: 'O(N + K)',
    space: 'O(K)',
    python: `${PY}n = int(data[0])\nprint(*sorted(int(v) for v in data[1:1 + n]))\n`,
    tests: [arr([0]), arr([1000, 0]), '6\n4 1 3 1 0 4\n', arr(nums(211, 50, 0, 5)), arr(nums(212, 200000, 0, 1000))],
  },
  {
    slug: 'so-inversions',
    title: 'Count Inversions',
    difficulty: 'Hard',
    topic: 'sorting',
    statement: 'An inversion is a pair (i, j) with i < j and A[i] > A[j]. Count the inversions in the array.',
    inputFormat: 'First line: N. Second line: N integers.',
    outputFormat: 'One integer (can be large).',
    constraints: ['1 <= N <= 200000'],
    samples: [{ input: '5\n2 4 1 3 5\n', output: '3\n', explanation: 'Pairs: (2,1), (4,1), (4,3).' }],
    simple: `Checking all pairs is O(N^2), too slow for 200000 numbers.

Use merge sort. While merging two sorted halves, if the front of the RIGHT half is smaller than the front of the LEFT half, then that right element is smaller than ALL remaining left elements. Add "number of left elements remaining" to the answer.

So counting inversions is just merge sort with one extra line: O(N log N).`,
    hints: ['Merge sort splits the array and merges sorted halves.', 'While merging, when you take from the right half, add the number of elements still left in the left half.'],
    approach: 'Merge sort with an inversion counter. O(N log N).',
    time: 'O(N log N)',
    space: 'O(N)',
    python: `${PY}n = int(data[0])
a = [int(v) for v in data[1:1 + n]]

def sort_count(arr):
    if len(arr) <= 1:
        return arr, 0
    mid = len(arr) // 2
    left, x = sort_count(arr[:mid])
    right, y = sort_count(arr[mid:])
    merged, i, j, count = [], 0, 0, x + y
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            merged.append(left[i])
            i += 1
        else:
            merged.append(right[j])
            count += len(left) - i
            j += 1
    merged += left[i:] + right[j:]
    return merged, count

print(sort_count(a)[1])
`,
    tests: [arr([1]), arr([2, 1]), '5\n2 4 1 3 5\n', arr(nums(221, 30, -10, 10)), arr(nums(222, 200000, -1000000000, 1000000000)), arr(Array.from({ length: 200000 }, (_, i) => 200000 - i))],
  },
  {
    slug: 'so-first-occurrence',
    title: 'First Occurrence (Binary Search)',
    difficulty: 'Medium',
    topic: 'binary-search',
    statement: 'A sorted array may contain repeated numbers. Print the first index (0-based) where X appears, or -1 if it is absent.',
    inputFormat: 'First line: N and X. Second line: N sorted integers.',
    outputFormat: 'One integer.',
    constraints: ['1 <= N <= 200000'],
    samples: [{ input: '6 3\n1 3 3 3 5 8\n', output: '1\n', explanation: '3 first appears at index 1.' }],
    simple: `Binary search: look at the middle element. If it is too small, the answer is in the right half, otherwise in the left half. Each step halves the work: O(log N).

For the FIRST occurrence: when you find X, do not stop. Save that index as your answer and keep searching the LEFT half for an earlier one.`,
    hints: ['lo = 0, hi = n - 1, mid = (lo + hi) / 2.', 'When a[mid] == X, remember mid and set hi = mid - 1.'],
    approach: 'Binary search that keeps going left after a hit. O(log N).',
    time: 'O(log N)',
    space: 'O(1)',
    python: `${PY}n, x = int(data[0]), int(data[1])
a = [int(v) for v in data[2:2 + n]]
lo, hi, ans = 0, n - 1, -1
while lo <= hi:
    mid = (lo + hi) // 2
    if a[mid] == x:
        ans = mid
        hi = mid - 1
    elif a[mid] < x:
        lo = mid + 1
    else:
        hi = mid - 1
print(ans)
`,
    tests: (() => {
      const make = (seed, n, hit) => {
        const a = nums(seed, n, 0, Math.max(3, n / 4)).sort((p, q) => p - q);
        const x = hit ? a[Math.floor(n / 2)] : -5;
        return `${n} ${x}\n${a.join(' ')}\n`;
      };
      return ['1 5\n5\n', '1 4\n5\n', '6 3\n1 3 3 3 5 8\n', '5 9\n1 2 3 4 5\n', make(231, 40, true), make(232, 40, false), make(233, 200000, true)];
    })(),
  },
  {
    slug: 'so-rotated-search',
    title: 'Search in a Rotated Sorted Array',
    difficulty: 'Medium',
    topic: 'binary-search',
    statement: 'A sorted array of distinct numbers was rotated at an unknown point (for example 4 5 6 1 2 3). Print the index of X, or -1 if it is not there.',
    inputFormat: 'First line: N and X. Second line: N integers.',
    outputFormat: 'One integer.',
    constraints: ['1 <= N <= 200000'],
    samples: [{ input: '6 2\n4 5 6 1 2 3\n', output: '4\n', explanation: '2 is at index 4.' }],
    simple: `After a rotation, the array is made of two sorted pieces. Whichever way you split at mid, at least ONE half is still perfectly sorted.

At each step:
1. Find which half is sorted (compare a[lo] with a[mid]).
2. Check if X lies inside that sorted half. If yes, search there. If not, search the other half.

Still O(log N).`,
    hints: ['If a[lo] <= a[mid] the left half is sorted.', 'Check whether X is between the ends of the sorted half.'],
    approach: 'Binary search choosing the sorted half each time. O(log N).',
    time: 'O(log N)',
    space: 'O(1)',
    python: `${PY}n, x = int(data[0]), int(data[1])
a = [int(v) for v in data[2:2 + n]]
print(a.index(x) if x in a else -1)
`,
    tests: (() => {
      const make = (seed, n, shift, hit) => {
        const set = new Set();
        const r = new Rng(seed);
        while (set.size < n) set.add(r.int(-1000000, 1000000));
        const s = [...set].sort((p, q) => p - q);
        const a = [...s.slice(shift), ...s.slice(0, shift)];
        return `${n} ${hit ? s[Math.floor(n / 3)] : 2000001}\n${a.join(' ')}\n`;
      };
      return ['1 1\n1\n', '1 2\n1\n', '6 2\n4 5 6 1 2 3\n', make(241, 12, 5, true), make(242, 12, 5, false), make(243, 200000, 123456, true), make(244, 200000, 0, true)];
    })(),
  },
];
