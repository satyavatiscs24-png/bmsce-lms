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
  inputFormat: string;
  outputFormat: string;
  constraints: string[];
  samples: { input: string; output: string; explanation?: string }[];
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

// 6 Exact Coding Problems from lms.bmsce.in
export const EXAM_CODING_PROBLEMS: ExamCodingProblem[] = [
  {
    slug: 'cie2-dfs-4a-rooms-you-can-reach',
    title: 'Rooms You Can Reach',
    difficulty: 'Beginner',
    timeLimit: '5s',
    memoryLimit: '256MB',
    points: 100,
    tags: ['cie2', 'dfs', 'reachability', 'directed'],
    statement:
      'A museum has N rooms numbered 1 to N and M one-way doors. The door A B lets a visitor go from room A into room B, but not back. A visitor starts in room S and may walk through doors as long as they like. Your task: print how many rooms the visitor can reach, counting room S itself. Doors only work in the given direction.',
    inputFormat: 'Line 1: N, M and S (rooms, doors, start room). Next M lines: A B — one-way door from A into B.',
    outputFormat: 'One integer: number of rooms reachable from S (including S).',
    constraints: ['1 <= N <= 5000', '0 <= M <= 9000', '1 <= S <= N', '1 <= A, B <= N, A != B'],
    samples: [
      { input: '7 7 1\n1 2\n2 3\n3 1\n2 4\n5 4\n4 6\n6 7', output: '6', explanation: 'Reachable rooms from 1: 1, 2, 3, 4, 6, 7.' },
      { input: '3 2 3\n1 3\n2 3', output: '1' },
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
    tags: ['cie2', 'greedy', 'boats-to-save-people', 'pairing'],
    statement:
      'N people must cross a river. Person i weighs w kg. Every boat carries at most two people, and the total weight in one boat must be at most W kg. No person weighs more than W. Print the smallest number of boats needed to carry everyone across.',
    inputFormat: 'Line 1: N and W. Line 2: N integers, weights of the people.',
    outputFormat: 'One integer: smallest number of boats.',
    constraints: ['1 <= N <= 15000', '1 <= W <= 30000', '1 <= w <= W'],
    samples: [
      { input: '6 10\n3 5 3 4 8 2', output: '3', explanation: 'Pair (8,2), (5,3), (4,3) -> 3 boats.' },
      { input: '5 100\n10 20 30 40 50', output: '3' },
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
    tags: ['cie3', 'topological-sort', 'ordering', 'dependencies'],
    statement:
      'There are N tasks numbered 1 to N. A rule u v means task u must be done before task v. Print an order of all N tasks that follows every rule. Whenever more than one task is ready, do the smallest-numbered one first. If the rules make this impossible, print IMPOSSIBLE.',
    inputFormat: 'Line 1: N and M (number of rules). Next M lines: u v — task u before v.',
    outputFormat: 'The N tasks in order on one line, or IMPOSSIBLE.',
    constraints: ['1 <= N <= 1000', '0 <= M <= 5000', 'u != v', 'No rule given twice'],
    samples: [{ input: '5 3\n3 1\n2 1\n5 4', output: '2 3 1 5 4' }],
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
    tags: ['cie3', 'dynamic-programming', 'counting', 'modulo', 'coins'],
    statement:
      'You have coins of M different values, and as many coins of each value as you like. You must pay exactly A rupees. Print the number of different ways to pay, modulo 1000000007. The order of the coins does not matter: 1 + 2 and 2 + 1 are the same way.',
    inputFormat: 'Line 1: M and A. Line 2: the M coin values.',
    outputFormat: 'One integer: number of ways modulo 1000000007 (0 if A cannot be paid).',
    constraints: ['1 <= M <= 50', '1 <= A <= 10000', '1 <= coin value <= 10000'],
    samples: [{ input: '3 5\n1 2 5', output: '4', explanation: '5, 2+2+1, 2+1+1+1, 1+1+1+1+1.' }],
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
    tags: ['os26', 'operating-systems', 'disk-scheduling', 'fcfs'],
    statement:
      'First-come, first-served (FCFS) disk scheduling. The head starts at cylinder head. Serve requests in the order given. Print the total number of cylinders the head travels, then the number of times it reverses direction. A move to the cylinder the head is already on travels 0 and has no direction; zero-length moves are skipped when deciding direction.',
    inputFormat: 'Line 1: n head cylinders (requests, start cylinder, disk size). Line 2: n cylinder numbers in arrival order.',
    outputFormat: 'Line 1: total cylinders traveled. Line 2: number of direction reversals.',
    constraints: ['1 <= n <= 18000', '1 <= cylinders <= 10^9', '0 <= head, request < cylinders'],
    samples: [
      { input: '8 53 200\n98 183 37 122 14 124 65 67', output: '640\n6' },
      { input: '3 10 100\n20 30 40', output: '30\n0' },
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
    tags: ['os26', 'operating-systems', 'fat', 'linked-allocation', 'fsck'],
    statement:
      'FAT table has one entry per block 0..n-1: a block number, -1 (end of file), or -2 (free). For each of q files, follow its chain from its start block and print either k b1 b2 ... bk (if clean EOF), RANGE (block outside 0..n-1), FREE b (reaches free block b), or LOOP (revisits a block on this chain). Then print the number of lost clusters (blocks whose entry is not -2 and which are not reachable by any chain, including chains that later fail).',
    inputFormat: 'Line 1: n q. Line 2: n FAT entries for 0..n-1. Line 3: q start blocks.',
    outputFormat: 'One line per file (k b1 ... bk, RANGE, FREE b, or LOOP), then final line: lost clusters count.',
    constraints: ['1 <= n <= 12000', '1 <= q <= 200'],
    samples: [
      { input: '7 2\n3 4 -2 5 -1 -1 -1\n0 1', output: '3 0 3 5\n2 1 4\n1' },
      { input: '4 1\n1 2 -1 -2\n0', output: '3 0 1 2\n0' },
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
