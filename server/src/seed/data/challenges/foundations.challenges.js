import { Rng, arrayInput } from './helpers.js';

const PY = `import sys
data = sys.stdin.read().split()
`;

/** Time complexity and bit manipulation: short problems where the efficient idea is the whole point. */
export const foundationChallenges = [
  {
    slug: 't-sum-n',
    title: 'Sum of 1 to N (huge N)',
    difficulty: 'Easy',
    topic: 'complexity',
    statement: 'Given N, print 1 + 2 + ... + N. N can be as large as 10^18, so a loop will be far too slow.',
    inputFormat: 'A single integer N.',
    outputFormat: 'One integer: the sum.',
    constraints: ['1 <= N <= 10^18'],
    samples: [{ input: '5\n', output: '15\n', explanation: '1+2+3+4+5 = 15.' }],
    simple: `A computer does roughly 100 million simple steps per second. A loop to 10^18 would take hundreds of years.

So use the school formula instead: the sum of 1..N is N x (N + 1) / 2. One step, no loop. That is "constant time", written O(1).

Tip for C++/Java: use a 64-bit type (long / long long). N x (N+1) can be bigger than 10^18, so divide the even one first, or use Python.`,
    hints: ['Do not loop. Remember the formula for the sum of the first N numbers.', 'In Java use long. N*(N+1) can overflow a 64-bit number for N = 10^18, so use BigInteger or reduce first.'],
    approach: 'Use N*(N+1)/2. O(1) time.',
    time: 'O(1)',
    space: 'O(1)',
    python: `${PY}n = int(data[0])\nprint(n * (n + 1) // 2)\n`,
    tests: ['1\n', '2\n', '10\n', '1000000\n', '1000000000\n', '1000000000000000000\n', '123456789012345678\n'],
  },
  {
    slug: 't-count-divisors',
    title: 'Count the Divisors',
    difficulty: 'Medium',
    topic: 'complexity',
    statement: 'Given N, print how many positive numbers divide N exactly. N can be up to 10^12.',
    inputFormat: 'A single integer N.',
    outputFormat: 'One integer: the number of divisors of N.',
    constraints: ['1 <= N <= 10^12'],
    samples: [{ input: '12\n', output: '6\n', explanation: 'Divisors of 12: 1, 2, 3, 4, 6, 12.' }],
    simple: `Checking every number from 1 to N is O(N). For N = 10^12 that is far too slow.

The trick: divisors come in pairs. If 3 divides 12, then 12 / 3 = 4 also divides 12. So you only need to check numbers up to the square root of N (10^6 for 10^12), and count both numbers of each pair.

Careful with perfect squares: for N = 36, the pair (6, 6) is one divisor, not two.`,
    hints: ['Loop i from 1 while i * i <= N.', 'If i divides N, add 2 (for i and N / i), but add only 1 when i == N / i.'],
    approach: 'Loop i up to sqrt(N). Each i that divides N contributes i and N/i (once if equal). O(sqrt N).',
    time: 'O(sqrt N)',
    space: 'O(1)',
    python: `${PY}n = int(data[0])
count = 0
i = 1
while i * i <= n:
    if n % i == 0:
        count += 1 if i * i == n else 2
    i += 1
print(count)
`,
    tests: ['1\n', '2\n', '36\n', '97\n', '1000000\n', '999999999989\n', '963761198400\n', '1000000000000\n'],
  },
  {
    slug: 't-pair-count',
    title: 'Count Pairs With Sum K',
    difficulty: 'Medium',
    topic: 'complexity',
    statement: 'Given an array of N integers and a number K, count the pairs (i, j) with i < j and A[i] + A[j] = K.',
    inputFormat: 'First line: N and K. Second line: N integers.',
    outputFormat: 'One integer: the number of pairs.',
    constraints: ['1 <= N <= 200000', '-10^9 <= A[i], K <= 10^9'],
    samples: [{ input: '5 6\n1 5 3 3 4\n', output: '2\n', explanation: 'Pairs: (1,5) and (3,3).' }],
    simple: `The slow way checks every pair: N x N steps. For N = 200000 that is 40 billion, far too slow.

The fast way: walk through the array once. For each number x, you need a partner K - x. Keep a tally (a dictionary) of how many times each number has appeared so far. Add the tally of K - x to your answer, then add x to the tally.

One pass, so O(N).`,
    hints: ['For each x you need K - x. How many times have you already seen it?', 'Use a dictionary / HashMap of counts. Update it AFTER counting pairs for x.'],
    approach: 'Single pass with a frequency map. Add freq[K - x] then increment freq[x]. O(N).',
    time: 'O(N)',
    space: 'O(N)',
    python: `${PY}n, k = int(data[0]), int(data[1])
seen = {}
total = 0
for x in map(int, data[2:2 + n]):
    total += seen.get(k - x, 0)
    seen[x] = seen.get(x, 0) + 1
print(total)
`,
    tests: [
      '1 5\n5\n',
      '4 4\n2 2 2 2\n',
      '6 0\n-1 1 -2 2 0 0\n',
      (() => { const r = new Rng(11); return `2000 50\n${r.ints(2000, 0, 100).join(' ')}\n`; })(),
      (() => { const r = new Rng(12); return `200000 0\n${r.ints(200000, -1000, 1000).join(' ')}\n`; })(),
      (() => { const r = new Rng(13); return `200000 1000000000\n${r.ints(200000, 0, 1000000000).join(' ')}\n`; })(),
    ],
  },
  {
    slug: 'b-binary',
    title: 'Print in Binary',
    difficulty: 'Easy',
    topic: 'bits-math',
    statement: 'Given a non-negative integer N, print its binary form without leading zeros (print 0 for N = 0).',
    inputFormat: 'A single integer N.',
    outputFormat: 'The binary string.',
    constraints: ['0 <= N <= 10^18'],
    samples: [{ input: '10\n', output: '1010\n', explanation: '10 = 8 + 2 = 1010.' }],
    simple: `Binary is counting with only 0 and 1. Each place is worth double the one on its right: ... 8, 4, 2, 1.

To write N in binary, keep dividing by 2. The remainders (0 or 1), read from last to first, are the answer. Example: 10 -> remainders 0,1,0,1 -> read backwards: 1010.

The same idea with bits: the last bit is N & 1, then shift right (N >> 1) and repeat.`,
    hints: ['N % 2 (or N & 1) gives the last bit.', 'Collect the bits, then reverse them. Remember N = 0 prints 0.'],
    approach: 'Repeatedly take n & 1, then n >>= 1. Reverse the collected bits.',
    time: 'O(log N)',
    space: 'O(log N)',
    python: `${PY}n = int(data[0])\nprint(bin(n)[2:])\n`,
    tests: ['0\n', '1\n', '2\n', '7\n', '8\n', '255\n', '1000000007\n', '1000000000000000000\n'],
  },
  {
    slug: 'b-ith-bit-ops',
    title: 'Get, Set, Clear and Toggle a Bit',
    difficulty: 'Easy',
    topic: 'bits-math',
    statement: 'Given N and a position i (0 is the rightmost bit), print four numbers on four lines: the value of bit i, N with bit i set to 1, N with bit i cleared to 0, and N with bit i flipped.',
    inputFormat: 'One line with two integers N and i.',
    outputFormat: 'Four lines: get, set, clear, toggle.',
    constraints: ['0 <= N <= 10^9', '0 <= i <= 30'],
    samples: [{ input: '10 2\n', output: '0\n14\n10\n14\n', explanation: '10 is 1010. Bit 2 is 0. Setting it gives 1110 = 14. Clearing it leaves 1010 = 10. Flipping it gives 14.' }],
    simple: `Make a "mask": a number with only the bit you care about switched on. That is 1 << i.

- Get: (N & mask) != 0 tells if the bit is on.
- Set: N | mask  (OR forces the bit on).
- Clear: N & ~mask  (AND with the opposite mask forces it off).
- Toggle: N ^ mask  (XOR flips it).

These four moves are the building blocks of every bit-trick question.`,
    hints: ['mask = 1 << i.', 'Use AND for get, OR for set, AND with ~mask for clear, XOR for toggle.'],
    approach: 'Build mask = 1 << i, then apply & | & ~ ^ as described.',
    time: 'O(1)',
    space: 'O(1)',
    python: `${PY}n, i = int(data[0]), int(data[1])
mask = 1 << i
print(1 if n & mask else 0)
print(n | mask)
print(n & ~mask)
print(n ^ mask)
`,
    tests: ['0 0\n', '10 2\n', '10 1\n', '255 7\n', '255 8\n', '1000000000 30\n', '1073741823 29\n', '5 0\n'],
  },
  {
    slug: 'b-power-of-two',
    title: 'Is It a Power of 2?',
    difficulty: 'Easy',
    topic: 'bits-math',
    statement: 'Given N, print YES if N is a power of 2 (1, 2, 4, 8, ...), otherwise print NO.',
    inputFormat: 'A single integer N.',
    outputFormat: 'YES or NO.',
    constraints: ['0 <= N <= 10^18'],
    samples: [{ input: '16\n', output: 'YES\n', explanation: '16 = 2^4.' }, { input: '18\n', output: 'NO\n', explanation: '18 is not a power of two.' }],
    simple: `A power of two in binary has exactly ONE bit set: 1, 10, 100, 1000...

The trick: N - 1 flips all the bits after that one bit. So N & (N - 1) is 0 only for powers of two.

Example: 8 = 1000, 7 = 0111, 8 & 7 = 0000 -> YES. 6 = 110, 5 = 101, 6 & 5 = 100 -> NO.

Do not forget N = 0 (it is NOT a power of two).`,
    hints: ['Look at N & (N - 1).', 'Check N > 0 separately.'],
    approach: 'N > 0 and (N & (N - 1)) == 0.',
    time: 'O(1)',
    space: 'O(1)',
    python: `${PY}n = int(data[0])\nprint('YES' if n > 0 and n & (n - 1) == 0 else 'NO')\n`,
    tests: ['0\n', '1\n', '2\n', '3\n', '64\n', '65\n', '1073741824\n', '1000000000000000000\n', '576460752303423488\n'],
  },
  {
    slug: 'b-count-set-bits',
    title: 'Count the Set Bits',
    difficulty: 'Easy',
    topic: 'bits-math',
    statement: 'Given N, print how many bits are 1 in its binary form.',
    inputFormat: 'A single integer N.',
    outputFormat: 'One integer.',
    constraints: ['0 <= N <= 10^18'],
    samples: [{ input: '13\n', output: '3\n', explanation: '13 = 1101 has three 1s.' }],
    simple: `Look at the binary number and count the 1s. 13 is 1101, so the answer is 3.

Easy way: check the last bit (N & 1), add it to the count, then shift right. Repeat until N is 0.

Clever way: N & (N - 1) removes the lowest 1 bit. Count how many times you can do it before reaching 0.`,
    hints: ['Check the last bit with n & 1, then shift n right.', 'Or keep doing n = n & (n - 1) and count the steps.'],
    approach: 'Loop: count += n & 1; n >>= 1. O(log N).',
    time: 'O(log N)',
    space: 'O(1)',
    python: `${PY}print(bin(int(data[0])).count('1'))\n`,
    tests: ['0\n', '1\n', '7\n', '8\n', '255\n', '1023\n', '1000000007\n', '1000000000000000000\n'],
  },
  {
    slug: 'b-missing-number',
    title: 'Find the Missing Number',
    difficulty: 'Easy',
    topic: 'bits-math',
    statement: 'You are given N distinct numbers taken from 0, 1, ..., N. Exactly one number from that range is missing. Print it.',
    inputFormat: 'First line: N. Second line: N distinct integers.',
    outputFormat: 'The missing number.',
    constraints: ['1 <= N <= 100000'],
    samples: [{ input: '3\n3 0 1\n', output: '2\n', explanation: 'The range is 0..3 and 2 is absent.' }],
    simple: `XOR has a magic property: a ^ a = 0 and a ^ 0 = a. So if you XOR the same number twice it vanishes.

XOR together all numbers 0..N, and then XOR all the numbers you were given. Everything that appears twice cancels out. Only the missing number is left.

(You could also use the sum formula N x (N + 1) / 2 minus the sum of the array.)`,
    hints: ['XOR of x with itself is 0.', 'XOR all of 0..N with all array elements.'],
    approach: 'result = XOR of 0..N XOR XOR of the array. Pairs cancel, leaving the missing value.',
    time: 'O(N)',
    space: 'O(1)',
    python: `${PY}n = int(data[0])
x = 0
for i in range(n + 1):
    x ^= i
for v in data[1:1 + n]:
    x ^= int(v)
print(x)
`,
    tests: (() => {
      const make = (seed, n) => {
        const r = new Rng(seed);
        const all = Array.from({ length: n + 1 }, (_, i) => i);
        all.splice(r.int(0, n), 1);
        for (let i = all.length - 1; i > 0; i--) { const j = r.int(0, i); [all[i], all[j]] = [all[j], all[i]]; }
        return arrayInput(all);
      };
      return ['1\n1\n', '1\n0\n', make(21, 5), make(22, 100), make(23, 100000), '2\n0 2\n'];
    })(),
  },
  {
    slug: 'b-fast-power',
    title: 'Fast Power with Modulo',
    difficulty: 'Medium',
    topic: 'bits-math',
    statement: 'Given A, B and M, print (A to the power B) mod M. B can be as large as 10^18, so multiplying B times is impossible.',
    inputFormat: 'One line with three integers A, B, M.',
    outputFormat: 'One integer.',
    constraints: ['1 <= A <= 10^9', '0 <= B <= 10^18', '1 <= M <= 10^9'],
    samples: [{ input: '2 10 1000\n', output: '24\n', explanation: '2^10 = 1024, and 1024 mod 1000 = 24.' }],
    simple: `A normal loop does B multiplications. Fast exponentiation needs only about 60.

Idea: look at B in binary. If B is 13 = 1101, then A^13 = A^8 x A^4 x A^1. Keep squaring A (A, A^2, A^4, A^8...). Whenever the current bit of B is 1, multiply it into the answer. Take mod M after every multiplication so numbers stay small.

Steps: result = 1. While B > 0: if B is odd, result = result x A. Then A = A x A, B = B >> 1.`,
    hints: ['Keep result = 1 and square A each round.', 'Multiply into result only when the last bit of B is 1. Apply % M after each multiply (and 64-bit types in Java/C++).'],
    approach: 'Binary exponentiation: loop over bits of B, squaring the base and multiplying when the bit is set, all mod M. O(log B).',
    time: 'O(log B)',
    space: 'O(1)',
    python: `${PY}a, b, m = int(data[0]), int(data[1]), int(data[2])
result = 1 % m
a %= m
while b > 0:
    if b & 1:
        result = result * a % m
    a = a * a % m
    b >>= 1
print(result)
`,
    tests: ['2 10 1000\n', '5 0 7\n', '7 1 1\n', '2 1000000000000000000 1000000007\n', '123456789 987654321987654321 998244353\n', '1000000000 1000000000 999999937\n', '3 5 1000000000\n'],
  },
];
