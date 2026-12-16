/**
 * Sprint plan: Wed 16 Dec -> exam on Sun 20 Dec 2026 (date taken from the Infosys email).
 * link.type is one of: note | problems | problem | quiz | flashcards | mock | course | none
 */
const day = (date, dayLabel, dayTheme, tasks) =>
  tasks.map((task, index) => ({
    key: `${date}-${String(index + 1).padStart(2, '0')}`,
    date,
    dayLabel,
    dayTheme,
    order: index,
    ...task,
  }));

export const studyTasks = [
  ...day('2026-12-16', 'Wed 16 Dec', 'Day 1: Foundations, arrays, two pointers, binary search', [
    {
      title: 'Complexity cheat sheet',
      detail: 'Memorise the constraint -> complexity table. It decides your approach in every problem.',
      minutes: 20,
      link: { type: 'note', ref: 'complexity' },
    },
    {
      title: 'Exam strategy and IO templates',
      detail: 'Set up your Java or Python fast-input template. Read the time plan for 3 problems in 3 hours.',
      minutes: 20,
      link: { type: 'note', ref: 'exam-strategy' },
    },
    {
      title: 'Arrays, prefix sums and hashing: notes',
      detail: 'Read the patterns, then solve the problems below.',
      minutes: 25,
      link: { type: 'note', ref: 'arrays-hashing' },
    },
    {
      title: 'Solve: arrays and hashing set',
      detail: 'Two Sum, Maximum Subarray, Subarray Sum Equals K, Product of Array Except Self, Longest Consecutive Sequence.',
      minutes: 90,
      link: { type: 'problems', ref: 'arrays-hashing' },
    },
    {
      title: 'Two pointers and sliding window: notes and problems',
      detail: 'Container With Most Water, Longest Substring Without Repeating Characters, Trapping Rain Water (stretch).',
      minutes: 80,
      link: { type: 'problems', ref: 'two-pointers-window' },
    },
    {
      title: 'Binary search: notes and problems',
      detail: 'Rotated array search, first and last position, Koko eating bananas (search on answer).',
      minutes: 75,
      link: { type: 'problems', ref: 'binary-search' },
    },
    {
      title: 'Quiz: complexity and arrays (15 questions)',
      detail: 'Check the explanations for anything you miss.',
      minutes: 20,
      link: { type: 'quiz', ref: 'complexity,arrays-hashing,two-pointers-window,binary-search' },
    },
    {
      title: 'Flashcards: first pass',
      detail: 'Rate honestly. "Again" cards come back sooner.',
      minutes: 15,
      link: { type: 'flashcards', ref: 'complexity,arrays-hashing,two-pointers-window,binary-search' },
    },
  ]),

  ...day('2026-12-17', 'Thu 17 Dec', 'Day 2: Recursion, backtracking, sorting, strings, stacks', [
    {
      title: 'Recursion: notes and your course videos',
      detail: 'Skim your Recursion videos at 1.5x for any topic that feels shaky.',
      minutes: 45,
      link: { type: 'note', ref: 'recursion' },
    },
    {
      title: 'Backtracking: notes and your course videos',
      detail: 'Focus on the choose / explore / un-choose template, subsets, permutations, N-Queens.',
      minutes: 50,
      link: { type: 'note', ref: 'backtracking' },
    },
    {
      title: 'Solve: recursion and backtracking set',
      detail: 'Pow(x, n), Subsets, Permutations, Combination Sum, N-Queens.',
      minutes: 110,
      link: { type: 'problems', ref: 'backtracking' },
    },
    {
      title: 'Sorting and intervals: notes and problems',
      detail: 'Merge Intervals, Kth Largest Element. Know every sorting algorithm complexity.',
      minutes: 60,
      link: { type: 'problems', ref: 'sorting' },
    },
    {
      title: 'Strings: notes and problems',
      detail: 'Group Anagrams, Longest Palindromic Substring, String Compression.',
      minutes: 60,
      link: { type: 'problems', ref: 'strings' },
    },
    {
      title: 'Stacks and linked lists: notes and problems',
      detail: 'Valid Parentheses, Daily Temperatures, Reverse Linked List, Linked List Cycle.',
      minutes: 60,
      link: { type: 'problems', ref: 'stack-queue' },
    },
    {
      title: 'Quiz: recursion, backtracking, sorting (20 questions)',
      detail: 'Timed mode if you feel confident.',
      minutes: 25,
      link: { type: 'quiz', ref: 'recursion,backtracking,sorting,strings,stack-queue,linked-list' },
    },
    {
      title: 'Flashcards: review due cards',
      minutes: 15,
      link: { type: 'flashcards', ref: '' },
    },
  ]),

  ...day('2026-12-18', 'Fri 18 Dec', 'Day 3: Dynamic programming, trees, graphs, greedy (heaviest day)', [
    {
      title: 'Dynamic programming: notes and course material',
      detail: 'Your DP zips may need unzipping. Learn the five-step method and the pattern list.',
      minutes: 50,
      link: { type: 'note', ref: 'dp' },
    },
    {
      title: 'Solve: DP set 1 (1D and grid)',
      detail: 'Climbing Stairs, House Robber, Unique Paths (Grid Ways), Friends Pairing, Coin Change.',
      minutes: 100,
      link: { type: 'problems', ref: 'dp' },
    },
    {
      title: 'Solve: DP set 2 (subsequence, knapsack, strings)',
      detail: 'LIS, LCS, 0/1 Knapsack, Partition Equal Subset Sum, Word Break, Edit Distance (stretch).',
      minutes: 110,
      link: { type: 'problems', ref: 'dp' },
    },
    {
      title: 'Trees: notes and problems',
      detail: 'Maximum Depth, Level Order, LCA, Validate BST.',
      minutes: 60,
      link: { type: 'problems', ref: 'trees' },
    },
    {
      title: 'Graphs: notes and problems',
      detail: 'Number of Islands, Rotting Oranges, Course Schedule, Network Delay Time, Number of Provinces.',
      minutes: 90,
      link: { type: 'problems', ref: 'graphs' },
    },
    {
      title: 'Greedy: notes and problems',
      detail: 'Jump Game, Non-overlapping Intervals, Gas Station.',
      minutes: 45,
      link: { type: 'problems', ref: 'greedy' },
    },
    {
      title: 'Quiz: DP, trees, graphs, greedy (20 questions)',
      minutes: 25,
      link: { type: 'quiz', ref: 'dp,trees,graphs,greedy,heap,divide-conquer' },
    },
  ]),

  ...day('2026-12-19', 'Sat 19 Dec', 'Day 4: Full mock, core CS, fix weak spots', [
    {
      title: '3-hour coding mock (1 easy, 1 medium, 1 hard)',
      detail: 'Treat it like the real test: no notes, timer on, rough work on paper. Pick the order yourself.',
      minutes: 180,
      link: { type: 'mock', ref: '' },
    },
    {
      title: 'Review the mock: study the solutions you missed',
      detail: 'Re-solve any missed problem from scratch, without looking, in 30 minutes.',
      minutes: 60,
      link: { type: 'problems', ref: '' },
    },
    {
      title: 'OOP and DBMS/SQL: notes',
      detail: 'These come up in the technical interview and in CS MCQs.',
      minutes: 40,
      link: { type: 'note', ref: 'oop' },
    },
    {
      title: 'Quiz: OOP, DBMS, OS, networks (25 questions)',
      minutes: 30,
      link: { type: 'quiz', ref: 'oop,dbms-sql,os,cn' },
    },
    {
      title: 'Weak-topic drill',
      detail: 'Open the dashboard: the weak-topics card lists topics under 70% accuracy. Re-read those notes, redo 3 problems.',
      minutes: 60,
      link: { type: 'none', ref: '' },
    },
    {
      title: 'Flashcards: clear every due card',
      minutes: 25,
      link: { type: 'flashcards', ref: '' },
    },
    {
      title: 'Prepare for the venue and sleep early',
      detail: 'Print the admit card when it arrives, pack a govt photo ID, stationery and water. Phones and watches are not allowed inside. Lights out by 10:30 PM.',
      minutes: 20,
      link: { type: 'none', ref: '' },
    },
  ]),

  ...day('2026-12-20', 'Sun 20 Dec', 'Exam day (reporting 08:45 AM)', [
    {
      title: 'Light revision only (30 minutes)',
      detail: 'Skim the exam strategy note, the DP pattern list and your own mistake list. Do not start new topics.',
      minutes: 30,
      link: { type: 'note', ref: 'exam-strategy' },
    },
    {
      title: 'Checklist: ID, printed admit card, stationery, reach early',
      detail: 'Reporting time is 08:45 AM at the venue in your email. Carry a printed copy of the admit card.',
      minutes: 15,
      link: { type: 'none', ref: '' },
    },
  ]),
];
