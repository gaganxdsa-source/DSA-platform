const watch = (folder, titles) =>
  titles.map((title) => [title, /Code\)?$/.test(title) ? 'The code' : /Questions|Solutions|Reading Material/.test(title) ? 'Practice / reading' : '', folder]);

/** Stack, Queue, Trees, Heaps, Graphs and Segment Trees tracks. */
export const dsaPathPart4 = [
  // ------------------------------------------------------------ Stack
  {
    slug: 'stack-basics',
    track: 'stack',
    order: 1,
    level: 'Basic',
    title: 'What is a stack?',
    goal: 'Explain Last-In-First-Out and build a stack with an array, a list or a linked list.',
    blocks: [
      { type: 'analogy', title: 'Think of it like this', text: `A pile of plates. You put a new plate on TOP, and you take a plate from the TOP. The last plate you put is the first one you take. That is LIFO: Last In, First Out.

Real uses: the undo button, the browser back button, and the function call stack that makes recursion work.` },
      { type: 'recipe', title: 'The four operations (all O(1))', text: `- push(x): put x on top.
- pop(): remove and return the top.
- peek(): look at the top without removing.
- isEmpty(): is the stack empty?

Always check isEmpty() before pop() or peek(). Popping an empty stack is the classic bug.` },
      { type: 'code', title: 'Using the built-in stack', lang: 'java', code: `Stack<Integer> s = new Stack<>();
s.push(10);
s.push(20);
System.out.println(s.peek());   // 20
s.pop();                        // removes 20
System.out.println(s.isEmpty()); // false` },
      { type: 'code', title: 'In Python a list is a stack', lang: 'python', code: `s = []
s.append(10)     # push
s.append(20)
print(s[-1])     # peek -> 20
s.pop()          # pop
print(len(s) == 0)` },
    ],
    mistakes: ['Popping or peeking an empty stack.', 'Mixing up the top: with an ArrayList the top is the END of the list.'],
    watch: watch('Stack', ['Stack Introduction', 'Stack using ArrayList', 'Stack using Linked List', 'Stack using Collections Framework']),
    challenges: ['o-stack-class', 'valid-parentheses'],
  },
  {
    slug: 'stack-tricks',
    track: 'stack',
    order: 2,
    level: 'Intermediate',
    title: 'Classic stack questions',
    goal: 'Solve reverse and bracket problems with a stack.',
    blocks: [
      { type: 'recipe', title: 'Reverse with a stack', text: `Push every character, then pop them all. They come out in reverse order, because the last one in is the first one out.

Push at the bottom: pop everything into the recursion, push the new item, then push the popped items back. Reverse a stack: pop the top, reverse the rest (recursively), then push the top at the BOTTOM.` },
      { type: 'recipe', title: 'Valid parentheses', text: `Go through the string. On an opening bracket ( [ { push it. On a closing bracket, the top of the stack must be its matching opener: pop it. If it does not match, or the stack is empty, the string is invalid. At the end the stack must be empty.` },
      { type: 'recipe', title: 'Duplicate parentheses', text: `Push everything except ")". On ")" pop until "(". If "(" was the first thing you saw (nothing in between), the pair is redundant.` },
    ],
    mistakes: ['Forgetting the final "stack must be empty" check.', 'Not handling a closing bracket when the stack is already empty.'],
    watch: watch('Stack', ['Push at Bottom of Stack', 'Reverse a String using a Stack', 'Reverse a Stack', 'Valid Parentheses', 'Valid Parentheses Code', 'Duplicate Parentheses', 'Duplicate Parentheses Code']),
    challenges: ['st-duplicate-parens'],
  },
  {
    slug: 'stack-monotonic',
    track: 'stack',
    order: 3,
    level: 'Advanced',
    title: 'The monotonic stack: next greater, span, histogram',
    goal: 'Turn an O(N^2) "look left or right" problem into O(N) with a stack.',
    blocks: [
      { type: 'idea', title: 'The idea', text: `Many questions ask: "for each element, find the nearest element to the left/right that is bigger/smaller".

Brute force scans for every element: O(N^2). With a stack you keep only the CANDIDATES that can still be an answer. When a new element makes older ones useless, you pop them. Every element is pushed once and popped once, so the total is O(N).` },
      { type: 'code', title: 'Next greater element (right to left)', lang: 'python', code: `res = [-1] * n
stack = []
for i in range(n - 1, -1, -1):
    while stack and stack[-1] <= a[i]:
        stack.pop()                 # useless for everyone on the left
    res[i] = stack[-1] if stack else -1
    stack.append(a[i])` },
      { type: 'tip', title: 'Same pattern, three problems', text: `- Next greater element: pop smaller, answer is the top.
- Stock span: pop smaller prices, span = i - top index.
- Largest rectangle in a histogram: when a bar is smaller than the top, pop the top bar and compute its area, using the new top as the left limit.` },
    ],
    mistakes: ['Storing values when you need indexes (span and histogram need positions).', 'Forgetting to flush the stack at the end of the histogram problem (add a bar of height 0).'],
    watch: watch('Stack', ['Stock Span Problem', 'Next greater element', 'Next greater element Code', 'Maximum Rectangular Area in Histogram', 'Max Reactangular Area in Histogram (Code)', 'Stack Questions', 'Stack Solutions']),
    challenges: ['st-next-greater', 'st-stock-span', 'st-histogram', 'daily-temperatures'],
  },

  // ------------------------------------------------------------ Queue
  {
    slug: 'queue-basics',
    track: 'queue',
    order: 1,
    level: 'Basic',
    title: 'What is a queue?',
    goal: 'Explain First-In-First-Out and implement a queue with an array, a circular array and a linked list.',
    blocks: [
      { type: 'analogy', title: 'Think of it like this', text: `A line at a ticket counter. The first person to join is the first one served. New people join at the BACK (enqueue) and people leave from the FRONT (dequeue). FIFO: First In, First Out.` },
      { type: 'recipe', title: 'Circular queue', text: `With a plain array, dequeuing leaves empty space at the front that you can never reuse. A circular queue treats the array as a circle: the index after the last one is index 0.

Keep front and size. back = (front + size) % capacity. After a dequeue, front = (front + 1) % capacity. Full means size == capacity, empty means size == 0.` },
      { type: 'code', title: 'Using the built-in queue', lang: 'java', code: `Queue<Integer> q = new LinkedList<>();
q.add(1);            // enqueue
q.add(2);
System.out.println(q.peek());  // 1
q.remove();          // dequeue the front` },
    ],
    mistakes: ['Using ArrayList.remove(0) as a queue: it is O(N) each time.', 'Forgetting the % when wrapping around in a circular queue.'],
    watch: watch('Queue', ['Introduction to Queues', 'Queues using Arrays', 'Circular Queue using Arrays', 'Queue using LL', 'Queue using JCF']),
    challenges: ['q-circular-queue'],
  },
  {
    slug: 'queue-stack-tricks',
    track: 'queue',
    order: 2,
    level: 'Intermediate',
    title: 'Queues and stacks together',
    goal: 'Build a queue from two stacks (and the reverse), and solve queue-reversal and interleave problems.',
    blocks: [
      { type: 'recipe', title: 'Queue using two stacks', text: `Keep an input stack and an output stack.
- enqueue: push onto the input stack.
- dequeue: if the output stack is empty, pour the whole input stack into it (this reverses the order, so the oldest item is on top). Then pop from the output stack.

Each item moves at most twice, so the average cost per operation is O(1).` },
      { type: 'recipe', title: 'Stack using two queues', text: `Push: add the new item to an empty queue, then move all old items behind it. The newest item is now at the front, so a normal dequeue behaves like pop.` },
      { type: 'recipe', title: 'Reverse a queue', text: `Dequeue everything into a stack, then pop the stack back into the queue.` },
    ],
    mistakes: ['Moving items between the two stacks on every dequeue (only when the output stack is empty).'],
    watch: watch('Queue', ['Queue using Two Stacks', 'Stack using 2 Queues', 'Queue Reversal', 'Interleave two halves of a Queue']),
    challenges: ['q-interleave'],
  },
  {
    slug: 'queue-deque',
    track: 'queue',
    order: 3,
    level: 'Intermediate',
    title: 'Deque and the stream problem',
    goal: 'Use a double-ended queue and solve "first non-repeating letter".',
    blocks: [
      { type: 'idea', title: 'Deque (say "deck")', text: `A deque lets you add and remove at BOTH ends in O(1). It can act as a stack (use one end) or as a queue (add at the back, remove from the front).

Java: ArrayDeque. Python: collections.deque. You will use it for sliding window problems.` },
      { type: 'recipe', title: 'First non-repeating letter in a stream', text: `Keep a queue of letters in arrival order and a count per letter. After each new letter, remove letters from the FRONT while their count is more than 1. The front (if any) is the answer.` },
    ],
    mistakes: ['Using a stack when the problem needs the EARLIEST candidate.'],
    watch: watch('Queue', ['First Non-Repeating Letter', 'Deque (Double Ended Queue)', 'Deque in JCF', 'Implement Stack using Deque', 'Implement Queue using Deque', 'Queue Questions', 'Queue Solutions']),
    challenges: ['q-first-non-repeating', 'h-sliding-window-max'],
  },

  // ------------------------------------------------------------ Trees (binary trees + BST)
  {
    slug: 'tree-basics',
    track: 'trees',
    order: 1,
    level: 'Basic',
    title: 'Binary trees and their traversals',
    goal: 'Know the tree words, build a tree, and write preorder, inorder, postorder and level order.',
    blocks: [
      { type: 'analogy', title: 'Think of it like this', text: `A family tree turned upside down. One top person (the root). Each person has at most 2 children (left and right). People with no children are leaves.

Words: parent, child, root, leaf, level (distance from the root), height (the longest path down), subtree (a node with everything below it).` },
      { type: 'code', title: 'A node and the three traversals', lang: 'java', code: `class Node {
    int data;
    Node left, right;
    Node(int data) { this.data = data; }
}

void traverse(Node node) {
    if (node == null) return;
    // PREORDER: print node.data here
    traverse(node.left);
    // INORDER: print node.data here
    traverse(node.right);
    // POSTORDER: print node.data here
}` },
      { type: 'recipe', title: 'Level order uses a queue', text: `Preorder, inorder and postorder go deep first (recursion = DFS). Level order goes row by row: put the root in a queue, and repeat: take a node out, visit it, put its children in.` },
    ],
    mistakes: ['Forgetting the base case (node == null).', 'Mixing up preorder (root first) and postorder (root last).'],
    watch: watch('Binary Trees Part 1', ['Introduction to Binary Trees', 'Levels & Sub-trees in a Tree', 'Pop Quiz', 'Build Tree Preorder', 'Build Tree Preorder Code', 'Preorder Traversal', 'Inorder Traversal', 'Postorder Traversal', 'Level order Traversal']),
    challenges: ['bt-traversals', 'bt-level-order', 'maximum-depth-binary-tree'],
  },
  {
    slug: 'tree-recursion',
    track: 'trees',
    order: 2,
    level: 'Intermediate',
    title: 'Height, count, sum and diameter',
    goal: 'Solve tree questions by trusting the recursion on the left and right subtrees.',
    blocks: [
      { type: 'idea', title: 'The tree-recursion habit', text: `For almost every tree question, write the answer for ONE node assuming the recursion already gave you the answers for the left and right subtrees.

- height(node) = 1 + max(height(left), height(right))
- count(node) = 1 + count(left) + count(right)
- sum(node) = node.value + sum(left) + sum(right)

The base case is always: a null node has height 0, count 0, sum 0.` },
      { type: 'recipe', title: 'Diameter', text: `The longest path may bend at any node. At a node its best path is left height + right height + 1.

Slow: compute heights again at every node, O(N^2). Fast: return the height from the recursion and update a global "best" on the way, O(N).` },
    ],
    mistakes: ['Computing heights repeatedly inside the diameter code (O(N^2)).', 'Thinking the diameter always passes through the root.'],
    watch: watch('Binary Trees Part 1', ['Height of a Tree', 'Count Nodes of a Tree', 'Sum of Nodes', 'Diameter of a Tree (Approach1)', 'Diameter of a Tree (Approach2)']),
    challenges: ['bt-height-diameter'],
  },
  {
    slug: 'tree-views',
    track: 'trees',
    order: 3,
    level: 'Intermediate',
    title: 'Subtree, top view, K-th level, ancestors',
    goal: 'Use horizontal distance, levels and paths to answer position-based tree questions.',
    blocks: [
      { type: 'recipe', title: 'Top view', text: `Give every node a horizontal distance (HD): the root is 0, going left subtracts 1, going right adds 1. Do a level-order walk, and for each HD keep only the FIRST node you meet. Those are the nodes visible from above.` },
      { type: 'recipe', title: 'Lowest common ancestor (LCA)', text: `If the node is null, A or B, return it. Search left and right. If both sides returned something, this node is the LCA. Otherwise return whichever side returned something.` },
      { type: 'recipe', title: 'More patterns', text: `- K-th level: BFS and stop at level K, or recursion with a level counter.
- Minimum distance between two nodes: dist(A, LCA) + dist(B, LCA).
- K-th ancestor: recursion that returns the distance from the target; when it equals K print the node.
- Subtree of another tree: for each node check "is it identical to the other tree?".` },
    ],
    mistakes: ['Choosing the wrong node for a given horizontal distance (use level order, not DFS).', 'Forgetting that a node can be its own ancestor in the LCA problem.'],
    watch: [
      ...watch('Binary Trees Part 2', ['Subtree of another tree', 'Subtree of another tree Code', 'Top View of a Tree (Basics)', 'Top View of a Tree (Approach)', 'Top View of a Tree (Code)']),
      ...watch('Binary Trees Part 3', ['Kth Level', 'Lowest Common Ancestor (Approach1)', 'Lowest Common Ancestor (Approach2)', 'Minimum Distance between 2 Nodes', 'Kth ancestor of Node', 'Transform to Sum Tree', 'Binary Tree Questions', 'Binary Tree Solutions']),
    ],
    challenges: ['bt-lca', 'lowest-common-ancestor', 'binary-tree-level-order'],
  },
  {
    slug: 'tree-bst',
    track: 'trees',
    order: 4,
    level: 'Intermediate',
    title: 'Binary Search Trees (BST)',
    goal: 'Build, search, delete and validate a BST using its left-smaller, right-bigger rule.',
    blocks: [
      { type: 'idea', title: 'The BST rule', text: `For every node: everything in the LEFT subtree is smaller, everything in the RIGHT subtree is bigger.

Because of that, searching works like binary search: compare with the node, then go left or right. Average O(log N), worst case O(N) when the tree is a long chain. The inorder traversal of a BST is always sorted.` },
      { type: 'recipe', title: 'Delete a node: three cases', text: `1. Leaf: just remove it.
2. One child: replace the node with its child.
3. Two children: find the INORDER SUCCESSOR (the smallest node in the right subtree), copy its value into this node, then delete the successor from the right subtree.` },
      { type: 'recipe', title: 'Validate a BST', text: `Checking only left < node < right is WRONG. Pass a range (low, high) down the recursion. Going left, high becomes the node value. Going right, low becomes the node value. Every node must be strictly inside its range.` },
    ],
    mistakes: ['Validating only the direct children.', 'Forgetting the sorted-inorder property when a question asks for the K-th smallest.'],
    watch: watch('Binary Search Trees Part 1', ['Introduction', 'Concept of Search in BST', 'Build a BST', 'Search in a BST', 'Delete a Node', 'Print in Range', 'Root to Leaf Path', 'Validate BST', 'Mirror a BST']),
    challenges: ['bst-build-print', 'bst-range-sum', 'bst-validate', 'validate-bst'],
  },
  {
    slug: 'tree-balanced',
    track: 'trees',
    order: 5,
    level: 'Advanced',
    title: 'Balanced BSTs, AVL and merging',
    goal: 'Explain why balance matters and build a balanced BST from sorted data.',
    blocks: [
      { type: 'idea', title: 'Why balance?', text: `A BST built from sorted input is just a chain, and every search takes O(N). A balanced tree keeps the height at about log N, so everything is fast.

AVL trees and Red-Black trees fix the balance automatically with rotations. For the exam you mainly need to know WHAT they guarantee (height O(log N)), not the full rotation code.` },
      { type: 'recipe', title: 'Sorted array to balanced BST', text: `Take the MIDDLE element as the root. The left half becomes the left subtree, the right half becomes the right subtree (recursively). To balance an existing BST: do an inorder traversal to get the sorted list, then build from it.` },
    ],
    mistakes: ['Picking the first element as root when building from sorted data.'],
    watch: watch('Binary Search Trees Part 2', ['Sorted Array to Balanced BST', 'Convert BST to Balanced BST', 'Size of Largest BST in BT', 'Size of Largest BST in BT (Code)', 'Merge 2 BSTs', 'AVL Tress', 'AVL Trees (Reading Material)', 'Red Black Trees(Reading Material)', 'BST Questions', 'BST Solutions']),
    challenges: [],
  },

  // ------------------------------------------------------------ Heaps
  {
    slug: 'heap-basics',
    track: 'heap',
    order: 1,
    level: 'Intermediate',
    title: 'Priority queues and heaps',
    goal: 'Use a priority queue, and explain how a heap stores it in an array.',
    blocks: [
      { type: 'analogy', title: 'Think of it like this', text: `A hospital emergency room. People are not served in the order they arrive: the most urgent patient goes first. A priority queue always gives you the highest-priority item.

A heap is the fast way to build one. Peek is O(1). Insert and remove are O(log N).` },
      { type: 'recipe', title: 'The heap rules', text: `A heap is a complete binary tree stored in an ARRAY.
- Min-heap: every parent is smaller than its children (the smallest is at the top). Max-heap: the opposite.
- For index i: left child = 2i + 1, right child = 2i + 2, parent = (i - 1) / 2.
- Insert: add at the end, then bubble UP while it is smaller than its parent.
- Remove top: move the last element to the top, then push it DOWN, swapping with the smaller child.` },
      { type: 'code', title: 'Using it', lang: 'java', code: `PriorityQueue<Integer> minHeap = new PriorityQueue<>();
PriorityQueue<Integer> maxHeap = new PriorityQueue<>(Collections.reverseOrder());
minHeap.add(5);
minHeap.add(2);
System.out.println(minHeap.peek());   // 2
minHeap.poll();                        // remove the smallest` },
      { type: 'code', title: 'Python (min-heap only; negate numbers for a max-heap)', lang: 'python', code: `import heapq
h = []
heapq.heappush(h, 5)
heapq.heappush(h, 2)
print(h[0])            # 2
heapq.heappop(h)` },
    ],
    mistakes: ['Expecting the heap array to be sorted: only the top is guaranteed.', 'Forgetting that Java PriorityQueue is a MIN-heap by default.'],
    watch: watch('Heaps', ['Introduction to Priority Queues', 'PQ in JCF', 'PQ for Objects', 'Introduction to Heaps', 'Heap Implementation (using CBT)', 'Insert in Heap', 'Peek From Heap', 'Remove from Heap', 'Heap Sort']),
    challenges: ['h-kth-largest', 'kth-largest-element'],
  },
  {
    slug: 'heap-problems',
    track: 'heap',
    order: 2,
    level: 'Advanced',
    title: 'Heap problems',
    goal: 'Recognise the "K smallest / K largest / always the smallest two" pattern.',
    blocks: [
      { type: 'recipe', title: 'When to think heap', text: `- "K-th largest": keep a MIN-heap of size K.
- "K smallest": keep a MAX-heap of size K.
- "Always combine the two smallest": min-heap (connect ropes, Huffman coding).
- "Weakest K rows", "nearest K cars": a heap of (key, id) pairs, sorted by key.
- Sliding window maximum: a heap with lazy deletion, or a monotonic deque (faster).` },
      { type: 'tip', title: 'Time to remember', text: `Heap of size K over N items: O(N log K). Much better than sorting O(N log N) when K is small.` },
    ],
    mistakes: ['Using a max-heap for K-th largest (that keeps the wrong end).', 'Putting pairs in a heap in the wrong order: the first element is the sort key.'],
    watch: watch('Heaps', ['Nearby Cars', 'Connect N Ropes with Minimum Cost', 'Weakest Soldier', 'Sliding Window Maximum', 'Heap Questions', 'Heap Solutions']),
    challenges: ['h-connect-ropes', 'h-sliding-window-max'],
  },

  // ------------------------------------------------------------ Graphs
  {
    slug: 'graph-basics',
    track: 'graphs',
    order: 1,
    level: 'Basic',
    title: 'Graphs, adjacency lists, BFS and DFS',
    goal: 'Store a graph as an adjacency list and walk it with BFS and DFS.',
    blocks: [
      { type: 'analogy', title: 'Think of it like this', text: `A map of cities (nodes) and roads (edges). A road can be two-way (undirected) or one-way (directed), and it can have a length (weight). That is a graph.` },
      { type: 'recipe', title: 'Adjacency list', text: `For every node, keep the list of its neighbours.
  adj[u] = [v1, v2, ...]
For an undirected edge u-v add v to adj[u] AND u to adj[v]. For a directed edge u -> v add only v to adj[u].

An adjacency matrix (N x N table) is simpler but wastes memory when there are few edges. Use the list.` },
      { type: 'code', title: 'BFS and DFS', lang: 'python', code: `from collections import deque

def bfs(start):                 # level by level, uses a QUEUE
    seen = {start}
    q = deque([start])
    while q:
        x = q.popleft()
        for y in adj[x]:
            if y not in seen:
                seen.add(y)
                q.append(y)

def dfs(x):                     # go deep first, uses RECURSION (a stack)
    seen.add(x)
    for y in adj[x]:
        if y not in seen:
            dfs(y)` },
      { type: 'tip', title: 'Always keep a visited set', text: `Without "visited" a graph with a cycle makes your search run forever. Mark a node as visited when you PUSH it into the queue, so it is never added twice.` },
    ],
    mistakes: ['Forgetting the visited array and looping forever.', 'Adding an undirected edge in one direction only.', 'Node numbering: check whether nodes start at 0 or 1.'],
    watch: watch('Graphs Part 1', ['Introduction to Graphs', 'Types of Graphs (Based on Edge)', 'Graph Representations', 'Graph Applications', 'Creating a Graph (Adjacency List)', 'BFS (Breadth First Search)', 'DFS (Depth First Search)', 'Has Path (Using DFS)']),
    challenges: ['gr-components', 'number-of-provinces', 'number-of-islands'],
  },
  {
    slug: 'graph-cycles-topo',
    track: 'graphs',
    order: 2,
    level: 'Intermediate',
    title: 'Cycles, bipartite graphs and topological sort',
    goal: 'Detect cycles in both kinds of graph and order tasks that depend on each other.',
    blocks: [
      { type: 'recipe', title: 'Cycle in an UNDIRECTED graph', text: `DFS/BFS with a parent. If you reach an already visited node that is not your parent, there is a cycle.` },
      { type: 'recipe', title: 'Cycle in a DIRECTED graph', text: `Parent tracking is not enough. Mark each node as: unvisited, in the current DFS path, or finished. If you reach a node that is in the current path, there is a cycle. (Or: Kahn's algorithm below finishing with fewer than N nodes means a cycle.)` },
      { type: 'recipe', title: 'Topological sort (Kahn)', text: `Only for directed graphs with no cycle: an order where every edge u -> v has u before v.
1. Count incoming edges (indegree) for every node.
2. Queue all nodes with indegree 0.
3. Pop a node, add it to the answer, decrease the indegree of its neighbours, queue the ones that reach 0.
4. If you did not output all N nodes, there is a cycle.` },
      { type: 'idea', title: 'Bipartite graph', text: `Can you colour the nodes with 2 colours so no edge joins two nodes of the same colour? Do BFS and give neighbours the opposite colour. A clash means the graph is NOT bipartite (it has an odd cycle).` },
    ],
    mistakes: ['Using the parent trick on a directed graph.', 'Forgetting to start a search from every unvisited node (graphs can be disconnected).'],
    watch: [
      ...watch('Graphs Part 2', ['Connected Components', 'Cycle in Graphs', 'Cycle Detection (Undirected graphs) - DFS', 'Bipartite Graph', 'Cycle Detection (Directed graph) - DFS', 'Extra Read', 'Topological Sorting (using DFS)']),
      ...watch('Graphs Part 3', ["Topological Sort using BFS (Kahn's Algorithm)", 'Topological Sort using BFS (Code)', 'All Paths from Source to Target']),
    ],
    challenges: ['gr-cycle-undirected', 'gr-topo-sort', 'course-schedule'],
  },
  {
    slug: 'graph-shortest-paths',
    track: 'graphs',
    order: 3,
    level: 'Advanced',
    title: 'Shortest paths: Dijkstra and Bellman-Ford',
    goal: 'Pick the right shortest-path algorithm for the weights you are given.',
    blocks: [
      { type: 'recipe', title: 'Which one?', text: `- Unweighted graph: plain BFS gives the shortest path.
- Positive weights: Dijkstra with a min-heap, O((N + M) log N).
- Negative weights allowed: Bellman-Ford, O(N x M). It also detects negative cycles.` },
      { type: 'code', title: 'Dijkstra', lang: 'python', code: `import heapq
dist = [float('inf')] * (n + 1)
dist[src] = 0
heap = [(0, src)]
while heap:
    d, x = heapq.heappop(heap)
    if d > dist[x]:
        continue                    # stale entry
    for y, w in adj[x]:
        if d + w < dist[y]:
            dist[y] = d + w
            heapq.heappush(heap, (dist[y], y))` },
      { type: 'idea', title: 'Bellman-Ford in one line', text: `Relax EVERY edge (if dist[u] + w < dist[v], update it), and repeat that N - 1 times. If one more round still improves something, there is a negative cycle.` },
    ],
    mistakes: ['Using Dijkstra with negative weights (it gives wrong answers).', 'Using int when distances can exceed 2 billion (use long).'],
    watch: [
      ...watch('Graphs Part 3', ["Dijkstra's Algorithm", "Dijkstra's Algorithm (Code)"]),
      ...watch('Graphs Part 4', ['Bellman Ford Algorithm', 'Bellman Ford (Code)']),
      ...watch('Graphs Part 5', ['Cheapest Flights within K Stops', 'Cheapest Flights within K Stops (Code)']),
    ],
    challenges: ['gr-dijkstra', 'network-delay-time'],
  },
  {
    slug: 'graph-mst-dsu',
    track: 'graphs',
    order: 4,
    level: 'Advanced',
    title: 'Minimum spanning tree and Disjoint Set Union',
    goal: "Build an MST with Kruskal's or Prim's algorithm and use union-find.",
    blocks: [
      { type: 'idea', title: 'Spanning tree', text: `A spanning tree connects all N nodes with exactly N - 1 edges and no cycle. The minimum spanning tree (MST) is the one with the smallest total weight. Think: connecting cities with the least amount of cable.` },
      { type: 'recipe', title: "Kruskal's algorithm", text: `1. Sort edges by weight.
2. Take an edge if it joins two different groups (check with union-find). Otherwise skip it.
3. Stop after N - 1 edges.` },
      { type: 'code', title: 'Disjoint Set Union (union-find)', lang: 'python', code: `parent = list(range(n + 1))
def find(x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]   # path compression
        x = parent[x]
    return x
def union(a, b):
    a, b = find(a), find(b)
    if a == b:
        return False                     # already connected
    parent[a] = b
    return True` },
      { type: 'recipe', title: "Prim's algorithm", text: `Grow the tree from one node. Keep a min-heap of edges leaving the tree. Always take the cheapest edge that reaches a new node.` },
    ],
    mistakes: ['Forgetting to find() the roots before comparing.', 'Using Kruskal when the graph is disconnected and expecting one tree (you get a forest).'],
    watch: [
      ...watch('Graphs Part 4', ['What is MST', "Prim's Algorithm", "Prim's Code"]),
      ...watch('Graphs Part 5', ['Connecting Cities', 'Connecting Cities (Code)', 'Disjoint Set Union', "Kruskal's Algorithm", 'Flood Fill Algorithm', 'Graph Questions', 'Graph Solutions']),
    ],
    challenges: ['gr-mst', 'rotting-oranges'],
  },
  {
    slug: 'graph-supplemental',
    track: 'graphs',
    order: 5,
    level: 'Advanced',
    title: 'Extra: SCC, bridges and articulation points',
    goal: 'Know what these three advanced algorithms find (they are rare in the exam).',
    blocks: [
      { type: 'idea', title: 'What they do', text: `- Strongly connected components (Kosaraju): groups of nodes in a directed graph where every node can reach every other.
- Bridge (Tarjan): an edge whose removal splits the graph.
- Articulation point (Tarjan): a node whose removal splits the graph.

All three run in O(N + M) using DFS. Watch these only after you are comfortable with everything above.` },
    ],
    mistakes: ['Spending exam prep time here before mastering BFS, DFS, Dijkstra and DSU.'],
    watch: watch('Graphs Supplemental', ["Strongly Connected Components (Kosaraju's Algorithm)", "Bridge in Graph (Tarjan's Algorithm)", "Articulation Point (Tarjan's Algorithm)"]),
    challenges: [],
  },

  // ------------------------------------------------------------ Tries & Segment trees
  {
    slug: 'adv-tries',
    track: 'advanced',
    order: 1,
    level: 'Advanced',
    title: 'Tries (prefix trees)',
    goal: 'Explain how a trie stores words letter by letter and answers prefix questions fast.',
    blocks: [
      { type: 'analogy', title: 'Think of it like this', text: `A phone keyboard auto-complete. Words that start with the same letters share the same path: "car", "card" and "care" all start with c-a-r. Each node is a letter, and a flag marks where a word ENDS.` },
      { type: 'code', title: 'A trie node and insert', lang: 'java', code: `class TrieNode {
    TrieNode[] child = new TrieNode[26];
    boolean isWordEnd;
}

void insert(TrieNode root, String word) {
    TrieNode cur = root;
    for (char c : word.toCharArray()) {
        int i = c - 'a';
        if (cur.child[i] == null) cur.child[i] = new TrieNode();
        cur = cur.child[i];
    }
    cur.isWordEnd = true;
}` },
      { type: 'tip', title: 'Where tries are used', text: `Insert, search and "starts with" all take O(length of the word), no matter how many words are stored. Typical questions: starts-with, longest word with all prefixes, count of unique substrings.

Note: your course folder for tries has only the three code files (no videos), so this step is notes only.` },
    ],
    mistakes: ['Forgetting the word-end flag: "car" and "card" would look the same.', 'Allocating 26 children for every node when memory is tight (use a map).'],
    watch: [],
    challenges: [],
  },
  {
    slug: 'adv-segment-trees',
    track: 'advanced',
    order: 2,
    level: 'Advanced',
    title: 'Segment trees',
    goal: 'Answer range queries (sum, min, max) and updates in O(log N).',
    blocks: [
      { type: 'idea', title: 'The problem it solves', text: `You have an array, and you must answer MANY queries like "sum of elements from index L to R" while the array is also being UPDATED.
- A plain loop per query: O(N).
- A prefix-sum array: O(1) per query but an update costs O(N).
- A segment tree: both query and update cost O(log N).` },
      { type: 'recipe', title: 'How it is built', text: `Each node stores the answer (sum, min or max) for a range of the array. The root covers the whole array; its children cover the left half and the right half, and so on, down to single elements.
- Build: recursively build both halves, then combine them.
- Query(L, R): if a node's range is fully inside [L, R] use its stored value, if fully outside ignore it, otherwise ask both children.
- Update(i, value): go down to the leaf, then recompute the answers on the way back up.` },
    ],
    mistakes: ['Allocating a tree array that is too small: use 4 x N slots.', 'Mixing up the "fully inside / fully outside / partial" cases.'],
    watch: watch('Segment Trees', ['Segment Trees Introduction', 'Count & Meaning of Nodes', 'Creation of ST', 'Queries on ST', 'Update on ST', 'Max-Min Segment Tree (Creation)', 'Max-Min Segment Tree (Query-Update)']),
    challenges: [],
  },
];
