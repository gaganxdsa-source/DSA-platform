/**
 * "Explain it like I am new" retellings of the original 52 practice problems.
 * Format: blank line between paragraphs, "- " for bullets.
 */
export const simpleExplanations = {
  'pow-x-n': `You need x multiplied by itself n times, but n can be huge. Multiplying one by one is too slow.

Trick: x^10 = x^5 times x^5. Work out x^5 once and square it. Keep halving n.
- If n is odd, multiply by one extra x.
- If n is negative, compute with 1/x and a positive n.`,

  subsets: `A subset means: for every number you either take it or skip it. List every combination of takes and skips.

Backtracking does this: add a number to your list, go deeper, then remove it and try the next number.`,

  permutations: `Permutations means every different ORDER of the same numbers, like all ways to seat 3 people in 3 chairs.

Fill the chairs one by one. For each chair try every number not used yet, mark it used, go to the next chair, then un-mark it when you come back.`,

  'combination-sum': `You have numbers you can use as many times as you like. Find every list of numbers that adds up to the target.

Keep a running list. Add a number, reduce the target by it, and recurse. Stop when the target hits 0 (found) or goes below 0 (dead end).
Only look at the same or later numbers so [2,3] and [3,2] do not both appear.`,

  'n-queens': `Place N chess queens on an N x N board so that no two can capture each other.

Put one queen in each row, from the top. For each row try every column. A square is unsafe if a queen is already in the same column or on a diagonal above. If no square in a row works, go back and move the queen in the previous row.`,

  'merge-intervals': `You have time ranges like [1,3] and [2,6]. If two ranges overlap, join them into one range.

Sort the ranges by start time. Walk through them: if the next range starts before the current one ends, stretch the current end. Otherwise start a new range.`,

  'kth-largest-element': `Find the k-th biggest number in an array.

Easy way: sort it, then pick the k-th from the end.
Smarter way: keep a small "min-heap" (a bag that always tells you its smallest item) of size k. Push every number in, and whenever the bag has more than k items, remove the smallest. The smallest left in the bag is the answer.`,

  'valid-parentheses': `Check that brackets like ( ) [ ] { } are closed in the right order.

Use a stack (a pile where you only touch the top). When you see an opening bracket, put it on the pile. When you see a closing bracket, the top of the pile must be its matching opener. At the end the pile must be empty.`,

  'daily-temperatures': `For each day, how many days do you wait until a warmer day?

Keep a stack of days still waiting for a warmer one. When today is warmer than the day on top of the stack, that day's wait is (today - that day). Pop it and repeat. Then push today.`,

  'reverse-linked-list': `A linked list is a chain of boxes, each pointing to the next. Reverse the arrows.

Walk along the chain with three markers: previous, current, next. At each box: remember next, point current backwards to previous, then move all markers one step forward.`,

  'linked-list-cycle': `Does the chain loop back on itself?

Use two runners: a slow one moving 1 step and a fast one moving 2 steps. If there is a loop they must eventually meet (like two runners on a circular track). If the fast one reaches the end, there is no loop.`,

  'single-number': `Every number appears twice except one. Find the lonely one.

XOR trick: a number XOR itself is 0, and a number XOR 0 is itself. XOR all numbers together. The pairs cancel to 0 and only the lonely number is left.`,

  'count-inversions': `An inversion is a pair where a bigger number comes before a smaller one. Count them.

Brute force checks every pair (slow). Instead use merge sort. While merging two sorted halves, when you take an item from the right half, all the items still waiting in the left half are bigger than it. Add that count.`,

  'two-sum': `Find two numbers that add up to the target and give their positions.

For each number, ask "have I already seen the number (target - this one)?". Keep a dictionary of numbers seen so far with their positions. One pass, no nested loops.`,

  'maximum-subarray': `Find the contiguous part of the array with the biggest sum.

Walk left to right keeping "best sum ending here". If that running sum drops below 0 it only hurts, so restart from the next number. Remember the highest value ever seen. (This is Kadane's algorithm.)`,

  'subarray-sum-equals-k': `Count the contiguous parts whose sum is exactly k.

Keep a running total (prefix sum). A part from i to j has sum k when prefix[j] - prefix[i] = k, which means prefix[i] = prefix[j] - k. Store how many times each prefix has appeared in a dictionary and add that count as you go.`,

  'product-of-array-except-self': `For each position, the product of all OTHER numbers, without using division.

Product of others = (product of everything to the left) x (product of everything to the right). Make one pass left to right storing left products, then one pass right to left multiplying in the right products.`,

  'longest-consecutive-sequence': `Find the longest run of consecutive numbers (like 4,5,6,7), in any order in the array.

Put all numbers in a set. Only start counting from a number whose predecessor (n-1) is NOT in the set, because that is the beginning of a run. Count upwards while the next number exists.`,

  'container-with-most-water': `Vertical lines are drawn on a chart. Pick two lines that, with the ground, hold the most water.

Start with the two outer lines. The water level is the shorter line. Move the SHORTER line inward (moving the taller one can only make things worse). Track the best area.`,

  'longest-substring-without-repeating': `Find the longest piece of a string with no repeated letters.

Use a sliding window: a left and right marker. Move the right marker forward, adding letters. If a letter repeats, move the left marker forward until the repeat is gone. Track the widest window.`,

  'trapping-rain-water': `After rain, how much water sits between the bars of a histogram?

Water above a bar = min(tallest bar to its left, tallest bar to its right) minus the bar's own height. Two pointers from the ends can compute this in one pass: always move the side with the smaller maximum.`,

  'string-compression': `Turn "aaabbc" into "a3b2c". Replace each run of the same letter with the letter plus the run length (skip the number when it is 1).

Walk through the string, count how long each run is, and build the new string.`,

  'group-anagrams': `Anagrams are words made of the same letters, like "eat" and "tea". Group them.

Two anagrams become the same word when their letters are sorted ("aet"). Use the sorted word as a dictionary key and put every word under its key.`,

  'longest-palindromic-substring': `Find the longest piece of the string that reads the same both ways.

Every palindrome has a centre. Try each position as a centre (and each gap between two letters), and expand outwards while the left and right letters match. Remember the longest.`,

  'search-in-rotated-sorted-array': `A sorted array was rotated, like [4,5,6,7,0,1,2]. Find a value fast.

Use binary search. At each step one half is always properly sorted. Check whether the target lies inside the sorted half. If yes, search that half; if not, search the other.`,

  'first-last-position': `In a sorted array, find the first and last index of a value.

Run binary search twice. For the first position, keep going left even after finding the value. For the last position, keep going right. Return -1 if it is not there.`,

  'koko-eating-bananas': `Koko eats bananas from piles at a fixed speed per hour and must finish within H hours. Find the smallest speed that works.

Binary search on the ANSWER. For a guessed speed, count the hours needed (round up each pile). If it fits within H hours, try a smaller speed, otherwise a bigger one.`,

  'maximum-depth-binary-tree': `How many levels does a tree have?

Depth of a tree = 1 + the bigger of (depth of left subtree, depth of right subtree). An empty tree has depth 0. A tiny recursion.`,

  'binary-tree-level-order': `Read a tree level by level, left to right (like reading lines of a page).

Use a queue. Put the root in. Repeat: take all nodes currently in the queue (that is one level), record them, and add their children for the next level.`,

  'lowest-common-ancestor': `Find the lowest node in the tree that has both given nodes below it.

Recursion: look in the left and right subtrees. If the left search finds one node and the right search finds the other, the current node is the answer. If only one side finds something, pass that result up.`,

  'validate-bst': `In a binary search tree everything on the left is smaller and everything on the right is bigger, for the WHOLE subtree, not just the direct child.

Pass down an allowed range (low, high). Each node's value must be inside the range. Going left shrinks the upper limit to the parent's value; going right raises the lower limit.`,

  'number-of-islands': `A grid of land (1) and water (0). Count the separate islands.

Scan every cell. When you find unvisited land, count one island and flood-fill (DFS or BFS) to mark all connected land as visited so you never count it again.`,

  'rotting-oranges': `Rotten oranges make their fresh neighbours rotten every minute. How long until all are rotten?

Use BFS. Start with ALL rotten oranges in the queue together. Each round of the queue is one minute. If fresh oranges remain at the end, return -1.`,

  'course-schedule': `Some courses need other courses first. Can you finish all of them?

Draw arrows from prerequisite to course. You can finish only if there is no cycle. Repeatedly take courses with no remaining prerequisites (topological sort). If you manage to take all of them, the answer is yes.`,

  'network-delay-time': `A signal starts at one node and travels along weighted edges. How long until every node has it?

This is shortest-path (Dijkstra). Always expand the node with the smallest known distance using a priority queue. The answer is the largest shortest distance, or -1 if some node is unreachable.`,

  'number-of-provinces': `Cities connected directly or indirectly form a province. Count the provinces.

Treat it as a graph. For each city not yet visited, start a DFS to visit everything connected to it, and count one province.`,

  'jump-game': `Each number says how far you can jump from that spot. Can you reach the last index?

Keep track of the furthest index you can reach so far. Walk through the array; if you are ever standing beyond that furthest reach, you are stuck. If the reach covers the last index, the answer is yes.`,

  'non-overlapping-intervals': `Remove the fewest time ranges so that no two overlap.

Greedy idea: sort by END time. Always keep the range that ends earliest, because it leaves the most room for the rest. Count the ranges you must throw away.`,

  'gas-station': `Gas stations are arranged in a circle. Which station lets you drive all the way round?

If the total gas is less than the total cost, it is impossible. Otherwise walk once, keeping a running tank. When the tank goes negative, the start must be AFTER this point, so reset the start to the next station.`,

  'climbing-stairs': `You climb n steps taking 1 or 2 at a time. How many ways?

The last move was from step n-1 or step n-2, so ways(n) = ways(n-1) + ways(n-2). That is Fibonacci. Fill a small table from the bottom up. (A runnable version with input and output is in the Master Path, Dynamic Programming step 2.)`,

  'tiling-problem': `Cover a 2 x n floor with 2 x 1 tiles. How many ways?

Look at the leftmost column: one vertical tile leaves a 2 x (n-1) floor; two horizontal tiles leave a 2 x (n-2) floor. So ways(n) = ways(n-1) + ways(n-2).`,

  'binary-strings-no-consecutive-ones': `Count strings of 0s and 1s of length n that never have "11".

Track how the string ends. A string ending in 0 can take either digit next; one ending in 1 can only take 0. So: ends0(n) = ends0(n-1) + ends1(n-1), ends1(n) = ends0(n-1).`,

  'unique-paths': `A robot moves only right or down in a grid. Count the ways from top-left to bottom-right.

Every cell can be reached from the cell above or the cell on its left, so paths(r,c) = paths(r-1,c) + paths(r,c-1). First row and column are all 1.`,

  'friends-pairing': `n friends go to a party. Each stays single or pairs with one other friend. Count the arrangements.

Look at the last friend. If single: f(n-1) ways for the rest. If paired: pick one of (n-1) partners, then f(n-2) ways for the rest. So f(n) = f(n-1) + (n-1) x f(n-2).`,

  'house-robber': `Rob houses for the most money, but never two neighbouring houses.

At each house choose: skip it (keep the best so far) or rob it (this house plus the best from two houses back). best(i) = max(best(i-1), best(i-2) + money[i]).`,

  'coin-change': `Fewest coins to make an amount, with unlimited coins of each value.

dp[a] = fewest coins for amount a. To build a, the last coin is some coin c, so dp[a] = 1 + min(dp[a - c]). Start dp[0] = 0 and others at "infinity". If the amount stays infinity the answer is -1.`,

  'longest-increasing-subsequence': `Pick numbers from the array, in order (gaps allowed), each bigger than the last. What is the longest such list?

dp[i] = longest list ending at position i. Look at every earlier position j with a smaller number: dp[i] = 1 + max(dp[j]). The answer is the biggest dp value.`,

  'longest-common-subsequence': `Two strings. Find the longest list of letters that appears in both, in the same order (gaps allowed).

Table dp[i][j] for the first i letters of A and first j letters of B. If the last letters match: dp[i-1][j-1] + 1. Otherwise the better of dp[i-1][j] and dp[i][j-1].`,

  'knapsack-01': `A bag has a weight limit. Each item has a weight and a value and can be taken once. Get the most value.

dp[w] = best value for bag size w. For each item, go from big w down to the item's weight and do dp[w] = max(dp[w], dp[w - weight] + value). Going downwards makes sure the item is used only once.`,

  'partition-equal-subset-sum': `Can you split the numbers into two groups with the same sum?

The total must be even. Then the question is "can some subset add up to total / 2?" That is the subset-sum table: dp[s] is true if sum s can be made.`,

  'word-break': `Can the string be cut into words from a dictionary?

dp[i] is true if the first i letters can be split. It is true when some earlier cut j has dp[j] true and the piece s[j..i] is a dictionary word.`,

  'edit-distance': `Fewest steps to turn word A into word B using insert, delete or replace.

Table dp[i][j] for the first i letters of A and j letters of B. Same last letter: no cost, dp[i-1][j-1]. Different: 1 + the best of replace (diagonal), delete (up) and insert (left).`,
};
