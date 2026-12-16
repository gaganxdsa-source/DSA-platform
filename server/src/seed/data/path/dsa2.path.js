/** ArrayList, Linked List and Strings tracks. */
export const dsaPathPart2 = [
  // ------------------------------------------------------------ ArrayList
  {
    slug: 'al-basics',
    track: 'arraylist',
    order: 1,
    level: 'Basic',
    title: 'ArrayList: a list that grows',
    goal: 'Use an ArrayList (or a Python list) to add, read, change, remove and loop.',
    blocks: [
      { type: 'analogy', title: 'Think of it like this', text: `A normal array is a row of fixed lockers. If you need one more, you are stuck.

An ArrayList is a row of lockers that adds more by itself whenever it gets full. You never worry about the size.` },
      { type: 'code', title: 'The five methods you need', lang: 'java', code: `ArrayList<Integer> list = new ArrayList<>();
list.add(5);            // add at the end
list.add(0, 9);         // add at index 0
int x = list.get(1);    // read
list.set(1, 7);         // change
list.remove(0);         // remove by index
System.out.println(list.size());` },
      { type: 'code', title: 'Python equivalents', lang: 'python', code: `a = []
a.append(5)        # add
a.insert(0, 9)     # insert at index 0
x = a[1]           # read
a[1] = 7           # change
a.pop(0)           # remove by index
print(len(a))` },
    ],
    mistakes: ['In Java, list.remove(int) removes by INDEX. To remove a value use list.remove(Integer.valueOf(x)).', 'Using size() vs length: ArrayList uses size(), arrays use length.'],
    watch: [['Introduction to ArrayList', 'What and why'], ['Operations on ArrayList', 'add, get, set, remove'], ['Size of ArrayList', 'size()'], ['Print Reverse of an ArrayList', 'Looping backwards'], ['Find Maximum in an ArrayList', 'Scan for the max'], ['Sorting an ArrayList', 'Collections.sort'], ['ArrayList (Implementation in Java)', 'Optional: how it works inside'], ['Multi-dimensional ArrayLists', 'List of lists']],
    challenges: ['al-reverse', 'al-second-largest'],
  },
  {
    slug: 'al-two-pointers',
    track: 'arraylist',
    order: 2,
    level: 'Intermediate',
    title: 'Two pointers: the two-finger trick',
    goal: 'Solve pair-sum and container problems in one pass using a left and a right pointer.',
    blocks: [
      { type: 'analogy', title: 'Think of it like this', text: `Two people start at both ends of a street and walk towards each other. Each decides who should step based on what they see. They meet in the middle after at most N steps in total.` },
      { type: 'recipe', title: 'Pair sum in a sorted list', text: `i = 0, j = n - 1
- a[i] + a[j] == K: found.
- sum too small: i++ (need a bigger number).
- sum too big: j-- (need a smaller number).

This works ONLY because the list is sorted. Each move discards one number that can never be in an answer.` },
      { type: 'recipe', title: 'Container with most water', text: `Area = (j - i) x min(height[i], height[j]).
Start with the widest container. The shorter wall limits the area, so move THAT pointer inwards, hoping to find a taller wall. Track the best area.` },
    ],
    mistakes: ['Using two pointers on an unsorted list for pair sum: sort first, or use a HashMap.', 'Moving the taller wall in the container problem: it can never help.'],
    watch: [['Container with Most Water (Brute Force)', 'The slow way'], ['Container with Most Water (2 Pointer Approach)', 'The fast way'], ['Container wMW vs. Trapping Rainwater', 'How they differ'], ['Pair Sum-1 (Brute Force)', 'Slow'], ['Pair Sum-1 (2 Pointer Approach)', 'Fast']],
    challenges: ['al-pair-sum', 'container-with-most-water'],
  },
  {
    slug: 'al-rotated',
    track: 'arraylist',
    order: 3,
    level: 'Advanced',
    title: 'Pair sum in a rotated list',
    goal: 'Adapt two pointers when the sorted list has been rotated.',
    blocks: [
      { type: 'idea', title: 'What changes', text: `A rotated sorted list like 6 8 1 3 4 is sorted if you read it as a circle starting at the smallest number (1).

1. Find the pivot: the index where the biggest number sits (next index is the smallest).
2. Start the left pointer at the smallest (pivot + 1) and the right pointer at the biggest (pivot).
3. Moving right is (i + 1) % n. Moving left is (i - 1 + n) % n.
4. Stop when the two pointers meet.` },
      { type: 'code', title: 'Code', lang: 'python', code: `pivot = a.index(max(a))
left, right = (pivot + 1) % n, pivot
while left != right:
    s = a[left] + a[right]
    if s == k: return True
    if s < k: left = (left + 1) % n
    else:     right = (right - 1 + n) % n
return False` },
    ],
    mistakes: ['Using i + 1 and i - 1 without modulo.', 'Starting both pointers from index 0.'],
    watch: [['Pair Sum-2', 'Idea'], ['Pair Sum-2 (Code)', 'Code'], ['ArrayList Questions', 'Practice PDF'], ['ArrayList Solutions', 'Answers']],
    challenges: ['al-pair-sum-rotated', 'trapping-rain-water'],
  },

  // ------------------------------------------------------------ Linked List
  {
    slug: 'll-basics',
    track: 'linkedlist',
    order: 1,
    level: 'Basic',
    title: 'What is a linked list?',
    goal: 'Describe a node, head and tail, and print a list and find its size.',
    blocks: [
      { type: 'analogy', title: 'Think of it like this', text: `A treasure hunt. Each clue (node) holds a prize (data) and tells you where the next clue is (next). You can only start from the first clue (head) and follow the trail. The last clue says "nothing next" (null).

An array is like houses on one street: you can jump to house number 7 at once. In a linked list you must follow the clues, one by one.` },
      { type: 'code', title: 'A node and walking the list', lang: 'java', code: `class Node {
    int data;
    Node next;
    Node(int data) { this.data = data; }
}

// print every value
Node curr = head;
while (curr != null) {
    System.out.print(curr.data + " ");
    curr = curr.next;
}` },
      { type: 'recipe', title: 'Words to know', text: `- head: the first node. Lose the head and you lose the whole list.
- tail: the last node (its next is null).
- size: count nodes while walking.
- To find the middle: slow and fast pointers (slow moves 1, fast moves 2).` },
    ],
    mistakes: ['Writing curr.next when curr is null: crashes (NullPointerException).', 'Moving head instead of a separate curr pointer and losing the list.'],
    watch: [['Introduction to Linked List', 'Nodes'], ['Head & Tail in LL', 'Head and tail'], ['Print a LL', 'Walking the list'], ['Size of a LL', 'Counting']],
    challenges: ['ll-middle'],
  },
  {
    slug: 'll-add-remove',
    track: 'linkedlist',
    order: 2,
    level: 'Basic',
    title: 'Add and remove nodes',
    goal: 'Insert and delete at the start, end and middle without breaking the chain.',
    blocks: [
      { type: 'recipe', title: 'Add', text: `- Add first: new.next = head; head = new.
- Add last: tail.next = new; tail = new.
- Add in middle: walk to the node BEFORE the spot (prev). new.next = prev.next, THEN prev.next = new.

The order matters: link the new node to the rest first, or you lose the rest.` },
      { type: 'recipe', title: 'Remove', text: `- Remove first: head = head.next.
- Remove last: walk to the second-last node, set its next = null.
- Remove middle: prev.next = prev.next.next.
- Remove the Nth node from the END: send fast N steps ahead, then walk both pointers until fast reaches the end.` },
      { type: 'tip', title: 'Draw it', text: `Always draw boxes and arrows on paper first. Most linked-list bugs are arrows pointing the wrong way.` },
    ],
    mistakes: ['Updating prev.next before saving the rest of the list.', 'Forgetting to update tail after adding or removing the last node.', 'Forgetting the special case of an empty list or a one-node list.'],
    watch: [['Add First in LL', 'At the start'], ['Add Last in LL', 'At the end'], ['Add in the Middle of LL', 'In the middle'], ['Remove First in LL', 'Remove start'], ['Remove Last in LL', 'Remove end'], ['Find and Remove Nth Node from End', 'The two-pointer trick']],
    challenges: ['ll-insert', 'll-remove-nth-end'],
  },
  {
    slug: 'll-search-reverse',
    track: 'linkedlist',
    order: 3,
    level: 'Intermediate',
    title: 'Search, reverse and palindrome',
    goal: 'Write the 3-pointer reverse loop and use it to check for a palindrome.',
    blocks: [
      { type: 'code', title: 'Reverse a linked list (learn this by heart)', lang: 'java', code: `Node prev = null, curr = head;
while (curr != null) {
    Node next = curr.next;   // 1. remember the rest
    curr.next = prev;        // 2. flip the arrow
    prev = curr;             // 3. move prev forward
    curr = next;             //    move curr forward
}
head = prev;` },
      { type: 'recipe', title: 'Palindrome check', text: `1. Find the middle with slow/fast pointers.
2. Reverse the second half.
3. Compare the first half and the reversed second half node by node.` },
    ],
    mistakes: ['Not saving curr.next before flipping the arrow.', 'Returning curr instead of prev at the end (curr is null by then).'],
    watch: [['Iterative Search', 'Loop search'], ['Recursive Search', 'Same, with recursion'], ['Reverse a LL', 'The 3-pointer loop'], ['Check if LL is Palindrome', 'Idea'], ['Check if LL is Palindrome (Code)', 'Code']],
    challenges: ['ll-reverse', 'll-palindrome', 'reverse-linked-list'],
  },
  {
    slug: 'll-cycle',
    track: 'linkedlist',
    order: 4,
    level: 'Intermediate',
    title: 'Cycles: detect and remove',
    goal: 'Use Floyd slow/fast pointers to detect a loop, and explain how to find its start.',
    blocks: [
      { type: 'analogy', title: 'Think of it like this', text: `Two runners on a circular track, one twice as fast. The fast one will eventually lap the slow one and they meet. On a straight road with an end, the fast one just reaches the finish and nobody meets.` },
      { type: 'code', title: 'Detect', lang: 'java', code: `Node slow = head, fast = head;
while (fast != null && fast.next != null) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow == fast) return true;   // cycle!
}
return false;` },
      { type: 'recipe', title: 'Remove the cycle', text: `1. Detect the meeting point.
2. Move slow back to head. Move slow and fast ONE step each until they meet. That meeting node is the start of the cycle.
3. Walk until the node whose next is the start, and set its next = null.` },
    ],
    mistakes: ['Checking only fast != null and crashing on fast.next.next.', 'Moving fast by 1 as well: they never catch up.'],
    watch: [['Detecting Cycle in LL', 'The idea'], ['Detecting Cycle Code', 'Code'], ['Removing Cycle in LL', 'Idea'], ['Removing Cycle Explanation (Math)', 'Why it works'], ['Removing Cycle Code', 'Code']],
    challenges: ['ll-detect-cycle', 'linked-list-cycle'],
  },
  {
    slug: 'll-merge-zigzag',
    track: 'linkedlist',
    order: 5,
    level: 'Advanced',
    title: 'Merge sort, zig-zag, doubly and circular lists',
    goal: 'Combine middle-finding, reversing and merging to solve the longer list questions.',
    blocks: [
      { type: 'recipe', title: 'Merge sort on a list', text: `1. Find the middle, split into two lists.
2. Sort each half (recursion).
3. Merge the two sorted halves by always taking the smaller front node.

Merge sort suits linked lists because merging only changes pointers and needs no extra array.` },
      { type: 'recipe', title: 'Zig-zag', text: `Middle -> reverse the second half -> weave the two halves alternately (first, last, second, second-last...).` },
      { type: 'idea', title: 'Doubly and circular', text: `- Doubly: each node also has prev, so you can walk both ways. Keep both pointers correct when adding and removing.
- Circular: the tail points back to the head, so "end" is when you return to where you started.` },
    ],
    mistakes: ['Forgetting to update prev in a doubly list.', 'Looping forever in a circular list because the stop condition checks null.'],
    watch: [['Merge Sort on LL', 'Idea'], ['Merge Sort on LL (Code)', 'Code'], ['Zig Zag LL', 'Idea'], ['Zig Zag LL Code', 'Code'], ['Doubly LL', 'Prev pointer'], ['Reverse a Doubly LL', 'Swap prev and next'], ['Circular LL (Approach)', 'Circular lists'], ['Linked List Questions', 'Practice PDF'], ['Linked List Solutions', 'Answers']],
    challenges: ['ll-merge-sorted', 'll-zigzag'],
  },

  // ------------------------------------------------------------ Strings
  {
    slug: 'str-basics',
    track: 'strings',
    order: 1,
    level: 'Basic',
    title: 'Strings: the basics',
    goal: 'Use length, charAt, compare, substring and write a palindrome check.',
    blocks: [
      { type: 'idea', title: 'A string is a row of characters', text: `"code" is c, o, d, e at positions 0, 1, 2, 3. The length is 4 and the last index is length - 1.` },
      { type: 'code', title: 'Everyday methods', lang: 'java', code: `String s = "hello";
s.length();            // 5
s.charAt(1);           // 'e'
s.substring(1, 4);     // "ell"  (end is NOT included)
s.compareTo("help");   // negative: "hello" comes before "help"
s.equals("hello");     // true   (never use == for text)` },
      { type: 'recipe', title: 'Palindrome in two pointers', text: `i = 0, j = n - 1. While i < j: if s[i] != s[j] it is not a palindrome. Otherwise i++ and j--.` },
    ],
    mistakes: ['Comparing strings with == in Java. Use equals().', 'substring(a, b) excludes index b.'],
    watch: [['What are Strings', 'Idea'], ['String Length', 'length()'], ['String Concatenation', '+'], ['String charAt Method', 'charAt'], ['Check if a String is Palindrome', 'Two pointers'], ['String Function - Compare', 'compareTo'], ['String Function - Substring', 'substring'], ['Print Largest String', 'Largest word']],
    challenges: ['s-palindrome', 's-largest-string'],
  },
  {
    slug: 'str-operations',
    track: 'strings',
    order: 2,
    level: 'Intermediate',
    title: 'Compression, duplicates and counting letters',
    goal: 'Use a 26-box letter counter and run-length counting to solve common string tasks.',
    blocks: [
      { type: 'idea', title: 'The 26-box trick', text: `For lowercase letters make an array of 26 numbers. The letter c goes to index c - 'a'. Count letters, mark seen letters, compare two words: all become easy.` },
      { type: 'code', title: 'Count letters', lang: 'python', code: `count = [0] * 26
for ch in s:
    count[ord(ch) - ord('a')] += 1` },
      { type: 'recipe', title: 'Run-length compression', text: `Walk the string. For each run of the same letter, write the letter, and the run length if it is more than 1. "aaabbc" -> "a3b2c".` },
    ],
    mistakes: ['Writing only one digit of the count (counts can be 12 or 100).', 'Using the 26-box trick when capital letters or digits are present.'],
    watch: [['Convert Letters To Uppercase', 'Characters and ASCII'], ['String Compression', 'Run-length'], ['Remove Duplicates in a String', 'Seen array']],
    challenges: ['s-compress', 's-remove-duplicates', 's-anagram'],
  },
  {
    slug: 'str-builder',
    track: 'strings',
    order: 3,
    level: 'Intermediate',
    title: 'Immutable strings and StringBuilder',
    goal: 'Know why s += x in a loop is slow, and build strings fast.',
    blocks: [
      { type: 'idea', title: 'Immutable', text: `In Java a String can never change. s = s + "a" creates a brand-new string every time and copies the old one. Doing that N times costs O(N^2).

StringBuilder is a notebook you can keep writing in: append is fast, and you convert to a String at the end with toString().` },
      { type: 'code', title: 'Fast building', lang: 'java', code: `StringBuilder sb = new StringBuilder();
for (char c : s.toCharArray()) {
    sb.append(c);
}
String result = sb.toString();
sb.reverse();` },
    ],
    mistakes: ['Building a big string with + in a loop: Time Limit Exceeded.', 'Forgetting toString() when you need a String.'],
    watch: [['Why Strings Are Immutable', 'Immutable'], ['String Builder', 'The fix'], ['String Question', 'Practice PDF'], ['String Solution', 'Answers']],
    challenges: ['s-reverse-words', 'string-compression'],
  },
];
