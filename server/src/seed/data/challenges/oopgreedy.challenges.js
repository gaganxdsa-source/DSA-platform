import { Rng } from './helpers.js';

const PY = `import sys
data = sys.stdin.read().split('\\n')
`;

/** OOP (design a small class, then drive it from stdin) and greedy problems. */
export const oopGreedyChallenges = [
  {
    slug: 'o-bank-account',
    title: 'Bank Account Class',
    difficulty: 'Easy',
    topic: 'oop',
    statement: `Create a class Account that keeps a private balance (starting at 0) with methods deposit(x), withdraw(x) and getBalance(). A withdrawal larger than the balance must NOT change the balance and prints "Insufficient funds".

Then read commands and run them on ONE account:
- DEPOSIT x : add x
- WITHDRAW x : subtract x (or print Insufficient funds)
- BALANCE : print the current balance`,
    inputFormat: 'First line: Q (number of commands). Then Q lines, each one command.',
    outputFormat: 'One line for every BALANCE command and for every failed WITHDRAW.',
    constraints: ['1 <= Q <= 1000', '1 <= x <= 10^6'],
    samples: [{ input: '5\nDEPOSIT 100\nWITHDRAW 30\nBALANCE\nWITHDRAW 100\nBALANCE\n', output: '70\nInsufficient funds\n70\n', explanation: 'The second withdrawal is refused, so the balance stays 70.' }],
    simple: `A class is a blueprint, an object is one real thing made from it. Here the blueprint is "bank account".

Encapsulation: the balance is PRIVATE. Nobody outside can change it directly. They must use deposit() and withdraw(), and the class itself checks that you cannot take out more than you have.

So: private int balance; public void deposit(int x) {...}; public boolean withdraw(int x) {...}; public int getBalance() {...}. Create the object once, then loop over the commands and call its methods.`,
    hints: ['Make balance private and only change it inside the class.', 'withdraw should check balance >= x first.'],
    approach: 'One Account object; parse each command and call the matching method.',
    time: 'O(Q)',
    space: 'O(1)',
    python: `import sys

class Account:
    def __init__(self):
        self._balance = 0
    def deposit(self, x):
        self._balance += x
    def withdraw(self, x):
        if x > self._balance:
            return False
        self._balance -= x
        return True
    def get_balance(self):
        return self._balance

lines = sys.stdin.read().split('\\n')
q = int(lines[0])
acc = Account()
for line in lines[1:1 + q]:
    parts = line.split()
    if parts[0] == 'DEPOSIT':
        acc.deposit(int(parts[1]))
    elif parts[0] == 'WITHDRAW':
        if not acc.withdraw(int(parts[1])):
            print('Insufficient funds')
    else:
        print(acc.get_balance())
`,
    tests: (() => {
      const make = (seed, q) => {
        const r = new Rng(seed);
        const lines = [];
        for (let i = 0; i < q; i++) {
          const k = r.int(0, 3);
          lines.push(k === 0 ? `DEPOSIT ${r.int(1, 1000)}` : k === 1 ? `WITHDRAW ${r.int(1, 700)}` : 'BALANCE');
        }
        return `${q}\n${lines.join('\n')}\n`;
      };
      return ['1\nBALANCE\n', '2\nWITHDRAW 5\nBALANCE\n', '3\nDEPOSIT 10\nWITHDRAW 10\nBALANCE\n', make(301, 30), make(302, 1000)];
    })(),
  },
  {
    slug: 'o-shapes-area',
    title: 'Shapes and Polymorphism',
    difficulty: 'Medium',
    topic: 'oop',
    statement: `Design an abstract class Shape with a method area(). Make classes Circle (radius), Rectangle (width, height) and Square (side) that extend it. For every input line create the right object and print its area with 2 decimal places. Use pi = 3.14159.

Lines look like: CIRCLE r, RECT w h, SQUARE s.`,
    inputFormat: 'First line: Q. Then Q lines, each describing a shape.',
    outputFormat: 'Q lines, each an area with exactly 2 decimals.',
    constraints: ['1 <= Q <= 1000', '1 <= each size <= 100'],
    samples: [{ input: '3\nCIRCLE 2\nRECT 3 4\nSQUARE 5\n', output: '12.57\n12.00\n25.00\n', explanation: '3.14159 x 2 x 2 = 12.566 -> 12.57.' }],
    simple: `Polymorphism means "many forms": one method name, different behaviour depending on the object.

Every shape has area(), but a circle works it out as pi x r x r while a rectangle uses w x h. Put the shapes in a list of type Shape and call area() on each. The right version runs automatically (method overriding).

Abstract class = a half-finished parent that says WHAT every child must do (area) but not HOW.`,
    hints: ['Parent: abstract double area(). Children override it.', 'Print with two decimals: String.format("%.2f", x) in Java, printf("%.2f") in C++, f"{x:.2f}" in Python.'],
    approach: 'Abstract base class with three subclasses; create objects by command and call area() through the base type.',
    time: 'O(Q)',
    space: 'O(Q)',
    python: `import sys
from abc import ABC, abstractmethod

class Shape(ABC):
    @abstractmethod
    def area(self):
        ...

class Circle(Shape):
    def __init__(self, r):
        self.r = r
    def area(self):
        return 3.14159 * self.r * self.r

class Rectangle(Shape):
    def __init__(self, w, h):
        self.w, self.h = w, h
    def area(self):
        return self.w * self.h

class Square(Rectangle):
    def __init__(self, s):
        super().__init__(s, s)

lines = sys.stdin.read().split('\\n')
q = int(lines[0])
for line in lines[1:1 + q]:
    p = line.split()
    if p[0] == 'CIRCLE':
        shape = Circle(int(p[1]))
    elif p[0] == 'RECT':
        shape = Rectangle(int(p[1]), int(p[2]))
    else:
        shape = Square(int(p[1]))
    print(f"{shape.area():.2f}")
`,
    tests: (() => {
      const make = (seed, q) => {
        const r = new Rng(seed);
        const lines = Array.from({ length: q }, () => {
          const k = r.int(0, 2);
          return k === 0 ? `CIRCLE ${r.int(1, 100)}` : k === 1 ? `RECT ${r.int(1, 100)} ${r.int(1, 100)}` : `SQUARE ${r.int(1, 100)}`;
        });
        return `${q}\n${lines.join('\n')}\n`;
      };
      return ['1\nCIRCLE 1\n', '1\nSQUARE 1\n', '3\nCIRCLE 2\nRECT 3 4\nSQUARE 5\n', make(311, 20), make(312, 1000)];
    })(),
  },
  {
    slug: 'o-stack-class',
    title: 'Build a Stack Class',
    difficulty: 'Medium',
    topic: 'oop',
    statement: `Write your own class Stack (do not use a built-in stack) with push(x), pop(), peek() and size(). Process the commands:
- PUSH x : add x on top
- POP : remove the top and print it (print EMPTY if the stack is empty)
- PEEK : print the top without removing (print EMPTY if empty)
- SIZE : print the number of items`,
    inputFormat: 'First line: Q. Then Q command lines.',
    outputFormat: 'One line for every POP, PEEK and SIZE command.',
    constraints: ['1 <= Q <= 100000'],
    samples: [{ input: '6\nPUSH 5\nPUSH 7\nPEEK\nPOP\nSIZE\nPOP\n', output: '7\n7\n1\n5\n', explanation: 'Last in, first out: 7 leaves first.' }],
    simple: `A stack is a pile of plates: you add on top and remove from the top (Last In, First Out).

Make a class that hides an array inside. push adds at the end, pop removes from the end, peek looks at the end. Before pop or peek, check that the stack is not empty.

This shows two OOP ideas together: encapsulation (the array is private) and abstraction (users only see push, pop, peek).`,
    hints: ['Keep a private list/array inside the class.', 'Check for empty before pop and peek.'],
    approach: 'Wrap a dynamic array inside a Stack class. All operations O(1).',
    time: 'O(Q)',
    space: 'O(Q)',
    python: `import sys

class Stack:
    def __init__(self):
        self._items = []
    def push(self, x):
        self._items.append(x)
    def pop(self):
        return self._items.pop() if self._items else None
    def peek(self):
        return self._items[-1] if self._items else None
    def size(self):
        return len(self._items)

lines = sys.stdin.read().split('\\n')
q = int(lines[0])
s = Stack()
out = []
for line in lines[1:1 + q]:
    p = line.split()
    if p[0] == 'PUSH':
        s.push(p[1])
    elif p[0] == 'POP':
        v = s.pop()
        out.append('EMPTY' if v is None else v)
    elif p[0] == 'PEEK':
        v = s.peek()
        out.append('EMPTY' if v is None else v)
    else:
        out.append(str(s.size()))
print('\\n'.join(out))
`,
    tests: (() => {
      const make = (seed, q) => {
        const r = new Rng(seed);
        const lines = Array.from({ length: q }, () => {
          const k = r.int(0, 5);
          return k <= 2 ? `PUSH ${r.int(1, 1000)}` : k === 3 ? 'POP' : k === 4 ? 'PEEK' : 'SIZE';
        });
        return `${q}\n${lines.join('\n')}\n`;
      };
      return ['1\nPOP\n', '2\nPEEK\nSIZE\n', '6\nPUSH 5\nPUSH 7\nPEEK\nPOP\nSIZE\nPOP\n', make(321, 40), make(322, 100000)];
    })(),
  },
  {
    slug: 'g-activity-selection',
    title: 'Activity Selection',
    difficulty: 'Medium',
    topic: 'greedy',
    statement: 'There are N activities, each with a start and end time. One person can do only one activity at a time, and can start an activity at the exact moment another ends. Print the maximum number of activities one person can complete.',
    inputFormat: 'First line: N. Then N lines with start and end.',
    outputFormat: 'One integer.',
    constraints: ['1 <= N <= 100000', '0 <= start < end <= 10^9'],
    samples: [{ input: '4\n1 3\n2 4\n3 5\n0 6\n', output: '2\n', explanation: 'Take (1,3) and (3,5).' }],
    simple: `Greedy means: at every step pick the option that looks best right now, and never look back.

For activities, "best right now" is the one that FINISHES earliest. It leaves the most free time for the rest.

Steps: sort the activities by end time. Take the first one. Then walk through the rest, and take an activity only if its start is at or after the end of the last one you took.`,
    hints: ['Sort by END time, not start time.', 'Remember the end time of the last chosen activity.'],
    approach: 'Sort by end time and greedily pick non-overlapping activities. O(N log N).',
    time: 'O(N log N)',
    space: 'O(N)',
    python: `${PY}n = int(data[0])
acts = []
for line in data[1:1 + n]:
    s, e = line.split()
    acts.append((int(e), int(s)))
acts.sort()
last = -1
count = 0
for e, s in acts:
    if s >= last:
        count += 1
        last = e
print(count)
`,
    tests: (() => {
      const make = (seed, n, span) => {
        const r = new Rng(seed);
        const lines = Array.from({ length: n }, () => {
          const s = r.int(0, span - 1);
          return `${s} ${s + r.int(1, Math.max(1, Math.floor(span / 20)))}`;
        });
        return `${n}\n${lines.join('\n')}\n`;
      };
      return ['1\n0 1\n', '4\n1 3\n2 4\n3 5\n0 6\n', '3\n1 2\n1 2\n1 2\n', make(331, 20, 60), make(332, 100000, 1000000000)];
    })(),
  },
  {
    slug: 'g-min-coins',
    title: 'Fewest Notes and Coins',
    difficulty: 'Easy',
    topic: 'greedy',
    statement: 'Indian currency has notes and coins of 1, 2, 5, 10, 20, 50, 100, 200, 500 and 2000. Given an amount V, print the minimum number of notes/coins that add up to exactly V.',
    inputFormat: 'A single integer V.',
    outputFormat: 'One integer.',
    constraints: ['1 <= V <= 10^9'],
    samples: [{ input: '121\n', output: '3\n', explanation: '100 + 20 + 1.' }],
    simple: `Greedy way: always take the biggest note that still fits, as many times as you can, then move to the next smaller one.

For 121: biggest that fits is 100 (use once, 21 left). Next: 20 (use once, 1 left). Next: 1. Total 3 notes.

This only works because these denominations are "nice". For strange coin sets (like 1, 3, 4) greedy fails and you need DP.`,
    hints: ['Go through the denominations from largest to smallest.', 'count += V / d; V %= d.'],
    approach: 'Greedy with the denominations sorted high to low. O(number of denominations).',
    time: 'O(1)',
    space: 'O(1)',
    python: `import sys
v = int(sys.stdin.read().split()[0])
count = 0
for d in [2000, 500, 200, 100, 50, 20, 10, 5, 2, 1]:
    count += v // d
    v %= d
print(count)
`,
    tests: ['1\n', '3\n', '121\n', '2000\n', '1999\n', '999999999\n', '1000000000\n'],
  },
];
