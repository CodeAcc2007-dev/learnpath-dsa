"""Curated source links and official video metadata; no generated teaching text or API keys."""
from pathlib import Path
import json, re

ROOT=Path(__file__).resolve().parents[1]
TRACK='dsa-striver-a2z'
MASTER='PLgUwDviBIf0oF6QL8m22w1hIDC1vJ_BHz'
REC='PLgUwDviBIf0rGlzIn_7rsaR2FQ5e6ZOL9'
TRIE='PLgUwDviBIf0pcIDCZnxhv0LkHf5KzG9zp'
BITS='PLgUwDviBIf0rnqh8QsJaHyIX7KUiaPUv7'

# section | stage | source reading titles from the user-supplied GFG tutorial
# video ID (or named chapter) | LeetCode IDs | additional GFG article title
SYLLABUS='''
@cpp|Beginner|C++ refresher|Function;Classes and Objects
cpp-functions|1929|
stl-vectors|344|Array
@complexity|Beginner|Time and space complexity|Time Complexity;Space Complexity
FPu9Uld7W-E||Analysis of Recursion
@recursion|Beginner|Recursion — easy practice|Recursion;Print 1 to n;Factorial
yVdKa8dnKiE||Analysis of Recursion
un6PLygfXrA||Print n to 1
69ZCDFy-OUo||Sum of Naturals
twuC1F6gLI8|344,125|Reverse;Palindrome
kvRjNm4rVBE|509|
@arrays|Beginner|Arrays — traversal and updates|Array;Reverse;Rotate
37E9ckMDdTk|26,485|
wvcQg43_V8U|283,189|
bYWLJb3vCWY|268,136|
@hash|Beginner|Hashing and frequency tables|Hashing;Count Frequencies
KEs5UyBJ39g|217,242,1,383|Anagrams
@sort|Beginner|Sorting and merging|Sorting
HGk_ypEuS24||
ogjf7ORKfd8|88,912|
WIrA4YexLRQ||
@binary|Beginner|Binary search — basic boundaries|Searching
MHf6awe89xw|704|
6zhGS79oQ4k|35,34|
@nodes|Beginner|Pointers and linked nodes|Linked-list;Singly;Doubly
Nq7ok-OyEpg|876|
VaECK03Dz-g|203|
0eKMU10uEDI||
@stack|Beginner|Stacks and queues — basic operations|Stack;Queue
tqQ5fTamIN4|232,225|
xwjS0iZhw4I|20|
NdDIaH91P0g|155|
@prefix|Intermediate|Prefix sums and prefix hashing|Prefix Sum;Product of Array Except Self
frf7qxiN2qU|1480,303,724|Longest with Sum K
xvNwoz-ufXA|560,525|Count having Sum K
@running|Intermediate|Running subarray optima|Kadane's Algorithm;Max Product Subarray
AHZpyENo7k4|53|
hnswaLJvr6g|152|
@two|Intermediate|Two pointers and windows|Two-Pointer;Sliding Window
9kdHxplyl5I|643,209|
-zSxTJkcdAo|3,392|Longest substring with distinct
_eNhaDCr6P0|424,567|Longest Substring with K Uniques
@pairs|Intermediate|Pair and triplet searches|Two-Pointer;3 Sum
UXDSeD9mN-k|1|
DhFh8Kw7ymk|15,11|
@matrix|Intermediate|Matrix traversal and transforms|Matrix;Matrix Spiral
N0MgLvceX7M|73|Set Matrix 0
Z0R2u6gd3GU|48|Rotate a matrix by 90
3Zv-s9UUrFM|54|
@interval|Intermediate|Intervals and scheduling|Merge Overlapping;Non-Overlapping Intervals
IexN60k62jo|56|
xxRE-46OCC8|57|
HDHQ8lAWakY|435|
@binary2|Intermediate|Binary search — structure and answer space|Searching
5qGrJbHhqFs|33|
nhEMDKMB44g|153|
qyfekrNni90|875|
MG-Ac4TAvTY|1011|
@lists|Intermediate|Linked-list reversal, gaps and cycles|Reverse Singly;Middle;Detect Cycle
D2vI2DNJGd8|206|
jXu-H7XuClE|21|
3kMKYQ2wNIU|19|
lRY_G-u_8jk|234,143|Check Palindrome
wiOo4DC5GGA|141|
2Kd0KKmmHFc|142|
@choices|Intermediate|Recursion — subsequences and choices|Recursion;Backtracking
AxNNVECce8c|78|
eQCS_v3bw0Q||Tower of Hanoi
OyZFFqQtu98|39|
G1fRTGRxXU8|40,90|
YK78FU5Ffjw|46|
@grid-search|Intermediate|Backtracking — grid paths and partitions|Backtracking;Word Search;Palindromic Partitions
bLGZhJlt4y0|79|
WBgsABoClE0|131|
@mono|Intermediate|Monotonic stacks|Next Greater Element;Stock Span Problem
e7XQLtOQM3I|496,739|
eay-zoSRkVc|901|
@heap|Intermediate|Heaps and C++ priority queues|Heap
stl-priority|703,215,347,973|
1zktEppsdig|23|Merge k sorted
@trees|Intermediate|Binary trees and traversals|Binary Tree;Inorder;Preorder;Postorder
_ANrF3FJm7I||
ctCpP0RFDFc||
jmy0LaGET1I|226|
eD3tmO66aBA|104,110|
Rezetez59Nk|543|
@levels|Intermediate|Tree levels and views|Level Order;Right View
EoAsWbO7sqg|102|
KV4mRzTjlAk|199|
@bst|Intermediate|BSTs, ancestors and reconstruction|Binary Search Tree;Validate BST;Tree from Preorder and Inorder
p7-9UvDQZ3w|98|
9TJYWh0adfk|230|
_-QHfMDde90|236|
aZNaLrVebKQ|105|
@graph|Intermediate|Graph representation and traversal|Graph Representation;BFS;DFSl
M3_pLsDdeuU||
3oI-34aPMWM||
-tgVpUgsQ5k||
Qzf1a--rhp8||
muncqlKJrH0|200|
C-2_uSRli8o|733|
yf3oUhkvqA0|994|
@topo|Advanced|Directed graphs and dependencies|Topological Sorting;Course Schedule I;Course Schedule II
73sneFXuTEg||
WAOfKpxYHR8|207,210|
@dsu|Advanced|Disjoint sets and connectivity|Disjoint Set
aBxjDBC4M1U|684|
ZGr5nX-Gi6Y|547|
@weighted|Advanced|Shortest paths and spanning trees|Dijkstra;Kruskal
V6H1qAeB-l4|743|
3dINsjyfooY||
ZSPjZuZWCME||
DMnDM_sxVig|1584|
@greedy|Advanced|Greedy choices and reachability|Greedy;Jump Game
tZAa_jJ3SwQ|55|
7SBVnw7GSTk|45|
@dp1|Advanced|DP — recurrence and one-dimensional states|Dynamic Programming;Climbing Stairs;House Robber
tyB0ztf0DNY||
mLfjzJsN8us|70,746|
GrMBfJNk_NY|198|
3WaxQMELSkw|213|
@dpgrid|Advanced|DP — grids|Unique Paths;Minimum cost Path
sdE0A2Oxofw|62|
TmhpgXScLyY|63|
_rgTlyky1uQ|64|
@knapsack|Advanced|DP — subsets, coins and knapsack|Subset Sum;0/1 Knapsack;Coin Change II
fWX9xDmIzRI|416|
GqOmJHQZivw||
myPeWb3Y68A|322|
HgyouUi11zk|518|
@dpstrings|Advanced|DP — strings and subsequences|Longest Common Subsequence;Edit Distance
NPZn9jBrX8U|1143|
fJaKO8FbDdo|72|
ekcwMsSIzVc|300|
on2hvxBXJH4||
@dpstocks|Advanced|DP — stock decisions|Stock with Multiple Transactions;Buy and Sell with Cooldown
nGJmxkUJQGs|122|
IGIe46xw3YY|309|
@tries|Advanced|Tries and dictionary operations|Implement Trie
dBGUmUQhjaM|208,211|
@bits|Advanced|Bit manipulation|Bitwise Algorithms;Power of two
qQd-ViW7bfk|191,338|
nttpF8kwgd4|136,268|
@design|Advanced|LRU cache design|LRU Cache
z9bJUPxzFOw|146|
@extensions|Advanced|Optional harder practice|
i05Ju7AftcM|51|N Queen Problem
WJaij9ffOIY|76|Minimum Window Substring
Bzat9vgD0fs|84,42|Largest Rectangle in a Histogram
NwBvene4Imo|239|Sliding Window Maximum
vRVfmbCFW7Y||Matrix Chain Multiplication
'''

ALIASES={
 'cpp-functions':('EAR7De6Goz4',3091,4894,'Functions and pass by reference/value only; you already know basic C++. Use the full-video link if you want the earlier syntax refresher.'),
 'stl-vectors':('RRVYpIET_RU',604,1826,'Vectors, iterators and container updates only. Return to maps after the hashing lesson; priority queues are assigned later.'),
 'stl-priority':('RRVYpIET_RU',2157,2330,'Watch only the creator’s Priority chapter. This is the C++ priority_queue interface, not a full heapify course; use the linked GFG heap article for representation and heap operations.'),
}
FOCUS={
 'FPu9Uld7W-E':'Focus on counting operations, growth rates and auxiliary space. The examples matter more than memorising notation.',
 'KEs5UyBJ39g':'Focus on frequency arrays, maps and lookup costs first. The collision/division-rule discussion can be a second pass.',
 'yVdKa8dnKiE':'Watch the recursion tree and stack-space explanation before the exercise lectures.',
 'Nq7ok-OyEpg':'Give the Node representation, pointers and traversal your full attention. These are the gaps you identified; read the linked C++ pointer page first if needed.',
 '9kdHxplyl5I':'Focus on the fixed-window and variable-window cases. Later videos apply the same teacher’s setup to specific questions.',
 'tyB0ztf0DNY':'Start with the recursive recurrence and memoisation. Tabulation and space optimisation can be a separate pass.',
 'aBxjDBC4M1U':'Study union by size and path compression first. Return to the alternative union-by-rank implementation after your first attempt.',
}
GFG_FREE={
 'largest':('Largest in Array','largest-element-in-array4009/1'),
 'palindrome':('Palindrome String','palindrome-string0817/1'),
 'reverse-list':('Reverse Linked List','reverse-a-linked-list/1'),
 'power-two':('Power of 2','power-of-2-1587115620/1'),
 'print-n':('1 to n Without Loop','print-1-to-n-without-using-loops3621/1'),
 'fib':('Nth Fibonacci Using Recursion','fibonacci-using-recursion/1'),
 'hanoi':('Tower Of Hanoi','tower-of-hanoi-1587115621/1'),
}
FREE_BY_VIDEO={'37E9ckMDdTk':['largest'],'twuC1F6gLI8':['palindrome'],'D2vI2DNJGd8':['reverse-list'],
 'nttpF8kwgd4':['power-two'],'un6PLygfXrA':['print-n'],'kvRjNm4rVBE':['fib'],'eQCS_v3bw0Q':['hanoi']}
SLIDES_BY_SECTION={'cpp':[(19,5,11),(23,6,11)],'complexity':[(14,4,9)],'recursion':[(9,2,8)],'arrays':[(10,3,9)],
 'hash':[(23,17,20)],'sort':[(14,12,19)],'binary':[(14,7,9)],'nodes':[(17,2,8),(18,3,9),(18,14,18)],
 'lists':[(18,26,27)],'choices':[(12,9,10)],'dp1':[(12,7,8)],'bits':[(6,19,23)]}

def build():
    metadata=json.loads((ROOT/'scripts/source-videos.json').read_text()); by_video={v['id']:v for v in metadata['videos']}
    source_links=json.loads((ROOT/'scripts/source-links.json').read_text())
    def reading(title):
        rows=[r for r in source_links if r['title'].casefold()==title.casefold()]
        if not rows:raise ValueError(f'Missing source article: {title}')
        return {'title':rows[0]['title'],'url':rows[0]['url'],'publisher':'GeeksforGeeks'}
    problems={p['id']:p for p in json.loads((ROOT/'scripts/source-problems.json').read_text())}
    track={'id':TRACK,'name':'DSA in C++ · Striver','description':'Video-first DSA with Striver (take U forward). GeeksforGeeks readings and lecture-matched LeetCode/GFG practice. Selected path from the official A2Z and topic playlists; no generated teaching text.',
      'prerequisite_track_ids':[],'cadence_days_per_week':5,'target_minutes_per_day':120,'created_at':'2026-11-28T00:00:00Z',
      'is_locked':False,'current_streak':0,'total_minutes':0,'playlists':[],'units':[],'projects':[],'streaks':[]}
    playlist_map={}
    for p in metadata['playlists']:
        item={'id':f"{TRACK}-playlist-{p['id']}",'track_id':TRACK,'youtube_playlist_id':p['id'],'title':p['title']+' · selected lessons',
          'channel_name':p['channel'],'video_count':0,'added_at':'2026-11-28T00:00:00Z','videos':[]}
        playlist_map[p['id']]=item;track['playlists'].append(item)
    resources={};all_lc=set(); lesson_order=[]; section=None; pos=0
    slide_manifest=json.loads((ROOT/'docs/slides-manifest.json').read_text());slide_files={x['lecture']:x['file'] for x in slide_manifest}
    for line in SYLLABUS.strip().splitlines():
        if line.startswith('@'):
            sid,level,title,reading_titles=line[1:].split('|')
            section={'id':f'{TRACK}-unit-{sid}','track_id':TRACK,'title':f'{level} · {title}','summary':'Striver video lessons, with original-source readings and practice links below.','video_ids':[],'status':'available','order_index':len(track['units']),'practice_items':[]}
            track['units'].append(section);section_readings=[reading(t) for t in reading_titles.split(';') if t];continue
        key,lc_ids,extra_titles=line.split('|');vid,start,end,note=ALIASES.get(key,(key,0,None,FOCUS.get(key,'')))
        source=by_video[vid]
        assert source['creator']=='take U forward',(vid,source['creator'])
        # Topic-only playlists are needed for recursion, trie and bit lessons not in A2Z master.
        pid=MASTER if MASTER in source['playlists'] else source['playlists'][0]
        video_id=f'{TRACK}-video-{key}';playlist=playlist_map[pid]
        video={'id':video_id,'playlist_id':playlist['id'],'youtube_video_id':vid,'title':source['title'],
          'description':'Original lesson by Striver (take U forward). Use Reading material for the matching GeeksforGeeks articles and Practice for the assigned questions.',
          'duration_s':source['duration'],'position':pos,'transcript':None,'thumbnail_url':f'https://i.ytimg.com/vi/{vid}/hqdefault.jpg','completed':False}
        playlist['videos'].append(video);section['video_ids'].append(video_id);lesson_order.append(video_id);pos+=1
        readings=list(section_readings)
        for title in extra_titles.split(';'):
            if title:
                r=reading(title)
                if r['url'] not in {x['url'] for x in readings}:readings.append(r)
        if sid=='nodes':readings.insert(0,{'title':'C++ pointers','url':'https://www.geeksforgeeks.org/cpp/cpp-pointers/','publisher':'GeeksforGeeks'})
        assigned=[]
        for item in [x for x in lc_ids.split(',') if x]:
            n=int(item)
            if n not in problems:raise ValueError(f'Missing LeetCode metadata: {n}')
            p=problems[n];all_lc.add(n);ident=f'{video_id}-lc-{n}'
            section['practice_items'].append({'id':ident,'unit_id':section['id'],'kind':'external','title':f"LeetCode {n} · {p['title']}",'url':p['url'],'source_note':'LeetCode · choose C++. Completion here is self-reported.','completed':False});assigned.append(ident)
        for code in FREE_BY_VIDEO.get(key,[]):
            title,slug=GFG_FREE[code];ident=f'{video_id}-gfg-{code}'
            section['practice_items'].append({'id':ident,'unit_id':section['id'],'kind':'external','title':f'GFG · {title}',
              'url':'https://www.geeksforgeeks.org/problems/'+slug,'source_note':('Transfer exercise after the linked Tower of Hanoi reading. ' if code=='hanoi' else '')+'Public standalone GFG practice; a free sign-in is required to run/submit. Premium solution features may differ.','completed':False});assigned.append(ident)
        slides=[{'lecture':n,'startPage':a,'endPage':b,'file':slide_files[n]} for n,a,b in SLIDES_BY_SECTION.get(sid,[])]
        resources[video_id]={'videoId':vid,'sourceTitle':source['title'],'creator':source['creator'],'sourcePlaylist':pid,'level':level,
          'sectionId':section['id'],'readings':readings,'practiceIds':assigned,'focus':note,
          'clip':{'start':start,'end':end,'evidence':'Creator-published chapter boundaries in official video metadata.'} if end else None,'slides':slides,
          'optional':sid=='extensions','sourceUrl':source['url']}
    track['playlists']=[p for p in track['playlists'] if p['videos']]
    for p in track['playlists']:p['video_count']=len(p['videos'])
    catalog={'version':2,'teacher':'Striver (take U forward)','checkedAt':'2026-11-28','sourceGuide':'https://www.geeksforgeeks.org/dsa/dsa-tutorial-learn-data-structures-and-algorithms/',
      'track':track,'lessons':resources,'lessonOrder':lesson_order,'counts':{'lessons':len(resources),'sections':len(track['units']),'uniqueLeetCode':len(all_lc),'gfgPractice':len(GFG_FREE)},
      'extensions':[reading('Segment Tree'),reading('Fenwick Tree'),reading('KMP')],
      'sourceNotes':'Titles, creator, durations and chapter boundaries come from official YouTube metadata. Readings are links to the original GFG articles, not copied/generated explanations. Not a full-transcript or regional-playback certification.'}
    out=ROOT/'src/data';out.mkdir(parents=True,exist_ok=True);(out/'dsa-course.json').write_text(json.dumps(catalog,indent=2)+'\n')
    # Source-linked plan: a session is a video (or assigned chapter) plus its practice; longer sessions may be split.
    lines=['# Striver DSA study sequence','', 'Use the existing LearnPath player. Watch the assigned video or suggested chapter, open its GFG readings, then attempt its Practice links. Skip familiar parts yourself. One row is a suggested study session, not a deadline. Longer lessons or hard questions can take two sessions. Keep a separate revision session after every six learning sessions.','', '| Session | Section | Video / suggested part | Practice |','| --- | --- | --- | --- |']
    video_lookup={v['id']:v for p in track['playlists'] for v in p['videos']}
    for n,ident in enumerate(lesson_order,1):
        r=resources[ident];v=video_lookup[ident];unit=next(u for u in track['units'] if u['id']==r['sectionId']);clip=r['clip'];part=f" · {clip['start']//60}:{clip['start']%60:02}–{clip['end']//60}:{clip['end']%60:02}" if clip else ''
        practice=[p for p in unit['practice_items'] if p['id'] in r['practiceIds']]
        qs='; '.join(f"[{p['title']}]({p['url']})" for p in practice) or 'Use the GFG article examples; no invented judge exercise assigned'
        title=v['title'].replace('|','—');lines.append(f"| {n} | {unit['title']} | [{title}]({r['sourceUrl']}{'&t='+str(clip['start'])+'s' if clip else ''}){part} | {qs} |")
    docs=ROOT/'public/course';docs.mkdir(parents=True,exist_ok=True);(docs/'study-plan.md').write_text('\n'.join(lines)+'\n')
    print(json.dumps(catalog['counts']))

if __name__=='__main__':build()
