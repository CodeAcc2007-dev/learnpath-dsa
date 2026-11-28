# C++ DSA curriculum

37 patterns · 104 unique core problems · 41 optional additions. Study concepts and prerequisites, not playlist completion. This map accompanies the interactive course and the [90-session plan](SESSION_PLAN.md).

## Beginner

### C++ tools for solving problems

**Before this:** Basic C++ familiarity.

A container owns values; an index identifies a position; a reference gives another name to an existing value. Keep these roles separate. Refresh vector, string, functions, const references, loops and standard algorithms before writing custom data structures. Use long long when sums can exceed int. C++ syntax is a tool for expressing your reasoning, not a separate playlist to finish.

**Invariant:** Every access uses a valid index, and each function has a stated input, output and mutation contract.

**Read:**

- [C++ vector basics](https://www.learncpp.com/cpp-tutorial/introduction-to-stdvector-and-list-constructors/) — Indexing, size, construction and iteration; use your compiler to explore small examples.
- [Passing by reference](https://www.learncpp.com/cpp-tutorial/pass-by-lvalue-reference/) — What a function may change, and when a value is copied.

**CS101 support:** [Lecture 23, PDF pages 6–11](../public/slides/lec-23-containers.handout.pdf#page=6); [Lecture 19, PDF pages 5–11](../public/slides/lec-19-reference.handout.pdf#page=5). Supporting prerequisites/examples, not full coverage of the pattern.

**Video:** reading-led unit; none required.

**Core:** [1929. Concatenation of Array](https://leetcode.com/problems/concatenation-of-array/) · [344. Reverse String](https://leetcode.com/problems/reverse-string/).

**Reinforcement:** [1480. Running Sum of 1d Array](https://leetcode.com/problems/running-sum-of-1d-array/).

**Self-check:** Can you explain value versus reference using one function call? Can you handle an empty vector without a special crash?

### From a problem statement to a correct loop

**Before this:** C++ tools for solving problems.

Start by specifying what a valid answer means. Work through a tiny example by hand, then write the slowest correct method you understand. Count what gets repeated. An optimization is justified when stored information or a structural property removes that repeated work without changing the answer. A loop invariant states what is already true before each iteration; it explains the code more precisely than a remembered template.

**Invariant:** The state summarizes exactly the part of the input already processed, and the next update preserves its meaning.

**Read:**

- [Asymptotic notation](https://www.programiz.com/dsa/asymptotic-notations) — Count operations as input size grows. Focus on O(1), O(log n), O(n), O(n log n) and O(n²).

**CS101 support:** [Lecture 14, PDF pages 4–9](../public/slides/lec-14-algorithms.handout.pdf#page=4); [Lecture 14, PDF pages 12–13](../public/slides/lec-14-algorithms.handout.pdf#page=12). Supporting prerequisites/examples, not full coverage of the pattern.

**Selected video:**

- [Time and space complexity](https://www.youtube.com/watch?v=FPu9Uld7W-E&t=0s) (take U forward). Count operations and auxiliary storage; stop after the basic growth-rate examples. Concept or operation lesson. Attempt assigned LeetCode work before watching its complete solution.

**Core:** [121. Best Time to Buy And Sell Stock](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/).

**Reinforcement:** [485. Max Consecutive Ones](https://leetcode.com/problems/max-consecutive-ones/) · [1299. Replace Elements With Greatest Element On Right Side](https://leetcode.com/problems/replace-elements-with-greatest-element-on-right-side/).

**Self-check:** What does each state variable mean before the update? Which input would break the first approach you considered?

### Pointers, objects and memory

**Before this:** C++ tools for solving problems.

A pointer stores an address; the pointed-to object has its own value and lifetime. Drawing boxes for objects and arrows for pointers makes assignments concrete. Assigning a pointer copies an address, not the whole object. A stack frame and dynamically allocated storage are different lifetime mechanisms. Heap memory is unrelated to the heap data structure studied later. Learn enough struct, constructor and ownership vocabulary to explain a Node without restarting an entire OOP course.

**Invariant:** A dereferenced pointer refers to a live object; each owned allocation has a clear cleanup responsibility.

**Read:**

- [Introduction to pointers](https://www.learncpp.com/cpp-tutorial/introduction-to-pointers/) — Address-of, dereferencing and the difference between a pointer and an object.
- [Dynamic allocation](https://www.learncpp.com/cpp-tutorial/dynamic-memory-allocation-with-new-and-delete/) — Object lifetime, ownership and matching allocation/deallocation.

**CS101 support:** [Lecture 17, PDF pages 2–8](../public/slides/lec-17-pointer.handout.pdf#page=2); [Lecture 18, PDF pages 3–9](../public/slides/lec-18-heap.handout.pdf#page=3); [Lecture 19, PDF pages 5–11](../public/slides/lec-19-reference.handout.pdf#page=5). Supporting prerequisites/examples, not full coverage of the pattern.

**Selected video:**

- [Pointers and dynamic memory: stack vs heap](https://www.youtube.com/watch?v=_8-ht2AKyH4&t=0s) (mycodeschool). Object lifetime, pointer location and allocated object location are distinct. Concept or operation lesson. Attempt assigned LeetCode work before watching its complete solution.
- [Implementing and linking nodes](https://www.youtube.com/watch?v=B31LgI4Y4DQ&t=2945s) (mycodeschool / freeCodeCamp.org), assigned 49:05–63:02. Read the node representation and draw pointer assignments before coding. Concept or operation lesson. Attempt assigned LeetCode work before watching its complete solution.

**Core:** Local two-node pointer/lifetime lab, then linked-list practice later.

**Reinforcement:** Use the core reattempts before adding volume.

**Self-check:** Can you draw p, &p, and *p as three different things? Who owns each node in your small example?

### Frequency counting and lookup

**Before this:** From a problem statement to a correct loop.

A hash table associates a key with information about that key. Choose the stored value from the question: membership for existence, a frequency for counts, an index for a position. Hashing trades extra space for avoiding repeated scans. In C++, unordered_map provides expected constant-time operations; map is an ordered tree with logarithmic operations. For a small fixed alphabet, an array of counts can be simpler.

**Invariant:** Before processing position i, the table represents only the elements you have intentionally processed.

**Read:**

- [Hash tables](https://www.programiz.com/dsa/hash-table) — Keys, equality, hashing, collisions and expected versus worst-case lookup cost.

**CS101 support:** [Lecture 10, PDF pages 3–7](../public/slides/lec-10-array.handout.pdf#page=3); [Lecture 23, PDF pages 17–20](../public/slides/lec-23-containers.handout.pdf#page=17). Supporting prerequisites/examples, not full coverage of the pattern.

**Selected video:**

- [Hashing, maps and their costs](https://www.youtube.com/watch?v=KEs5UyBJ39g&t=0s) (take U forward). Start with frequency counts and map operations; collision details are a later reading. Concept or operation lesson. Attempt assigned LeetCode work before watching its complete solution.

**Core:** [217. Contains Duplicate](https://leetcode.com/problems/contains-duplicate/) · [242. Valid Anagram](https://leetcode.com/problems/valid-anagram/) · [1. Two Sum](https://leetcode.com/problems/two-sum/) · [383. Ransom Note](https://leetcode.com/problems/ransom-note/).

**Reinforcement:** [349. Intersection of Two Arrays](https://leetcode.com/problems/intersection-of-two-arrays/) · [387. First Unique Character in a String](https://leetcode.com/problems/first-unique-character-in-a-string/) · [205. Isomorphic Strings](https://leetcode.com/problems/isomorphic-strings/).

**Self-check:** Why is a set sufficient here, or why is a map needed? What happens when the same value occurs twice?

### Two pointers and in-place updates

**Before this:** From a problem statement to a correct loop.

Two pointers work when moving a boundary permanently rules out candidates, or when a read position and a write position represent different jobs. Do not apply the pattern merely because an input is an array. Opposite-end pointers need a reason one side can be discarded; same-direction compaction needs an invariant about the output prefix. The array may be sorted, but sometimes the contract is simply to preserve relative order.

**Invariant:** For compaction, the prefix before write contains exactly the kept elements from the prefix before read, in order.

**Read:**

- [Array and pointer concepts](https://www.learncpp.com/cpp-tutorial/introduction-to-pointers/) — A traversal index and a raw C++ pointer are different representations; the movement argument is the same idea.

**CS101 support:** [Lecture 10, PDF pages 3–9](../public/slides/lec-10-array.handout.pdf#page=3). Supporting prerequisites/examples, not full coverage of the pattern.

**Selected video:**

- [Introduction to sliding windows and two pointers](https://www.youtube.com/watch?v=9kdHxplyl5I&t=0s) (take U forward). Learn the validity condition and when pointer movement is safe. Concept or operation lesson. Attempt assigned LeetCode work before watching its complete solution.

**Core:** [125. Valid Palindrome](https://leetcode.com/problems/valid-palindrome/) · [283. Move Zeroes](https://leetcode.com/problems/move-zeroes/) · [26. Remove Duplicates From Sorted Array](https://leetcode.com/problems/remove-duplicates-from-sorted-array/) · [392. Is Subsequence](https://leetcode.com/problems/is-subsequence/).

**Reinforcement:** [977. Squares of a Sorted Array](https://leetcode.com/problems/squares-of-a-sorted-array/).

**Self-check:** What does each pointer represent? Can you justify every movement without referring to a memorized solution?

### Prefix and suffix information

**Before this:** From a problem statement to a correct loop.

A prefix aggregate stores information about everything before a boundary. Define sum[0] = 0 and sum[i+1] = sum[i] + a[i]; then a half-open range [l,r) has sum sum[r] - sum[l]. This convention removes many special cases. A suffix summarizes the other direction. Prefix/suffix products combine the part before and after an index without division, so zero values are handled naturally.

**Invariant:** prefix[i] summarizes elements strictly before i; a reverse pass can maintain the suffix strictly after i.

**Read:**

- [Prefix sums](https://www.geeksforgeeks.org/dsa/understanding-prefix-sums/) — Define an empty prefix first, then derive the range formula. Extend the idea to suffix products.

**CS101 support:** [Lecture 10, PDF pages 3–9](../public/slides/lec-10-array.handout.pdf#page=3). Supporting prerequisites/examples, not full coverage of the pattern.

**Selected video:**

- [Product except self: left and right information](https://www.youtube.com/watch?v=gREVHiZjXeQ&t=0s) (NeetCode). Worked example: attempt 238 first, then compare prefix/suffix storage and output reuse. Worked example, after an independent attempt. The concept note and reading come first.

**Core:** [1480. Running Sum of 1d Array](https://leetcode.com/problems/running-sum-of-1d-array/) · [303. Range Sum Query - Immutable](https://leetcode.com/problems/range-sum-query-immutable/) · [724. Find Pivot Index](https://leetcode.com/problems/find-pivot-index/) · [238. Product of Array Except Self](https://leetcode.com/problems/product-of-array-except-self/).

**Reinforcement:** [1732. Find the Highest Altitude](https://leetcode.com/problems/find-the-highest-altitude/).

**Self-check:** Why does subtraction cancel the unwanted prefix? Can you trace product-except-self with two zeros?

### Recursive contracts and the call stack

**Before this:** C++ tools for solving problems.

A recursive function is a contract for a smaller input, not a command to mentally expand every call at once. State what one call returns, identify a base case, and ensure each path moves closer to it. Use a call tree to count repeated work and the deepest active call chain to count stack space. Returning a value and mutating a shared object are different contracts.

**Invariant:** Assuming the smaller call fulfils its contract, the current call combines it into the promised answer.

**Read:**

- [Recursion](https://www.learncpp.com/cpp-tutorial/recursion/) — A call contract, base case, smaller input and stack depth.

**CS101 support:** [Lecture 9, PDF pages 2–8](../public/slides/lec-09-recursion.handout.pdf#page=2). Supporting prerequisites/examples, not full coverage of the pattern.

**Selected video:**

- [Introduction to recursion](https://www.youtube.com/watch?v=yVdKa8dnKiE&t=0s) (take U forward). Call contracts, base cases, recursion tree and active stack space. Concept or operation lesson. Attempt assigned LeetCode work before watching its complete solution.

**Core:** [509. Fibonacci Number](https://leetcode.com/problems/fibonacci-number/) · [344. Reverse String](https://leetcode.com/problems/reverse-string/).

**Reinforcement:** Use the core reattempts before adding volume.

**Self-check:** What exactly does one call promise? Can you explain time and stack space separately?

### Sorting and merging

**Before this:** Two pointers and in-place updates; Recursive contracts and the call stack.

Sorting creates order that later algorithms can exploit. Understand selection sort as a repeated minimum selection and merge sort as dividing the input, solving smaller parts and merging two ordered sequences. The merge step has its own invariant: the output prefix contains the smallest consumed elements in order. In interviews, use std::sort when implementing a sorting algorithm is not the task, but explain its cost and any changed ordering.

**Invariant:** During merge, the output is sorted and contains precisely the elements already consumed from both inputs.

**Read:**

- [Merge sort](https://www.programiz.com/dsa/merge-sort) — Understand why the merge is linear and the recursion has logarithmic depth.

**CS101 support:** [Lecture 14, PDF pages 12–20](../public/slides/lec-14-algorithms.handout.pdf#page=12). Supporting prerequisites/examples, not full coverage of the pattern.

**Selected video:**

- [Merge sort algorithm](https://www.youtube.com/watch?v=TzeBrDU-JaY&t=0s) (mycodeschool). Divide, recursive contract and the merge operation. Concept or operation lesson. Attempt assigned LeetCode work before watching its complete solution.

**Core:** [88. Merge Sorted Array](https://leetcode.com/problems/merge-sorted-array/) · [912. Sort an Array](https://leetcode.com/problems/sort-an-array/).

**Reinforcement:** [75. Sort Colors](https://leetcode.com/problems/sort-colors/).

**Self-check:** Why is each merge linear? What information does sorting destroy or make easier to use?

### Binary search and boundaries

**Before this:** Sorting and merging.

Binary search is a proof about a shrinking candidate interval. In an ordered array, comparison with the middle can eliminate an entire side. Use one boundary convention consistently. For a closed interval [lo,hi], the loop runs while lo <= hi and updates past the tested middle. A lower-bound search instead asks for the first position satisfying a predicate; the answer can be at the end.

**Invariant:** If a target answer exists, it remains inside the maintained candidate interval.

**Read:**

- [Binary search](https://www.programiz.com/dsa/binary-search) — Read iterative and recursive boundary conventions separately; do not mix them.

**CS101 support:** [Lecture 14, PDF pages 4–9](../public/slides/lec-14-algorithms.handout.pdf#page=4). Supporting prerequisites/examples, not full coverage of the pattern.

**Selected video:**

- [Binary search introduction](https://www.youtube.com/watch?v=MHf6awe89xw&t=0s) (take U forward). Study the iterative invariant first. The recursive version is optional. Concept or operation lesson. Attempt assigned LeetCode work before watching its complete solution.

**Core:** [704. Binary Search](https://leetcode.com/problems/binary-search/) · [35. Search Insert Position](https://leetcode.com/problems/search-insert-position/).

**Reinforcement:** [69. Sqrt(x) ](https://leetcode.com/problems/sqrtx/).

**Self-check:** What answers are still possible before each iteration? Why does the interval strictly shrink?

### Following and changing linked nodes

**Before this:** Pointers, objects and memory.

A linked list is a chain of nodes reached through links. Unlike an array, finding a position requires traversal. Changing a link changes the structure; moving a local pointer only changes your current view. Use a dummy head when deleting or inserting near the first node would otherwise require a separate case. Before reversing links, preserve access to the unprocessed suffix.

**Invariant:** During reversal, prev is a correctly reversed prefix and current begins the untouched suffix; together they still contain every original node.

**Read:**

- [Linked lists](https://www.programiz.com/dsa/linked-list) — Node representation and traversal.
- [Linked-list operations](https://www.programiz.com/dsa/linked-list-operations) — Insertion and removal; draw both empty and nonempty cases.

**CS101 support:** [Lecture 18, PDF pages 14–20](../public/slides/lec-18-heap.handout.pdf#page=14); [Lecture 18, PDF pages 26–27](../public/slides/lec-18-heap.handout.pdf#page=26). Supporting prerequisites/examples, not full coverage of the pattern.

**Selected video:**

- [What a linked list represents](https://www.youtube.com/watch?v=B31LgI4Y4DQ&t=1180s) (mycodeschool / freeCodeCamp.org), assigned 19:40–36:50. Nodes, head, null and the difference from array storage. Concept or operation lesson. Attempt assigned LeetCode work before watching its complete solution.
- [Implementing and linking nodes](https://www.youtube.com/watch?v=B31LgI4Y4DQ&t=2945s) (mycodeschool / freeCodeCamp.org), assigned 49:05–63:02. Read the node representation and draw pointer assignments before coding. Concept or operation lesson. Attempt assigned LeetCode work before watching its complete solution.
- [Insertion and deletion](https://www.youtube.com/watch?v=B31LgI4Y4DQ&t=3782s) (mycodeschool / freeCodeCamp.org), assigned 63:02–103:32. Study one operation per sitting. Pause to draw head and next changes. Concept or operation lesson. Attempt assigned LeetCode work before watching its complete solution.
- [Reversing links iteratively](https://www.youtube.com/watch?v=B31LgI4Y4DQ&t=6212s) (mycodeschool / freeCodeCamp.org), assigned 103:32–117:21. Attempt the practice problem before watching the complete implementation. Concept or operation lesson. Attempt assigned LeetCode work before watching its complete solution.

**Core:** [876. Middle of the Linked List](https://leetcode.com/problems/middle-of-the-linked-list/) · [203. Remove Linked List Elements](https://leetcode.com/problems/remove-linked-list-elements/) · [206. Reverse Linked List](https://leetcode.com/problems/reverse-linked-list/) · [21. Merge Two Sorted Lists](https://leetcode.com/problems/merge-two-sorted-lists/).

**Reinforcement:** [83. Remove Duplicates From Sorted List](https://leetcode.com/problems/remove-duplicates-from-sorted-list/).

**Self-check:** Can you reverse three nodes on paper without losing one? Why is access to the kth node not O(1)?

### Stacks, queues and simulation

**Before this:** Following and changing linked nodes.

An abstract data type specifies allowed operations and behaviour without requiring one representation. A stack exposes the most recent unmatched item; a queue exposes the earliest waiting item. Choose the one matching the order your algorithm needs. With two stacks, a queue can transfer a batch only when the output stack is empty, spreading transfer work across many operations. A minimum stack must preserve the minimum corresponding to each active stack state.

**Invariant:** The structure contains exactly the unresolved or waiting items in the order required by the problem.

**Read:**

- [Stacks](https://www.programiz.com/dsa/stack) — The abstract interface and its invariant.
- [Queues](https://www.programiz.com/dsa/queue) — FIFO behaviour and representations.

**CS101 support:** [Lecture 18, PDF pages 11–18](../public/slides/lec-18-heap.handout.pdf#page=11). Supporting prerequisites/examples, not full coverage of the pattern.

**Selected video:**

- [Stack as an abstract data type](https://www.youtube.com/watch?v=B31LgI4Y4DQ&t=9789s) (mycodeschool / freeCodeCamp.org), assigned 163:09–181:22. LIFO operations and array representation. Concept or operation lesson. Attempt assigned LeetCode work before watching its complete solution.
- [Queue as an abstract data type](https://www.youtube.com/watch?v=B31LgI4Y4DQ&t=16337s) (mycodeschool / freeCodeCamp.org), assigned 272:17–297:33. FIFO operations and circular-array representation. Concept or operation lesson. Attempt assigned LeetCode work before watching its complete solution.

**Core:** [20. Valid Parentheses](https://leetcode.com/problems/valid-parentheses/) · [682. Baseball Game](https://leetcode.com/problems/baseball-game/) · [232. Implement Queue using Stacks](https://leetcode.com/problems/implement-queue-using-stacks/) · [225. Implement Stack Using Queues](https://leetcode.com/problems/implement-stack-using-queues/) · [155. Min Stack](https://leetcode.com/problems/min-stack/).

**Reinforcement:** Use the core reattempts before adding volume.

**Self-check:** What does each stored item represent? Can you explain why a transfer happens only when necessary?

## Intermediate

### Running optima and Kadane's algorithm

**Before this:** From a problem statement to a correct loop.

For a maximum-sum contiguous segment, separate the best segment ending exactly here from the best anywhere so far. A segment ending at the current value either extends the previous best ending segment or starts afresh. A negative prefix cannot help a future sum. Maximum product needs two ending states because multiplying by a negative value can exchange the largest and smallest products.

**Invariant:** ending is the best value among valid segments ending at the current position; best is the best over all processed positions.

**Read:**

- [Maximum subsegment](https://cp-algorithms.com/others/maximum_average_segment.html) — Read the maximum-sum discussion; prove why a negative prefix can be discarded.

**CS101 support:** [Lecture 14, PDF pages 4–6](../public/slides/lec-14-algorithms.handout.pdf#page=4). Supporting prerequisites/examples, not full coverage of the pattern.

**Selected video:**

- [Maximum subarray and Kadane reasoning](https://www.youtube.com/watch?v=AHZpyENo7k4&t=0s) (take U forward). After your baseline attempt: why can an unhelpful prefix be discarded? Compare the empty/nonempty convention with LeetCode. Worked example, after deriving a baseline. Check the nonempty-segment contract.

**Core:** [53. Maximum Subarray](https://leetcode.com/problems/maximum-subarray/) · [152. Maximum Product Subarray](https://leetcode.com/problems/maximum-product-subarray/).

**Reinforcement:** Use the core reattempts before adding volume.

**Self-check:** Why is discarding a negative sum prefix safe? Why does the same single-state argument fail for products?

### Fixed and variable sliding windows

**Before this:** Two pointers and in-place updates; Frequency counting and lookup.

A window is a contiguous interval whose state can be updated as boundaries move. A fixed window keeps its size constant. A variable window expands to gain candidates and shrinks according to a precisely stated validity condition. Linear time requires forward-only boundaries and an efficient update. Positivity is an assumption, not a minor detail: a sum-based shrinking rule may fail when negative values can later reduce the sum.

**Invariant:** Stored counts or sum describe exactly the current window; after shrinking, the required condition holds.

**Read:**

- [Prefix and subarray foundations](https://www.geeksforgeeks.org/dsa/understanding-prefix-sums/) — Distinguish subarrays from subsequences; use the course explanation for window validity.

**CS101 support:** [Lecture 10, PDF pages 3–9](../public/slides/lec-10-array.handout.pdf#page=3). Supporting prerequisites/examples, not full coverage of the pattern.

**Selected video:**

- [Introduction to sliding windows and two pointers](https://www.youtube.com/watch?v=9kdHxplyl5I&t=0s) (take U forward). Learn the validity condition and when pointer movement is safe. Concept or operation lesson. Attempt assigned LeetCode work before watching its complete solution.

**Core:** [643. Maximum Average Subarray I](https://leetcode.com/problems/maximum-average-subarray-i/) · [3. Longest Substring Without Repeating Characters](https://leetcode.com/problems/longest-substring-without-repeating-characters/) · [209. Minimum Size Subarray Sum](https://leetcode.com/problems/minimum-size-subarray-sum/) · [567. Permutation In String](https://leetcode.com/problems/permutation-in-string/).

**Reinforcement:** [424. Longest Repeating Character Replacement](https://leetcode.com/problems/longest-repeating-character-replacement/).

**Self-check:** Why can the left boundary never need to move backward? Which input assumption makes shrinking safe?

### Prefix sums with a lookup table

**Before this:** Prefix and suffix information; Frequency counting and lookup.

When negative values break a shrinking-window rule, use algebra. If current prefix sum is s, a previous prefix p creates a sum-k segment exactly when p = s-k. Count matching earlier prefixes. A frequency is needed because multiple boundaries can share a prefix value. For equal zeros and ones, convert zero to -1 and find equal prefix sums; the earliest index gives the longest distance.

**Invariant:** Before adding the current boundary, the map contains exactly the earlier prefix states needed for the query.

**Read:**

- [Hashing and prefix sums](https://www.geeksforgeeks.org/dsa/short-notes-hashing-and-prefix-sums/) — Derive the earlier-prefix value you need; record frequencies rather than only membership.

**CS101 support:** [Lecture 23, PDF pages 17–20](../public/slides/lec-23-containers.handout.pdf#page=17). Supporting prerequisites/examples, not full coverage of the pattern.

**Selected video:**

- [Counting subarrays with sum K](https://www.youtube.com/watch?v=xvNwoz-ufXA&t=0s) (take U forward). Worked example: derive currentPrefix-target before viewing the implementation. Worked example, after deriving the prefix equation.

**Core:** [560. Subarray Sum Equals K](https://leetcode.com/problems/subarray-sum-equals-k/) · [525. Contiguous Array](https://leetcode.com/problems/contiguous-array/).

**Reinforcement:** [974. Subarray Sums Divisible by K](https://leetcode.com/problems/subarray-sums-divisible-by-k/).

**Self-check:** Why query before insertion? What value belongs in the map: a count or an index?

### Binary search on structure and answers

**Before this:** Binary search and boundaries.

Binary search can operate on a property rather than an array value. For answer search, define feasible(x), show that feasible answers form one continuous side, then locate the boundary. For rotated arrays, use the fact that at least one half is sorted, and check whether the target belongs to that ordered half. These are different proofs sharing the same shrinking-interval discipline.

**Invariant:** The desired boundary stays within the candidate interval; feasibility has a single direction of change.

**Read:**

- [Binary search on predicates](https://cp-algorithms.com/num_methods/binary_search.html) — Study monotonic predicates and search on the answer. Define feasibility before coding search.

**CS101 support:** [Lecture 14, PDF pages 7–9](../public/slides/lec-14-algorithms.handout.pdf#page=7). Supporting prerequisites/examples, not full coverage of the pattern.

**Selected video:**

- [Binary search introduction](https://www.youtube.com/watch?v=MHf6awe89xw&t=0s) (take U forward). Study the iterative invariant first. The recursive version is optional. Prerequisite refresher. The dedicated predicate-search reading teaches answer search.

**Core:** [33. Search In Rotated Sorted Array](https://leetcode.com/problems/search-in-rotated-sorted-array/) · [153. Find Minimum In Rotated Sorted Array](https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/) · [34. Find First And Last Position of Element In Sorted Array](https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/) · [875. Koko Eating Bananas](https://leetcode.com/problems/koko-eating-bananas/).

**Reinforcement:** [1011. Capacity to Ship Packages](https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/).

**Self-check:** What is the predicate, and where does it change? Can your initial bounds contain every valid answer?

### Fast/slow pointers and pointer gaps

**Before this:** Following and changing linked nodes.

Pointer speed or separation can encode information without storing every visited node. Two speeds reveal cycles through relative movement. A fixed gap finds a node relative to the end. Splitting at the middle, reversing a suffix and reconnecting it combines earlier list operations. Before composing them, verify the individual contracts and consider whether the original list must be restored.

**Invariant:** For a gap method, the pointers stay a fixed number of links apart; for midpoint search, fast has traversed twice as many links as slow.

**Read:**

- [Cycle detection](https://cp-algorithms.com/others/tortoise_and_hare.html) — Understand relative movement and the assumptions behind cycle detection.

**CS101 support:** [Lecture 18, PDF pages 14–18](../public/slides/lec-18-heap.handout.pdf#page=14); [Lecture 18, PDF pages 27–27](../public/slides/lec-18-heap.handout.pdf#page=27). Supporting prerequisites/examples, not full coverage of the pattern.

**Selected video:**

- [Detecting a cycle in a linked list](https://www.youtube.com/watch?v=354J83hX7RI&t=0s) (take U forward). Worked example after your pointer diagram: relative motion and cycle detection. Operation examples, after drawing the pointer states yourself.
- [Recursion over linked nodes](https://www.youtube.com/watch?v=B31LgI4Y4DQ&t=7041s) (mycodeschool / freeCodeCamp.org), assigned 117:21–140:38. Understand the recursive contract; then compare with your independent attempt. Operation examples, after drawing the pointer states yourself.

**Core:** [141. Linked List Cycle](https://leetcode.com/problems/linked-list-cycle/) · [19. Remove Nth Node From End of List](https://leetcode.com/problems/remove-nth-node-from-end-of-list/) · [234. Palindrome Linked List](https://leetcode.com/problems/palindrome-linked-list/) · [143. Reorder List](https://leetcode.com/problems/reorder-list/).

**Reinforcement:** [142. Linked List Cycle II](https://leetcode.com/problems/linked-list-cycle-ii/).

**Self-check:** Which middle does your convention produce? Why do different pointer speeds eventually meet inside a cycle?

### Monotonic stacks and discarded candidates

**Before this:** Stacks, queues and simulation.

A monotonic stack stores unresolved candidates in a useful order. When a new value makes the top candidate permanently irrelevant or answers its query, pop it. Store indices when distance or position matters. The important proof is why a discarded candidate can never help a later answer. Although one iteration may pop many items, each item is pushed and popped at most once.

**Invariant:** The stack contains unresolved indices whose values follow the chosen monotonic order.

**Read:**

- [Stack and queue modifications](https://cp-algorithms.com/data_structures/stack_queue_modification.html) — How extra information changes what a stack or queue can answer.

**CS101 support:** [Lecture 18, PDF pages 11–12](../public/slides/lec-18-heap.handout.pdf#page=11). Supporting prerequisites/examples, not full coverage of the pattern.

**Selected video:**

- [Next greater element with a monotonic stack](https://www.youtube.com/watch?v=Du881K7Jtk8&t=0s) (take U forward). Worked example after a baseline: unresolved candidates and why pops are final. Worked example, after trying the repeated-scan baseline.

**Core:** [739. Daily Temperatures](https://leetcode.com/problems/daily-temperatures/) · [496. Next Greater Element I](https://leetcode.com/problems/next-greater-element-i/) · [901. Online Stock Span](https://leetcode.com/problems/online-stock-span/).

**Reinforcement:** Use the core reattempts before adding volume.

**Self-check:** Why is a popped candidate finished forever? Should equal values stay or be removed for this problem?

### Intervals, sorting and greedy ordering

**Before this:** Sorting and merging.

Intervals describe spans, but their endpoints and objective determine the algorithm. Sorting by start supports merging: maintain one active union and extend it while overlaps continue. Selecting the maximum number of nonoverlapping intervals uses an earliest-finish argument instead. Do not treat merging and selection as the same greedy rule. State whether touching endpoints count as overlap.

**Invariant:** For merging, completed output intervals are disjoint and finalized; the active interval is the union of the current overlapping group.

**Read:**

- [Greedy reasoning](https://www.programiz.com/dsa/greedy-algorithm) — Local choices need a correctness argument; use the lesson exchange argument for interval scheduling.

**CS101 support:** [Lecture 14, PDF pages 11–13](../public/slides/lec-14-algorithms.handout.pdf#page=11). Supporting prerequisites/examples, not full coverage of the pattern.

**Selected video:**

- [Merging overlapping intervals](https://www.youtube.com/watch?v=IexN60k62jo&t=0s) (take U forward). Worked example after tracing nested intervals: sorting key and active union. Worked example, after writing your sorting/overlap rule.

**Core:** [56. Merge Intervals](https://leetcode.com/problems/merge-intervals/) · [57. Insert Interval](https://leetcode.com/problems/insert-interval/) · [435. Non Overlapping Intervals](https://leetcode.com/problems/non-overlapping-intervals/).

**Reinforcement:** [452. Minimum Number of Arrows to Burst Balloons](https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/).

**Self-check:** Why does this objective use start order or finish order? Can you produce a nested-interval counterexample?

### Matrix traversal and boundary management

**Before this:** C++ tools for solving problems; Two pointers and in-place updates.

A matrix adds coordinates and boundaries, not a completely new way of thinking. Keep row and column roles explicit. Spiral traversal maintains an unvisited rectangle and consumes its edges without revisiting cells. In-place transformations require careful ordering because writes can destroy information still needed later. Separate a transformation into smaller operations when that gives a clearer proof.

**Invariant:** The maintained boundaries enclose exactly the unvisited rectangle, or stored markers preserve all original zero information needed for later writes.

**Read:**

- [Multidimensional arrays](https://www.learncpp.com/cpp-tutorial/multidimensional-c-style-arrays/) — Rows, columns, bounds and representation. The course notes explain boundary and marker patterns.

**CS101 support:** [Lecture 10, PDF pages 14–15](../public/slides/lec-10-array.handout.pdf#page=14). Supporting prerequisites/examples, not full coverage of the pattern.

**Selected video:**

- [Spiral matrix traversal](https://www.youtube.com/watch?v=3Zv-s9UUrFM&t=0s) (take U forward). Worked example after your boundary trace. Pause before implementation. Worked example, after tracing your own boundaries.

**Core:** [54. Spiral Matrix](https://leetcode.com/problems/spiral-matrix/) · [48. Rotate Image](https://leetcode.com/problems/rotate-image/) · [73. Set Matrix Zeroes](https://leetcode.com/problems/set-matrix-zeroes/).

**Reinforcement:** Use the core reattempts before adding volume.

**Self-check:** What region is still unvisited? Which writes could destroy information you have not used?

### Tree recursion and subtree information

**Before this:** Recursive contracts and the call stack; Pointers, objects and memory.

A binary-tree node gives at most two smaller trees. Design a function returning the information a parent needs: height, validity, a sum or another summary. The global answer may differ from the returned summary; diameter combines two child heights but returns only one height upward. Traversal order follows the dependency: combine after children when their answers are required.

**Invariant:** Each call correctly summarizes its entire subtree, including the empty-subtree convention.

**Read:**

- [Tree traversals](https://www.programiz.com/dsa/tree-traversal) — Preorder, inorder and postorder; decide what a call returns.

**CS101 support:** [Lecture 9, PDF pages 14–16](../public/slides/lec-09-recursion.handout.pdf#page=14). Supporting prerequisites/examples, not full coverage of the pattern.

**Selected video:**

- [Tree vocabulary and binary trees](https://www.youtube.com/watch?v=B31LgI4Y4DQ&t=18648s) (mycodeschool / freeCodeCamp.org), assigned 310:48–342:51. Nodes, edges, root, leaves and binary structure. Concept or operation lesson. Attempt assigned LeetCode work before watching its complete solution.
- [Height and subtree returns](https://www.youtube.com/watch?v=B31LgI4Y4DQ&t=23981s) (mycodeschool / freeCodeCamp.org), assigned 399:41–406:50. Define the result returned by one recursive call. Concept or operation lesson. Attempt assigned LeetCode work before watching its complete solution.
- [Depth-first and breadth-first traversal](https://www.youtube.com/watch?v=B31LgI4Y4DQ&t=24410s) (mycodeschool / freeCodeCamp.org), assigned 406:50–444:33. Choose a traversal and make visited order explicit. Concept or operation lesson. Attempt assigned LeetCode work before watching its complete solution.

**Core:** [104. Maximum Depth of Binary Tree](https://leetcode.com/problems/maximum-depth-of-binary-tree/) · [226. Invert Binary Tree](https://leetcode.com/problems/invert-binary-tree/) · [543. Diameter of Binary Tree](https://leetcode.com/problems/diameter-of-binary-tree/).

**Reinforcement:** [110. Balanced Binary Tree](https://leetcode.com/problems/balanced-binary-tree/) · [112. Path Sum](https://leetcode.com/problems/path-sum/) · [113. Path Sum II](https://leetcode.com/problems/path-sum-ii/).

**Self-check:** What does the parent need returned? Is the answer rooted here or anywhere in the subtree?

### Tree frontiers and level-order traversal

**Before this:** Tree recursion and subtree information; Stacks, queues and simulation.

Breadth-first traversal processes a frontier before the next frontier. A queue stores discovered nodes waiting to be processed. For level-based output, capture the current queue size before adding children; that size is the number of nodes at this level. The right-side view is one value per level under a chosen left/right enqueue order, not simply a chain of right child pointers.

**Invariant:** At the beginning of a level iteration, the queue contains exactly that level in the chosen processing order.

**Read:**

- [Breadth-first search](https://cp-algorithms.com/graph/breadth-first-search.html) — A queue represents the frontier; separate one level from the next.

**CS101 support:** [Lecture 18, PDF pages 11–12](../public/slides/lec-18-heap.handout.pdf#page=11). Supporting prerequisites/examples, not full coverage of the pattern.

**Selected video:**

- [Depth-first and breadth-first traversal](https://www.youtube.com/watch?v=B31LgI4Y4DQ&t=24410s) (mycodeschool / freeCodeCamp.org), assigned 406:50–444:33. Choose a traversal and make visited order explicit. Concept or operation lesson. Attempt assigned LeetCode work before watching its complete solution.
- [Queue as an abstract data type](https://www.youtube.com/watch?v=B31LgI4Y4DQ&t=16337s) (mycodeschool / freeCodeCamp.org), assigned 272:17–297:33. FIFO operations and circular-array representation. Concept or operation lesson. Attempt assigned LeetCode work before watching its complete solution.

**Core:** [102. Binary Tree Level Order Traversal](https://leetcode.com/problems/binary-tree-level-order-traversal/) · [199. Binary Tree Right Side View](https://leetcode.com/problems/binary-tree-right-side-view/).

**Reinforcement:** [637. Average of Levels in Binary Tree](https://leetcode.com/problems/average-of-levels-in-binary-tree/).

**Self-check:** Why capture the queue size before the loop? When is BFS memory larger than DFS memory?

### BST constraints and tree reconstruction

**Before this:** Tree recursion and subtree information; Frequency counting and lookup.

A BST constraint applies to the entire subtree, not only immediate children. Pass valid lower and upper bounds down the tree, with the duplicate policy defined. Inorder traversal of a strict BST is increasing. Reconstructing a general tree from preorder and inorder is a different task: preorder chooses the root, and its inorder position separates left and right subtrees. Unique values make that split unambiguous.

**Invariant:** Bounds constrain every descendant; reconstruction ranges identify exactly the nodes belonging to the current subtree.

**Read:**

- [Binary search trees](https://www.programiz.com/dsa/binary-search-tree) — Ordered subtree constraints; then use the course notes for reconstruction and ancestor search.

**CS101 support:** [Lecture 9, PDF pages 14–16](../public/slides/lec-09-recursion.handout.pdf#page=14). Supporting prerequisites/examples, not full coverage of the pattern.

**Selected video:**

- [Binary search tree properties](https://www.youtube.com/watch?v=B31LgI4Y4DQ&t=20571s) (mycodeschool / freeCodeCamp.org), assigned 342:51–362:17. Ordered subtrees and their consequences for search. Concept or operation lesson. Attempt assigned LeetCode work before watching its complete solution.
- [Tree reconstruction from traversals](https://www.youtube.com/watch?v=aZNaLrVebKQ&t=0s) (take U forward). After drawing your own traversal example: root choice, inorder split and subtree sizes. Concept or operation lesson. Attempt assigned LeetCode work before watching its complete solution.

**Core:** [98. Validate Binary Search Tree](https://leetcode.com/problems/validate-binary-search-tree/) · [230. Kth Smallest Element In a Bst](https://leetcode.com/problems/kth-smallest-element-in-a-bst/) · [236. Lowest Common Ancestor of a Binary Tree](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/) · [105. Construct Binary Tree From Preorder And Inorder Traversal](https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/).

**Reinforcement:** Use the core reattempts before adding volume.

**Self-check:** Which ancestor constraint reaches this node? Why are traversal values assumed unique for this reconstruction?

### Priority queues and top-K selection

**Before this:** Sorting and merging.

A binary heap is a complete tree with a local parent-child order. It is not a fully sorted array or a BST. Array indices encode the tree shape; sift-up and sift-down restore order after updates. A priority queue exposes an extremum efficiently. For top-K work, retain only candidates that can still belong in the answer, often using a heap of size K with the least desirable retained candidate at its root.

**Invariant:** The heap satisfies parent-child order and contains exactly the candidates the algorithm intends to retain.

**Read:**

- [Heaps](https://www.programiz.com/dsa/heap-data-structure) — Heap order is weaker than sorted order. Study push/pop and why the root is useful.

**CS101:** no matching handout assigned; use the dedicated sources.

**Selected video:**

- [Heap, heapify and priority queues](https://www.youtube.com/watch?v=HqPJF2L5h9U&t=0s) (Abdul Bari). Focus on representation, insertion and deletion. Heap sort can wait; split this longer lecture. Concept or operation lesson. Attempt assigned LeetCode work before watching its complete solution.

**Core:** [215. Kth Largest Element In An Array](https://leetcode.com/problems/kth-largest-element-in-an-array/) · [347. Top K Frequent Elements](https://leetcode.com/problems/top-k-frequent-elements/) · [703. Kth Largest Element In a Stream](https://leetcode.com/problems/kth-largest-element-in-a-stream/) · [973. K Closest Points to Origin](https://leetcode.com/problems/k-closest-points-to-origin/).

**Reinforcement:** [23. Merge K Sorted Lists](https://leetcode.com/problems/merge-k-sorted-lists/).

**Self-check:** What does the root mean in your algorithm? Why is the removed candidate safe to discard?

### Choices, restoration and pruning

**Before this:** Recursive contracts and the call stack.

Backtracking explores a tree of choices while maintaining one partial candidate. A recursive call tries a choice, explores its consequences and restores state before trying a sibling. The undo is part of correctness. Subsets, permutations and grid word search have different choice/visited rules; choose a state definition for each. Pruning removes a branch only when it cannot lead to a valid answer.

**Invariant:** At call entry, path and visited state describe exactly the current partial candidate; after return, the caller state is restored.

**Read:**

- [Backtracking](https://www.programiz.com/dsa/backtracking-algorithm) — Choose, explore and restore; identify what is local to a path.

**CS101 support:** [Lecture 12, PDF pages 9–10](../public/slides/lec-12-discussion-3.handout.pdf#page=9). Supporting prerequisites/examples, not full coverage of the pattern.

**Selected video:**

- [Recursion patterns for subsequences](https://www.youtube.com/watch?v=eQCS_v3bw0Q&t=0s) (take U forward). Take/not-take choice tree; distinguish enumeration, existence and counting. Split the lesson if needed. Concept or operation lesson. Attempt assigned LeetCode work before watching its complete solution.

**Core:** [78. Subsets](https://leetcode.com/problems/subsets/) · [46. Permutations](https://leetcode.com/problems/permutations/) · [39. Combination Sum](https://leetcode.com/problems/combination-sum/) · [79. Word Search](https://leetcode.com/problems/word-search/).

**Reinforcement:** [90. Subsets II](https://leetcode.com/problems/subsets-ii/) · [40. Combination Sum II](https://leetcode.com/problems/combination-sum-ii/).

**Self-check:** Which mutation must be undone before the next sibling? Is your pruning condition logically safe?

### Graph representation, DFS and BFS

**Before this:** Tree recursion and subtree information; Tree frontiers and level-order traversal; Frequency counting and lookup.

Graphs allow cycles and shared neighbours, so tree traversal needs an explicit visited policy. Use an adjacency list for sparse relationships or grid neighbours when the input is implicit. DFS explores a branch; BFS explores distances in an unweighted graph. Mark a node discovered before recursively exploring it or enqueuing it. Cloning requires a map from original identity to clone identity, created before following edges so cycles terminate.

**Invariant:** Each discovered node is scheduled once; its visited mark or clone mapping exists before its outgoing edges are explored.

**Read:**

- [DFS](https://cp-algorithms.com/graph/depth-first-search.html) — Visited-state traversal.
- [BFS](https://cp-algorithms.com/graph/breadth-first-search.html) — Layered exploration and unweighted distance.

**CS101:** no matching handout assigned; use the dedicated sources.

**Selected video:**

- [Graph vocabulary and properties](https://www.youtube.com/watch?v=B31LgI4Y4DQ&t=29843s) (mycodeschool / freeCodeCamp.org), assigned 497:23–529:19. Directed/undirected edges, weights and graph models. Concept or operation lesson. Attempt assigned LeetCode work before watching its complete solution.
- [Graph representations](https://www.youtube.com/watch?v=B31LgI4Y4DQ&t=31759s) (mycodeschool / freeCodeCamp.org), assigned 529:19–586:11. Edge lists, adjacency matrices and adjacency lists. Split across sessions if needed. Concept or operation lesson. Attempt assigned LeetCode work before watching its complete solution.

**Core:** [733. Flood Fill](https://leetcode.com/problems/flood-fill/) · [200. Number of Islands](https://leetcode.com/problems/number-of-islands/) · [994. Rotting Oranges](https://leetcode.com/problems/rotting-oranges/) · [133. Clone Graph](https://leetcode.com/problems/clone-graph/).

**Reinforcement:** [695. Max Area of Island](https://leetcode.com/problems/max-area-of-island/).

**Self-check:** Why is visited needed here but often unnecessary in a rooted tree? What does one BFS layer represent in the spread problem?

## Advanced

### Dependencies, directed cycles and ordering

**Before this:** Graph representation, DFS and BFS.

A topological order places every prerequisite before the item depending on it. Such an order exists exactly for directed acyclic graphs. Kahn’s algorithm repeatedly takes nodes with no remaining prerequisites. A different DFS method tracks active versus completed states; an edge to an active node indicates a cycle. Ordinary visited alone does not distinguish an active recursion chain from a completed branch.

**Invariant:** Indegree counts prerequisites still inside the unprocessed graph; every node in the ready queue has indegree zero.

**Read:**

- [Topological sorting](https://cp-algorithms.com/graph/topological-sort.html) — Why ordering requires a DAG; distinguish recursion-stack state from fully processed state.

**CS101:** no matching handout assigned; use the dedicated sources.

**Selected video:**

- [Topological ordering](https://www.youtube.com/watch?v=5lZ0iJMrUMk&t=0s) (take U forward). Directed acyclic dependencies and the ordering condition; pair with the Kahn reading. Concept or operation lesson. Attempt assigned LeetCode work before watching its complete solution.

**Core:** [207. Course Schedule](https://leetcode.com/problems/course-schedule/) · [210. Course Schedule II](https://leetcode.com/problems/course-schedule-ii/).

**Reinforcement:** [802. Find Eventual Safe States](https://leetcode.com/problems/find-eventual-safe-states/).

**Self-check:** Why does indegree zero mean safe to schedule? What remains if the ready queue empties too early?

### Disjoint sets and connectivity

**Before this:** Graph representation, DFS and BFS.

A disjoint-set union structure maintains a partition into connected components. find identifies a representative; union joins two different components. Path compression shortens future find paths, while union by size/rank prevents tall trees. Parent links represent the data structure’s forest, not necessarily original graph edges. DSU answers connectivity efficiently but does not by itself provide an actual path.

**Invariant:** Every element has one representative, and two elements share a representative exactly when the processed unions connect them.

**Read:**

- [Disjoint set union](https://cp-algorithms.com/data_structures/disjoint_set_union.html) — Start with find/union; then path compression and rank/size. Skip advanced applications on the first pass.

**CS101:** no matching handout assigned; use the dedicated sources.

**Selected video:**

- [Disjoint sets and union heuristics](https://www.youtube.com/watch?v=aBxjDBC4M1U&t=0s) (take U forward). Representatives, union by rank/size and path compression. Split into two sittings. Concept or operation lesson. Attempt assigned LeetCode work before watching its complete solution.

**Core:** [684. Redundant Connection](https://leetcode.com/problems/redundant-connection/) · [547. Number of Provinces](https://leetcode.com/problems/number-of-provinces/).

**Reinforcement:** [721. Accounts Merge](https://leetcode.com/problems/accounts-merge/).

**Self-check:** What does parent[x] mean here? Why is a failed union informative for an undirected edge?

### Weighted paths and minimum spanning trees

**Before this:** Graph representation, DFS and BFS; Priority queues and top-K selection; Disjoint sets and connectivity.

Choose an algorithm from the objective and weight assumptions. Dijkstra computes shortest distances from a source with nonnegative weights, repeatedly finalizing the smallest unsettled distance and relaxing outgoing edges. A minimum spanning tree instead connects all vertices with minimum total edge weight; Kruskal sorts edges and uses DSU to avoid cycles. A minimum spanning tree does not generally preserve shortest paths.

**Invariant:** Dijkstra: a non-stale minimum-distance extraction is final under nonnegative weights. Kruskal: selected edges form a cycle-free forest extendable to an MST.

**Read:**

- [Dijkstra](https://cp-algorithms.com/graph/dijkstra.html) — Nonnegative edge assumption and relaxation.
- [Kruskal with DSU](https://cp-algorithms.com/graph/mst_kruskal_with_dsu.html) — Connect components without cycles; contrast an MST with a shortest-path tree.

**CS101:** no matching handout assigned; use the dedicated sources.

**Selected video:**

- [Dijkstra shortest paths](https://www.youtube.com/watch?v=V6H1qAeB-l4&t=0s) (take U forward). Nonnegative-weight relaxation, minimum frontier and stale entries. Concept or operation lesson. Attempt assigned LeetCode work before watching its complete solution.

**Core:** [743. Network Delay Time](https://leetcode.com/problems/network-delay-time/) · [1584. Min Cost to Connect All Points](https://leetcode.com/problems/min-cost-to-connect-all-points/).

**Reinforcement:** [787. Cheapest Flights Within K Stops](https://leetcode.com/problems/cheapest-flights-within-k-stops/).

**Self-check:** Why are nonnegative weights essential for this finalization argument? How would you show an MST path need not be shortest?

### Greedy choices and reachability

**Before this:** Intervals, sorting and greedy ordering.

A greedy method commits to a local decision and needs a proof that some optimal solution can include that decision. Common proofs exchange the first differing choice or show the greedy frontier is at least as far as any alternative. For reachability, maintain the farthest reachable position from processed reachable indices. Minimum jumps requires counting frontier expansions rather than simply counting each update to that farthest position.

**Invariant:** The maintained frontier summarizes everything reachable with the processed choices or the current number of steps.

**Read:**

- [Greedy algorithms](https://www.programiz.com/dsa/greedy-algorithm) — Specify what is preserved by a choice rather than using a visual guess.

**CS101:** no matching handout assigned; use the dedicated sources.

**Video:** reading-led unit; none required.

**Core:** [55. Jump Game](https://leetcode.com/problems/jump-game/) · [45. Jump Game II](https://leetcode.com/problems/jump-game-ii/) · [763. Partition Labels](https://leetcode.com/problems/partition-labels/).

**Reinforcement:** [134. Gas Station](https://leetcode.com/problems/gas-station/).

**Self-check:** What alternative choice is dominated by yours? Can you state the objective precisely enough to disprove a bad greedy rule?

### Dynamic programming on a sequence

**Before this:** Recursive contracts and the call stack; Running optima and Kadane's algorithm.

Dynamic programming stores answers to overlapping subproblems with a precise state meaning. Start from a recursive decision, observe repeated states, memoize, then choose a dependency-respecting table order. For nonadjacent selection, the best prefix answer compares skipping the current item with taking it after the prefix two positions earlier. Space compression comes last, after dependencies are explicit. Circular adjacency changes the valid first/last combinations.

**Invariant:** Every computed state equals the answer for its stated subproblem, and all dependencies are available before it is evaluated.

**Read:**

- [Introduction to DP](https://cp-algorithms.com/dynamic_programming/intro-to-dp.html) — State, transition, base case, evaluation order and repeated subproblems.

**CS101 support:** [Lecture 9, PDF pages 6–7](../public/slides/lec-09-recursion.handout.pdf#page=6); [Lecture 12, PDF pages 7–8](../public/slides/lec-12-discussion-3.handout.pdf#page=7). Supporting prerequisites/examples, not full coverage of the pattern.

**Selected video:**

- [Introduction to dynamic programming](https://www.youtube.com/watch?v=tyB0ztf0DNY&t=0s) (take U forward). Memoisation, tabulation and space reduction using a small recurrence. Concept foundation. Apply state/transition reasoning to the assigned sequence problems.

**Core:** [70. Climbing Stairs](https://leetcode.com/problems/climbing-stairs/) · [198. House Robber](https://leetcode.com/problems/house-robber/) · [213. House Robber II](https://leetcode.com/problems/house-robber-ii/) · [746. Min Cost Climbing Stairs](https://leetcode.com/problems/min-cost-climbing-stairs/).

**Reinforcement:** [91. Decode Ways](https://leetcode.com/problems/decode-ways/).

**Self-check:** What does one state mean, including its boundary? Which old states are needed for the next update?

### Dynamic programming on grids

**Before this:** Dynamic programming on a sequence; Matrix traversal and boundary management.

A grid DP state refers to a coordinate and a specific route constraint. When only right/down moves are allowed, every path to a cell arrives from above or left. Counting adds predecessor counts; minimum-cost paths take the smaller predecessor cost plus the cell cost. Obstacles make certain states unreachable. These recurrences rely on an acyclic dependency order; arbitrary four-direction movement with cycles is a different problem.

**Invariant:** When evaluating a cell, the predecessor states already contain correct counts/costs under the stated movement rules.

**Read:**

- [Dynamic programming](https://www.programiz.com/dsa/dynamic-programming) — Reuse the state/transition framework; the lesson derives grid dependencies explicitly.

**CS101:** no matching handout assigned; use the dedicated sources.

**Selected video:**

- [Grid path DP](https://www.youtube.com/watch?v=sdE0A2Oxofw&t=0s) (take U forward). Worked example after writing the recurrence; compare recursion, memoization and tabulation. Worked example after your state definition; split recurrence, tabulation and compression.

**Core:** [62. Unique Paths](https://leetcode.com/problems/unique-paths/) · [63. Unique Paths II](https://leetcode.com/problems/unique-paths-ii/) · [64. Minimum Path Sum](https://leetcode.com/problems/minimum-path-sum/).

**Reinforcement:** Use the core reattempts before adding volume.

**Self-check:** Why do predecessor path counts add without double-counting? What does dp[c] mean before and after an in-place row update?

### Knapsack, minimum cost and counting

**Before this:** Dynamic programming on a sequence.

Knapsack-style DP combines an item decision with a remaining capacity or sum. The state and iteration order encode whether an item is usable once or repeatedly, and whether order matters. For a 0/1 item, iterate capacity downward when compressing to one dimension so the current item cannot reuse its just-updated state. Counting coin combinations instead processes coin types outside and amounts upward. Minimum coins has a different aggregation and unreachable-state convention.

**Invariant:** The table refers to exactly the item types processed and capacities/sums allowed by the problem contract.

**Read:**

- [Knapsack](https://cp-algorithms.com/dynamic_programming/knapsack.html) — Study 0/1 and complete knapsack separately. Explain iteration direction and what is being counted.

**CS101:** no matching handout assigned; use the dedicated sources.

**Selected video:**

- [Subset sum decisions](https://www.youtube.com/watch?v=fWX9xDmIzRI&t=0s) (take U forward). Worked example after stating the item/sum state. Explain one-use versus reuse. Worked example after your state definition; the reading covers the wider knapsack family.

**Core:** [416. Partition Equal Subset Sum](https://leetcode.com/problems/partition-equal-subset-sum/) · [322. Coin Change](https://leetcode.com/problems/coin-change/) · [518. Coin Change II](https://leetcode.com/problems/coin-change-ii/).

**Reinforcement:** [494. Target Sum](https://leetcode.com/problems/target-sum/).

**Self-check:** Why this loop order? What does dp[0] mean for a counting problem versus a minimum problem?

### Subsequence, string and segmentation DP

**Before this:** Dynamic programming on a sequence; Frequency counting and lookup.

Sequence DP asks about relationships between prefixes or about the best sequence ending at a position. Longest increasing subsequence is not a contiguous-segment problem: elements can be skipped. Longest common subsequence uses two prefix lengths and compares matching final characters against skipping from either prefix. Word segmentation uses a boolean boundary state and valid preceding word intervals. Do the quadratic or two-dimensional DP before optional faster or compressed variants.

**Invariant:** Each state refers to defined prefix boundaries or a sequence ending at one position; skipped elements are represented by the transition.

**Read:**

- [Longest increasing subsequence](https://cp-algorithms.com/sequences/longest_increasing_subsequence.html) — Begin with quadratic DP. The faster tails method is a deliberate later return.
- [Longest common subsequence](https://www.programiz.com/dsa/longest-common-subsequence) — Interpret a two-prefix state before reading the implementation.

**CS101:** no matching handout assigned; use the dedicated sources.

**Selected video:**

- [Longest common subsequence](https://www.youtube.com/watch?v=NPZn9jBrX8U&t=0s) (take U forward). Worked example after your two-prefix recurrence. Tabulation and compression can be separate sessions. Worked example after your state definition; LIS and segmentation also require their readings.

**Core:** [300. Longest Increasing Subsequence](https://leetcode.com/problems/longest-increasing-subsequence/) · [1143. Longest Common Subsequence](https://leetcode.com/problems/longest-common-subsequence/) · [139. Word Break](https://leetcode.com/problems/word-break/).

**Reinforcement:** [72. Edit Distance](https://leetcode.com/problems/edit-distance/).

**Self-check:** What exactly may be skipped? What extra information is needed to return a sequence rather than only its length?

### Tries, prefixes and branching search

**Before this:** Pointers, objects and memory; Frequency counting and lookup; Choices, restoration and pruning.

A trie represents shared prefixes as paths of characters. The root represents the empty prefix; a terminal marker distinguishes a complete word from a mere prefix. Searching a wildcard requires branching over available children and restoring the position contract recursively. Ownership matters because inserting nodes creates a hierarchy that must be cleaned up in a long-running local application. Fixed arrays trade space for direct alphabet indexing.

**Invariant:** After consuming k characters, the current node represents exactly that k-character prefix; terminal state records complete inserted words.

**Read:**

- [Tries](https://www.geeksforgeeks.org/dsa/trie-insert-and-search/) — Edges represent characters; terminal markers distinguish words from prefixes.

**CS101:** no matching handout assigned; use the dedicated sources.

**Selected video:**

- [Trie insertion, search and prefixes](https://www.youtube.com/watch?v=dBGUmUQhjaM&t=0s) (take U forward). Node representation and terminal markers; attempt the API before copying implementation. Concept or operation lesson. Attempt assigned LeetCode work before watching its complete solution.

**Core:** [208. Implement Trie Prefix Tree](https://leetcode.com/problems/implement-trie-prefix-tree/) · [211. Design Add And Search Words Data Structure](https://leetcode.com/problems/design-add-and-search-words-data-structure/).

**Reinforcement:** [212. Word Search II](https://leetcode.com/problems/word-search-ii/).

**Self-check:** Why is a terminal marker separate from children? How does wildcard branching change the complexity?

### Bit representation, masks and XOR

**Before this:** From a problem statement to a correct loop.

Bits encode independent binary choices or a compact set of flags. Understand AND, OR, XOR, complement and shifts on small fixed-width examples before using tricks. XOR cancels equal pairs because x^x=0 and x^0=x; this works only when the input multiplicity assumptions justify cancellation. Removing the least significant set bit with x & (x-1) gives a useful counting recurrence. Use unsigned types when manipulating raw bit patterns in C++.

**Invariant:** Each bit position has a defined meaning; any cancellation or shift is valid under the type width and input assumptions.

**Read:**

- [Bit manipulation](https://cp-algorithms.com/algebra/bit-manipulation.html) — AND, OR, XOR, shifts and masks; distinguish bit operations from arithmetic.

**CS101 support:** [Lecture 6, PDF pages 19–23](../public/slides/lec-06-streams-char.handout.pdf#page=19). Supporting prerequisites/examples, not full coverage of the pattern.

**Selected video:**

- [Bit prerequisites and representation](https://www.youtube.com/watch?v=5iyuU4hQFrw&t=0s) (take U forward). Bit operations and number representation; the written source also covers C++ type cautions. Concept or operation lesson. Attempt assigned LeetCode work before watching its complete solution.

**Core:** [136. Single Number](https://leetcode.com/problems/single-number/) · [191. Number of 1 Bits](https://leetcode.com/problems/number-of-1-bits/) · [338. Counting Bits](https://leetcode.com/problems/counting-bits/) · [268. Missing Number](https://leetcode.com/problems/missing-number/).

**Reinforcement:** [190. Reverse Bits](https://leetcode.com/problems/reverse-bits/).

**Self-check:** Which assumption makes this XOR argument valid? What happens on zero and the highest supported bit?

### Combining a map and a linked structure

**Before this:** Fast/slow pointers and pointer gaps; Frequency counting and lookup.

Some requirements need two structures working together. An LRU cache needs direct key lookup and an editable recency order. A hash map finds the list node; a doubly linked list moves or removes that node without scanning. Keep a single source of truth for stored values and make map/list consistency part of the invariant. Capacity-zero and updating an existing key are useful contract tests.

**Invariant:** Every cached key appears once in the list and map; each map entry points to its matching live list node; list order reflects recency.

**Read:**

- [List operations](https://www.programiz.com/dsa/linked-list-operations) — Review pointer rewiring before combining a doubly linked list and a map.

**CS101 support:** [Lecture 21, PDF pages 3–18](../public/slides/lec-21-class.handout.pdf#page=3). Supporting prerequisites/examples, not full coverage of the pattern.

**Selected video:**

- [LRU cache design](https://www.youtube.com/watch?v=xDEuM5qa0zg&t=0s) (take U forward). Worked example after your API/invariant design: hash lookup plus linked recency order. Concept or operation lesson. Attempt assigned LeetCode work before watching its complete solution.

**Core:** [146. LRU Cache](https://leetcode.com/problems/lru-cache/).

**Reinforcement:** [295. Find Median From Data Stream](https://leetcode.com/problems/find-median-from-data-stream/).

**Self-check:** Can every operation preserve map/list consistency? Which changes when an existing key is updated?

### Further patterns and range-query structures

Optional branch. **Before this:** Monotonic stacks and discarded candidates; Fixed and variable sliding windows; Subsequence, string and segmentation DP; Weighted paths and minimum spanning trees.

These are branches after the core course, selected by the roles you target and the gaps you observe. Advanced windows combine frequency requirements with careful validity. Range-query structures trade update and query costs: prefix sums suit static data, a Fenwick tree supports prefix sums with point updates, and a segment tree supports composable interval summaries. String prefix functions reuse matching-prefix information; sieves and exponentiation address different numeric patterns. Study one branch at a time rather than collecting templates.

**Invariant:** Each structure has an explicit aggregate and update contract; the chosen operation must compose correctly over disjoint intervals.

**Read:**

- [Fenwick tree](https://cp-algorithms.com/data_structures/fenwick.html) — Prefix queries with updates.
- [Segment tree](https://cp-algorithms.com/data_structures/segment_tree.html) — Ranges, merge operations and point updates.
- [Prefix function / KMP](https://cp-algorithms.com/string/prefix-function.html) — Reuse matched-prefix information rather than restarting comparisons.

**CS101:** no matching handout assigned; use the dedicated sources.

**Video:** reading-led unit; none required.

**Core:** Local two-node pointer/lifetime lab, then linked-list practice later.

**Reinforcement:** [76. Minimum Window Substring](https://leetcode.com/problems/minimum-window-substring/) · [239. Sliding Window Maximum](https://leetcode.com/problems/sliding-window-maximum/) · [42. Trapping Rain Water](https://leetcode.com/problems/trapping-rain-water/) · [84. Largest Rectangle In Histogram](https://leetcode.com/problems/largest-rectangle-in-histogram/) · [307. Range Sum Query - Mutable](https://leetcode.com/problems/range-sum-query-mutable/) · [50. Pow(x, n)](https://leetcode.com/problems/powx-n/) · [204. Count Primes](https://leetcode.com/problems/count-primes/) · [28. Find The Index of The First Occurrence in a String](https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/).

**Self-check:** Which operation makes a simpler structure inadequate? Can you describe the aggregate without code?

