/** Arrays, hashing, two pointers, strings and binary search problems. */
export const arrayProblems = [
  {
    slug: 'two-sum',
    title: 'Two Sum',
    difficulty: 'Easy',
    topic: 'arrays-hashing',
    statement:
      'Given an array of integers nums and an integer target, return the indices of the two numbers that add up to target. Exactly one valid pair exists and you may not use the same element twice.',
    examples: [{ input: 'nums = [2, 7, 11, 15], target = 9', output: '[0, 1]', explanation: 'nums[0] + nums[1] = 9' }],
    constraints: ['2 <= n <= 10^5', '-10^9 <= nums[i], target <= 10^9'],
    hints: ['Brute force checks every pair in O(n^2).', 'For each x, which value do you need to have seen already?'],
    approach: 'Scan once, storing value -> index in a hash map. For each element look up target - x before inserting x.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    solutions: {
      java: `public int[] twoSum(int[] nums, int target) {
    Map<Integer, Integer> seen = new HashMap<>();
    for (int i = 0; i < nums.length; i++) {
        Integer j = seen.get(target - nums[i]);
        if (j != null) return new int[]{j, i};
        seen.put(nums[i], i);
    }
    return new int[]{-1, -1};
}`,
      python: `def two_sum(nums, target):
    seen = {}
    for i, x in enumerate(nums):
        if target - x in seen:
            return [seen[target - x], i]
        seen[x] = i
    return [-1, -1]`,
    },
  },
  {
    slug: 'maximum-subarray',
    title: 'Maximum Subarray (Kadane)',
    difficulty: 'Medium',
    topic: 'arrays-hashing',
    statement: 'Find the contiguous, non-empty subarray with the largest sum and return that sum.',
    examples: [{ input: 'nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]', output: '6', explanation: 'Subarray [4, -1, 2, 1] has the largest sum 6.' }],
    constraints: ['1 <= n <= 10^5', '-10^4 <= nums[i] <= 10^4'],
    hints: ['At each index, you either extend the previous subarray or start fresh.', 'Keep the best sum ending at the current index.'],
    approach: 'Kadane: cur = max(x, cur + x); best = max(best, cur). A running sum that goes negative is never worth keeping.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    solutions: {
      java: `public int maxSubArray(int[] nums) {
    int best = nums[0], cur = nums[0];
    for (int i = 1; i < nums.length; i++) {
        cur = Math.max(nums[i], cur + nums[i]);
        best = Math.max(best, cur);
    }
    return best;
}`,
      python: `def max_sub_array(nums):
    best = cur = nums[0]
    for x in nums[1:]:
        cur = max(x, cur + x)
        best = max(best, cur)
    return best`,
    },
  },
  {
    slug: 'subarray-sum-equals-k',
    title: 'Subarray Sum Equals K',
    difficulty: 'Medium',
    topic: 'arrays-hashing',
    statement: 'Given an integer array nums (can contain negatives) and an integer k, return the number of contiguous subarrays whose sum equals k.',
    examples: [{ input: 'nums = [1, 2, 3], k = 3', output: '2', explanation: '[1, 2] and [3]' }],
    constraints: ['1 <= n <= 2 * 10^4', '-1000 <= nums[i] <= 1000'],
    hints: ['A sliding window fails because of negative numbers.', 'sum(i..j) = prefix[j] - prefix[i-1]. How many earlier prefixes equal prefix[j] - k?'],
    approach: 'Walk through the array keeping a running prefix sum and a map from prefix value to how many times it has occurred. Add map[prefix - k] to the answer.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    solutions: {
      java: `public int subarraySum(int[] nums, int k) {
    Map<Integer, Integer> seen = new HashMap<>();
    seen.put(0, 1);
    int sum = 0, count = 0;
    for (int x : nums) {
        sum += x;
        count += seen.getOrDefault(sum - k, 0);
        seen.merge(sum, 1, Integer::sum);
    }
    return count;
}`,
      python: `def subarray_sum(nums, k):
    seen = {0: 1}
    total = count = 0
    for x in nums:
        total += x
        count += seen.get(total - k, 0)
        seen[total] = seen.get(total, 0) + 1
    return count`,
    },
  },
  {
    slug: 'product-of-array-except-self',
    title: 'Product of Array Except Self',
    difficulty: 'Medium',
    topic: 'arrays-hashing',
    statement: 'Return an array answer where answer[i] is the product of all elements of nums except nums[i]. Do not use division and run in O(n).',
    examples: [{ input: 'nums = [1, 2, 3, 4]', output: '[24, 12, 8, 6]' }],
    constraints: ['2 <= n <= 10^5', 'The product of any prefix or suffix fits in a 32-bit integer'],
    hints: ['answer[i] = (product of everything to the left) * (product of everything to the right).', 'Compute left products in one pass, then multiply by running right products in a second pass.'],
    approach: 'First pass stores prefix products in the answer array. Second pass walks from the right keeping a running suffix product and multiplies it in.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1) extra',
    solutions: {
      java: `public int[] productExceptSelf(int[] nums) {
    int n = nums.length;
    int[] res = new int[n];
    res[0] = 1;
    for (int i = 1; i < n; i++) res[i] = res[i - 1] * nums[i - 1];
    int suffix = 1;
    for (int i = n - 1; i >= 0; i--) {
        res[i] *= suffix;
        suffix *= nums[i];
    }
    return res;
}`,
      python: `def product_except_self(nums):
    n = len(nums)
    res = [1] * n
    for i in range(1, n):
        res[i] = res[i - 1] * nums[i - 1]
    suffix = 1
    for i in range(n - 1, -1, -1):
        res[i] *= suffix
        suffix *= nums[i]
    return res`,
    },
  },
  {
    slug: 'longest-consecutive-sequence',
    title: 'Longest Consecutive Sequence',
    difficulty: 'Medium',
    topic: 'arrays-hashing',
    statement: 'Given an unsorted array of integers, return the length of the longest run of consecutive values (for example 4, 5, 6). Required time: O(n).',
    examples: [{ input: 'nums = [100, 4, 200, 1, 3, 2]', output: '4', explanation: '1, 2, 3, 4' }],
    constraints: ['0 <= n <= 10^5', '-10^9 <= nums[i] <= 10^9'],
    hints: ['Sorting is O(n log n). Can a HashSet give O(1) lookups?', 'Only start counting from a number whose predecessor (x - 1) is NOT in the set.'],
    approach: 'Put everything in a set. For each x with no x - 1 in the set, walk upward while x + 1 exists. Each element is visited at most twice.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    solutions: {
      java: `public int longestConsecutive(int[] nums) {
    Set<Integer> set = new HashSet<>();
    for (int x : nums) set.add(x);
    int best = 0;
    for (int x : set) {
        if (set.contains(x - 1)) continue;
        int len = 1;
        while (set.contains(x + len)) len++;
        best = Math.max(best, len);
    }
    return best;
}`,
      python: `def longest_consecutive(nums):
    values = set(nums)
    best = 0
    for x in values:
        if x - 1 in values:
            continue
        length = 1
        while x + length in values:
            length += 1
        best = max(best, length)
    return best`,
    },
  },
  {
    slug: 'container-with-most-water',
    title: 'Container With Most Water',
    difficulty: 'Medium',
    topic: 'two-pointers-window',
    statement: 'You are given heights of vertical lines at positions 0..n-1. Choose two lines that, together with the x-axis, hold the most water. Return that maximum area.',
    examples: [{ input: 'height = [1, 8, 6, 2, 5, 4, 8, 3, 7]', output: '49', explanation: 'Lines at index 1 and 8: min(8, 7) * 7 = 49' }],
    constraints: ['2 <= n <= 10^5', '0 <= height[i] <= 10^4'],
    hints: ['Area = min(h[l], h[r]) * (r - l).', 'Start with the widest pair. Which pointer should move to possibly improve the area?'],
    approach: 'Two pointers from both ends. The shorter line limits the area, so move that pointer inward; moving the taller one can only shrink the area.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    solutions: {
      java: `public int maxArea(int[] h) {
    int l = 0, r = h.length - 1, best = 0;
    while (l < r) {
        best = Math.max(best, Math.min(h[l], h[r]) * (r - l));
        if (h[l] < h[r]) l++; else r--;
    }
    return best;
}`,
      python: `def max_area(h):
    l, r, best = 0, len(h) - 1, 0
    while l < r:
        best = max(best, min(h[l], h[r]) * (r - l))
        if h[l] < h[r]:
            l += 1
        else:
            r -= 1
    return best`,
    },
  },
  {
    slug: 'longest-substring-without-repeating',
    title: 'Longest Substring Without Repeating Characters',
    difficulty: 'Medium',
    topic: 'two-pointers-window',
    statement: 'Given a string s, return the length of the longest substring that contains no repeated characters.',
    examples: [
      { input: 's = "abcabcbb"', output: '3', explanation: '"abc"' },
      { input: 's = "bbbbb"', output: '1' },
    ],
    constraints: ['0 <= s.length <= 5 * 10^4', 's consists of English letters, digits, symbols and spaces'],
    hints: ['Maintain a window [left, right] with all-distinct characters.', 'When s[right] was last seen inside the window, jump left past that position.'],
    approach: 'Sliding window with an array of last-seen indices. If the current character was seen at or after left, set left to last + 1. Update the best length each step.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1) (fixed alphabet)',
    solutions: {
      java: `public int lengthOfLongestSubstring(String s) {
    int[] last = new int[128];
    Arrays.fill(last, -1);
    int best = 0, left = 0;
    for (int right = 0; right < s.length(); right++) {
        char c = s.charAt(right);
        if (last[c] >= left) left = last[c] + 1;
        last[c] = right;
        best = Math.max(best, right - left + 1);
    }
    return best;
}`,
      python: `def length_of_longest_substring(s):
    last = {}
    best = left = 0
    for right, c in enumerate(s):
        if c in last and last[c] >= left:
            left = last[c] + 1
        last[c] = right
        best = max(best, right - left + 1)
    return best`,
    },
  },
  {
    slug: 'trapping-rain-water',
    title: 'Trapping Rain Water',
    difficulty: 'Hard',
    topic: 'two-pointers-window',
    statement: 'Given n non-negative integers representing an elevation map where each bar has width 1, compute how much water it can trap after raining.',
    examples: [{ input: 'height = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]', output: '6' }],
    constraints: ['1 <= n <= 2 * 10^4', '0 <= height[i] <= 10^5'],
    hints: ['Water above bar i = min(maxLeft, maxRight) - height[i].', 'Instead of precomputing both arrays, move the pointer on the side with the smaller max.'],
    approach: 'Two pointers l and r with running maxima lm and rm. If h[l] < h[r], the left side is the bottleneck: water at l = lm - h[l]. Otherwise handle r.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    solutions: {
      java: `public int trap(int[] h) {
    int l = 0, r = h.length - 1, lm = 0, rm = 0, water = 0;
    while (l < r) {
        if (h[l] < h[r]) {
            lm = Math.max(lm, h[l]);
            water += lm - h[l];
            l++;
        } else {
            rm = Math.max(rm, h[r]);
            water += rm - h[r];
            r--;
        }
    }
    return water;
}`,
      python: `def trap(h):
    l, r = 0, len(h) - 1
    lm = rm = water = 0
    while l < r:
        if h[l] < h[r]:
            lm = max(lm, h[l])
            water += lm - h[l]
            l += 1
        else:
            rm = max(rm, h[r])
            water += rm - h[r]
            r -= 1
    return water`,
    },
  },
  {
    slug: 'string-compression',
    title: 'String Compression',
    difficulty: 'Easy',
    topic: 'strings',
    statement:
      'Compress a string by replacing each run of the same character with the character followed by the run length. A run of length 1 is written as just the character. Return the compressed string.',
    examples: [
      { input: 's = "aaabbcccc"', output: '"a3b2c4"' },
      { input: 's = "abc"', output: '"abc"' },
    ],
    constraints: ['1 <= s.length <= 10^5'],
    hints: ['Walk with an index i and an inner index j that finds the end of the current run.', 'Use StringBuilder, not +=.'],
    approach: 'For each run, append the character; if the run length is greater than 1 append the count. Move i to the end of the run.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    solutions: {
      java: `public String compress(String s) {
    StringBuilder sb = new StringBuilder();
    int i = 0;
    while (i < s.length()) {
        int j = i;
        while (j < s.length() && s.charAt(j) == s.charAt(i)) j++;
        sb.append(s.charAt(i));
        if (j - i > 1) sb.append(j - i);
        i = j;
    }
    return sb.toString();
}`,
      python: `def compress(s):
    out = []
    i = 0
    while i < len(s):
        j = i
        while j < len(s) and s[j] == s[i]:
            j += 1
        out.append(s[i])
        if j - i > 1:
            out.append(str(j - i))
        i = j
    return ''.join(out)`,
    },
  },
  {
    slug: 'group-anagrams',
    title: 'Group Anagrams',
    difficulty: 'Medium',
    topic: 'strings',
    statement: 'Given an array of strings, group the anagrams together. The groups may be returned in any order.',
    examples: [{ input: 'strs = ["eat", "tea", "tan", "ate", "nat", "bat"]', output: '[["eat","tea","ate"],["tan","nat"],["bat"]]' }],
    constraints: ['1 <= n <= 10^4', '0 <= strs[i].length <= 100', 'lowercase English letters'],
    hints: ['Two strings are anagrams if their sorted characters are equal.', 'Use that canonical form as a hash-map key.'],
    approach: 'For each word, sort its characters (or build a 26-count signature) and use it as the key of a HashMap<String, List<String>>.',
    timeComplexity: 'O(n * k log k)',
    spaceComplexity: 'O(n * k)',
    solutions: {
      java: `public List<List<String>> groupAnagrams(String[] strs) {
    Map<String, List<String>> groups = new HashMap<>();
    for (String s : strs) {
        char[] chars = s.toCharArray();
        Arrays.sort(chars);
        groups.computeIfAbsent(new String(chars), k -> new ArrayList<>()).add(s);
    }
    return new ArrayList<>(groups.values());
}`,
      python: `from collections import defaultdict

def group_anagrams(strs):
    groups = defaultdict(list)
    for s in strs:
        groups[''.join(sorted(s))].append(s)
    return list(groups.values())`,
    },
  },
  {
    slug: 'longest-palindromic-substring',
    title: 'Longest Palindromic Substring',
    difficulty: 'Medium',
    topic: 'strings',
    statement: 'Given a string s, return its longest palindromic substring. If several have the same length, return any of them.',
    examples: [{ input: 's = "babad"', output: '"bab" (or "aba")' }, { input: 's = "cbbd"', output: '"bb"' }],
    constraints: ['1 <= s.length <= 1000'],
    hints: ['Every palindrome has a centre: a character (odd length) or a gap between two characters (even length).', 'Expand outward from each centre while the ends match.'],
    approach: 'For each of the 2n - 1 centres expand left and right while characters match, keeping the best range. O(n^2) is acceptable for n <= 1000.',
    timeComplexity: 'O(n^2)',
    spaceComplexity: 'O(1)',
    solutions: {
      java: `public String longestPalindrome(String s) {
    int start = 0, end = 0;
    for (int i = 0; i < s.length(); i++) {
        int a = expand(s, i, i), b = expand(s, i, i + 1);
        int len = Math.max(a, b);
        if (len > end - start) {
            start = i - (len - 1) / 2;
            end = i + len / 2;
        }
    }
    return s.substring(start, end + 1);
}
private int expand(String s, int l, int r) {
    while (l >= 0 && r < s.length() && s.charAt(l) == s.charAt(r)) { l--; r++; }
    return r - l - 1;
}`,
      python: `def longest_palindrome(s):
    def expand(l, r):
        while l >= 0 and r < len(s) and s[l] == s[r]:
            l -= 1
            r += 1
        return l + 1, r  # slice bounds

    best = (0, 1)
    for i in range(len(s)):
        for a, b in (expand(i, i), expand(i, i + 1)):
            if b - a > best[1] - best[0]:
                best = (a, b)
    return s[best[0]:best[1]]`,
    },
  },
  {
    slug: 'search-in-rotated-sorted-array',
    title: 'Search in Rotated Sorted Array',
    difficulty: 'Medium',
    topic: 'binary-search',
    statement: 'A sorted array of distinct integers was rotated at an unknown pivot, for example [4, 5, 6, 7, 0, 1, 2]. Return the index of target, or -1 if absent. Required time: O(log n).',
    examples: [{ input: 'nums = [4, 5, 6, 7, 0, 1, 2], target = 0', output: '4' }],
    constraints: ['1 <= n <= 5000', 'All values are unique'],
    hints: ['At any mid, at least one half [lo..mid] or [mid..hi] is sorted.', 'Check if the target lies inside the sorted half; if so, discard the other half.'],
    approach: 'Binary search. If a[lo] <= a[mid] the left half is sorted: keep it if a[lo] <= target < a[mid], else go right. Otherwise the right half is sorted: keep it if a[mid] < target <= a[hi].',
    timeComplexity: 'O(log n)',
    spaceComplexity: 'O(1)',
    solutions: {
      java: `public int search(int[] a, int target) {
    int lo = 0, hi = a.length - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] == target) return mid;
        if (a[lo] <= a[mid]) {                    // left half sorted
            if (a[lo] <= target && target < a[mid]) hi = mid - 1;
            else lo = mid + 1;
        } else {                                  // right half sorted
            if (a[mid] < target && target <= a[hi]) lo = mid + 1;
            else hi = mid - 1;
        }
    }
    return -1;
}`,
      python: `def search(a, target):
    lo, hi = 0, len(a) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if a[mid] == target:
            return mid
        if a[lo] <= a[mid]:
            if a[lo] <= target < a[mid]:
                hi = mid - 1
            else:
                lo = mid + 1
        else:
            if a[mid] < target <= a[hi]:
                lo = mid + 1
            else:
                hi = mid - 1
    return -1`,
    },
  },
  {
    slug: 'first-last-position',
    title: 'First and Last Position of Element in Sorted Array',
    difficulty: 'Medium',
    topic: 'binary-search',
    statement: 'Given a sorted array nums and a target, return [first, last] index of target, or [-1, -1] if it does not occur. Required time: O(log n).',
    examples: [{ input: 'nums = [5, 7, 7, 8, 8, 10], target = 8', output: '[3, 4]' }],
    constraints: ['0 <= n <= 10^5'],
    hints: ['When you find the target, do not stop: remember the index and keep searching one side.', 'Run the search twice: once biased left, once biased right.'],
    approach: 'A bound() helper that, on a match, records the index and continues left (for the first occurrence) or right (for the last).',
    timeComplexity: 'O(log n)',
    spaceComplexity: 'O(1)',
    solutions: {
      java: `public int[] searchRange(int[] a, int target) {
    return new int[]{bound(a, target, true), bound(a, target, false)};
}
private int bound(int[] a, int target, boolean first) {
    int lo = 0, hi = a.length - 1, ans = -1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] == target) {
            ans = mid;
            if (first) hi = mid - 1; else lo = mid + 1;
        } else if (a[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return ans;
}`,
      python: `def search_range(a, target):
    def bound(first):
        lo, hi, ans = 0, len(a) - 1, -1
        while lo <= hi:
            mid = (lo + hi) // 2
            if a[mid] == target:
                ans = mid
                if first:
                    hi = mid - 1
                else:
                    lo = mid + 1
            elif a[mid] < target:
                lo = mid + 1
            else:
                hi = mid - 1
        return ans
    return [bound(True), bound(False)]`,
    },
  },
  {
    slug: 'koko-eating-bananas',
    title: 'Koko Eating Bananas (Binary Search on Answer)',
    difficulty: 'Medium',
    topic: 'binary-search',
    statement:
      'There are piles of bananas piles[i]. Koko eats at speed k bananas per hour; each hour she picks one pile and eats up to k from it (finishing a pile early wastes the rest of the hour). Return the minimum integer k such that she finishes all piles within h hours.',
    examples: [{ input: 'piles = [3, 6, 7, 11], h = 8', output: '4' }],
    constraints: ['1 <= piles.length <= 10^4', 'piles.length <= h <= 10^9', '1 <= piles[i] <= 10^9'],
    hints: ['If speed k works, any larger speed works too: the answer space is monotonic.', 'Write hoursNeeded(k) = sum of ceil(pile / k), then binary search k in [1, max pile].'],
    approach: 'Binary search the smallest k with hoursNeeded(k) <= h. Use long for the hours total.',
    timeComplexity: 'O(n log M) where M = max pile',
    spaceComplexity: 'O(1)',
    solutions: {
      java: `public int minEatingSpeed(int[] piles, int h) {
    int lo = 1, hi = 0;
    for (int p : piles) hi = Math.max(hi, p);
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        long hours = 0;
        for (int p : piles) hours += (p + mid - 1) / mid;
        if (hours <= h) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}`,
      python: `def min_eating_speed(piles, h):
    lo, hi = 1, max(piles)
    while lo < hi:
        mid = (lo + hi) // 2
        if sum((p + mid - 1) // mid for p in piles) <= h:
            hi = mid
        else:
            lo = mid + 1
    return lo`,
    },
  },
];
