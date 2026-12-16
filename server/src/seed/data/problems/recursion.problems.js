/** Recursion, backtracking, sorting, stacks, linked lists, bits and divide and conquer. */
export const recursionProblems = [
  {
    slug: 'pow-x-n',
    title: 'Pow(x, n)',
    difficulty: 'Medium',
    topic: 'recursion',
    statement: 'Implement pow(x, n), which raises x to the power n. n can be negative. Aim for O(log n).',
    examples: [{ input: 'x = 2.0, n = 10', output: '1024.0' }, { input: 'x = 2.0, n = -2', output: '0.25' }],
    constraints: ['-2^31 <= n <= 2^31 - 1', '-100 < x < 100'],
    hints: ['x^n = (x^(n/2))^2 and one extra x if n is odd.', 'Compute half = pow(x, n / 2) ONCE. Negative n: invert x and negate n (use long for -2^31).'],
    approach: 'Fast exponentiation by recursion: halve the exponent each call and square the result. Handle negative exponents with 1/x and long arithmetic.',
    timeComplexity: 'O(log n)',
    spaceComplexity: 'O(log n) stack',
    solutions: {
      java: `public double myPow(double x, int n) {
    long exp = n;
    if (exp < 0) { x = 1 / x; exp = -exp; }
    return fastPow(x, exp);
}
private double fastPow(double x, long n) {
    if (n == 0) return 1.0;
    double half = fastPow(x, n / 2);
    return n % 2 == 0 ? half * half : half * half * x;
}`,
      python: `def my_pow(x, n):
    if n < 0:
        x, n = 1 / x, -n
    def fast(base, e):
        if e == 0:
            return 1.0
        half = fast(base, e // 2)
        return half * half if e % 2 == 0 else half * half * base
    return fast(x, n)`,
    },
  },
  {
    slug: 'subsets',
    title: 'Subsets',
    difficulty: 'Medium',
    topic: 'backtracking',
    statement: 'Given an array of distinct integers, return all possible subsets (the power set). Any order is accepted.',
    examples: [{ input: 'nums = [1, 2, 3]', output: '[[], [1], [2], [1,2], [3], [1,3], [2,3], [1,2,3]]' }],
    constraints: ['1 <= n <= 10', 'All elements are unique'],
    hints: ['Each element is either in or out: 2^n subsets.', 'Record the current path at every call, then try adding each later element.'],
    approach: 'Backtracking with a start index. Add a copy of the path to the result, then for each i >= start: choose nums[i], recurse with i + 1, un-choose.',
    timeComplexity: 'O(n * 2^n)',
    spaceComplexity: 'O(n) recursion',
    solutions: {
      java: `public List<List<Integer>> subsets(int[] nums) {
    List<List<Integer>> out = new ArrayList<>();
    backtrack(0, nums, new ArrayList<>(), out);
    return out;
}
private void backtrack(int start, int[] nums, List<Integer> path, List<List<Integer>> out) {
    out.add(new ArrayList<>(path));
    for (int i = start; i < nums.length; i++) {
        path.add(nums[i]);
        backtrack(i + 1, nums, path, out);
        path.remove(path.size() - 1);
    }
}`,
      python: `def subsets(nums):
    out = []
    def backtrack(start, path):
        out.append(path[:])
        for i in range(start, len(nums)):
            path.append(nums[i])
            backtrack(i + 1, path)
            path.pop()
    backtrack(0, [])
    return out`,
    },
  },
  {
    slug: 'permutations',
    title: 'Permutations',
    difficulty: 'Medium',
    topic: 'backtracking',
    statement: 'Given an array of distinct integers, return all possible permutations in any order.',
    examples: [{ input: 'nums = [1, 2, 3]', output: '[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]' }],
    constraints: ['1 <= n <= 6', 'All integers are unique'],
    hints: ['At each position, try every element not used yet.', 'A boolean used[] array (or swapping) tells you what is still available.'],
    approach: 'Backtracking: when the path has n elements, save a copy. Otherwise loop over all unused elements: mark used, add, recurse, remove, unmark.',
    timeComplexity: 'O(n * n!)',
    spaceComplexity: 'O(n)',
    solutions: {
      java: `public List<List<Integer>> permute(int[] nums) {
    List<List<Integer>> out = new ArrayList<>();
    build(nums, new boolean[nums.length], new ArrayList<>(), out);
    return out;
}
private void build(int[] nums, boolean[] used, List<Integer> path, List<List<Integer>> out) {
    if (path.size() == nums.length) {
        out.add(new ArrayList<>(path));
        return;
    }
    for (int i = 0; i < nums.length; i++) {
        if (used[i]) continue;
        used[i] = true;
        path.add(nums[i]);
        build(nums, used, path, out);
        path.remove(path.size() - 1);
        used[i] = false;
    }
}`,
      python: `def permute(nums):
    out, used = [], [False] * len(nums)
    def build(path):
        if len(path) == len(nums):
            out.append(path[:])
            return
        for i, x in enumerate(nums):
            if used[i]:
                continue
            used[i] = True
            path.append(x)
            build(path)
            path.pop()
            used[i] = False
    build([])
    return out`,
    },
  },
  {
    slug: 'combination-sum',
    title: 'Combination Sum',
    difficulty: 'Medium',
    topic: 'backtracking',
    statement: 'Given distinct positive integers candidates and a target, return all unique combinations that sum to target. The same number may be used unlimited times.',
    examples: [{ input: 'candidates = [2, 3, 6, 7], target = 7', output: '[[2,2,3],[7]]' }],
    constraints: ['1 <= candidates.length <= 30', '1 <= target <= 40'],
    hints: ['To allow reuse, recurse with the SAME index i.', 'To avoid duplicate combinations, only ever pick indices >= start.'],
    approach: 'Backtrack with remaining sum and a start index. If remaining == 0 record the path. For i >= start with candidates[i] <= remaining: choose, recurse with i, un-choose.',
    timeComplexity: 'O(2^target) worst case',
    spaceComplexity: 'O(target)',
    solutions: {
      java: `public List<List<Integer>> combinationSum(int[] c, int target) {
    List<List<Integer>> out = new ArrayList<>();
    dfs(c, target, 0, new ArrayList<>(), out);
    return out;
}
private void dfs(int[] c, int remain, int start, List<Integer> path, List<List<Integer>> out) {
    if (remain == 0) {
        out.add(new ArrayList<>(path));
        return;
    }
    for (int i = start; i < c.length; i++) {
        if (c[i] > remain) continue;
        path.add(c[i]);
        dfs(c, remain - c[i], i, path, out);
        path.remove(path.size() - 1);
    }
}`,
      python: `def combination_sum(c, target):
    out = []
    def dfs(remain, start, path):
        if remain == 0:
            out.append(path[:])
            return
        for i in range(start, len(c)):
            if c[i] > remain:
                continue
            path.append(c[i])
            dfs(remain - c[i], i, path)
            path.pop()
    dfs(target, 0, [])
    return out`,
    },
  },
  {
    slug: 'n-queens',
    title: 'N-Queens (count solutions)',
    difficulty: 'Hard',
    topic: 'backtracking',
    statement: 'Place n queens on an n x n chessboard so that no two attack each other (same row, column or diagonal). Return the number of distinct solutions.',
    examples: [{ input: 'n = 4', output: '2' }, { input: 'n = 8', output: '92' }],
    constraints: ['1 <= n <= 9'],
    hints: ['Place exactly one queen per row; choose its column.', 'Track used columns plus two diagonals: row - col (constant on one diagonal) and row + col (on the other).'],
    approach: 'Row-by-row backtracking. Keep three boolean arrays (columns, diagonal row - col + n, diagonal row + col). Place, recurse, remove. Count when row == n.',
    timeComplexity: 'O(n!)',
    spaceComplexity: 'O(n)',
    solutions: {
      java: `int count = 0;
public int totalNQueens(int n) {
    solve(0, n, new boolean[n], new boolean[2 * n], new boolean[2 * n]);
    return count;
}
private void solve(int row, int n, boolean[] cols, boolean[] d1, boolean[] d2) {
    if (row == n) { count++; return; }
    for (int c = 0; c < n; c++) {
        int a = row - c + n, b = row + c;
        if (cols[c] || d1[a] || d2[b]) continue;
        cols[c] = d1[a] = d2[b] = true;
        solve(row + 1, n, cols, d1, d2);
        cols[c] = d1[a] = d2[b] = false;
    }
}`,
      python: `def total_n_queens(n):
    cols, d1, d2 = set(), set(), set()
    def solve(row):
        if row == n:
            return 1
        total = 0
        for c in range(n):
            if c in cols or row - c in d1 or row + c in d2:
                continue
            cols.add(c); d1.add(row - c); d2.add(row + c)
            total += solve(row + 1)
            cols.remove(c); d1.remove(row - c); d2.remove(row + c)
        return total
    return solve(0)`,
    },
  },
  {
    slug: 'merge-intervals',
    title: 'Merge Intervals',
    difficulty: 'Medium',
    topic: 'sorting',
    statement: 'Given an array of intervals [start, end], merge all overlapping intervals and return the non-overlapping intervals that cover the same ranges.',
    examples: [{ input: 'intervals = [[1,3],[2,6],[8,10],[15,18]]', output: '[[1,6],[8,10],[15,18]]' }],
    constraints: ['1 <= n <= 10^4'],
    hints: ['Sort by start time.', 'If the next interval starts before the current end, extend the end; otherwise start a new one.'],
    approach: 'Sort by start, then sweep: compare each interval with the last merged one and either extend it with max(end) or append a new interval.',
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(n)',
    solutions: {
      java: `public int[][] merge(int[][] intervals) {
    Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));
    List<int[]> merged = new ArrayList<>();
    for (int[] cur : intervals) {
        if (merged.isEmpty() || merged.get(merged.size() - 1)[1] < cur[0]) merged.add(cur);
        else merged.get(merged.size() - 1)[1] = Math.max(merged.get(merged.size() - 1)[1], cur[1]);
    }
    return merged.toArray(new int[0][]);
}`,
      python: `def merge(intervals):
    intervals.sort(key=lambda x: x[0])
    merged = []
    for start, end in intervals:
        if merged and merged[-1][1] >= start:
            merged[-1][1] = max(merged[-1][1], end)
        else:
            merged.append([start, end])
    return merged`,
    },
  },
  {
    slug: 'kth-largest-element',
    title: 'Kth Largest Element in an Array',
    difficulty: 'Medium',
    topic: 'heap',
    statement: 'Return the kth largest element of an unsorted array (the kth in sorted order, not the kth distinct value).',
    examples: [{ input: 'nums = [3, 2, 1, 5, 6, 4], k = 2', output: '5' }],
    constraints: ['1 <= k <= n <= 10^5'],
    hints: ['Sorting works in O(n log n). Can you do O(n log k)?', 'Keep a min-heap of the k largest values seen so far.'],
    approach: 'Push every element into a min-heap and pop when the size exceeds k. The heap top is the kth largest.',
    timeComplexity: 'O(n log k)',
    spaceComplexity: 'O(k)',
    solutions: {
      java: `public int findKthLargest(int[] nums, int k) {
    PriorityQueue<Integer> heap = new PriorityQueue<>();
    for (int x : nums) {
        heap.offer(x);
        if (heap.size() > k) heap.poll();
    }
    return heap.peek();
}`,
      python: `import heapq

def find_kth_largest(nums, k):
    heap = []
    for x in nums:
        heapq.heappush(heap, x)
        if len(heap) > k:
            heapq.heappop(heap)
    return heap[0]`,
    },
  },
  {
    slug: 'valid-parentheses',
    title: 'Valid Parentheses',
    difficulty: 'Easy',
    topic: 'stack-queue',
    statement: 'Given a string containing only ( ) { } [ ], decide whether it is valid: every opener is closed by the same type, in the correct order.',
    examples: [{ input: 's = "()[]{}"', output: 'true' }, { input: 's = "(]"', output: 'false' }],
    constraints: ['1 <= s.length <= 10^4'],
    hints: ['The most recent opener must be closed first: that is a stack.', 'Do not forget that a closer may arrive when the stack is empty, and that openers may remain at the end.'],
    approach: 'Push openers. On a closer, the stack must be non-empty and its top the matching opener. Valid only if the stack is empty at the end.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    solutions: {
      java: `public boolean isValid(String s) {
    Deque<Character> stack = new ArrayDeque<>();
    for (char c : s.toCharArray()) {
        if (c == '(') stack.push(')');
        else if (c == '{') stack.push('}');
        else if (c == '[') stack.push(']');
        else if (stack.isEmpty() || stack.pop() != c) return false;
    }
    return stack.isEmpty();
}`,
      python: `def is_valid(s):
    pairs = {')': '(', '}': '{', ']': '['}
    stack = []
    for c in s:
        if c in pairs:
            if not stack or stack.pop() != pairs[c]:
                return False
        else:
            stack.append(c)
    return not stack`,
    },
  },
  {
    slug: 'daily-temperatures',
    title: 'Daily Temperatures (Monotonic Stack)',
    difficulty: 'Medium',
    topic: 'stack-queue',
    statement: 'For each day, return how many days you must wait for a warmer temperature. If there is none, the answer for that day is 0.',
    examples: [{ input: 'temperatures = [73, 74, 75, 71, 69, 72, 76, 73]', output: '[1, 1, 4, 2, 1, 1, 0, 0]' }],
    constraints: ['1 <= n <= 10^5', '30 <= temperatures[i] <= 100'],
    hints: ['You want the next greater element to the right.', 'Keep a stack of indices whose answer is still unknown, with decreasing temperatures.'],
    approach: 'Iterate days. While the current temperature is warmer than the day on top of the stack, pop that day and set its answer to i - poppedIndex. Then push i.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    solutions: {
      java: `public int[] dailyTemperatures(int[] t) {
    int[] res = new int[t.length];
    Deque<Integer> stack = new ArrayDeque<>();
    for (int i = 0; i < t.length; i++) {
        while (!stack.isEmpty() && t[stack.peek()] < t[i]) {
            int j = stack.pop();
            res[j] = i - j;
        }
        stack.push(i);
    }
    return res;
}`,
      python: `def daily_temperatures(t):
    res = [0] * len(t)
    stack = []
    for i, temp in enumerate(t):
        while stack and t[stack[-1]] < temp:
            j = stack.pop()
            res[j] = i - j
        stack.append(i)
    return res`,
    },
  },
  {
    slug: 'reverse-linked-list',
    title: 'Reverse Linked List',
    difficulty: 'Easy',
    topic: 'linked-list',
    statement: 'Given the head of a singly linked list (ListNode has val and next), reverse the list and return the new head.',
    examples: [{ input: 'head = 1 -> 2 -> 3 -> 4 -> 5', output: '5 -> 4 -> 3 -> 2 -> 1' }],
    constraints: ['0 <= n <= 5000'],
    hints: ['You need three references: previous, current and next.', 'Save current.next BEFORE you overwrite it.'],
    approach: 'Iterate once: remember next, point current.next at prev, advance prev and current. The new head is prev at the end.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    solutions: {
      java: `public ListNode reverseList(ListNode head) {
    ListNode prev = null, cur = head;
    while (cur != null) {
        ListNode next = cur.next;
        cur.next = prev;
        prev = cur;
        cur = next;
    }
    return prev;
}`,
      python: `def reverse_list(head):
    prev, cur = None, head
    while cur:
        nxt = cur.next
        cur.next = prev
        prev, cur = cur, nxt
    return prev`,
    },
  },
  {
    slug: 'linked-list-cycle',
    title: 'Linked List Cycle',
    difficulty: 'Easy',
    topic: 'linked-list',
    statement: 'Given the head of a linked list, return true if the list contains a cycle (some node can be reached again by following next pointers).',
    examples: [{ input: 'head = 3 -> 2 -> 0 -> -4 -> (back to 2)', output: 'true' }],
    constraints: ['0 <= n <= 10^4', 'Use O(1) extra space'],
    hints: ['A hash set of visited nodes works but uses O(n) space.', 'Two runners at different speeds must meet inside a cycle.'],
    approach: "Floyd's tortoise and hare: slow moves one step, fast moves two. If fast reaches null there is no cycle; if they meet there is one.",
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    solutions: {
      java: `public boolean hasCycle(ListNode head) {
    ListNode slow = head, fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
        if (slow == fast) return true;
    }
    return false;
}`,
      python: `def has_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            return True
    return False`,
    },
  },
  {
    slug: 'single-number',
    title: 'Single Number (XOR)',
    difficulty: 'Easy',
    topic: 'bits-math',
    statement: 'Every element of the array appears twice except one. Find that single element using O(n) time and O(1) extra space.',
    examples: [{ input: 'nums = [4, 1, 2, 1, 2]', output: '4' }],
    constraints: ['1 <= n <= 3 * 10^4'],
    hints: ['What is a ^ a? What is a ^ 0?', 'XOR is commutative and associative, so the order does not matter.'],
    approach: 'XOR all numbers. Pairs cancel to 0 and the single number remains.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    solutions: {
      java: `public int singleNumber(int[] nums) {
    int x = 0;
    for (int n : nums) x ^= n;
    return x;
}`,
      python: `def single_number(nums):
    x = 0
    for n in nums:
        x ^= n
    return x`,
    },
  },
  {
    slug: 'count-inversions',
    title: 'Count Inversions (Merge Sort)',
    difficulty: 'Hard',
    topic: 'divide-conquer',
    statement: 'An inversion is a pair (i, j) with i < j and a[i] > a[j]. Count the inversions in an array of n integers in O(n log n).',
    examples: [{ input: 'a = [2, 4, 1, 3, 5]', output: '3', explanation: '(2,1), (4,1), (4,3)' }],
    constraints: ['1 <= n <= 10^5', 'The answer can exceed 32 bits: use long'],
    hints: ['Brute force over all pairs is O(n^2).', 'While merging two sorted halves, if the right element is smaller, it is smaller than every remaining element of the left half.'],
    approach: 'Modified merge sort. During the merge, whenever you take an element from the right half, add (mid - i + 1) inversions, the number of left elements still waiting.',
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(n)',
    solutions: {
      java: `static long countInversions(int[] a) {
    return sort(a, new int[a.length], 0, a.length - 1);
}
private static long sort(int[] a, int[] tmp, int lo, int hi) {
    if (lo >= hi) return 0;
    int mid = (lo + hi) >>> 1;
    long count = sort(a, tmp, lo, mid) + sort(a, tmp, mid + 1, hi);
    int i = lo, j = mid + 1, k = lo;
    while (i <= mid && j <= hi) {
        if (a[i] <= a[j]) tmp[k++] = a[i++];
        else { tmp[k++] = a[j++]; count += mid - i + 1; }
    }
    while (i <= mid) tmp[k++] = a[i++];
    while (j <= hi) tmp[k++] = a[j++];
    System.arraycopy(tmp, lo, a, lo, hi - lo + 1);
    return count;
}`,
      python: `def count_inversions(a):
    def sort(lo, hi):
        if lo >= hi:
            return 0
        mid = (lo + hi) // 2
        count = sort(lo, mid) + sort(mid + 1, hi)
        merged, i, j = [], lo, mid + 1
        while i <= mid and j <= hi:
            if a[i] <= a[j]:
                merged.append(a[i]); i += 1
            else:
                merged.append(a[j]); j += 1
                count += mid - i + 1
        merged.extend(a[i:mid + 1])
        merged.extend(a[j:hi + 1])
        a[lo:hi + 1] = merged
        return count
    return sort(0, len(a) - 1)`,
    },
  },
];
