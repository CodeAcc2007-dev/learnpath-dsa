"""Build the reviewed course manifest. Uses source metadata, never problem statements."""
from pathlib import Path
import argparse, hashlib, json, shutil

ROOT = Path(__file__).resolve().parents[1]

# id | title | level | prerequisites | essential LeetCode IDs | reinforcement/stretch IDs
MODULES = '''
cpp|C++ tools for solving problems|Beginner||1929,344|1480
reasoning|From a problem statement to a correct loop|Beginner|cpp|121|485,1299
pointers|Pointers, objects and memory|Beginner|cpp||
hashing|Frequency counting and lookup|Beginner|reasoning|217,242,1,383|349,387,205
two-pointers|Two pointers and in-place updates|Beginner|reasoning|125,283,26,392|977
prefix|Prefix and suffix information|Beginner|reasoning|1480,303,724,238|1732
recursion|Recursive contracts and the call stack|Beginner|cpp|509,344|
sorting|Sorting and merging|Beginner|two-pointers,recursion|88,912|75
binary|Binary search and boundaries|Beginner|sorting|704,35|69
lists|Following and changing linked nodes|Beginner|pointers|876,203,206,21|83
stack-queue|Stacks, queues and simulation|Beginner|lists|20,682,232,225,155|
kadane|Running optima and Kadane's algorithm|Intermediate|reasoning|53,152|
windows|Fixed and variable sliding windows|Intermediate|two-pointers,hashing|643,3,209,567|424
prefix-hash|Prefix sums with a lookup table|Intermediate|prefix,hashing|560,525|974
binary-variants|Binary search on structure and answers|Intermediate|binary|33,153,34,875|1011
fast-slow|Fast/slow pointers and pointer gaps|Intermediate|lists|141,19,234,143|142
monotonic|Monotonic stacks and discarded candidates|Intermediate|stack-queue|739,496,901|
intervals|Intervals, sorting and greedy ordering|Intermediate|sorting|56,57,435|452
matrices|Matrix traversal and boundary management|Intermediate|cpp,two-pointers|54,48,73|
tree-dfs|Tree recursion and subtree information|Intermediate|recursion,pointers|104,226,543|110,112,113
tree-bfs|Tree frontiers and level-order traversal|Intermediate|tree-dfs,stack-queue|102,199|637
bst-build|BST constraints and tree reconstruction|Intermediate|tree-dfs,hashing|98,230,236,105|
heaps|Priority queues and top-K selection|Intermediate|sorting|215,347,703,973|23
backtracking|Choices, restoration and pruning|Intermediate|recursion|78,46,39,79|90,40
graphs|Graph representation, DFS and BFS|Intermediate|tree-dfs,tree-bfs,hashing|733,200,994,133|695
topological|Dependencies, directed cycles and ordering|Advanced|graphs|207,210|802
dsu|Disjoint sets and connectivity|Advanced|graphs|684,547|721
weighted|Weighted paths and minimum spanning trees|Advanced|graphs,heaps,dsu|743,1584|787
greedy|Greedy choices and reachability|Advanced|intervals|55,45,763|134
dp-linear|Dynamic programming on a sequence|Advanced|recursion,kadane|70,198,213,746|91
dp-grid|Dynamic programming on grids|Advanced|dp-linear,matrices|62,63,64|
dp-choice|Knapsack, minimum cost and counting|Advanced|dp-linear|416,322,518|494
dp-sequence|Subsequence, string and segmentation DP|Advanced|dp-linear,hashing|300,1143,139|72
tries|Tries, prefixes and branching search|Advanced|pointers,hashing,backtracking|208,211|212
bits|Bit representation, masks and XOR|Advanced|reasoning|136,191,338,268|190
design|Combining a map and a linked structure|Advanced|fast-slow,hashing|146|295
extensions|Further patterns and range-query structures|Advanced|monotonic,windows,dp-sequence,weighted||76,239,42,84,307,50,204,28
'''

def read(title, url, focus):
    return {'title': title, 'url': url, 'focus': focus}

def chapter(title, start, end, focus):
    return {'title': title, 'videoId': 'B31LgI4Y4DQ', 'start': start, 'end': end,
            'creator': 'mycodeschool / freeCodeCamp.org', 'focus': focus,
            'evidence': 'Creator-published chapter boundaries in the official video description; not a transcript-level audit.'}

def video(title, ident, creator, focus):
    return {'title': title, 'videoId': ident, 'start': 0, 'creator': creator, 'focus': focus,
            'evidence': 'Official creator title/description checked. Full lecture may exceed one study session; select concepts using the lesson outline.'}

VIDEO = {
    'list': chapter('What a linked list represents',1180,2210,'Nodes, head, null and the difference from array storage.'),
    'node': chapter('Implementing and linking nodes',2945,3782,'Read the node representation and draw pointer assignments before coding.'),
    'list-operations': chapter('Insertion and deletion',3782,6212,'Study one operation per sitting. Pause to draw head and next changes.'),
    'reverse': chapter('Reversing links iteratively',6212,7041,'Attempt the practice problem before watching the complete implementation.'),
    'recursive-list': chapter('Recursion over linked nodes',7041,8438,'Understand the recursive contract; then compare with your independent attempt.'),
    'stack': chapter('Stack as an abstract data type',9789,10882,'LIFO operations and array representation.'),
    'queue': chapter('Queue as an abstract data type',16337,17853,'FIFO operations and circular-array representation.'),
    'tree': chapter('Tree vocabulary and binary trees',18648,20571,'Nodes, edges, root, leaves and binary structure.'),
    'bst': chapter('Binary search tree properties',20571,21737,'Ordered subtrees and their consequences for search.'),
    'tree-height': chapter('Height and subtree returns',23981,24410,'Define the result returned by one recursive call.'),
    'tree-traverse': chapter('Depth-first and breadth-first traversal',24410,26673,'Choose a traversal and make visited order explicit.'),
    'graph': chapter('Graph vocabulary and properties',29843,31759,'Directed/undirected edges, weights and graph models.'),
    'graph-representation': chapter('Graph representations',31759,35171,'Edge lists, adjacency matrices and adjacency lists. Split across sessions if needed.'),
    'hash': video('Hashing, maps and their costs','KEs5UyBJ39g','take U forward','Start with frequency counts and map operations; collision details are a later reading.'),
    'window': video('Introduction to sliding windows and two pointers','9kdHxplyl5I','take U forward','Learn the validity condition and when pointer movement is safe.'),
    'merge': video('Merge sort algorithm','TzeBrDU-JaY','mycodeschool','Divide, recursive contract and the merge operation.'),
    'dp': video('Introduction to dynamic programming','tyB0ztf0DNY','take U forward','Memoisation, tabulation and space reduction using a small recurrence.'),
    'pointers': video('Pointers and dynamic memory: stack vs heap','_8-ht2AKyH4','mycodeschool','Object lifetime, pointer location and allocated object location are distinct.'),
}

P='https://www.programiz.com/dsa/'
A='https://cp-algorithms.com/'
C='https://www.learncpp.com/cpp-tutorial/'
READINGS={
 'cpp':[read('C++ vector basics',C+'introduction-to-stdvector-and-list-constructors/','Indexing, size, construction and iteration; use your compiler to explore small examples.'),read('Passing by reference',C+'pass-by-lvalue-reference/','What a function may change, and when a value is copied.')],
 'reasoning':[read('Asymptotic notation',P+'asymptotic-notations','Count operations as input size grows. Focus on O(1), O(log n), O(n), O(n log n) and O(n²).')],
 'pointers':[read('Introduction to pointers',C+'introduction-to-pointers/','Address-of, dereferencing and the difference between a pointer and an object.'),read('Dynamic allocation',C+'dynamic-memory-allocation-with-new-and-delete/','Object lifetime, ownership and matching allocation/deallocation.')],
 'hashing':[read('Hash tables',P+'hash-table','Keys, equality, hashing, collisions and expected versus worst-case lookup cost.')],
 'two-pointers':[read('Array and pointer concepts',C+'introduction-to-pointers/','A traversal index and a raw C++ pointer are different representations; the movement argument is the same idea.')],
 'prefix':[read('Prefix sums', 'https://www.geeksforgeeks.org/dsa/understanding-prefix-sums/','Define an empty prefix first, then derive the range formula. Extend the idea to suffix products.')],
 'sorting':[read('Merge sort',P+'merge-sort','Understand why the merge is linear and the recursion has logarithmic depth.')],
 'binary':[read('Binary search',P+'binary-search','Read iterative and recursive boundary conventions separately; do not mix them.')],
 'lists':[read('Linked lists',P+'linked-list','Node representation and traversal.'),read('Linked-list operations',P+'linked-list-operations','Insertion and removal; draw both empty and nonempty cases.')],
 'stack-queue':[read('Stacks',P+'stack','The abstract interface and its invariant.'),read('Queues',P+'queue','FIFO behaviour and representations.')],
 'recursion':[read('Recursion',C+'recursion/','A call contract, base case, smaller input and stack depth.')],
 'kadane':[read('Maximum subsegment',A+'others/maximum_average_segment.html','Read the maximum-sum discussion; prove why a negative prefix can be discarded.')],
 'windows':[read('Prefix and subarray foundations','https://www.geeksforgeeks.org/dsa/understanding-prefix-sums/','Distinguish subarrays from subsequences; use the course explanation for window validity.')],
 'prefix-hash':[read('Hashing and prefix sums','https://www.geeksforgeeks.org/dsa/short-notes-hashing-and-prefix-sums/','Derive the earlier-prefix value you need; record frequencies rather than only membership.')],
 'binary-variants':[read('Binary search on predicates',A+'num_methods/binary_search.html','Study monotonic predicates and search on the answer. Define feasibility before coding search.')],
 'fast-slow':[read('Cycle detection',A+'others/tortoise_and_hare.html','Understand relative movement and the assumptions behind cycle detection.')],
 'monotonic':[read('Stack and queue modifications',A+'data_structures/stack_queue_modification.html','How extra information changes what a stack or queue can answer.')],
 'intervals':[read('Greedy reasoning',P+'greedy-algorithm','Local choices need a correctness argument; use the lesson exchange argument for interval scheduling.')],
 'matrices':[read('Multidimensional arrays',C+'multidimensional-c-style-arrays/','Rows, columns, bounds and representation. The course notes explain boundary and marker patterns.')],
 'tree-dfs':[read('Tree traversals',P+'tree-traversal','Preorder, inorder and postorder; decide what a call returns.')],
 'tree-bfs':[read('Breadth-first search',A+'graph/breadth-first-search.html','A queue represents the frontier; separate one level from the next.')],
 'bst-build':[read('Binary search trees',P+'binary-search-tree','Ordered subtree constraints; then use the course notes for reconstruction and ancestor search.')],
 'heaps':[read('Heaps',P+'heap-data-structure','Heap order is weaker than sorted order. Study push/pop and why the root is useful.')],
 'backtracking':[read('Backtracking',P+'backtracking-algorithm','Choose, explore and restore; identify what is local to a path.')],
 'graphs':[read('DFS',A+'graph/depth-first-search.html','Visited-state traversal.'),read('BFS',A+'graph/breadth-first-search.html','Layered exploration and unweighted distance.')],
 'topological':[read('Topological sorting',A+'graph/topological-sort.html','Why ordering requires a DAG; distinguish recursion-stack state from fully processed state.')],
 'dsu':[read('Disjoint set union',A+'data_structures/disjoint_set_union.html','Start with find/union; then path compression and rank/size. Skip advanced applications on the first pass.')],
 'weighted':[read('Dijkstra',A+'graph/dijkstra.html','Nonnegative edge assumption and relaxation.'),read('Kruskal with DSU',A+'graph/mst_kruskal_with_dsu.html','Connect components without cycles; contrast an MST with a shortest-path tree.')],
 'greedy':[read('Greedy algorithms',P+'greedy-algorithm','Specify what is preserved by a choice rather than using a visual guess.')],
 'dp-linear':[read('Introduction to DP',A+'dynamic_programming/intro-to-dp.html','State, transition, base case, evaluation order and repeated subproblems.')],
 'dp-grid':[read('Dynamic programming',P+'dynamic-programming','Reuse the state/transition framework; the lesson derives grid dependencies explicitly.')],
 'dp-choice':[read('Knapsack',A+'dynamic_programming/knapsack.html','Study 0/1 and complete knapsack separately. Explain iteration direction and what is being counted.')],
 'dp-sequence':[read('Longest increasing subsequence',A+'sequences/longest_increasing_subsequence.html','Begin with quadratic DP. The faster tails method is a deliberate later return.'),read('Longest common subsequence',P+'longest-common-subsequence','Interpret a two-prefix state before reading the implementation.')],
 'tries':[read('Tries', 'https://www.geeksforgeeks.org/dsa/trie-insert-and-search/','Edges represent characters; terminal markers distinguish words from prefixes.')],
 'bits':[read('Bit manipulation',A+'algebra/bit-manipulation.html','AND, OR, XOR, shifts and masks; distinguish bit operations from arithmetic.')],
 'design':[read('List operations',P+'linked-list-operations','Review pointer rewiring before combining a doubly linked list and a map.')],
 'extensions':[read('Fenwick tree',A+'data_structures/fenwick.html','Prefix queries with updates.'),read('Segment tree',A+'data_structures/segment_tree.html','Ranges, merge operations and point updates.'),read('Prefix function / KMP',A+'string/prefix-function.html','Reuse matched-prefix information rather than restarting comparisons.')],
}

VIDEOS={
 'cpp':['node'], 'reasoning':['hash'], 'pointers':['pointers','node'],
 'hashing':['hash'], 'two-pointers':['window'], 'prefix':['hash'], 'sorting':['merge'],
 'binary':['merge'], 'lists':['list','node','list-operations','reverse'],
 'stack-queue':['stack','queue'], 'recursion':['recursive-list'], 'kadane':['dp'],
 'windows':['window'], 'prefix-hash':['hash','window'], 'binary-variants':['window'],
 'fast-slow':['list-operations'], 'monotonic':['stack'], 'intervals':['merge'],
 'matrices':['node'], 'tree-dfs':['tree','tree-height','tree-traverse'],
 'tree-bfs':['tree-traverse','queue'], 'bst-build':['bst','tree-traverse'],
 'heaps':['tree'], 'backtracking':['recursive-list'], 'graphs':['graph','graph-representation'],
 'topological':['graph','tree-traverse'], 'dsu':['graph'], 'weighted':['graph'],
 'greedy':['window'], 'dp-linear':['dp'], 'dp-grid':['dp'], 'dp-choice':['dp'],
 'dp-sequence':['dp'], 'tries':['tree'], 'bits':['hash'], 'design':['list-operations'],
 'extensions':['window','stack'],
}

# Matching a supporting prerequisite video does not assert it teaches the full pattern.
VIDEO_ROLES={
 'cpp':'Optional supporting prerequisite: object/node representation. The written C++ reading is primary here.',
 'reasoning':'Supporting example of replacing repeated work. Use the written complexity lesson first.',
 'prefix':'Supporting prerequisite: lookup operations; prefix/suffix reasoning is in the lesson and reading.',
 'binary':'Supporting prerequisite: ordered data and divide-and-conquer; binary-search instruction is in the reading.',
 'kadane':'Supporting prerequisite: states and transitions. The maximum-sum reading teaches this pattern.',
 'binary-variants':'Supporting prerequisite: ordered pointer movement. The predicate-search reading is primary.',
 'matrices':'Supporting prerequisite: representations in memory; matrix boundary reasoning is taught in the lesson.',
 'heaps':'Supporting prerequisite: tree vocabulary; heap order and operations are taught in the reading.',
 'backtracking':'Supporting prerequisite: recursive call flow. The backtracking lesson and reading teach choices/restoration.',
 'topological':'Supporting prerequisite: graph structure and recursive traversal; read the ordering lesson next.',
 'dsu':'Supporting prerequisite: connected components. DSU operations are taught in the dedicated reading.',
 'weighted':'Supporting prerequisite: weighted graph representation. Dijkstra/Kruskal readings teach the algorithms.',
 'greedy':'Supporting illustration of justified pointer movement; the written greedy lesson is primary.',
 'tries':'Supporting prerequisite: hierarchical nodes; trie operations are taught in the dedicated reading.',
 'bits':'Supporting prerequisite: frequency-based alternatives. The bit-manipulation reading is primary.',
 'extensions':'Supporting prerequisites only; choose the extension reading for the algorithm you are learning.',
}

SLIDES={
 'cpp':[(23,6,11),(19,5,11)],'reasoning':[(14,4,9),(14,12,13)],
 'pointers':[(17,2,8),(18,3,9),(19,5,11)],'hashing':[(10,3,7),(23,17,20)],
 'two-pointers':[(10,3,9)],'prefix':[(10,3,9)],'sorting':[(14,12,20)],
 'binary':[(14,4,9)],'lists':[(18,14,20),(18,26,27)],'stack-queue':[(18,11,18)],
 'recursion':[(9,2,8)],'kadane':[(14,4,6)],'windows':[(10,3,9)],
 'prefix-hash':[(23,17,20)],'binary-variants':[(14,7,9)],'fast-slow':[(18,14,18),(18,27,27)],
 'monotonic':[(18,11,12)],'intervals':[(14,11,13)],'matrices':[(10,14,15)],
 'tree-dfs':[(9,14,16)],'tree-bfs':[(18,11,12)],'bst-build':[(9,14,16)],
 'heaps':[],'backtracking':[(12,9,10)],'graphs':[],'topological':[],'dsu':[],
 'weighted':[],'greedy':[],'dp-linear':[(9,6,7),(12,7,8)],'dp-grid':[],
 'dp-choice':[],'dp-sequence':[],'tries':[],'bits':[(6,19,23)],'design':[(21,3,18)],'extensions':[],
}

# Prefer direct concept lessons. Worked examples are labelled for use after an attempt.
DIRECT = {
 'complexity':('Time and space complexity','FPu9Uld7W-E','take U forward','Count operations and auxiliary storage; stop after the basic growth-rate examples.'),
 'recursion-intro':('Introduction to recursion','yVdKa8dnKiE','take U forward','Call contracts, base cases, recursion tree and active stack space.'),
 'binary-intro':('Binary search introduction','MHf6awe89xw','take U forward','Study the iterative invariant first. The recursive version is optional.'),
 'heap-intro':('Heap, heapify and priority queues','HqPJF2L5h9U','Abdul Bari','Focus on representation, insertion and deletion. Heap sort can wait; split this longer lecture.'),
 'kadane-example':('Maximum subarray and Kadane reasoning','AHZpyENo7k4','take U forward','After your baseline attempt: why can an unhelpful prefix be discarded? Compare the empty/nonempty convention with LeetCode.'),
 'prefix-example':('Product except self: left and right information','gREVHiZjXeQ','NeetCode','Worked example: attempt 238 first, then compare prefix/suffix storage and output reuse.'),
 'prefix-count':('Counting subarrays with sum K','xvNwoz-ufXA','take U forward','Worked example: derive currentPrefix-target before viewing the implementation.'),
 'cycle':('Detecting a cycle in a linked list','354J83hX7RI','take U forward','Worked example after your pointer diagram: relative motion and cycle detection.'),
 'next-greater':('Next greater element with a monotonic stack','Du881K7Jtk8','take U forward','Worked example after a baseline: unresolved candidates and why pops are final.'),
 'merge-intervals':('Merging overlapping intervals','IexN60k62jo','take U forward','Worked example after tracing nested intervals: sorting key and active union.'),
 'spiral':('Spiral matrix traversal','3Zv-s9UUrFM','take U forward','Worked example after your boundary trace. Pause before implementation.'),
 'reconstruction':('Tree reconstruction from traversals','aZNaLrVebKQ','take U forward','After drawing your own traversal example: root choice, inorder split and subtree sizes.'),
 'choices':('Recursion patterns for subsequences','eQCS_v3bw0Q','take U forward','Take/not-take choice tree; distinguish enumeration, existence and counting. Split the lesson if needed.'),
 'topo':('Topological ordering','5lZ0iJMrUMk','take U forward','Directed acyclic dependencies and the ordering condition; pair with the Kahn reading.'),
 'dsu-intro':('Disjoint sets and union heuristics','aBxjDBC4M1U','take U forward','Representatives, union by rank/size and path compression. Split into two sittings.'),
 'dijkstra':('Dijkstra shortest paths','V6H1qAeB-l4','take U forward','Nonnegative-weight relaxation, minimum frontier and stale entries.'),
 'grid-dp':('Grid path DP','sdE0A2Oxofw','take U forward','Worked example after writing the recurrence; compare recursion, memoization and tabulation.'),
 'subset-dp':('Subset sum decisions','fWX9xDmIzRI','take U forward','Worked example after stating the item/sum state. Explain one-use versus reuse.'),
 'lcs':('Longest common subsequence','NPZn9jBrX8U','take U forward','Worked example after your two-prefix recurrence. Tabulation and compression can be separate sessions.'),
 'trie-intro':('Trie insertion, search and prefixes','dBGUmUQhjaM','take U forward','Node representation and terminal markers; attempt the API before copying implementation.'),
 'bit-intro':('Bit prerequisites and representation','5iyuU4hQFrw','take U forward','Bit operations and number representation; the written source also covers C++ type cautions.'),
 'lru':('LRU cache design','xDEuM5qa0zg','take U forward','Worked example after your API/invariant design: hash lookup plus linked recency order.'),
}
VIDEO.update({key:video(*args) for key,args in DIRECT.items()})
VIDEOS.update({
 'cpp':[], 'reasoning':['complexity'], 'prefix':['prefix-example'], 'recursion':['recursion-intro'],
 'binary':['binary-intro'], 'kadane':['kadane-example'], 'prefix-hash':['prefix-count'],
 'binary-variants':['binary-intro'], 'fast-slow':['cycle','recursive-list'], 'monotonic':['next-greater'],
 'intervals':['merge-intervals'], 'matrices':['spiral'], 'bst-build':['bst','reconstruction'],
 'heaps':['heap-intro'], 'backtracking':['choices'], 'topological':['topo'], 'dsu':['dsu-intro'],
 'weighted':['dijkstra'], 'greedy':[], 'dp-grid':['grid-dp'], 'dp-choice':['subset-dp'],
 'dp-sequence':['lcs'], 'tries':['trie-intro'], 'bits':['bit-intro'], 'design':['lru'], 'extensions':[],
})
VIDEO_ROLES = {
 'prefix':'Worked example, after an independent attempt. The concept note and reading come first.',
 'kadane':'Worked example, after deriving a baseline. Check the nonempty-segment contract.',
 'prefix-hash':'Worked example, after deriving the prefix equation.',
 'fast-slow':'Operation examples, after drawing the pointer states yourself.',
 'monotonic':'Worked example, after trying the repeated-scan baseline.',
 'intervals':'Worked example, after writing your sorting/overlap rule.',
 'matrices':'Worked example, after tracing your own boundaries.',
 'binary-variants':'Prerequisite refresher. The dedicated predicate-search reading teaches answer search.',
 'dp-linear':'Concept foundation. Apply state/transition reasoning to the assigned sequence problems.',
 'dp-grid':'Worked example after your state definition; split recurrence, tabulation and compression.',
 'dp-choice':'Worked example after your state definition; the reading covers the wider knapsack family.',
 'dp-sequence':'Worked example after your state definition; LIS and segmentation also require their readings.',
}

def build(slide_dir):
    specs=[]
    for line in MODULES.strip().splitlines():
        ident,title,level,prereqs,core,extra=line.strip().split('|')
        specs.append({'id':ident,'title':title,'level':level,'prerequisites':prereqs.split(',') if prereqs else [],
                      'core':[int(x) for x in core.split(',') if x],'extra':[int(x) for x in extra.split(',') if x]})
    from lesson_notes import NOTES
    source=json.loads((ROOT/'docs/problem-source-index.json').read_text())
    index={x['id']:x for x in source['problems']}
    from problem_metadata import EXTRA
    index.update(EXTRA)
    all_ids=sorted({i for s in specs for i in s['core']+s['extra']})
    missing=[i for i in all_ids if i not in index]
    if missing: raise ValueError(f'Missing canonical metadata: {missing}')
    manifest=[]
    for lecture in sorted({n for rows in SLIDES.values() for n,_,_ in rows}):
        files=list(slide_dir.glob(f'lec-{lecture:02d}-*.handout.pdf'))
        if len(files)!=1: raise ValueError(f'Expected one original handout for lecture {lecture}')
        src=files[0]; dest=ROOT/'public/slides'/src.name
        if src.resolve()!=dest.resolve():shutil.copyfile(src,dest)
        from pypdf import PdfReader
        pages=len(PdfReader(src).pages)
        manifest.append({'lecture':lecture,'file':src.name,'pageCount':pages,'sha256':hashlib.sha256(src.read_bytes()).hexdigest(),
                         'author':'Ashutosh Gupta, IIT Bombay; based on material by Abhiram Ranade and Manoj Prabhakaran',
                         'year':2026,'license':'CC BY-NC-SA 4.0','licenseUrl':'https://creativecommons.org/licenses/by-nc-sa/4.0/',
                         'source':'https://www.cse.iitb.ac.in/~akg/','modified':False})
    by_lecture={x['lecture']:x for x in manifest}
    modules=[]
    for s in specs:
        ident=s['id'];note=NOTES[ident]
        practice=[]
        for tier,ids in [('core',s['core']),('reinforcement',s['extra'])]:
            for i in ids:
                practice.append({'problemId':i,'tier':tier,'focus':note['practiceFocus'],
                                 'approach':note.get('approaches',{}).get(i,'Explain a correct starting approach, then justify any improvement.')})
        slides=[]
        for lecture,start,end in SLIDES[ident]:
            item=by_lecture[lecture]
            if end>item['pageCount']:raise ValueError((ident,lecture,end))
            slides.append({'file':item['file'],'lecture':lecture,'startPage':start,'endPage':end,
                           'relationship':'Supporting CS101 prerequisite/example; not a claim that the handout teaches the entire pattern.'})
        modules.append({**s,**note,'practice':practice,'readings':READINGS[ident],
                        'videos':[{**VIDEO[key],'role':VIDEO_ROLES.get(ident,'Concept or operation lesson. Attempt assigned LeetCode work before watching its complete solution.')} for key in VIDEOS[ident]],
                        'slides':slides,'sourceAlignment':'Authored lesson mapped to handout pages and published creator metadata. Full captions were not semantically audited.',
                        'optional':ident=='extensions'})
    sessions=[]
    def add(kind,module,ids,focus):
        sessions.append({'number':len(sessions)+1,'kind':kind,'moduleId':module['id'],
                         'problemIds':ids,'focus':focus,'minutes':120})
    for pos,m in enumerate(modules):
        if m['optional']:continue
        ids=m['core'][:]
        first=2 if m['level']=='Beginner' else 1
        add('learn',m,ids[:first],'Read the concept and trace. Use the linked lesson sections, then attempt the first task independently.')
        for at in range(first,len(ids),2):
            add('practice',m,ids[at:at+2],'Continue the same pattern. Take one hint if you stop making progress; keep implementation independent.')
        if (pos+1)%4==0:
            previous=[x for x in modules[max(0,pos-3):pos+1] if x['core']]
            questions=[x['core'][0] for x in previous][-2:]
            add('review',m,questions,'Reattempt from an empty editor. Explain the invariant, edge cases and complexity; use the rest of the session for unfinished work.')
    if len(sessions)>88: raise ValueError(f'Course needs {len(sessions)+2} sessions, not 90')
    while len(sessions)<88:
        m=modules[(len(sessions)*7)%len(modules)]
        add('catch-up',m,m['core'][:1],'Choose your weakest previously studied pattern. This is a buffer, not a deadline or permission to skip prerequisites.')
    add('checkpoint',next(m for m in modules if m['id']=='tree-bfs'),[125,199],'Two independent 40-minute attempts, followed by 40 minutes of review. These are transfer checks, not automatic readiness certification.')
    add('checkpoint',next(m for m in modules if m['id']=='dp-sequence'),[153,139],'Two independent 40-minute attempts and a written gap review. Extend study where independence is still missing.')
    selected=[index[i] for i in all_ids]
    core_ids={i for s in specs for i in s['core']}
    catalog={'version':1,'id':'learnpath-dsa-2026','title':'DSA in C++','subtitle':'Concepts, patterns and interview practice',
             'description':'Study an idea, write your own approach, and return to it in a different setting.',
             'levels':['Beginner','Intermediate','Advanced'],'modules':modules,'problems':selected,'sessions':sessions,'slides':manifest,
             'sourceDate':'2026-11-28','problemSource':{'url':source['source'],'sha':source['sha']},
             'counts':{'patterns':len(modules),'coreProblems':len(core_ids),'allProblems':len(all_ids),'sessions':len(sessions)}}
    (ROOT/'src/dsa/catalog.json').write_text(json.dumps(catalog,indent=2,ensure_ascii=False)+'\n')
    (ROOT/'docs/slides-manifest.json').write_text(json.dumps(manifest,indent=2)+'\n')
    print(json.dumps(catalog['counts']))

if __name__=='__main__':
    parser=argparse.ArgumentParser();parser.add_argument('--slides',type=Path,default=ROOT/'public/slides')
    build(parser.parse_args().slides)
