/**
 * The coding problems that come from the questions in a course PDF.
 * The key is the lesson title of the PDF; the value lists the problem slugs in the order the PDF asks them.
 */
export class PdfQuestions {
  static for(title) {
    return QUESTIONS[title] || null;
  }

  /** The Solutions PDF that goes with a Questions PDF has the same problems, so its page shows their solutions. */
  static forSolutions(title) {
    if (!/Solutions?$/.test(title)) return null;
    const base = title.replace(/Solutions?$/, '');
    return QUESTIONS[`${base}Questions`] || QUESTIONS[`${base}Question`] || null;
  }
}

const QUESTIONS = {
  'Recursion (Basics) Questions': ['pdf-rec-all-occurrences', 'pdf-rec-number-to-words', 'pdf-rec-string-length', 'pdf-rec-same-end-substrings', 'r-hanoi'],
  'Backtracking Questions': ['pdf-bt-rat-maze', 'pdf-bt-keypad', 'pdf-bt-knights-tour'],
  'DP Questions': [
    'pdf-dp-tribonacci',
    'pdf-dp-balanced-parentheses',
    'pdf-dp-stock-fee',
    'pdf-dp-longest-path-matrix',
    'pdf-dp-count-parentheses',
    'd-house-robber',
    'd-palindromic-subseq',
    'pdf-dp-equal-partition',
    'pdf-dp-mountain-array',
    'pdf-dp-box-stacking',
  ],
  'Time Complexity Questions': ['pdf-tc-nested-doubling', 'pdf-tc-multiply-loop', 'pdf-tc-floor-sqrt', 'pdf-tc-triangle-loop'],
  'Basic Sorting Questions': ['pdf-sort-descending', 'pdf-sort-counting-desc'],
  'Divide & Conquer Questions': ['pdf-dc-merge-sort-strings', 'pdf-dc-majority-element', 'so-inversions'],
  'String Question': ['pdf-str-count-vowels', 'pdf-str-equals', 'pdf-str-remove-char', 's-anagram'],
  '2D Arrays Questions': ['pdf-2d-count-sevens', 'pdf-2d-second-row-sum', 'a2-transpose'],
  'Bit Manipulation Questions': ['pdf-bit-xor-itself', 'pdf-bit-swap-xor', 'pdf-bit-add-one', 'pdf-bit-to-lower'],
  'ArrayList Questions': ['pdf-al-monotonic', 'pdf-al-lonely-numbers', 'pdf-al-most-frequent-after-key'],
  'Linked List Questions': ['pdf-ll-intersection', 'pdf-ll-delete-after', 'pdf-ll-swap-nodes', 'pdf-ll-odd-even', 'pdf-ll-merge-k-sorted'],
  'OOPS Question': ['pdf-oop-complex-numbers'],
  'Stack Questions': ['ll-palindrome', 'pdf-st-simplify-path', 'pdf-st-decode-string', 'pdf-st-trapping-rain-water'],
  'Queue Questions': ['pdf-q-binary-numbers', 'h-connect-ropes', 'pdf-q-job-sequencing', 'pdf-q-reverse-first-k', 'h-sliding-window-max'],
  'Greedy Questions': ['pdf-gr-balanced-partitions', 'pdf-gr-kth-largest-odd', 'pdf-gr-smallest-string-sum', 'pdf-gr-stock-one-transaction', 'pdf-gr-split-array-k'],
  'Heap Questions': ['pdf-hp-kth-largest-stream', 'pdf-hp-fill-slots', 'pdf-hp-min-effort-path', 'pdf-hp-halve-array-sum', 'pdf-ll-merge-k-sorted'],
  'Binary Tree Questions': ['pdf-bt-univalued', 'pdf-bt-invert', 'pdf-bt-delete-leaves', 'pdf-bt-duplicate-subtrees', 'pdf-bt-max-path-sum'],
  'BST Questions': ['bst-range-sum', 'pdf-bst-closest', 'pdf-bst-kth-smallest', 'pdf-bst-two-sum', 'pdf-bst-max-sum-subtree'],
  'Graph Questions': ['gr-cycle-undirected', 'pdf-gr-min-depth', 'pdf-gr-rotten-oranges', 'pdf-gr-largest-region', 'pdf-gr-word-ladder'],
};
