/** Spaced-repetition cards. Keep each answer short enough to say in one breath. */
export const flashcards = [
  // complexity
  { topic: 'complexity', front: 'What input size lets an O(n^2) solution pass in about 1 second?', back: 'n up to roughly 5,000 (about 10^7 to 10^8 operations).' },
  { topic: 'complexity', front: 'What is the target complexity when n = 10^5?', back: 'O(n log n) or better: sort, heap, binary search, segment tree, hashing.' },
  { topic: 'complexity', front: 'T(n) = 2T(n/2) + n. Which algorithm and what complexity?', back: 'Merge sort: O(n log n).' },
  { topic: 'complexity', front: 'Time complexity of naive recursive Fibonacci?', back: 'O(2^n), because the call tree branches twice. Memoisation makes it O(n).' },
  { topic: 'complexity', front: 'Quick sort worst case and when does it happen?', back: 'O(n^2): bad pivots, such as an already sorted array with the first element as pivot.' },
  { topic: 'complexity', front: 'Does recursion use extra space?', back: 'Yes. Each active call occupies a stack frame, so space is O(recursion depth).' },
  // arrays
  { topic: 'arrays-hashing', front: 'Subarray sum equals k with negatives allowed: which technique?', back: 'Prefix sums plus a HashMap of prefix counts. Initialise the map with {0: 1}.' },
  { topic: 'arrays-hashing', front: 'Kadane recurrence?', back: 'cur = max(x, cur + x); best = max(best, cur). Maximum subarray sum in O(n).' },
  { topic: 'arrays-hashing', front: 'Why start a consecutive-sequence count only when x - 1 is absent?', back: 'So each sequence is counted once from its start; total work stays O(n).' },
  // two pointers
  { topic: 'two-pointers-window', front: 'Container With Most Water: which pointer do you move?', back: 'The one at the shorter line. Moving the taller one can never increase the area.' },
  { topic: 'two-pointers-window', front: 'When does a sliding window fail for subarray sums?', back: 'When the array has negative numbers: the window sum is not monotonic. Use prefix sums.' },
  // strings
  { topic: 'strings', front: 'Why use StringBuilder instead of += in a loop?', back: 'Strings are immutable: each += copies the whole string (O(n^2) total). StringBuilder appends in amortised O(1).' },
  { topic: 'strings', front: 'How do you check two strings are anagrams in O(n)?', back: 'Compare int[26] frequency arrays (or one array: increment for a, decrement for b, all zeros).' },
  { topic: 'strings', front: 'Longest palindromic substring approach?', back: 'Expand around each of the 2n - 1 centres (odd and even). O(n^2) time, O(1) space.' },
  { topic: 'strings', front: 'substring(i, j) in Java: is j inclusive?', back: 'No. i is inclusive, j is exclusive, so the length is j - i.' },
  // binary search
  { topic: 'binary-search', front: 'Safe midpoint formula?', back: 'mid = lo + (hi - lo) / 2, which avoids int overflow of (lo + hi).' },
  { topic: 'binary-search', front: 'Binary search on the answer: when is it applicable?', back: 'When feasibility is monotonic: if x works then x + 1 works (or the reverse). Write a check(x) function.' },
  { topic: 'binary-search', front: 'How do you find the first occurrence of a value?', back: 'On a match record the index and keep searching the left half (hi = mid - 1).' },
  // sorting
  { topic: 'sorting', front: 'Which simple sorts are stable?', back: 'Bubble and insertion sort are stable. Selection sort is not. Merge sort is stable; quick and heap sort are not.' },
  { topic: 'sorting', front: 'Activity selection: sort by what?', back: 'End (finish) time. Then greedily take every interval that starts after the last chosen end.' },
  { topic: 'sorting', front: 'Counting sort complexity and limitation?', back: 'O(n + k) where k is the value range. Only practical for small integer ranges.' },
  // recursion
  { topic: 'recursion', front: 'What causes StackOverflowError?', back: 'A missing or unreachable base case, or recursion that is simply too deep for the stack.' },
  { topic: 'recursion', front: 'Fast power recurrence?', back: 'x^n = (x^(n/2))^2, times x if n is odd. Compute x^(n/2) once. O(log n).' },
  { topic: 'recursion', front: 'How does memoisation relate to DP?', back: 'Memoisation is top-down DP: recursion plus a cache keyed by the state.' },
  // backtracking
  { topic: 'backtracking', front: 'The three steps of backtracking?', back: 'Choose, explore (recurse), un-choose (undo the choice).' },
  { topic: 'backtracking', front: 'How many subsets does an n-element set have? How many permutations?', back: '2^n subsets, n! permutations.' },
  { topic: 'backtracking', front: 'N-Queens: how do you test the two diagonals in O(1)?', back: 'row - col is constant on one diagonal, row + col on the other. Keep boolean arrays or sets.' },
  { topic: 'backtracking', front: 'Why must you copy the path when saving a result?', back: 'The same list is mutated by later steps, so store new ArrayList<>(path).' },
  // stacks
  { topic: 'stack-queue', front: 'What is a monotonic stack for?', back: 'Next greater or smaller element problems: keep indices in monotonic order and pop while the order breaks.' },
  { topic: 'stack-queue', front: 'Preferred Java class for a stack or queue?', back: 'ArrayDeque. Avoid the legacy Stack class.' },
  // linked list
  { topic: 'linked-list', front: 'How do you detect a cycle in O(1) space?', back: "Floyd's slow and fast pointers: if they ever meet there is a cycle." },
  { topic: 'linked-list', front: 'How do you find the middle of a linked list?', back: 'Slow moves 1 step, fast moves 2. When fast hits the end, slow is at the middle.' },
  // trees
  { topic: 'trees', front: 'Which traversal returns a BST in sorted order?', back: 'Inorder (left, node, right).' },
  { topic: 'trees', front: 'How do you validate a BST correctly?', back: 'Pass (low, high) bounds down the recursion. Comparing only with the parent is wrong.' },
  { topic: 'trees', front: 'LCA in a binary tree: the rule?', back: 'If both left and right recursive calls return non-null, the current node is the LCA.' },
  // graphs
  { topic: 'graphs', front: 'BFS or DFS for the shortest path in an unweighted graph?', back: 'BFS. The first time you reach a node is via the fewest edges.' },
  { topic: 'graphs', front: 'Dijkstra fails when?', back: 'When any edge has a negative weight. Use Bellman-Ford instead.' },
  { topic: 'graphs', front: 'Kahn algorithm in one line?', back: 'Repeatedly remove nodes with indegree 0. If not all nodes are removed, the directed graph has a cycle.' },
  { topic: 'graphs', front: 'Union-Find optimisations?', back: 'Path compression in find and union by rank/size. Together almost O(1) per operation.' },
  { topic: 'graphs', front: 'Complexity of BFS/DFS with an adjacency list?', back: 'O(V + E).' },
  // heap
  { topic: 'heap', front: 'Top-k largest elements in O(n log k)?', back: 'Maintain a min-heap of size k. Push each element, pop when size exceeds k.' },
  { topic: 'heap', front: 'Java max-heap?', back: 'new PriorityQueue<>(Collections.reverseOrder()) or a comparator (a, b) -> b - a (watch overflow).' },
  // greedy
  { topic: 'greedy', front: 'How do you check if greedy is valid?', back: 'Try to find a counter-example on small inputs; if the local choice never hurts the future (exchange argument), greedy is safe.' },
  { topic: 'greedy', front: 'Is 0/1 knapsack greedy?', back: 'No. Fractional knapsack is greedy (value/weight ratio); 0/1 needs DP.' },
  { topic: 'greedy', front: 'Jump Game greedy state?', back: 'The farthest index reachable so far. If i > farthest you are stuck.' },
  // dp
  { topic: 'dp', front: 'The five-step DP method?', back: 'State, transition, base cases, order of computation, where the answer is (then compress space).' },
  { topic: 'dp', front: '0/1 knapsack 1D: iterate weights up or down?', back: 'Down (high to low) so each item is used at most once. Unbounded: iterate up.' },
  { topic: 'dp', front: 'LCS recurrence?', back: 'a[i]==b[j] ? dp[i-1][j-1] + 1 : max(dp[i-1][j], dp[i][j-1]).' },
  { topic: 'dp', front: 'Edit distance recurrence?', back: 'Match: dp[i-1][j-1]. Else 1 + min(insert dp[i][j-1], delete dp[i-1][j], replace dp[i-1][j-1]).' },
  { topic: 'dp', front: 'Coin change: combinations vs permutations loop order?', back: 'Coins in the OUTER loop counts combinations; amount in the outer loop counts ordered sequences.' },
  { topic: 'dp', front: 'Friends pairing recurrence?', back: 'f(n) = f(n - 1) + (n - 1) * f(n - 2): single, or paired with one of n - 1 others.' },
  { topic: 'dp', front: 'Tiling a 2 x n board with 2 x 1 tiles?', back: 'f(n) = f(n - 1) + f(n - 2): Fibonacci. Last column vertical, or last two columns horizontal.' },
  { topic: 'dp', front: 'LIS in O(n log n)?', back: 'Maintain tails[]; for each x binary-search the first tail >= x and replace it, or append.' },
  // divide conquer
  { topic: 'divide-conquer', front: 'Divide and conquer vs DP?', back: 'D&C subproblems are independent; DP subproblems overlap and are cached.' },
  { topic: 'divide-conquer', front: 'Inversion count trick?', back: 'During the merge, each time a right element goes first, add the number of remaining left elements.' },
  // bits
  { topic: 'bits-math', front: 'Test whether x is a power of two.', back: 'x > 0 && (x & (x - 1)) == 0.' },
  { topic: 'bits-math', front: 'What does x & (x - 1) do?', back: 'Clears the lowest set bit. Repeating it counts set bits.' },
  // oop
  { topic: 'oop', front: 'Four pillars of OOP?', back: 'Encapsulation, abstraction, inheritance, polymorphism.' },
  { topic: 'oop', front: 'Overloading vs overriding?', back: 'Overloading: same name, different parameters, resolved at compile time. Overriding: subclass redefines a method with the same signature, resolved at run time.' },
  { topic: 'oop', front: 'Abstract class vs interface?', back: 'Abstract class: state, constructors, partial implementation, single inheritance. Interface: contract, multiple implementation, default methods allowed.' },
  { topic: 'oop', front: '== vs equals() in Java?', back: '== compares references (or primitives). equals() compares logical content. Override hashCode() with equals().' },
  { topic: 'oop', front: 'Why is String immutable in Java?', back: 'Security, thread-safety, caching in the string pool, safe hash keys.' },
  // dbms
  { topic: 'dbms-sql', front: 'ACID?', back: 'Atomicity, Consistency, Isolation, Durability.' },
  { topic: 'dbms-sql', front: 'WHERE vs HAVING?', back: 'WHERE filters rows before grouping; HAVING filters groups after aggregation.' },
  { topic: 'dbms-sql', front: '2NF vs 3NF?', back: '2NF removes partial dependencies on part of a composite key. 3NF removes transitive dependencies between non-key attributes.' },
  { topic: 'dbms-sql', front: 'INNER JOIN vs LEFT JOIN?', back: 'INNER: only matching rows. LEFT: all left rows, NULLs for unmatched right columns.' },
  { topic: 'dbms-sql', front: 'DELETE vs TRUNCATE vs DROP?', back: 'DELETE removes chosen rows (logged, WHERE allowed). TRUNCATE empties the table fast. DROP removes the table itself.' },
  // os
  { topic: 'os', front: 'Four conditions for deadlock?', back: 'Mutual exclusion, hold and wait, no preemption, circular wait.' },
  { topic: 'os', front: 'Process vs thread?', back: 'A process has its own address space; threads of one process share code, heap and data but have separate stacks.' },
  { topic: 'os', front: 'What is thrashing?', back: 'The system spends more time paging than executing because there are too many page faults.' },
  { topic: 'os', front: 'Which scheduling algorithm minimises average waiting time?', back: 'Shortest Job First (SJF), though it can starve long jobs.' },
  // cn
  { topic: 'cn', front: 'TCP vs UDP?', back: 'TCP: connection-oriented, reliable, ordered. UDP: connectionless, fast, no delivery guarantee.' },
  { topic: 'cn', front: 'TCP three-way handshake?', back: 'SYN, SYN-ACK, ACK.' },
  { topic: 'cn', front: 'Layer of a router vs a switch?', back: 'Router: network layer (IP). Switch: data link layer (MAC).' },
  // problem-solving strategy
  { topic: 'problem-solving-strategy', front: 'What do you do if stuck on a hard problem for 10 minutes?', back: 'Write the brute force for partial marks, then move on and return later.' },
  { topic: 'problem-solving-strategy', front: 'Fast input in Java?', back: 'BufferedReader plus StringTokenizer; collect output in a StringBuilder.' },
  { topic: 'problem-solving-strategy', front: 'Three edge cases to try on every problem?', back: 'Empty or size 1, all elements equal, and the maximum size input (time and overflow).' },
];
