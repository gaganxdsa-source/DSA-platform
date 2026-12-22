/** Sorting and Searching, OOPS, Greedy and Divide and Conquer tracks. */
export const dsaPathPart3 = [
  // ------------------------------------------------------------ Sorting & Searching
  {
    slug: 'sort-basic',
    track: 'sorting',
    order: 1,
    level: 'Basic',
    title: 'Bubble, selection and insertion sort',
    goal: 'Explain and code the three simple O(N^2) sorts.',
    blocks: [
      { type: 'analogy', title: 'Think of it like this', text: `- Bubble: neighbours swap if they are in the wrong order. Big numbers float to the end like bubbles.
- Selection: find the smallest, put it first. Then the next smallest, put it second.
- Insertion: like sorting playing cards in your hand. Pick up the next card and slide it into its place among the sorted ones.` },
      { type: 'code', title: 'Bubble sort', lang: 'python', code: `for i in range(n - 1):
    for j in range(n - 1 - i):
        if a[j] > a[j + 1]:
            a[j], a[j + 1] = a[j + 1], a[j]` },
      { type: 'tip', title: 'When to use which', text: `All three are O(N^2): fine when N is up to a few thousand. Insertion sort is fast when the list is already nearly sorted. For bigger inputs use merge sort / quick sort, or the built-in sort.` },
    ],
    mistakes: ['Looping to n in the inner loop and reading a[j + 1] out of range.', 'Forgetting that selection sort does few swaps but always many comparisons.'],
    watch: [['What Is Sorting', 'Idea'], ['Bubble Sort', 'Idea'], ['Bubble Sort Code', 'Code'], ['Bubble Sort Analysis', 'Complexity'], ['Selection Sort', 'Idea'], ['Selection Sort Code', 'Code'], ['Insertion Sort', 'Idea'], ['Insertion Sort Code', 'Code']],
    challenges: ['so-bubble-swaps'],
  },
  {
    slug: 'sort-counting',
    track: 'sorting',
    order: 2,
    level: 'Intermediate',
    title: 'Counting sort and the built-in sort',
    goal: 'Sort without comparing when the range is small, and use the language sort the right way.',
    blocks: [
      { type: 'idea', title: 'Counting sort', text: `If every number is between 0 and K, make K + 1 boxes, count each number, then write the boxes out in order. O(N + K): faster than any comparison sort when K is small.` },
      { type: 'code', title: 'Built-in sorting', lang: 'java', code: `Arrays.sort(arr);                       // int[] ascending
Collections.sort(list);                 // ArrayList ascending
Arrays.sort(arr, Collections.reverseOrder()); // needs Integer[], not int[]` },
    ],
    mistakes: ['Using counting sort when the range is huge (10^9 boxes is too much memory).', 'Arrays.sort on int[] with a comparator does not compile: use Integer[].'],
    watch: [['Counting Sort', 'Idea'], ['Counting Sort Code', 'Code'], ['Inbuilt sort', 'Use it in practice']],
    challenges: ['so-counting-sort'],
  },
  {
    slug: 'sort-merge-quick',
    track: 'sorting',
    order: 3,
    level: 'Intermediate',
    title: 'Merge sort and quick sort',
    goal: 'Explain divide and conquer sorting and why merge sort is O(N log N).',
    blocks: [
      { type: 'recipe', title: 'Merge sort', text: `1. Split the array in half.
2. Sort each half (recursively).
3. Merge the two sorted halves: always take the smaller front value.

Always O(N log N), needs O(N) extra space, and is stable.` },
      { type: 'recipe', title: 'Quick sort', text: `1. Pick a pivot.
2. Partition: put smaller values on the left, bigger on the right of the pivot.
3. Sort the left and right parts recursively.

Average O(N log N), but if the pivot is always the smallest or biggest (already sorted input) it degrades to O(N^2).` },
      { type: 'tip', title: 'Interview favourite', text: `Counting inversions is merge sort with one extra line: when you pick from the right half, add the number of elements left in the left half.` },
    ],
    mistakes: ['Forgetting the leftover elements after the merge loop.', 'Using the first element as pivot on sorted data.'],
    watch: [['Merge sort (Basic + Space Optimized)', 'Idea'], ['Merge Sort Code', 'Code'], ['Merge Sort Analysis', 'Why N log N'], ['Quick Sort', 'Idea'], ['Quick Sort Code', 'Code'], ['Worst Case in Quick Sort', 'When it is slow']],
    challenges: ['so-inversions', 'merge-intervals'],
  },
  {
    slug: 'sort-binary-search',
    track: 'sorting',
    order: 4,
    level: 'Intermediate',
    title: 'Binary search and its variations',
    goal: 'Write binary search without bugs, and adapt it for first or last occurrence and rotated arrays.',
    blocks: [
      { type: 'analogy', title: 'Think of it like this', text: `Guess a number from 1 to 100. Guess 50. "Higher". Guess 75. "Lower". Each guess halves what is left, so 1,000,000 possibilities need only 20 guesses.` },
      { type: 'code', title: 'The template', lang: 'python', code: `lo, hi = 0, n - 1
while lo <= hi:
    mid = (lo + hi) // 2
    if a[mid] == x:
        return mid
    if a[mid] < x:
        lo = mid + 1
    else:
        hi = mid - 1
return -1` },
      { type: 'recipe', title: 'Variations', text: `- First occurrence: when found, save mid and keep searching LEFT (hi = mid - 1).
- Last occurrence: when found, save mid and keep searching RIGHT (lo = mid + 1).
- Rotated array: one half is always sorted. Check if x is inside the sorted half, and go there, otherwise go to the other half.` },
    ],
    mistakes: ['Using lo < hi in one place and lo <= hi in another: stick to one template.', 'In Java and C++, (lo + hi) can overflow: use lo + (hi - lo) / 2.', 'Using binary search on unsorted data.'],
    watch: [['Check if Array is Sorted or Not', 'Warm-up'], ['First Occurrence', 'Variation'], ['Last Occurrence', 'Variation'], ['Sorted & Rotated Array Search', 'Idea'], ['Sorted & Rotated Array Code', 'Code'], ['Binary Search Analysis', 'Complexity'], ['Basic Sorting Questions', 'Practice PDF'], ['Basic Sorting Solutions', 'Answers']],
    challenges: ['so-first-occurrence', 'so-rotated-search', 'first-last-position'],
  },

  // ------------------------------------------------------------ OOPS
  {
    slug: 'oop-classes',
    track: 'oops',
    order: 1,
    level: 'Basic',
    title: 'Classes, objects and encapsulation',
    goal: 'Explain class vs object, access modifiers, getters/setters and encapsulation.',
    blocks: [
      { type: 'analogy', title: 'Think of it like this', text: `A class is a cookie cutter. An object is one cookie made from it. The cutter defines the shape (fields) and what it can do (methods). You can make as many cookies as you like.` },
      { type: 'code', title: 'A small class', lang: 'java', code: `class Student {
    private String name;      // hidden from outside
    private int marks;

    public String getName() { return name; }
    public void setMarks(int marks) {
        if (marks >= 0 && marks <= 100) this.marks = marks;   // protect the data
    }
}

Student s = new Student();     // an object
s.setMarks(95);` },
      { type: 'recipe', title: 'Access modifiers', text: `- private: only inside the class.
- (default): inside the same package.
- protected: same package and child classes.
- public: everywhere.

Encapsulation = keep fields private, give controlled access with getters and setters. The class protects its own data.` },
    ],
    mistakes: ['Making every field public.', 'Confusing a class (blueprint) with an object (real thing).'],
    watch: [['Classes & Objects', 'Start here'], ['Access Modifiers', 'private / public'], ['Getters & Setters', 'Controlled access'], ['Encapsulation', 'Pillar 1']],
    challenges: ['o-bank-account'],
  },
  {
    slug: 'oop-constructors',
    track: 'oops',
    order: 2,
    level: 'Basic',
    title: 'Constructors and copying',
    goal: 'Write constructors, and tell shallow copy from deep copy.',
    blocks: [
      { type: 'recipe', title: 'Constructors', text: `A constructor has the same name as the class and no return type. It runs when you write new.
- Default: no parameters.
- Parameterized: takes values to set fields.
- Copy constructor: takes another object and copies its fields.` },
      { type: 'idea', title: 'Shallow vs deep copy', text: `Shallow copy copies the references: both objects point to the SAME inner array or object, so changing one changes the other.

Deep copy makes new copies of the inner objects too, so the two are completely independent.` },
      { type: 'code', title: 'Copy constructor', lang: 'java', code: `class Point {
    int x, y;
    int[] tags;
    Point(int x, int y) { this.x = x; this.y = y; this.tags = new int[3]; }

    Point(Point other) {                 // deep copy
        this.x = other.x;
        this.y = other.y;
        this.tags = other.tags.clone();  // new array, not shared
    }
}` },
    ],
    mistakes: ['Using this.x = x backwards (x = x does nothing).', 'Thinking a copy constructor deep copies automatically.'],
    watch: [['Constructors', 'Basics'], ['Type of Constructors', 'Three types'], ['Copy Constructor', 'Copy'], ['Shallow & Deep Copy', 'Important'], ['Destructors', 'C++ idea; Java uses the garbage collector']],
    challenges: [],
  },
  {
    slug: 'oop-inheritance',
    track: 'oops',
    order: 3,
    level: 'Intermediate',
    title: 'Inheritance and the super keyword',
    goal: 'Make a child class reuse a parent, and name the 5 types of inheritance.',
    blocks: [
      { type: 'analogy', title: 'Think of it like this', text: `A child gets eye colour and height from the parents without being taught. A child class gets the parent's fields and methods for free, and can add its own.` },
      { type: 'code', title: 'Example', lang: 'java', code: `class Animal {
    void eat() { System.out.println("eating"); }
}
class Dog extends Animal {
    void bark() { System.out.println("woof"); }
}
Dog d = new Dog();
d.eat();    // from Animal
d.bark();` },
      { type: 'recipe', title: 'The types', text: `- Single: B extends A.
- Multilevel: C extends B extends A.
- Hierarchical: B and C both extend A.
- Hybrid: a mix of the above.
- Multiple (a class with two parents): NOT allowed with classes in Java. Use interfaces instead.

super refers to the parent: super(...) calls the parent constructor (it must be the first line), super.method() calls the parent version.` },
    ],
    mistakes: ['Expecting multiple inheritance of classes in Java.', 'Forgetting that the parent constructor runs first.'],
    watch: [['Inheritance', 'Idea'], ['Single level Inheritance', 'Type 1'], ['Multi Level Inheritance', 'Type 2'], ['Hierarchial Inheritance', 'Type 3'], ['Hybrid Inheritance', 'Type 4'], ['Super keyword', 'super']],
    challenges: [],
  },
  {
    slug: 'oop-polymorphism',
    track: 'oops',
    order: 4,
    level: 'Intermediate',
    title: 'Polymorphism, abstraction and interfaces',
    goal: 'Tell overloading from overriding, and abstract class from interface.',
    blocks: [
      { type: 'recipe', title: 'Polymorphism: one name, many forms', text: `- Overloading (compile time): same method name, DIFFERENT parameters, in the same class. add(int, int) and add(double, double).
- Overriding (run time): a child gives its OWN version of a parent method with the SAME signature.` },
      { type: 'recipe', title: 'Abstraction: hide the how, show the what', text: `- Abstract class: can have normal methods and abstract ones (no body). You cannot create an object of it. A child must implement the abstract methods.
- Interface: a pure contract, all methods public and abstract by default. A class can implement MANY interfaces.

Use an abstract class when children share code. Use an interface when unrelated classes share only a behaviour.` },
      { type: 'code', title: 'Overriding in action', lang: 'java', code: `abstract class Shape { abstract double area(); }
class Circle extends Shape {
    double r;
    Circle(double r) { this.r = r; }
    @Override double area() { return 3.14159 * r * r; }
}
Shape s = new Circle(2);   // parent reference, child object
System.out.println(s.area());   // runs Circle's version` },
    ],
    mistakes: ['Saying overloading can differ only by return type: it cannot.', 'Trying to instantiate an abstract class or an interface.'],
    watch: [['Polymorphism', 'Idea'], ['Method Overloading', 'Compile time'], ['Method Overriding', 'Run time'], ['Abstraction', 'Pillar'], ['Abstract Classes', 'Abstract'], ['Interfaces', 'Interface']],
    challenges: ['o-shapes-area'],
  },
  {
    slug: 'oop-static-practice',
    track: 'oops',
    order: 5,
    level: 'Intermediate',
    title: 'Static, packages and practice',
    goal: 'Use static correctly and apply everything on practice questions.',
    blocks: [
      { type: 'idea', title: 'static = belongs to the class, not to an object', text: `A static field is shared by ALL objects (one copy). A static method can be called without creating an object (like Math.sqrt). A static method cannot use non-static fields directly because it has no object.` },
      { type: 'recipe', title: 'The 4 pillars (interview favourite)', text: `1. Encapsulation: hide data behind methods.
2. Inheritance: reuse a parent.
3. Polymorphism: one name, many behaviours.
4. Abstraction: show only what is needed.

Packages group related classes in folders, to avoid name clashes and control access.` },
    ],
    mistakes: ['Using a non-static field inside main without an object.', 'Thinking static fields are copied per object.'],
    watch: [['Static keyword', 'static'], ['Packages in Java', 'Packages'], ['Solved Questions Practice', 'Practice'], ['OOPS Question', 'Practice PDF'], ['OOPS Solution', 'Answers'], ['Java Collections Framework', 'Extra: List, Set, Map', 'Collections Framework'], ['LL in Collections Framework', 'Extra: LinkedList class', 'Collections Framework']],
    challenges: ['o-stack-class'],
  },

  // ------------------------------------------------------------ Greedy & Divide and Conquer
  {
    slug: 'gd-divide-conquer',
    track: 'greedy',
    order: 1,
    level: 'Intermediate',
    title: 'Divide and conquer',
    goal: 'Describe divide, conquer, combine, and write the recurrence for merge sort.',
    blocks: [
      { type: 'analogy', title: 'Think of it like this', text: `Grading 1000 papers alone is slow. Split them among 10 teachers (divide), each grades theirs (conquer), then you add the results (combine).` },
      { type: 'recipe', title: 'Three steps', text: `1. Divide the problem into smaller copies.
2. Conquer: solve each (recursion). A tiny problem is the base case.
3. Combine the answers.

Examples: merge sort, quick sort, binary search, fast power, counting inversions.` },
      { type: 'idea', title: 'Recurrence for merge sort', text: `T(N) = 2 T(N/2) + N. Two halves plus a merge of N steps. It unrolls to N levels of log N, so T(N) = O(N log N).` },
    ],
    mistakes: ['Forgetting the cost of the combine step in the recurrence.'],
    watch: [['What is Divide & Conquer', 'Idea', 'Divide and Conquer'], ['Recurrence Relation - Merge Sort', 'Recurrence', 'Divide and Conquer'], ['Divide & Conquer Questions', 'Practice PDF', 'Divide and Conquer'], ['Divide & Conquer Solutions', 'Answers', 'Divide and Conquer']],
    challenges: ['count-inversions', 'so-inversions'],
  },
  {
    slug: 'gd-greedy',
    track: 'greedy',
    order: 2,
    level: 'Intermediate',
    title: 'Greedy: pick the best now',
    goal: 'Recognise greedy problems, sort first, and know when greedy fails.',
    blocks: [
      { type: 'analogy', title: 'Think of it like this', text: `Giving change: take the biggest note that fits, again and again. You never undo a choice. That is greedy.` },
      { type: 'recipe', title: 'How to solve a greedy problem', text: `1. Decide what "best right now" means (earliest finish, biggest value, smallest cost...).
2. SORT by that rule.
3. Go through the items once, taking each one if it is allowed.
4. Quick proof: could swapping my choice for another one ever give a better answer? If not, greedy is correct.` },
      { type: 'tip', title: 'When greedy fails', text: `Coins 1, 3, 4 and amount 6: greedy takes 4 + 1 + 1 = 3 coins, but 3 + 3 = 2 coins is better. If you cannot argue why the greedy choice is safe, use dynamic programming instead.` },
    ],
    mistakes: ['Sorting by the wrong key (activity selection needs END time).', 'Using greedy on coin systems that are not "nice".'],
    watch: [['Introduction to Greedy', 'Idea'], ['Activity Selection', 'The classic problem'], ['Activity Selection Code', 'Code'], ['Activity Selection Explanation', 'Why greedy works here'], ['Indian Coins', 'Coin change, greedy']],
    challenges: ['g-min-coins', 'g-activity-selection'],
  },
  {
    slug: 'gd-practice',
    track: 'greedy',
    order: 3,
    level: 'Advanced',
    title: 'Greedy practice',
    goal: 'Apply greedy to intervals, jumps and circuits.',
    blocks: [
      { type: 'recipe', title: 'The three patterns here', text: `- Intervals (non-overlapping): sort by end time, keep the interval if it starts after the last chosen one.
- Jump game: track the furthest index you can reach so far. If you are ever beyond it, you are stuck.
- Gas station: if the total gas is at least the total cost an answer exists. Restart the start point whenever your tank goes negative.` },
    ],
    mistakes: ['Trying all possibilities instead of using the sorted order.'],
    watch: [['Fractional Knapsack', 'Sort by value per weight'], ['Fractional Knapsack Code', 'Code'], ['Minimum Sum absolute difference pairs', 'Sort both lists'], ['Maximum length chain of pairs', 'Like activity selection'], ['Job Sequencing Problem', 'Sort by profit'], ['Chocola Problem', 'Idea'], ['Chocola Problem Code', 'Code'], ['Comparatos In Java (Reading Material)', 'How to sort with a comparator'], ['Greedy Questions', 'Practice PDF'], ['Greedy Solutions', 'Answers']],
    challenges: ['jump-game', 'non-overlapping-intervals', 'gas-station'],
  },
];
