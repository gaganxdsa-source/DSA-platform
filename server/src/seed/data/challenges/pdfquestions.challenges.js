import { Rng } from './helpers.js';

const word = (seed, length, alphabet) => `${new Rng(seed).word(length, alphabet)}\n`;
const occurrences = (seed, length, high, key) => {
  const numbers = new Rng(seed).ints(length, 1, high);
  return `${length}\n${numbers.join(' ')}\n${key}\n`;
};

/** Coding versions of the questions in the course "Recursion (Basics) Questions" PDF. (Question 5, Tower of Hanoi, is r-hanoi.) */
export const pdfQuestionChallenges = [
  {
    slug: 'pdf-rec-all-occurrences',
    title: 'All Occurrences of a Key',
    difficulty: 'Easy',
    topic: 'recursion',
    statement: 'Given an array of N integers and a number key, print every index (starting from 0) where key occurs, from left to right. Use a recursive function. If key is not in the array, print -1.',
    inputFormat: 'Line 1: N. Line 2: N integers. Line 3: the key.',
    outputFormat: 'The indices separated by spaces, or -1 if there are none.',
    constraints: ['1 <= N <= 1000', '1 <= arr[i], key <= 10^9'],
    samples: [{ input: '9\n3 2 4 5 6 2 7 2 2\n2\n', output: '1 5 7 8\n', explanation: '2 appears at indices 1, 5, 7 and 8.' }],
    simple: `Walk along the array one index at a time, and let a smaller copy of the function handle the rest.

- Base case: when i has gone past the last index, there is nothing left. Stop.
- If arr[i] equals the key, record i.
- Then call the same function for i + 1.

Finding the key must NOT stop the walk: more copies may follow.`,
    hints: ['Write find(i): look at arr[i], then call find(i + 1).', 'Collect the indices in a list and print them at the end (or print as you go).'],
    approach: 'find(i): if i == n return; if arr[i] == key add i; find(i + 1). Print -1 when nothing was found.',
    time: 'O(n)',
    space: 'O(n) stack',
    python: `import sys
sys.setrecursionlimit(100000)
data = sys.stdin.read().split()
n = int(data[0])
arr = [int(x) for x in data[1:1 + n]]
key = int(data[1 + n])
found = []

def find(i):
    if i == n:
        return
    if arr[i] == key:
        found.append(i)
    find(i + 1)

find(0)
print(*found) if found else print(-1)
`,
    tests: ['1\n5\n5\n', '1\n5\n6\n', '5\n1 2 3 4 5\n9\n', '6\n7 7 7 7 7 7\n7\n', occurrences(1, 10, 3, 2), occurrences(2, 50, 5, 4), occurrences(3, 1000, 4, 1)],
  },
  {
    slug: 'pdf-rec-number-to-words',
    title: 'Number to English Words',
    difficulty: 'Easy',
    topic: 'recursion',
    statement: 'Given a positive integer, print each of its digits as an English word, left to right, separated by single spaces (for example 2019 becomes "two zero one nine"). Use a recursive function.',
    inputFormat: 'A single positive integer N.',
    outputFormat: 'The digit words separated by spaces, all lower case.',
    constraints: ['1 <= N <= 10^9'],
    samples: [{ input: '1947\n', output: 'one nine four seven\n', explanation: '1, 9, 4, 7 spoken one by one.' }],
    simple: `Numbers give you their LAST digit easily (n % 10) but the words must come out FIRST digit first.

The trick: let the recursion deal with the leading digits (n // 10) first, and only then say the last digit on the way back.

- Base case: n == 0, nothing to say.
- Recursive step: speak(n // 10), then say the word for n % 10.`,
    hints: ['Keep a list of words: zero, one, two ... nine.', 'Call the function on n // 10 BEFORE you print the last digit.'],
    approach: 'speak(n): if n == 0 return; speak(n // 10); append words[n % 10]. Join with spaces at the end.',
    time: 'O(d) for d digits',
    space: 'O(d) stack',
    python: `import sys
words = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"]
out = []

def speak(n):
    if n == 0:
        return
    speak(n // 10)
    out.append(words[n % 10])

speak(int(sys.stdin.read().split()[0]))
print(" ".join(out))
`,
    tests: ['1\n', '9\n', '10\n', '2019\n', '1947\n', '100\n', '1000000000\n', '987654321\n', '505\n'],
  },
  {
    slug: 'pdf-rec-string-length',
    title: 'Length of a String (Recursion)',
    difficulty: 'Easy',
    topic: 'recursion',
    statement: 'Given a string with no spaces, print its length. Write a recursive function that does not use a built-in length function in its logic.',
    inputFormat: 'A single string of lower case letters.',
    outputFormat: 'One integer, the length.',
    constraints: ['1 <= length <= 1000'],
    samples: [{ input: 'code\n', output: '4\n', explanation: 'c, o, d, e.' }],
    simple: `The length of a string is: 1 (for its first letter) + the length of everything after that letter.

- Base case: the empty string has length 0.
- Recursive step: 1 + length(rest of the string).

Each call peels one letter off, so a string of n letters makes n + 1 calls.`,
    hints: ['Pass an index i instead of cutting the string each time.', 'When i reaches the end of the string, return 0.'],
    approach: 'length(i): if i == len(s) return 0; return 1 + length(i + 1). (A real solution may use s[i:] or an index.)',
    time: 'O(n)',
    space: 'O(n) stack',
    python: `import sys
sys.setrecursionlimit(100000)
s = sys.stdin.readline().strip()

def length(i):
    if i == len(s):
        return 0
    return 1 + length(i + 1)

print(length(0))
`,
    tests: ['a\n', 'ab\n', 'code\n', 'recursion\n', word(11, 100, 'abcdefghij'), word(12, 500, 'xyz'), word(13, 1000, 'abcdefghijklmnopqrstuvwxyz')],
  },
  {
    slug: 'pdf-rec-same-end-substrings',
    title: 'Substrings with the Same First and Last Letter',
    difficulty: 'Medium',
    topic: 'recursion',
    statement: 'Given a string S, count all contiguous substrings that start and end with the same character. Single letters count, and two substrings with the same text at different places count separately.',
    inputFormat: 'A single string S of lower case letters.',
    outputFormat: 'One integer, the count.',
    constraints: ['1 <= |S| <= 1000'],
    samples: [
      { input: 'abcab\n', output: '7\n', explanation: 'a, b, c, a, b (5 single letters), abca and bcab.' },
      { input: 'aba\n', output: '4\n', explanation: 'a, b, a and aba.' },
    ],
    simple: `Name the answer for the part of the string from i to j: count(i, j).

The substrings inside S[i..j] are:
- everything inside S[i+1..j] (drop the first letter),
- plus everything inside S[i..j-1] (drop the last letter),
- minus what those two share, which is everything inside S[i+1..j-1],
- plus S[i..j] itself, when its first and last letters match.

- Base case: i > j is 0 substrings, and i == j is exactly 1 (a single letter).

There is a much shorter way too: if a letter appears k times, any two of its positions (and each position alone) make a good substring.`,
    hints: ['Try small cases by hand: "aa" gives 3, "aaa" gives 6.', 'For a faster way, count how often each letter appears.'],
    approach: 'Recursion: count(i, j) = count(i+1, j) + count(i, j-1) - count(i+1, j-1) + (S[i] == S[j]). With memory it is O(n^2). Counting letters (k letters give k(k+1)/2) is O(n).',
    time: 'O(n)',
    space: 'O(1)',
    python: `import sys
from collections import Counter
s = sys.stdin.readline().strip()
print(sum(c * (c + 1) // 2 for c in Counter(s).values()))
`,
    tests: ['a\n', 'ab\n', 'aa\n', 'aaa\n', 'abca\n', word(21, 30, 'abc'), word(22, 200, 'ab'), word(23, 1000, 'abcdefghijklmnopqrstuvwxyz'), `${'a'.repeat(1000)}\n`],
  },
];
