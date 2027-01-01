export interface McqQuestion {
  id: number;
  section: string;
  question: string;
  code?: string;
  options: { key: 'A' | 'B' | 'C' | 'D'; text: string }[];
  correctKey: 'A' | 'B' | 'C' | 'D';
}

export interface ExamCodingProblem {
  slug: string;
  title: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  timeLimit: string;
  memoryLimit: string;
  points: number;
  tags: string[];
  statement: string;
  storyParagraphs: string[];
  asciiDiagram: string;
  visualTableTitle: string;
  visualTableHeaders: string[];
  visualTableRows: string[][];
  visualTableCaption: string;
  descriptionDetail: string;
  taskDetail: string;
  inputFormat: string;
  outputFormat: string;
  constraints: string[];
  samples: { input: string; output: string; explanation?: string }[];
  traceSteps: { step: number; action: string; state: string; visited: string }[];
  starterCode: {
    Python: string;
    C: string;
    'C++': string;
    Java: string;
  };
}

// 20 MCQs selected from the uploaded "250-Question Competitive Coding MCQ Compendium" PDF
export const CONTEST_MCQS: McqQuestion[] = [
  {
    id: 1,
    section: 'C Programming Basics',
    question: 'What is the output of the following code?',
    code: 'int a = 7, b = 2;\nprintf("%d", a / b);',
    options: [
      { key: 'A', text: '3.5' },
      { key: 'B', text: '3' },
      { key: 'C', text: '4' },
      { key: 'D', text: 'Compilation error' },
    ],
    correctKey: 'B',
  },
  {
    id: 2,
    section: 'C Programming Basics',
    question: 'What is the output?',
    code: 'int x = 5;\nprintf("%d ", x++);\nprintf("%d", ++x);',
    options: [
      { key: 'A', text: '5 6' },
      { key: 'B', text: '6 7' },
      { key: 'C', text: '5 7' },
      { key: 'D', text: '6 6' },
    ],
    correctKey: 'C',
  },
  {
    id: 3,
    section: 'C Programming Basics',
    question: 'Which expression checks whether a positive integer n is a power of two?',
    options: [
      { key: 'A', text: 'n & (n + 1)' },
      { key: 'B', text: 'n % 2 == 0' },
      { key: 'C', text: 'n > 0 && (n & (n - 1)) == 0' },
      { key: 'D', text: 'n ^ 2 == 0' },
    ],
    correctKey: 'C',
  },
  {
    id: 4,
    section: 'C Programming Basics',
    question: 'What is the output?',
    code: 'void fun() {\n    static int x = 0;\n    printf("%d ", ++x);\n}\nint main() { fun(); fun(); fun(); }',
    options: [
      { key: 'A', text: '1 1 1' },
      { key: 'B', text: '0 1 2' },
      { key: 'C', text: '1 2 3' },
      { key: 'D', text: '0 0 0' },
    ],
    correctKey: 'C',
  },
  {
    id: 5,
    section: 'Strings',
    question: 'What is the output?',
    code: 'char str[] = "HELLO";\nprintf("%zu %zu", strlen(str), sizeof(str));',
    options: [
      { key: 'A', text: '5 5' },
      { key: 'B', text: '5 6' },
      { key: 'C', text: '6 5' },
      { key: 'D', text: '6 6' },
    ],
    correctKey: 'B',
  },
  {
    id: 6,
    section: 'Strings',
    question: 'What is the time complexity of KMP string matching, including preprocessing?',
    options: [
      { key: 'A', text: 'O(nm)' },
      { key: 'B', text: 'O(n + m)' },
      { key: 'C', text: 'O(n^2)' },
      { key: 'D', text: 'O(m^2)' },
    ],
    correctKey: 'B',
  },
  {
    id: 7,
    section: 'Arrays',
    question: 'What is the maximum contiguous subarray sum of {-2, 1, -3, 4, -1, 2, 1, -5, 4}?',
    options: [
      { key: 'A', text: '4' },
      { key: 'B', text: '5' },
      { key: 'C', text: '6' },
      { key: 'D', text: '7' },
    ],
    correctKey: 'C',
  },
  {
    id: 8,
    section: 'Searching',
    question: 'Which expression safely calculates the middle index for nonnegative array indices?',
    options: [
      { key: 'A', text: '(low + high) / 2' },
      { key: 'B', text: 'low + (high - low) / 2' },
      { key: 'C', text: '(high - low) / 2' },
      { key: 'D', text: 'high / 2' },
    ],
    correctKey: 'B',
  },
  {
    id: 9,
    section: 'Sorting',
    question: 'Which sorting algorithm has O(n log n) worst-case time and can be implemented using O(1) auxiliary space?',
    options: [
      { key: 'A', text: 'Merge sort' },
      { key: 'B', text: 'Heap sort' },
      { key: 'C', text: 'Bubble sort' },
      { key: 'D', text: 'Insertion sort' },
    ],
    correctKey: 'B',
  },
  {
    id: 10,
    section: 'Stacks',
    question: 'What is the result of evaluating the postfix expression 5 3 2 * +?',
    options: [
      { key: 'A', text: '16' },
      { key: 'B', text: '11' },
      { key: 'C', text: '13' },
      { key: 'D', text: '10' },
    ],
    correctKey: 'B',
  },
  {
    id: 11,
    section: 'Queues',
    question: 'In a circular queue using one unused slot to distinguish full and empty conditions, which condition indicates full?',
    options: [
      { key: 'A', text: 'rear == front' },
      { key: 'B', text: 'rear == n' },
      { key: 'C', text: '(rear + 1) % n == front' },
      { key: 'D', text: 'front == -1' },
    ],
    correctKey: 'C',
  },
  {
    id: 12,
    section: 'Linked Lists',
    question: 'Which algorithm detects a cycle in a linked list using O(1) auxiliary space?',
    options: [
      { key: 'A', text: "Floyd's cycle detection" },
      { key: 'B', text: 'Binary search' },
      { key: 'C', text: "Kadane's algorithm" },
      { key: 'D', text: "Kruskal's algorithm" },
    ],
    correctKey: 'A',
  },
  {
    id: 13,
    section: 'Trees',
    question: 'Which traversal of a binary search tree produces elements in sorted order?',
    options: [
      { key: 'A', text: 'Preorder' },
      { key: 'B', text: 'Postorder' },
      { key: 'C', text: 'Inorder' },
      { key: 'D', text: 'Level order' },
    ],
    correctKey: 'C',
  },
  {
    id: 14,
    section: 'Graphs',
    question: 'Which algorithm supports negative edge weights and can detect reachable negative-weight cycles?',
    options: [
      { key: 'A', text: 'Dijkstra' },
      { key: 'B', text: 'Bellman–Ford' },
      { key: 'C', text: 'Prim' },
      { key: 'D', text: 'BFS' },
    ],
    correctKey: 'B',
  },
  {
    id: 15,
    section: 'BFS and DFS',
    question: 'During DFS of a directed graph, which condition indicates a cycle?',
    options: [
      { key: 'A', text: 'Visiting a vertex already in the current recursion stack' },
      { key: 'B', text: 'Visiting any previously processed vertex' },
      { key: 'C', text: 'Finding a vertex with zero indegree' },
      { key: 'D', text: 'Finding a vertex with zero outdegree' },
    ],
    correctKey: 'A',
  },
  {
    id: 16,
    section: 'Dynamic Programming',
    question: 'Consider items A (wt=2, val=3), B (wt=3, val=4), C (wt=4, val=5) with capacity 5. Maximum value using 0/1 knapsack?',
    options: [
      { key: 'A', text: '5' },
      { key: 'B', text: '6' },
      { key: 'C', text: '7' },
      { key: 'D', text: '9' },
    ],
    correctKey: 'C',
  },
  {
    id: 17,
    section: 'Greedy Programming',
    question: 'Which criterion is used in the standard activity selection problem?',
    options: [
      { key: 'A', text: 'Earliest starting time' },
      { key: 'B', text: 'Shortest duration' },
      { key: 'C', text: 'Earliest finishing time' },
      { key: 'D', text: 'Latest finishing time' },
    ],
    correctKey: 'C',
  },
  {
    id: 18,
    section: 'Backtracking',
    question: 'How many solutions exist for the 4-Queens problem (counting symmetric placements separately)?',
    options: [
      { key: 'A', text: '1' },
      { key: 'B', text: '2' },
      { key: 'C', text: '4' },
      { key: 'D', text: '8' },
    ],
    correctKey: 'B',
  },
  {
    id: 19,
    section: 'Topological Sort',
    question: "In Kahn's algorithm, what does it indicate if fewer than V vertices are processed?",
    options: [
      { key: 'A', text: 'Graph is disconnected' },
      { key: 'B', text: 'Graph contains a directed cycle' },
      { key: 'C', text: 'Graph is a tree' },
      { key: 'D', text: 'All vertices have zero indegree' },
    ],
    correctKey: 'B',
  },
  {
    id: 20,
    section: 'Minimum Spanning Tree',
    question: "What is the standard time complexity of Kruskal's algorithm?",
    options: [
      { key: 'A', text: 'O(V^2)' },
      { key: 'B', text: 'O(E log E)' },
      { key: 'C', text: 'O(V + E)' },
      { key: 'D', text: 'O(log E)' },
    ],
    correctKey: 'B',
  },
];

// 6 Exact Coding Problems with full LeetCode-style long statements, visualizations, and trace tables
export const EXAM_CODING_PROBLEMS: ExamCodingProblem[] = [
  {
    slug: 'cie2-dfs-4a-rooms-you-can-reach',
    title: 'Rooms You Can Reach',
    difficulty: 'Beginner',
    timeLimit: '5s',
    memoryLimit: '256MB',
    points: 100,
    tags: ['cie2', 'cie2-cse', 'cie2-dfs', 'dfs', 'reachability', 'directed-graph'],
    statement:
      'A museum has N rooms numbered 1 to N and M one-way doors. The door A B lets a visitor go from room A into room B, but not back. A visitor starts in room S and may walk through doors as long as they like. Print how many rooms the visitor can reach, counting room S itself.',
    storyParagraphs: [
      'A grand museum is laid out as N numbered galleries connected by M one-way turnstile doors. Once a visitor passes through a one-way door from room A to room B, the turnstile locks behind them and cannot be walked in reverse.',
      'A tour guide drops a visitor off in starting room S and tells them they may wander through as many one-way doors as they wish, even revisiting rooms along cycles. Security needs to know the exact count of distinct rooms the visitor could possibly step into—including the starting room S.',
    ],
    asciiDiagram: `rooms: 1..7, start S = 1
doors: 1 -> 2 -> 3 -> 1   (cycle of 3)
            2 -> 4 -> 6 -> 7
       5 -> 4              (one-way: 5 cannot be reached from 4)

Reachable from 1: {1, 2, 3, 4, 6, 7} -> 6 rooms.`,
    visualTableTitle: 'Reachability table in Sample 1',
    visualTableHeaders: ['Room', '1', '2', '3', '4', '5', '6', '7'],
    visualTableRows: [
      ['Outgoing', '2', '3, 4', '1', '6', '4', '7', '—'],
      ['Reachable', 'Yes', 'Yes', 'Yes', 'Yes', 'No', 'Yes', 'Yes'],
    ],
    visualTableCaption: 'Room 5 has an outgoing door into 4, but no incoming path from 1.',
    descriptionDetail:
      'Because doors are strictly one-way, an edge u -> v lets you walk from u to v, never from v to u. Cycles such as 1 -> 2 -> 3 -> 1 must be handled with a visited array/set so your traversal does not loop infinitely.',
    taskDetail:
      'Given N rooms (1..N), M directed edges A -> B, and starting room S, run Depth-First Search (DFS) or Breadth-First Search (BFS) starting from S. Mark S as visited immediately, explore every outgoing edge to unvisited neighbours, and output the total number of visited rooms.',
    inputFormat: 'Line 1: N, M and S (rooms, one-way doors, start room).\nNext M lines: A B — one-way door from room A into room B.',
    outputFormat: 'One integer: total number of rooms reachable from S (including room S itself).',
    constraints: ['1 <= N <= 5000', '0 <= M <= 9000', '1 <= S <= N', '1 <= A, B <= N, A != B', 'No duplicate doors'],
    samples: [
      {
        input: '7 7 1\n1 2\n2 3\n3 1\n2 4\n5 4\n4 6\n6 7',
        output: '6',
        explanation: 'Starting at room 1, DFS visits 1 -> 2 -> 3 (1 already visited), then 2 -> 4 -> 6 -> 7. Room 5 is unreachable because 5 -> 4 is one-way. Total = 6.',
      },
      {
        input: '3 2 3\n1 3\n2 3',
        output: '1',
        explanation: 'Room 3 has no outgoing doors, so only room 3 itself is reachable.',
      },
    ],
    traceSteps: [
      { step: 1, action: 'visit start room 1', state: 'at: 1', visited: '1' },
      { step: 2, action: 'traverse 1 -> 2 -> 3', state: 'at: 3', visited: '3' },
      { step: 3, action: 'branch 2 -> 4 -> 6 -> 7', state: 'at: 7', visited: '6' },
    ],
    starterCode: {
      Python: `import sys
sys.setrecursionlimit(10000)

def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, s = data[0], data[1], data[2]
    p = 3
    a = data[p:p + 2 * m:2]
    b = data[p + 1:p + 2 * m:2]

    # TODO: print how many rooms can be reached from room s (including s)

main()`,
      C: `#include <stdio.h>\nint main(void) {\n    int n, m, s;\n    scanf("%d %d %d", &n, &m, &s);\n    return 0;\n}`,
      'C++': `#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    int n, m, s;\n    cin >> n >> m >> s;\n    return 0;\n}`,
      Java: `import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        // TODO\n    }\n}`,
    },
  },
  {
    slug: 'cie2-greedy-2b-fewest-boats',
    title: 'Fewest Boats',
    difficulty: 'Beginner',
    timeLimit: '5s',
    memoryLimit: '256MB',
    points: 100,
    tags: ['cie2', 'cie2-cse', 'cie2-greedy', 'two-pointers', 'sorting', 'pairing'],
    statement:
      'N people must cross a river. Person i weighs w kg. Every boat carries at most two people, and the total weight in one boat must be at most W kg. Print the smallest number of boats needed to carry everyone across.',
    storyParagraphs: [
      'A rescue team has N evacuees waiting on a riverbank, where person i has weight w[i] kg. A fleet of identical inflatable rescue boats is available, each rated for a maximum load of W kg and physically seating at most two people.',
      'To evacuate everyone in minimum trips, the coordinator wants to pair the heaviest remaining person with the lightest remaining person whenever their combined weight does not exceed W.',
    ],
    asciiDiagram: `W = 10, weights = [3, 5, 3, 4, 8, 2]
Sorted: [2, 3, 3, 4, 5, 8]
         L              R   -> 2 + 8 = 10 <= 10 (Boat 1: {2, 8})
            L        R      -> 3 + 5 = 8  <= 10 (Boat 2: {3, 5})
               L  R         -> 3 + 4 = 7  <= 10 (Boat 3: {3, 4})`,
    visualTableTitle: 'Greedy two-pointer pairing in Sample 1',
    visualTableHeaders: ['Boat', 'Lightest (L)', 'Heaviest (R)', 'Total Weight', 'Limit (W)'],
    visualTableRows: [
      ['1', '2', '8', '10', '10'],
      ['2', '3', '5', '8', '10'],
      ['3', '3', '4', '7', '10'],
    ],
    visualTableCaption: 'All 6 people cross in 3 boats.',
    descriptionDetail:
      'Sorting the weights ascending lets you maintain two pointers: L at the lightest person and R at the heaviest. If weight[L] + weight[R] <= W, pair both into one boat and advance L; otherwise, person R must ride alone. In both cases, decrement R and increment the boat count.',
    taskDetail:
      'Given N, boat capacity W, and N integer weights, compute and print the minimum number of boats required so every person crosses the river.',
    inputFormat: 'Line 1: N and W (number of people, boat weight limit).\nLine 2: N space-separated integers, the weights of the people.',
    outputFormat: 'One integer: smallest number of boats needed.',
    constraints: ['1 <= N <= 15000', '1 <= W <= 30000', '1 <= weight[i] <= W'],
    samples: [
      {
        input: '6 10\n3 5 3 4 8 2',
        output: '3',
        explanation: 'After sorting [2, 3, 3, 4, 5, 8], optimal pairs are (2, 8), (3, 5), and (3, 4) — 3 boats.',
      },
      {
        input: '5 100\n10 20 30 40 50',
        output: '3',
        explanation: 'Pair (10, 50), (20, 40), and (30) alone — 3 boats total.',
      },
    ],
    traceSteps: [
      { step: 1, action: 'sort weights -> [2,3,3,4,5,8]', state: 'L=0, R=5', visited: '0 boats' },
      { step: 2, action: 'pair 2 + 8 <= 10', state: 'L=1, R=4', visited: '1 boat' },
      { step: 3, action: 'pair (3,5) and (3,4)', state: 'L>R', visited: '3 boats' },
    ],
    starterCode: {
      Python: `import sys

def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    w = int(data[1])
    weight = [int(tok) for tok in data[2:2 + n]]

    # TODO: print the smallest number of boats (at most two people, total weight at most W)

main()`,
      C: `#include <stdio.h>\nint main(void) {\n    int n, w;\n    scanf("%d %d", &n, &w);\n    return 0;\n}`,
      'C++': `#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    int n, w;\n    cin >> n >> w;\n    return 0;\n}`,
      Java: `import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        // TODO\n    }\n}`,
    },
  },
  {
    slug: 'cie3-graph-4a-order-of-tasks',
    title: 'Order of Tasks',
    difficulty: 'Beginner',
    timeLimit: '5s',
    memoryLimit: '256MB',
    points: 100,
    tags: ['cie3', 'cie3-cse', 'topological-sort', 'min-heap', 'dependencies'],
    statement:
      'There are N tasks numbered 1 to N. A rule u v means task u must be done before task v. Print an order of all N tasks that follows every rule, always picking the smallest-numbered ready task first. If impossible, print IMPOSSIBLE.',
    storyParagraphs: [
      'A build pipeline manages N numbered jobs (1..N) with M prerequisite rules. Each rule u -> v states that job u must finish completely before job v can begin.',
      'Whenever multiple jobs have all their prerequisites satisfied at the same time, the scheduler must deterministically pick the job with the smallest ID number first. If a circular dependency exists among any subset of jobs, no valid schedule exists.',
    ],
    asciiDiagram: `N = 5, rules: 3 -> 1, 2 -> 1, 5 -> 4
Indegrees: 1:2, 2:0, 3:0, 4:1, 5:0
Ready min-heap: [2, 3, 5] -> pop 2 -> pop 3 (unlocks 1) -> pop 1 -> pop 5 (unlocks 4) -> pop 4
Result: 2 3 1 5 4`,
    visualTableTitle: 'Kahn min-heap step trace in Sample 1',
    visualTableHeaders: ['Step', 'Min-Heap Ready', 'Picked', 'Unlocked'],
    visualTableRows: [
      ['1', '[2, 3, 5]', '2', '—'],
      ['2', '[3, 5]', '3', '1'],
      ['3', '[1, 5]', '1', '—'],
      ['4', '[5]', '5', '4'],
      ['5', '[4]', '4', '—'],
    ],
    visualTableCaption: 'Lexicographically smallest topological ordering is 2 3 1 5 4.',
    descriptionDetail:
      "Standard Kahn's algorithm with a FIFO queue produces *some* valid topological order, but not necessarily the smallest-numbered one at every step. Replacing the queue with a min-heap (priority queue) guarantees the smallest ready task is always chosen next.",
    taskDetail:
      'Compute the indegree of every task 1..N. Push all tasks with indegree 0 into a min-heap. Repeatedly pop the smallest task u, append it to the answer, and decrement indegree of each outgoing neighbour v (pushing v if its indegree becomes 0). If fewer than N tasks are output, print IMPOSSIBLE.',
    inputFormat: 'Line 1: N and M (number of tasks, number of rules).\nNext M lines: u v — task u must be completed before task v.',
    outputFormat: 'Space-separated permutation of 1..N on one line, or IMPOSSIBLE if a cycle prevents completion.',
    constraints: ['1 <= N <= 1000', '0 <= M <= 5000', '1 <= u, v <= N, u != v', 'No duplicate rules'],
    samples: [
      {
        input: '5 3\n3 1\n2 1\n5 4',
        output: '2 3 1 5 4',
        explanation: 'Initially 2, 3, 5 are ready. Pick 2, then 3 (which unlocks 1). Between 1 and 5, pick 1, then 5 (unlocks 4), then 4.',
      },
      {
        input: '3 3\n1 2\n2 3\n3 1',
        output: 'IMPOSSIBLE',
        explanation: 'Tasks 1, 2, 3 form a directed cycle, so no task ever reaches indegree 0.',
      },
    ],
    traceSteps: [
      { step: 1, action: 'init min-heap [2, 3, 5]', state: 'picked: —', visited: '0/5' },
      { step: 2, action: 'pop 2, pop 3 -> push 1', state: 'picked: 2, 3', visited: '2/5' },
      { step: 3, action: 'pop 1, pop 5, pop 4', state: 'order: 2 3 1 5 4', visited: '5/5' },
    ],
    starterCode: {
      Python: `import sys
sys.setrecursionlimit(10000)

def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    edges = []
    pos = 2
    for _ in range(m):
        edges.append((int(data[pos]), int(data[pos + 1])))
        pos += 2

    # TODO: print the order of the tasks (smallest ready task first), or IMPOSSIBLE

main()`,
      C: `#include <stdio.h>\nint main(void) {\n    int n, m;\n    scanf("%d %d", &n, &m);\n    return 0;\n}`,
      'C++': `#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    int n, m;\n    cin >> n >> m;\n    return 0;\n}`,
      Java: `import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        // TODO\n    }\n}`,
    },
  },
  {
    slug: 'cie3-dp-1b-ways-to-pay',
    title: 'Ways to Pay',
    difficulty: 'Beginner',
    timeLimit: '5s',
    memoryLimit: '256MB',
    points: 100,
    tags: ['cie3', 'cie3-cse', 'dynamic-programming', 'coin-change', 'modulo'],
    statement:
      'You have coins of M different values, and unlimited coins of each value. Print the number of different ways to pay exactly A rupees, modulo 1000000007. Order does not matter.',
    storyParagraphs: [
      'A vending machine accepts M distinct coin denominations, and you carry an unlimited supply of each denomination. You need to pay an exact total of A rupees.',
      'Two payments are considered the same combination if they use the same multiset of coins regardless of insertion order (for example, 1 + 2 and 2 + 1 are counted once). Because the total number of combinations can grow very large, report the answer modulo 10^9 + 7.',
    ],
    asciiDiagram: `Coins = {1, 2, 5}, Target A = 5
dp[0..5] initialized to [1, 0, 0, 0, 0, 0]
After coin 1: [1, 1, 1, 1, 1, 1]
After coin 2: [1, 1, 2, 2, 3, 3]
After coin 5: [1, 1, 2, 2, 3, 4]  -> Answer = 4`,
    visualTableTitle: '1D DP table evolution in Sample 1',
    visualTableHeaders: ['Coin', 'dp[0]', 'dp[1]', 'dp[2]', 'dp[3]', 'dp[4]', 'dp[5]'],
    visualTableRows: [
      ['init', '1', '0', '0', '0', '0', '0'],
      ['+1', '1', '1', '1', '1', '1', '1'],
      ['+2', '1', '1', '2', '2', '3', '3'],
      ['+5', '1', '1', '2', '2', '3', '4'],
    ],
    visualTableCaption: 'Looping coins in the outer loop counts combinations, not permutations.',
    descriptionDetail:
      'To avoid double-counting permutations like 1+2 and 2+1, iterate over each coin denomination in the outer loop and sums s from c to A in the inner loop: dp[s] = (dp[s] + dp[s - c]) % 1000000007.',
    taskDetail:
      'Given M denominations and target amount A, compute dp[A] modulo 1000000007 and print the result (0 if no combination sums to A).',
    inputFormat: 'Line 1: M and A (number of coin values, target amount).\nLine 2: M distinct integers representing the coin values.',
    outputFormat: 'One integer: number of distinct combinations modulo 1000000007.',
    constraints: ['1 <= M <= 50', '1 <= A <= 10000', '1 <= coin[i] <= 10000', 'All coin values are distinct'],
    samples: [
      {
        input: '3 5\n1 2 5',
        output: '4',
        explanation: 'The 4 distinct ways are: {5}, {2,2,1}, {2,1,1,1}, and {1,1,1,1,1}.',
      },
      {
        input: '1 3\n2',
        output: '0',
        explanation: 'With only denomination 2, it is impossible to sum to 3.',
      },
    ],
    traceSteps: [
      { step: 1, action: 'process coin 1 -> dp[0..5] = 1', state: 'dp[5]=1', visited: 'coin 1' },
      { step: 2, action: 'process coin 2 -> dp[5] += dp[3]', state: 'dp[5]=3', visited: 'coin 2' },
      { step: 3, action: 'process coin 5 -> dp[5] += dp[0]', state: 'dp[5]=4', visited: 'coin 5' },
    ],
    starterCode: {
      Python: `import sys
sys.setrecursionlimit(10000)

def main():
    data = sys.stdin.read().split()
    m, a = int(data[0]), int(data[1])
    coin = [int(x) for x in data[2:2 + m]]

    # TODO: print the number of ways to pay exactly A, modulo 1000000007

main()`,
      C: `#include <stdio.h>\nint main(void) {\n    int m, a;\n    scanf("%d %d", &m, &a);\n    return 0;\n}`,
      'C++': `#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    int m, a;\n    cin >> m >> a;\n    return 0;\n}`,
      Java: `import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        // TODO\n    }\n}`,
    },
  },
  {
    slug: 'os26-31-head-in-order',
    title: 'Head in Order',
    difficulty: 'Beginner',
    timeLimit: '2s',
    memoryLimit: '256MB',
    points: 100,
    tags: ['os26', 'operating-systems', 'disk-scheduling', 'fcfs', 'seek-time'],
    statement:
      'First-come, first-served (FCFS) disk scheduling. The head starts at cylinder head. Serve requests in arrival order. Print the total cylinders traveled and the number of direction reversals.',
    storyParagraphs: [
      'A mechanical disk drive receives a queue of n cylinder read/write requests in arrival order. Under First-Come, First-Served (FCFS) scheduling, the read/write arm services each request strictly in the order it arrived.',
      'Every time the arm changes direction (from moving inward/increasing cylinder numbers to outward/decreasing, or vice versa), the actuator incurs mechanical overhead. A zero-distance request (already at the current cylinder) travels 0 cylinders and has no direction—it neither counts as nor triggers a reversal.',
    ],
    asciiDiagram: `head = 53, queue = [98, 183, 37, 122, 14, 124, 65, 67]
53 -> 98 (+45, up) -> 183 (+85, up) -> 37 (-146, REV #1)
-> 122 (+85, REV #2) -> 14 (-108, REV #3) -> 124 (+110, REV #4)
-> 65 (-59, REV #5) -> 67 (+2, REV #6)
Total = 640 cylinders, Reversals = 6`,
    visualTableTitle: 'FCFS head movement in Sample 1',
    visualTableHeaders: ['Step', 'From -> To', 'Move', 'Direction', 'Reversals'],
    visualTableRows: [
      ['1', '53 -> 98', '45', 'Up', '0'],
      ['2', '98 -> 183', '85', 'Up', '0'],
      ['3', '183 -> 37', '146', 'Down', '1'],
      ['4', '37 -> 122', '85', 'Up', '2'],
      ['5..8', '122->14->124->65->67', '279', 'D/U/D/U', '6'],
    ],
    visualTableCaption: 'Total distance can exceed 32-bit int; always use 64-bit integers.',
    descriptionDetail:
      'Track the previous non-zero movement direction (dir = +1 for increasing cylinder, -1 for decreasing, 0 initially). When moving from cur to req: if req == cur, skip direction update; otherwise add |req - cur| to total, compute new_dir, and if dir != 0 and new_dir != dir, increment reversals before updating dir = new_dir.',
    taskDetail:
      'Given n, starting cylinder head, disk size cylinders, and n request cylinders, print two lines: total cylinders traveled, then total direction reversals.',
    inputFormat: 'Line 1: n head cylinders (requests, start cylinder, disk size).\nLine 2: n cylinder numbers in arrival order.',
    outputFormat: 'Line 1: total cylinders traveled.\nLine 2: number of direction reversals.',
    constraints: ['1 <= n <= 18000', '1 <= cylinders <= 10^9', '0 <= head, request < cylinders', 'Use 64-bit integers (sum can exceed 2^31)'],
    samples: [
      {
        input: '8 53 200\n98 183 37 122 14 124 65 67',
        output: '640\n6',
        explanation: 'Total seek distance is 45 + 85 + 146 + 85 + 108 + 110 + 59 + 2 = 640 with 6 reversals.',
      },
      {
        input: '3 10 100\n20 30 40',
        output: '30\n0',
        explanation: 'Monotonically increasing moves 10 -> 20 -> 30 -> 40 travel 30 cylinders with 0 reversals.',
      },
    ],
    traceSteps: [
      { step: 1, action: 'head starts at 53', state: 'at: 53', visited: 'moved: 0' },
      { step: 2, action: '53 -> 98 -> 183 (Up)', state: 'at: 183', visited: 'moved: 130' },
      { step: 3, action: 'finish queue at 67', state: 'at: 67', visited: '640 / 6 rev' },
    ],
    starterCode: {
      Python: `import sys

def main():
    data = sys.stdin.read().split()
    n = int(data[0]); head = int(data[1]); cyl = int(data[2])
    reqs = [int(x) for x in data[3:3 + n]]
    # TODO: total movement, then reversals.

main()`,
      C: `#include <stdio.h>\nint main(void) {\n    long long n, head, cyl;\n    scanf("%lld %lld %lld", &n, &head, &cyl);\n    return 0;\n}`,
      'C++': `#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    long long n, head, cyl;\n    cin >> n >> head >> cyl;\n    return 0;\n}`,
      Java: `import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        // TODO\n    }\n}`,
    },
  },
  {
    slug: 'os26-32-follow-the-fat-chain',
    title: 'Follow the FAT Chain',
    difficulty: 'Beginner',
    timeLimit: '2s',
    memoryLimit: '256MB',
    points: 100,
    tags: ['os26', 'operating-systems', 'file-systems', 'fat', 'linked-allocation', 'fsck'],
    statement:
      'A USB stick formatted with FAT stores every file as a chain of blocks. Walk each file chain from its start block, detect RANGE / FREE b / LOOP errors or clean EOF, and count lost clusters.',
    storyParagraphs: [
      'A USB stick formatted with FAT stores every file as a chain of blocks. The File Allocation Table has one entry per block: the number of the next block in that file, an end-of-file marker (-1), or a mark saying the block is free (-2). A directory entry only records a file’s first block.',
      'Pull the stick out mid-write and the table can end up damaged: chains that loop, chains that wander into free space, or blocks marked in use that no file reaches. You are writing the core of a file-system checker (fsck).',
    ],
    asciiDiagram: `block:  0   1   2     3   4    5    6
FAT:    3   4   free  5   end  end  end

file A starts at 0:   0 -> 3 -> 5 -> end      3 blocks: 0 3 5
file B starts at 1:   1 -> 4 -> end           2 blocks: 1 4

block 2 is free. Block 6 says "end of file" - it is in use -
but no file's chain ever reaches it: 1 lost cluster.`,
    visualTableTitle: 'The table in the sample',
    visualTableHeaders: ['block', '0', '1', '2', '3', '4', '5', '6'],
    visualTableRows: [
      ['FAT', '3', '4', 'free', '5', 'end', 'end', 'end'],
      ['file', 'A', 'B', '—', 'A', 'B', 'A', 'lost'],
    ],
    visualTableCaption: 'Block 6 is in use but unreachable — a lost cluster.',
    descriptionDetail:
      'The directory only knows where each file begins; the table says where each block leads. Walking the two chains touches blocks 0, 3, 5, 1 and 4. Block 2 is free, which is fine. Block 6 is marked as part of a file, yet nothing points to it — space that is neither usable nor reachable until a checker reclaims it.',
    taskDetail:
      'The table has one entry per block 0..n-1: a block number, -1 for end of file, or -2 for free. For each file, follow its chain from its start block and print either k b1 b2 ... bk (clean EOF), RANGE (block outside 0..n-1), FREE b (reaches free block b), or LOOP (revisits a block on this chain). Finally print the number of lost clusters: blocks whose entry is not -2 and which are not reachable by any file chain.',
    inputFormat: 'Line 1: n q   (number of blocks, number of files)\nLine 2: n FAT entries for blocks 0..n-1\nLine 3: q start blocks, one per file',
    outputFormat:
      "One line per file, in input order:\n  k b1 b2 ... bk   the chain's k blocks, if it reaches -1 cleanly\n  RANGE            if the chain reaches a block number outside 0..n-1\n  FREE b           if the chain reaches free block b\n  LOOP             if the chain revisits a block\nThen one final line: the number of lost clusters.",
    constraints: [
      '1 <= n <= 12000',
      '1 <= q <= 200',
      'Each FAT entry is -2 (free), -1 (EOF), or >= 0 (may be out of range).',
      'Every valid block visited on any chain (even one that later fails) is REACHABLE.',
      'A lost cluster is a block whose entry is not -2 and which is not reachable.',
    ],
    samples: [
      {
        input: '7 2\n3 4 -2 5 -1 -1 -1\n0 1',
        output: '3 0 3 5\n2 1 4\n1',
        explanation:
          'File A starts at 0 -> 3 -> 5 -> -1 (3 blocks: 0 3 5). File B starts at 1 -> 4 -> -1 (2 blocks: 1 4). Block 2 is free (-2). Block 6 is -1 (in use) but unreachable -> 1 lost cluster.',
      },
      {
        input: '4 1\n1 2 -1 -2\n0',
        output: '3 0 1 2\n0',
        explanation: 'File reaches 0 -> 1 -> 2 -> -1 cleanly; block 3 is free (-2), so 0 lost clusters.',
      },
    ],
    traceSteps: [
      { step: 1, action: 'follow block b0', state: 'at: b0', visited: '1' },
      { step: 2, action: 'follow block b3', state: 'at: b3', visited: '2' },
      { step: 3, action: 'follow block b5 -> EOF', state: 'at: b5', visited: '3' },
    ],
    starterCode: {
      Python: `import sys

def main():
    data = sys.stdin.read().split()
    n = int(data[0]); q = int(data[1])
    fat = [int(x) for x in data[2:2 + n]]
    starts = [int(x) for x in data[2 + n:2 + n + q]]
    # TODO: walk each chain; print the blocks or the problem; then lost clusters.

main()`,
      C: `#include <stdio.h>

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    /* TODO: read the FAT and the start blocks; walk each chain. */
    return 0;
}`,
      'C++': `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, q;
    if (!(cin >> n >> q)) return 0;
    // TODO: read the FAT and the start blocks; walk each chain.
    return 0;
}`,
      Java: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        // TODO: read n, q, the FAT and the start blocks; walk each chain.
    }
}`,
    },
  },
];
