"""Canonical title/slug metadata absent from the upstream metadata index."""
ROWS = '''
113|Path Sum II|path-sum-ii
142|Linked List Cycle II|linked-list-cycle-ii
204|Count Primes|count-primes
232|Implement Queue using Stacks|implement-queue-using-stacks
236|Lowest Common Ancestor of a Binary Tree|lowest-common-ancestor-of-a-binary-tree
307|Range Sum Query - Mutable|range-sum-query-mutable
349|Intersection of Two Arrays|intersection-of-two-arrays
383|Ransom Note|ransom-note
387|First Unique Character in a String|first-unique-character-in-a-string
452|Minimum Number of Arrows to Burst Balloons|minimum-number-of-arrows-to-burst-balloons
485|Max Consecutive Ones|max-consecutive-ones
509|Fibonacci Number|fibonacci-number
525|Contiguous Array|contiguous-array
547|Number of Provinces|number-of-provinces
637|Average of Levels in Binary Tree|average-of-levels-in-binary-tree
643|Maximum Average Subarray I|maximum-average-subarray-i
733|Flood Fill|flood-fill
974|Subarray Sums Divisible by K|subarray-sums-divisible-by-k
1480|Running Sum of 1d Array|running-sum-of-1d-array
1732|Find the Highest Altitude|find-the-highest-altitude
'''
EXTRA = {int(i): {'id':int(i), 'title':t, 'url':f'https://leetcode.com/problems/{s}/'}
         for i,t,s in (line.split('|') for line in ROWS.strip().splitlines())}
