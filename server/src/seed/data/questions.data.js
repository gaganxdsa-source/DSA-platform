const mcq = (topic, difficulty, text, options, answerIndex, explanation, code) => ({
  topic,
  difficulty,
  text,
  options,
  answerIndex,
  explanation,
  ...(code ? { code } : {}),
});

export const questions = [
  // ---------- complexity ----------
  mcq('complexity', 'Easy', 'What is the time complexity of binary search on a sorted array of n elements?', ['O(n)', 'O(log n)', 'O(n log n)', 'O(1)'], 1, 'Each step halves the search range, so about log2(n) steps.'),
  mcq('complexity', 'Easy', 'What is the time complexity of this loop?', ['O(n)', 'O(n^2)', 'O(log n)', 'O(n log n)'], 2, 'i doubles each iteration, so the loop runs log2(n) times.', 'for (int i = 1; i < n; i *= 2) {\n    count++;\n}'),
  mcq('complexity', 'Medium', 'What is the time complexity of this nested loop?', ['O(n)', 'O(n log n)', 'O(n^2)', 'O(2^n)'], 2, 'The inner loop runs 0 + 1 + ... + (n-1) = n(n-1)/2 times, which is O(n^2).', 'for (int i = 0; i < n; i++)\n    for (int j = 0; j < i; j++)\n        sum++;'),
  mcq('complexity', 'Medium', 'What is the time complexity of this code?', ['O(n)', 'O(n log n)', 'O(log n)', 'O(n^2)'], 1, 'The outer loop runs n times and the inner loop (doubling) runs log n times: n log n.', 'for (int i = 0; i < n; i++)\n    for (int j = 1; j < n; j *= 2)\n        work();'),
  mcq('complexity', 'Easy', 'Recurrence T(n) = T(n - 1) + 1 has complexity:', ['O(log n)', 'O(n)', 'O(n^2)', 'O(1)'], 1, 'n calls each doing constant work.'),
  mcq('complexity', 'Medium', 'Space complexity of the recursive factorial function for input n (ignoring the output)?', ['O(1)', 'O(log n)', 'O(n)', 'O(n^2)'], 2, 'The recursion depth is n, and each frame uses stack space.'),
  mcq('complexity', 'Easy', 'Which of these sorting algorithms has the best WORST-case time complexity?', ['Bubble sort', 'Quick sort', 'Merge sort', 'Insertion sort'], 2, 'Merge sort is O(n log n) in all cases. Quick sort worst is O(n^2).'),
  mcq('complexity', 'Medium', 'Recurrence T(n) = 2T(n/2) + O(1) solves to:', ['O(log n)', 'O(n)', 'O(n log n)', 'O(n^2)'], 1, 'Master theorem: a = 2, b = 2, f(n) = 1 < n^1, so the leaves dominate: O(n).'),
  mcq('complexity', 'Medium', 'The amortised cost of ArrayList.add() is:', ['O(1)', 'O(log n)', 'O(n)', 'O(n^2)'], 0, 'Occasional O(n) resizes are spread over many cheap O(1) appends.'),
  mcq('complexity', 'Hard', 'The naive recursive Fibonacci fib(n) = fib(n-1) + fib(n-2) has time complexity:', ['O(n)', 'O(n log n)', 'O(n^2)', 'O(2^n)'], 3, 'The call tree roughly doubles at each level: exponential (about 1.618^n).'),

  // ---------- arrays-hashing ----------
  mcq('arrays-hashing', 'Easy', 'Which structure gives average O(1) lookup for the "complement" in Two Sum?', ['Sorted array', 'HashMap', 'Linked list', 'Stack'], 1, 'A HashMap stores seen values and finds target - x in O(1) on average.'),
  mcq('arrays-hashing', 'Medium', 'Kadane\'s algorithm finds:', ['Longest increasing subsequence', 'Maximum sum contiguous subarray', 'Shortest path', 'Minimum spanning tree'], 1, 'Kadane: cur = max(x, cur + x) tracks the best subarray ending at each index.'),
  mcq('arrays-hashing', 'Medium', 'To count subarrays with sum k in an array that may contain negatives, you should use:', ['Sliding window', 'Prefix sums with a hash map', 'Binary search', 'Two pointers on the sorted array'], 1, 'Negatives break the window monotonicity. prefix[j] - prefix[i] = k becomes a map lookup.'),
  mcq('arrays-hashing', 'Medium', 'Worst-case time of a HashMap get() in Java 8+ with many collisions on one bucket?', ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], 1, 'Buckets with many entries are converted to balanced trees in Java 8+, giving O(log n).'),
  mcq('arrays-hashing', 'Hard', 'In Product of Array Except Self without division, extra space beyond the output is:', ['O(n)', 'O(1)', 'O(log n)', 'O(n^2)'], 1, 'Store prefix products in the output array, then multiply by a running suffix variable.'),

  // ---------- two pointers ----------
  mcq('two-pointers-window', 'Easy', 'Two pointers moving inward find a pair with a target sum in a SORTED array in:', ['O(n^2)', 'O(n log n)', 'O(n)', 'O(log n)'], 2, 'Each step moves one pointer; together they cross at most n positions.'),
  mcq('two-pointers-window', 'Medium', 'For "longest substring with at most k distinct characters", the best pattern is:', ['Sliding window', 'Backtracking', 'Binary search on answer', 'Topological sort'], 0, 'Expand right, shrink left whenever the window has more than k distinct characters.'),
  mcq('two-pointers-window', 'Medium', 'Window [left, right] inclusive has length:', ['right - left', 'right - left + 1', 'right + left', 'right - left - 1'], 1, 'Inclusive bounds add 1.'),

  // ---------- strings ----------
  mcq('strings', 'Easy', 'What is printed?', ['true', 'false', 'Compile error', 'null'], 0, 'Both literals refer to the same object in the string pool.', 'String a = "hello";\nString b = "hello";\nSystem.out.println(a == b);'),
  mcq('strings', 'Medium', 'What is printed?', ['false', 'true', 'Compile error', 'Runtime error'], 0, 'new String(...) creates a separate heap object, so == compares different references.', 'String a = "hello";\nString b = new String("hello");\nSystem.out.println(a == b);'),
  mcq('strings', 'Medium', 'What is printed?', ['3345', '12345', '6', '39'], 0, '1 + 2 = 3 first, then string concatenation: "3" + "3" + "4" + "5".', 'System.out.println(1 + 2 + "3" + 4 + 5);'),
  mcq('strings', 'Easy', 'What does this print?', ['98', 'b', 'a1', 'Compile error'], 0, "'a' is promoted to int 97; 97 + 1 = 98. Cast to char to get 'b'.", "System.out.println('a' + 1);"),
  mcq('strings', 'Medium', 'Why prefer StringBuilder over += in a loop of n iterations?', ['Strings cannot be appended', '+= makes the loop O(n^2) because each concatenation copies the string', 'StringBuilder is thread-safe', 'It uses less memory in all cases'], 1, 'Each += creates a new String of growing length; StringBuilder appends amortised O(1).'),
  mcq('strings', 'Medium', 'Which approach checks if two strings of lowercase letters are anagrams in O(n)?', ['Sort both and compare', 'Compare int[26] frequency counts', 'Compare hash codes only', 'Compare lengths only'], 1, 'Counting is O(n); sorting is O(n log n). Equal hash codes do not guarantee equality.'),
  mcq('strings', 'Medium', 'What is printed? (Python)', ['dlrow', 'world', 'wrld', 'Error'], 0, 'The slice [::-1] reverses the string.', "s = 'world'\nprint(s[::-1])"),

  // ---------- binary-search ----------
  mcq('binary-search', 'Easy', 'Which expression for mid avoids integer overflow?', ['(lo + hi) / 2', 'lo + (hi - lo) / 2', '(lo * hi) / 2', 'hi - lo / 2'], 1, 'lo + (hi - lo) / 2 never exceeds hi.'),
  mcq('binary-search', 'Easy', 'About how many comparisons does binary search need for 1,024 elements in the worst case?', ['10 or 11', '32', '512', '1,024'], 0, 'log2(1024) = 10, plus one for the final check.'),
  mcq('binary-search', 'Medium', 'To find the minimum speed that satisfies a feasibility check, you use:', ['Binary search on the answer', 'Dijkstra', 'Stack', 'Backtracking'], 0, 'If speed k works then every larger speed works: monotonic, so binary search on k.'),
  mcq('binary-search', 'Hard', 'Searching a rotated sorted array of distinct values takes:', ['O(n)', 'O(log n)', 'O(n log n)', 'O(sqrt n)'], 1, 'One half is always sorted, so you can discard half each step.'),

  // ---------- sorting ----------
  mcq('sorting', 'Easy', 'Which sorting algorithm is stable?', ['Quick sort', 'Heap sort', 'Merge sort', 'Selection sort'], 2, 'Merge sort preserves the order of equal elements when merging with <=.'),
  mcq('sorting', 'Easy', 'Best-case time complexity of insertion sort?', ['O(n)', 'O(n log n)', 'O(n^2)', 'O(log n)'], 0, 'On an already sorted array each element needs just one comparison.'),
  mcq('sorting', 'Medium', 'Auxiliary space used by merge sort on an array?', ['O(1)', 'O(log n)', 'O(n)', 'O(n^2)'], 2, 'Merging needs a temporary array of size n.'),
  mcq('sorting', 'Medium', 'Quick sort degrades to O(n^2) when:', ['The array is random', 'The pivot is always the smallest or largest element', 'The array has duplicates only', 'n is small'], 1, 'Unbalanced partitions (e.g. sorted input with first-element pivot) give n levels of recursion.'),
  mcq('sorting', 'Medium', 'Selection sort performs at most how many swaps?', ['O(n^2)', 'O(n log n)', 'n - 1', '1'], 2, 'It places one element per pass with a single swap: at most n - 1.'),
  mcq('sorting', 'Medium', 'Counting sort is a good choice when:', ['The values are floating point', 'The range of values k is small compared to n', 'You need an in-place sort', 'The array is nearly sorted'], 1, 'Its time is O(n + k).'),
  mcq('sorting', 'Medium', 'Which comparator is SAFE for sorting int pairs by first element in Java?', ['(a, b) -> a[0] - b[0]', '(a, b) -> Integer.compare(a[0], b[0])', '(a, b) -> a[0] > b[0]', '(a, b) -> b[0] - a[0] + 1'], 1, 'Subtraction can overflow for extreme values; Integer.compare cannot. A boolean is not a valid comparator result.'),

  // ---------- recursion ----------
  mcq('recursion', 'Easy', 'What is printed by f(3)?', ['1 2 3', '3 2 1', '3 3 3', '1 1 1'], 0, 'Recursion goes down to 0 first, then prints on the way back: 1 2 3.', 'void f(int n) {\n    if (n == 0) return;\n    f(n - 1);\n    System.out.print(n + " ");\n}'),
  mcq('recursion', 'Easy', 'What is printed by g(3)?', ['3 2 1', '1 2 3', '3 2 1 0', '0 1 2 3'], 0, 'It prints before recursing, so the values appear in decreasing order.', 'void g(int n) {\n    if (n == 0) return;\n    System.out.print(n + " ");\n    g(n - 1);\n}'),
  mcq('recursion', 'Easy', 'What does f(5) return?', ['15', '120', '25', '10'], 0, 'f(n) = n + f(n - 1): 5 + 4 + 3 + 2 + 1 = 15.', 'int f(int n) {\n    if (n == 0) return 0;\n    return n + f(n - 1);\n}'),
  mcq('recursion', 'Medium', 'With fib(0) = 0 and fib(1) = 1, what is fib(6)?', ['5', '8', '13', '21'], 1, '0, 1, 1, 2, 3, 5, 8.'),
  mcq('recursion', 'Medium', 'What happens if a recursive function has no reachable base case?', ['Returns 0', 'StackOverflowError', 'Infinite loop with no memory use', 'Compile error'], 1, 'Frames keep being pushed until the stack is exhausted.'),
  mcq('recursion', 'Medium', 'Fast exponentiation x^n computes in:', ['O(n)', 'O(log n)', 'O(n log n)', 'O(sqrt n)'], 1, 'The exponent halves each call (as long as you compute the half only once).'),
  mcq('recursion', 'Hard', 'Computing power(x, n/2) TWICE in each call (once for each factor) makes the algorithm:', ['O(log n)', 'O(n)', 'O(n log n)', 'O(2^n)'], 1, 'T(n) = 2T(n/2) + O(1) = O(n): you lose the logarithmic speed-up.'),

  // ---------- backtracking ----------
  mcq('backtracking', 'Easy', 'The number of subsets of an n-element set is:', ['n^2', 'n!', '2^n', 'n log n'], 2, 'Each element is either in or out.'),
  mcq('backtracking', 'Easy', 'The number of permutations of n distinct elements is:', ['2^n', 'n!', 'n^2', 'n^n'], 1, 'n choices, then n - 1, and so on.'),
  mcq('backtracking', 'Medium', 'In backtracking, "pruning" means:', ['Sorting the input', 'Abandoning a partial solution as soon as it cannot lead to a valid answer', 'Caching results', 'Using iteration instead of recursion'], 1, 'Early rejection cuts huge parts of the search tree.'),
  mcq('backtracking', 'Medium', 'How many solutions does the 4-Queens problem have?', ['1', '2', '4', '8'], 1, 'There are exactly two distinct arrangements.'),
  mcq('backtracking', 'Medium', 'When saving a result in subset generation, why add new ArrayList<>(path) instead of path?', ['To save memory', 'path is mutated later, so you must store a copy', 'ArrayList requires it', 'To sort the result'], 1, 'Otherwise every saved entry is the same list object that ends up empty.'),
  mcq('backtracking', 'Hard', 'In N-Queens, two queens at (r1, c1) and (r2, c2) share a diagonal when:', ['r1 + c1 == r2 + c2 or r1 - c1 == r2 - c2', 'r1 == r2', 'c1 == c2', 'r1 * c1 == r2 * c2'], 0, 'Anti-diagonals have constant r + c; diagonals have constant r - c.'),

  // ---------- stack-queue ----------
  mcq('stack-queue', 'Easy', 'Which data structure is used to check balanced parentheses?', ['Queue', 'Stack', 'Heap', 'Graph'], 1, 'The last opener must be closed first: LIFO.'),
  mcq('stack-queue', 'Easy', 'A queue follows which order?', ['LIFO', 'FIFO', 'Random', 'Priority'], 1, 'First in, first out.'),
  mcq('stack-queue', 'Medium', 'The "next greater element" problem is solved in O(n) using:', ['Monotonic stack', 'Nested loops', 'Binary search tree', 'Hash set'], 0, 'Each index is pushed and popped at most once.'),
  mcq('stack-queue', 'Medium', 'The postfix (reverse Polish) evaluation of "2 3 4 * +" gives:', ['14', '20', '9', '10'], 0, '3 * 4 = 12, then 2 + 12 = 14.'),
  mcq('stack-queue', 'Hard', 'A queue implemented with two stacks has amortised dequeue cost of:', ['O(n)', 'O(log n)', 'O(1)', 'O(n^2)'], 2, 'Each element moves between the stacks at most once.'),

  // ---------- linked-list ----------
  mcq('linked-list', 'Easy', 'Floyd\'s tortoise-and-hare algorithm is used to:', ['Sort a list', 'Detect a cycle', 'Reverse a list', 'Merge two lists'], 1, 'If the fast pointer ever meets the slow pointer there is a cycle.'),
  mcq('linked-list', 'Easy', 'Insertion at the head of a singly linked list takes:', ['O(1)', 'O(n)', 'O(log n)', 'O(n^2)'], 0, 'Create the node and update the head pointer.'),
  mcq('linked-list', 'Medium', 'To find the middle of a singly linked list in one pass:', ['Count nodes first, then walk', 'Slow and fast pointers', 'Recursion only', 'Sort the list'], 1, 'When fast reaches the end, slow is at the middle.'),

  // ---------- trees ----------
  mcq('trees', 'Easy', 'The inorder traversal of a BST gives:', ['Descending order', 'Sorted ascending order', 'Level by level order', 'Random order'], 1, 'Left, node, right visits keys in increasing order.'),
  mcq('trees', 'Easy', 'Maximum number of nodes at level L of a binary tree (root is level 0)?', ['2L', 'L^2', '2^L', '2^(L+1)'], 2, 'The count doubles at each level.'),
  mcq('trees', 'Medium', 'A binary tree with n nodes has how many null child pointers?', ['n - 1', 'n', 'n + 1', '2n'], 2, '2n pointers in total, n - 1 are used by edges: 2n - (n - 1) = n + 1.'),
  mcq('trees', 'Medium', 'A full binary tree (each node has 0 or 2 children) with L leaves has how many nodes?', ['L', '2L - 1', '2L', 'L^2'], 1, 'Internal nodes = L - 1, so total = 2L - 1.'),
  mcq('trees', 'Medium', 'Worst-case search time in a BST with n nodes?', ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], 2, 'A skewed BST degenerates into a linked list.'),
  mcq('trees', 'Medium', 'Which traversal uses a queue?', ['Inorder', 'Preorder', 'Postorder', 'Level order'], 3, 'BFS processes nodes level by level using a queue.'),
  mcq('trees', 'Hard', 'Which pair of traversals uniquely determines a binary tree?', ['Preorder and postorder', 'Inorder and preorder', 'Preorder only', 'Postorder only'], 1, 'Inorder with preorder (or postorder) is unique. Preorder with postorder is not, in general.'),

  // ---------- graphs ----------
  mcq('graphs', 'Easy', 'BFS uses which data structure internally?', ['Stack', 'Queue', 'Heap', 'Hash set only'], 1, 'FIFO order explores nodes level by level.'),
  mcq('graphs', 'Easy', 'Maximum edges in a simple undirected graph with n vertices?', ['n', 'n - 1', 'n(n - 1) / 2', 'n^2'], 2, 'Every pair of vertices can be connected once.'),
  mcq('graphs', 'Medium', 'A tree with n nodes has how many edges?', ['n', 'n - 1', 'n + 1', '2n'], 1, 'A connected acyclic graph has exactly n - 1 edges.'),
  mcq('graphs', 'Medium', 'Time complexity of Dijkstra with a binary heap and adjacency lists?', ['O(V^2)', 'O((V + E) log V)', 'O(E^2)', 'O(V * E)'], 1, 'Each edge relaxation may push to the heap in O(log V).'),
  mcq('graphs', 'Medium', 'Topological ordering exists for:', ['Any directed graph', 'Directed acyclic graphs only', 'Undirected graphs only', 'Complete graphs'], 1, 'A directed cycle makes an ordering impossible.'),
  mcq('graphs', 'Medium', 'Shortest path in an UNWEIGHTED graph is found with:', ['DFS', 'BFS', 'Kruskal', 'Topological sort'], 1, 'BFS reaches nodes in order of edge count.'),
  mcq('graphs', 'Hard', 'Which algorithm handles negative edge weights (no negative cycles)?', ['Dijkstra', 'Bellman-Ford', 'Prim', 'BFS'], 1, 'Bellman-Ford relaxes all edges V - 1 times.'),
  mcq('graphs', 'Medium', 'Space used by an adjacency MATRIX for V vertices?', ['O(V)', 'O(V + E)', 'O(V^2)', 'O(E^2)'], 2, 'It stores a V x V table.'),

  // ---------- heap ----------
  mcq('heap', 'Medium', 'Time to build a binary heap from n elements (bottom-up heapify)?', ['O(n)', 'O(n log n)', 'O(log n)', 'O(n^2)'], 0, 'The sum of heights across nodes is linear.'),
  mcq('heap', 'Easy', 'Insertion into a binary heap takes:', ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], 1, 'Add at the end and sift up at most the height of the tree.'),
  mcq('heap', 'Medium', 'To find the K largest elements efficiently from a stream, keep a:', ['Max-heap of all items', 'Min-heap of size K', 'Sorted list of all items', 'Stack'], 1, 'The smallest of the current top K sits at the heap root and gets evicted.'),

  // ---------- greedy ----------
  mcq('greedy', 'Easy', 'Activity selection (max non-overlapping intervals) sorts intervals by:', ['Start time', 'Duration', 'Finish time', 'Random'], 2, 'Choosing the earliest finishing interval leaves the most room.'),
  mcq('greedy', 'Medium', 'The 0/1 knapsack problem is solved optimally by:', ['Greedy by value/weight ratio', 'Dynamic programming', 'Sorting by weight', 'BFS'], 1, 'Greedy is optimal for the fractional variant only.'),
  mcq('greedy', 'Medium', 'Greedy gives the optimal coin change for coins {1, 3, 4} and amount 6?', ['Yes, 2 coins', 'No: greedy uses 4 + 1 + 1 (3 coins) but 3 + 3 uses 2', 'Yes, 3 coins', 'No solution exists'], 1, 'The optimal answer is two 3-coins; greedy picks 4 first.'),
  mcq('greedy', 'Medium', 'Which of these is a greedy algorithm?', ['Huffman coding', 'Floyd-Warshall', 'Longest common subsequence', 'Matrix chain multiplication'], 0, 'Huffman repeatedly merges the two least-frequent nodes.'),

  // ---------- dp ----------
  mcq('dp', 'Easy', 'Dynamic programming applies when a problem has:', ['Only independent subproblems', 'Overlapping subproblems and optimal substructure', 'No recursion', 'A sorted input'], 1, 'Overlap is what makes caching worthwhile; optimal substructure lets you combine answers.'),
  mcq('dp', 'Easy', 'How many ways to climb 5 stairs taking 1 or 2 steps at a time?', ['5', '8', '10', '13'], 1, 'Ways: 1, 2, 3, 5, 8 for n = 1..5.'),
  mcq('dp', 'Medium', 'What is the length of the LCS of "AGGTAB" and "GXTXAYB"?', ['3', '4', '5', '6'], 1, 'The LCS is "GTAB".'),
  mcq('dp', 'Medium', 'Minimum number of coins to make 6 using coins {1, 3, 4}?', ['2', '3', '4', '6'], 0, '3 + 3 = 6.'),
  mcq('dp', 'Medium', 'Number of paths from the top-left to the bottom-right of a 3 x 3 grid moving only right or down?', ['3', '6', '9', '12'], 1, 'C(4, 2) = 6.'),
  mcq('dp', 'Medium', 'Time complexity of the 0/1 knapsack DP with n items and capacity W?', ['O(n + W)', 'O(n * W)', 'O(2^n)', 'O(W log n)'], 1, 'One cell for every (item, capacity) pair.'),
  mcq('dp', 'Hard', 'Edit distance between "kitten" and "sitting"?', ['2', '3', '4', '5'], 1, 'kitten -> sitten (replace) -> sittin (replace) -> sitting (insert).'),
  mcq('dp', 'Hard', 'In the 1D 0/1 knapsack loop, why iterate capacity from high to low?', ['To save time', 'So each item is used at most once', 'To sort the weights', 'Because arrays are indexed from 0'], 1, 'Iterating upward would let dp[w - wt] already include the current item.'),
  mcq('dp', 'Medium', 'Number of binary strings of length 3 with no two consecutive 1s?', ['4', '5', '6', '8'], 1, '000, 001, 010, 100, 101.'),

  // ---------- divide-conquer ----------
  mcq('divide-conquer', 'Medium', 'Recurrence T(n) = 4T(n/2) + n solves to:', ['O(n)', 'O(n log n)', 'O(n^2)', 'O(n^3)'], 2, 'a = 4, b = 2: n^(log2 4) = n^2 dominates f(n) = n.'),
  mcq('divide-conquer', 'Medium', 'Recurrence T(n) = T(n/2) + 1 solves to:', ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], 1, 'One halving per step, the binary search recurrence.'),
  mcq('divide-conquer', 'Easy', 'How does divide and conquer differ from dynamic programming?', ['It cannot use recursion', 'Its subproblems do not overlap', 'It always uses a table', 'It only works on sorted data'], 1, 'Overlapping subproblems are the hallmark of DP.'),

  // ---------- bits-math ----------
  mcq('bits-math', 'Easy', 'What is 5 & 3 in binary arithmetic?', ['1', '2', '6', '7'], 0, '101 & 011 = 001.'),
  mcq('bits-math', 'Easy', 'What is 5 ^ 3?', ['1', '2', '6', '8'], 2, '101 ^ 011 = 110.'),
  mcq('bits-math', 'Medium', 'What is 12 & (12 - 1)?', ['0', '4', '8', '11'], 2, '1100 & 1011 = 1000: the lowest set bit is cleared.'),
  mcq('bits-math', 'Medium', 'How many set bits does 255 have?', ['7', '8', '9', '255'], 1, '255 = 11111111 in binary.'),
  mcq('bits-math', 'Medium', 'Which expression tests that a positive integer x is a power of two?', ['x % 2 == 0', '(x & (x - 1)) == 0', 'x & 1', 'x ^ (x - 1) == 0'], 1, 'A power of two has a single set bit.'),
  mcq('bits-math', 'Medium', 'GCD(48, 18) is:', ['3', '6', '9', '12'], 1, '48 = 2 * 18 + 12, 18 = 1 * 12 + 6, 12 = 2 * 6.'),

  // ---------- oop ----------
  mcq('oop', 'Easy', 'Which OOP concept is method overriding an example of?', ['Compile-time polymorphism', 'Run-time polymorphism', 'Encapsulation', 'Abstraction'], 1, 'The method that runs depends on the actual object type at run time.'),
  mcq('oop', 'Easy', 'Can you instantiate an abstract class in Java?', ['Yes', 'No', 'Only with a constructor', 'Only inside the same package'], 1, 'Abstract classes can only be extended; instantiate a concrete subclass.'),
  mcq('oop', 'Easy', 'Java supports multiple inheritance of classes?', ['Yes', 'No, but a class can implement multiple interfaces', 'Only for abstract classes', 'Only with final classes'], 1, 'This avoids the diamond problem for state.'),
  mcq('oop', 'Medium', 'A method declared final in a superclass:', ['Cannot be overloaded', 'Cannot be overridden', 'Cannot be called', 'Must be static'], 1, 'final prevents overriding in subclasses (overloading is still fine).'),
  mcq('oop', 'Medium', 'Method overloading is resolved at:', ['Compile time', 'Run time', 'Load time', 'Link time'], 0, 'The compiler picks the overload from the static argument types.'),
  mcq('oop', 'Medium', 'Which is TRUE about a default constructor?', ['It always exists', 'The compiler provides it only if you define no constructor', 'It takes one parameter', 'It must be public'], 1, 'Define any constructor and the no-arg one is no longer generated.'),
  mcq('oop', 'Medium', 'Fields declared in a Java interface are implicitly:', ['private final', 'public static final', 'protected', 'public non-static'], 1, 'Interface fields are constants.'),
  mcq('oop', 'Medium', 'Which class is the parent of all classes in Java?', ['Main', 'Class', 'Object', 'Super'], 2, 'java.lang.Object is the root.'),
  mcq('oop', 'Medium', 'If you override equals() but not hashCode(), what can go wrong?', ['Compile error', 'HashMap/HashSet may fail to find equal objects', 'Nothing', 'StackOverflowError'], 1, 'Equal objects must have equal hash codes; otherwise they land in different buckets.'),
  mcq('oop', 'Medium', 'Can a private method be overridden?', ['Yes', 'No, subclasses cannot see it', 'Only in the same package', 'Only if static'], 1, 'Private methods are not inherited, so a subclass method with the same name is a new method.'),
  mcq('oop', 'Hard', 'What does this print?', ['Dog', 'Animal', 'Compile error', 'Runtime error'], 0, 'Dynamic dispatch uses the runtime type (Dog), even though the reference type is Animal.', 'class Animal { String sound() { return "Animal"; } }\nclass Dog extends Animal { String sound() { return "Dog"; } }\n// ...\nAnimal a = new Dog();\nSystem.out.println(a.sound());'),
  mcq('oop', 'Medium', 'Encapsulation is best described as:', ['Hiding implementation using inheritance', 'Bundling data with methods and restricting direct access to the data', 'Using many classes', 'Reusing code'], 1, 'Private fields with public accessors protect invariants.'),
  mcq('oop', 'Medium', 'Which is mutable: String, StringBuilder, Integer, or Boolean?', ['String', 'StringBuilder', 'Integer', 'Boolean'], 1, 'StringBuilder can be modified in place; the others are immutable.'),
  mcq('oop', 'Hard', 'Which SOLID principle says "a subclass must be usable wherever its parent is expected"?', ['Single Responsibility', 'Open-Closed', 'Liskov Substitution', 'Dependency Inversion'], 2, 'Liskov Substitution Principle.'),

  // ---------- dbms-sql ----------
  mcq('dbms-sql', 'Easy', 'In ACID, the "A" stands for:', ['Availability', 'Atomicity', 'Accuracy', 'Authorisation'], 1, 'A transaction either completes fully or has no effect.'),
  mcq('dbms-sql', 'Easy', 'A primary key can contain NULL values?', ['Yes', 'No', 'Only one NULL', 'Only in composite keys'], 1, 'Primary keys are unique and NOT NULL.'),
  mcq('dbms-sql', 'Medium', 'Which clause filters groups after GROUP BY?', ['WHERE', 'HAVING', 'ORDER BY', 'LIMIT'], 1, 'WHERE runs before aggregation; HAVING runs after.'),
  mcq('dbms-sql', 'Easy', 'Which is a DDL command?', ['SELECT', 'INSERT', 'CREATE', 'UPDATE'], 2, 'DDL defines structure: CREATE, ALTER, DROP, TRUNCATE.'),
  mcq('dbms-sql', 'Medium', 'COUNT(column) differs from COUNT(*) because:', ['It is faster', 'It ignores NULLs in that column', 'It counts duplicates once', 'There is no difference'], 1, 'COUNT(*) counts rows; COUNT(col) counts non-NULL values.'),
  mcq('dbms-sql', 'Medium', 'Which join returns all rows from the left table plus matching rows from the right?', ['INNER JOIN', 'LEFT JOIN', 'CROSS JOIN', 'SELF JOIN'], 1, 'Unmatched right columns are NULL.'),
  mcq('dbms-sql', 'Medium', 'Which normal form removes transitive dependencies?', ['1NF', '2NF', '3NF', 'None'], 2, '3NF: non-key attributes depend only on the key.'),
  mcq('dbms-sql', 'Medium', 'Which statement correctly finds NULL emails?', ['WHERE email = NULL', 'WHERE email IS NULL', 'WHERE email == NULL', 'WHERE NULL(email)'], 1, 'NULL comparisons need IS NULL.'),
  mcq('dbms-sql', 'Medium', 'UNION vs UNION ALL?', ['No difference', 'UNION removes duplicate rows; UNION ALL keeps them', 'UNION ALL is slower', 'UNION only works with numbers'], 1, 'UNION performs a distinct step.'),
  mcq('dbms-sql', 'Hard', 'A "phantom read" is when:', ['A row is read before it is committed', 'The same query returns different values for the same row', 'A repeated range query returns new rows inserted by another transaction', 'A transaction is rolled back'], 2, 'Phantoms appear in range queries; repeatable read still allows them in the SQL standard, serializable prevents them.'),
  mcq('dbms-sql', 'Medium', 'The main drawback of adding many indexes to a table is:', ['Slower reads', 'Slower writes and more storage', 'No drawbacks', 'Data loss'], 1, 'Every INSERT, UPDATE or DELETE must also update the indexes.'),
  mcq('dbms-sql', 'Medium', 'A foreign key is:', ['A key that opens the database', 'A column that references the primary key of another table', 'A unique non-null key', 'An index only'], 1, 'It enforces referential integrity.'),
  mcq('dbms-sql', 'Hard', 'Which query returns the second highest distinct salary?', ['SELECT MAX(salary) FROM emp', 'SELECT MAX(salary) FROM emp WHERE salary < (SELECT MAX(salary) FROM emp)', 'SELECT MIN(salary) FROM emp', 'SELECT salary FROM emp LIMIT 2'], 1, 'The inner query finds the maximum; the outer one finds the maximum among the remaining.'),
  mcq('dbms-sql', 'Medium', 'TRUNCATE differs from DELETE in that:', ['It can use a WHERE clause', 'It removes all rows quickly and cannot filter rows', 'It drops the table', 'It fires row triggers'], 1, 'TRUNCATE is a DDL operation emptying the table.'),

  // ---------- os ----------
  mcq('os', 'Easy', 'Which is NOT a necessary condition for deadlock?', ['Mutual exclusion', 'Hold and wait', 'Preemption', 'Circular wait'], 2, 'The condition is NO preemption.'),
  mcq('os', 'Easy', 'A thread shares which of these with other threads in the same process?', ['Stack', 'Registers', 'Heap memory', 'Program counter'], 2, 'Threads share the heap, code and global data; each has its own stack and registers.'),
  mcq('os', 'Medium', 'Which scheduling algorithm gives the minimum average waiting time?', ['FCFS', 'SJF', 'Round Robin', 'Priority'], 1, 'Shortest Job First is provably optimal for average waiting time.'),
  mcq('os', 'Medium', 'Belady\'s anomaly occurs in which page replacement algorithm?', ['LRU', 'Optimal', 'FIFO', 'None'], 2, 'FIFO can produce more page faults with more frames.'),
  mcq('os', 'Medium', 'Thrashing happens when:', ['CPU is idle', 'Too much time is spent swapping pages', 'Too many threads exist', 'Disk is full'], 1, 'The process spends more time paging than executing.'),
  mcq('os', 'Medium', 'A semaphore is mainly used for:', ['Memory allocation', 'Process synchronisation', 'File compression', 'CPU scheduling'], 1, 'wait() and signal() coordinate access to shared resources.'),
  mcq('os', 'Easy', 'Which state does a process enter after it requests I/O?', ['Ready', 'Running', 'Waiting (blocked)', 'Terminated'], 2, 'It waits until the I/O completes, then returns to the ready queue.'),
  mcq('os', 'Medium', 'Paging eliminates which kind of fragmentation?', ['Internal fragmentation', 'External fragmentation', 'Both', 'Neither'], 1, 'Fixed-size frames avoid external fragmentation (some internal remains in the last page).'),
  mcq('os', 'Hard', 'Aging is used to solve which problem in priority scheduling?', ['Deadlock', 'Starvation', 'Thrashing', 'Context switching'], 1, 'Gradually raising the priority of waiting processes prevents starvation.'),
  mcq('os', 'Medium', 'The overhead of saving and loading process state when switching is called:', ['Paging', 'Context switch', 'Spooling', 'Swapping'], 1, 'It does no useful work for the user program.'),

  // ---------- cn ----------
  mcq('cn', 'Easy', 'How many layers does the OSI model have?', ['4', '5', '7', '9'], 2, 'Physical, data link, network, transport, session, presentation, application.'),
  mcq('cn', 'Easy', 'Which protocol is connection-oriented and reliable?', ['UDP', 'TCP', 'IP', 'ICMP'], 1, 'TCP uses handshakes, acknowledgements and retransmission.'),
  mcq('cn', 'Easy', 'The default port for HTTPS is:', ['80', '21', '443', '25'], 2, 'HTTP uses 80 and HTTPS uses 443.'),
  mcq('cn', 'Medium', 'DNS is used to:', ['Assign IP addresses automatically', 'Translate domain names into IP addresses', 'Encrypt traffic', 'Route packets'], 1, 'DHCP assigns IPs; DNS resolves names.'),
  mcq('cn', 'Medium', 'A router operates at which OSI layer?', ['Physical', 'Data link', 'Network', 'Transport'], 2, 'Routers forward packets using IP addresses.'),
  mcq('cn', 'Medium', 'Which protocol maps an IP address to a MAC address?', ['DNS', 'ARP', 'DHCP', 'RARP only'], 1, 'Address Resolution Protocol.'),
  mcq('cn', 'Easy', 'How many bits are in an IPv4 address?', ['16', '32', '64', '128'], 1, 'Four octets of 8 bits each.'),
  mcq('cn', 'Easy', 'HTTP status 404 means:', ['Server error', 'Unauthorised', 'Not found', 'Redirect'], 2, '4xx are client errors; 404 means the resource was not found.'),
  mcq('cn', 'Medium', 'The TCP connection setup is called:', ['Two-way handshake', 'Three-way handshake', 'Four-way handshake', 'Slow start'], 1, 'SYN, SYN-ACK, ACK.'),

  // ---------- problem-solving-strategy ----------
  mcq('problem-solving-strategy', 'Easy', 'You are stuck on the hardest problem after 10 minutes. The best move is:', ['Keep thinking for an hour', 'Write a brute-force solution for partial marks, then move on', 'Skip all problems', 'Copy a template without reading'], 1, 'Partial credit plus time for other problems beats a stalemate.'),
  mcq('problem-solving-strategy', 'Medium', 'The input has n up to 10^5. Which complexity is a safe target?', ['O(n^2)', 'O(n log n)', 'O(2^n)', 'O(n!)'], 1, 'About 1.7 million operations for n log n; n^2 would be 10^10.'),
  mcq('problem-solving-strategy', 'Medium', 'The sum of 10^5 values each up to 10^9 should be stored in:', ['int', 'long', 'short', 'byte'], 1, 'The sum can reach 10^14, which overflows int.'),
];
