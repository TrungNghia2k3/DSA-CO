export const DSA_ROADMAP_SOURCE = {
    title: 'Complete Roadmap to Learn DSA from Scratch',
    source: 'GeeksforGeeks',
    url: 'https://www.geeksforgeeks.org/dsa/complete-roadmap-to-learn-dsa-from-scratch/',
};

export const dsaRoadmapSteps = [
    {
        id: 'step-1-language',
        stepNumber: 1,
        title: 'Learn a Programming Language & Core Basics',
        phase: 'Foundation',
        duration: '1–2 Weeks',
        summary:
            'Pick one language (C++, Java, Python, or JavaScript) and get comfortable writing clean code before jumping into data structures.',
        topics: [
            {
                id: 'lang-syntax',
                name: 'Syntax, Variables, Data Types & Operators',
                detail: 'Input/output, primitive types, expressions, and type conversions.',
            },
            {
                id: 'lang-control-flow',
                name: 'Control Structures & Loops',
                detail: 'if-else branching, switch statements, for/while loops, and break/continue.',
            },
            {
                id: 'lang-functions',
                name: 'Functions, Scope & Modularity',
                detail: 'Parameters, return values, pass-by-value vs reference, and call stack basics.',
            },
            {
                id: 'lang-oop',
                name: 'Object-Oriented Programming (OOP) & Standard Library',
                detail: 'Classes, objects, collections (List/Array, Map/Dict, Set), and built-in utilities.',
            },
        ],
    },
    {
        id: 'step-2-complexity',
        stepNumber: 2,
        title: 'Learn Time & Space Complexity Analysis',
        phase: 'Analysis',
        duration: '3–5 Days',
        summary:
            'Measure how your code scales with input size so you can compare brute-force and optimal solutions objectively.',
        topics: [
            {
                id: 'comp-asymptotic',
                name: 'Asymptotic Notations (Big-O, Big-Ω, Big-Θ)',
                detail: 'Upper, lower, and tight bounds for algorithm growth rates.',
            },
            {
                id: 'comp-cases',
                name: 'Best, Average & Worst-Case Analysis',
                detail: 'Recognizing O(1), O(log n), O(n), O(n log n), O(n²), and O(2ⁿ) patterns.',
            },
            {
                id: 'comp-space',
                name: 'Auxiliary Space & Recursion Stack Space',
                detail: 'Accounting for extra data structures and recursive call depth.',
            },
        ],
    },
    {
        id: 'step-3-linear-ds',
        stepNumber: 3,
        title: 'Master Logic Building & Linear Data Structures',
        phase: 'Core Data Structures',
        duration: '3–4 Weeks',
        summary:
            'Build problem-solving instincts with math/bits and master sequential structures that appear in most coding interviews.',
        topics: [
            {
                id: 'ds-math-bits',
                name: 'Logic Building, Mathematics & Bit Manipulation',
                detail: 'Primes, GCD/LCM, modular arithmetic, and bitwise operations (AND, OR, XOR, shifts).',
            },
            {
                id: 'ds-arrays',
                name: 'Arrays & Strings',
                detail: '1D/2D arrays, dynamic arrays, prefix sums, and string manipulation.',
                algorithmName: 'Array',
            },
            {
                id: 'ds-two-pointers-window',
                name: 'Two Pointers & Sliding Window',
                detail: 'Optimizing O(n²) subarray and pair problems down to linear O(n) time.',
                algorithmName: 'Sliding Window',
            },
            {
                id: 'ds-linked-list',
                name: 'Linked Lists & Cycle Detection',
                detail: 'Singly, doubly, and circular linked lists; reversal and fast/slow pointers.',
                algorithmName: 'Linked List',
            },
            {
                id: 'ds-stack',
                name: 'Stack (LIFO)',
                detail: 'Push/pop operations, balanced parentheses, monotonic stacks, and expression evaluation.',
                algorithmName: 'Stack',
            },
            {
                id: 'ds-queue',
                name: 'Queue & Deque (FIFO)',
                detail: 'Circular queues, double-ended queues, and sliding-window maximums.',
                algorithmName: 'Queue',
            },
            {
                id: 'ds-hashing',
                name: 'Hashing, Hash Tables & Frequency Maps',
                detail: 'Hash functions, collision handling, and O(1) average lookup patterns.',
                algorithmName: 'Hash Table',
            },
        ],
    },
    {
        id: 'step-4-core-algos',
        stepNumber: 4,
        title: 'Learn Core Algorithmic Paradigms',
        phase: 'Core Algorithms',
        duration: '2–3 Weeks',
        summary:
            'Master searching, sorting, recursion, and systematic search techniques used to design efficient solutions.',
        topics: [
            {
                id: 'algo-searching',
                name: 'Searching Algorithms (Linear & Binary Search)',
                detail: 'Standard binary search, lower/upper bounds, rotated arrays, and binary search on answer.',
                algorithmName: 'Binary Search',
            },
            {
                id: 'algo-sorting',
                name: 'Sorting Algorithms',
                detail: 'Bubble, Selection, Insertion, Merge Sort, Quick Sort, and Heap Sort trade-offs.',
                algorithmName: 'Bubble Sort',
            },
            {
                id: 'algo-recursion',
                name: 'Recursion & Divide and Conquer',
                detail: 'Base cases, recurrence relations, recursion trees, and subproblem decomposition.',
                algorithmName: 'Recursion',
            },
            {
                id: 'algo-backtracking',
                name: 'Backtracking',
                detail: 'Exploring decision trees with pruning: Permutations, Subsets, N-Queens, Sudoku.',
                algorithmName: 'Backtracking',
            },
            {
                id: 'algo-greedy',
                name: 'Greedy Algorithms',
                detail: 'Local optimal choices for intervals, job scheduling, Huffman coding, and fractional knapsack.',
            },
        ],
    },
    {
        id: 'step-5-nonlinear-ds',
        stepNumber: 5,
        title: 'Dive into Non-Linear & Advanced Data Structures',
        phase: 'Hierarchical & Network',
        duration: '4–5 Weeks',
        summary:
            'Tackle trees, heaps, graphs, and specialized range/prefix structures frequently tested in medium and hard problems.',
        topics: [
            {
                id: 'nl-trees',
                name: 'Binary Trees & Binary Search Trees (BST)',
                detail: 'DFS traversals (Inorder, Preorder, Postorder), BFS level-order, LCA, and balanced BSTs (AVL).',
            },
            {
                id: 'nl-heaps',
                name: 'Heaps & Priority Queues',
                detail: 'Min-heap, max-heap, heapify, top-K elements, and merging K sorted streams.',
            },
            {
                id: 'nl-graphs',
                name: 'Graphs (BFS, DFS, Shortest Path & MST)',
                detail: 'Adjacency lists, topological sort, cycle detection, Dijkstra, Bellman-Ford, Prim, and Kruskal.',
            },
            {
                id: 'nl-advanced-ds',
                name: 'Tries, Disjoint Set Union (DSU) & Segment Trees',
                detail: 'Prefix trees for strings, Union-Find for connectivity, and Segment/Fenwick trees for range queries.',
            },
        ],
    },
    {
        id: 'step-6-dp-practice',
        stepNumber: 6,
        title: 'Master Dynamic Programming, Practice & Compete',
        phase: 'Mastery',
        duration: 'Ongoing',
        summary:
            'Consolidate everything through Dynamic Programming patterns, classic CS problems, daily problem-solving, and timed contests.',
        topics: [
            {
                id: 'dp-fundamentals',
                name: 'Dynamic Programming (Memoization & Tabulation)',
                detail: 'Overlapping subproblems, optimal substructure, 1D/2D DP, Knapsack, LCS, and Edit Distance.',
            },
            {
                id: 'practice-problems',
                name: 'Topic-Wise Problem Practice (Easy → Medium → Hard)',
                detail: 'Solve 15–20 curated problems per topic and repeat typing key templates to lock in patterns.',
                route: 'problem',
                routeLabel: 'Practice Problems',
            },
            {
                id: 'practice-classic',
                name: 'Study Classic Computer Science Problems',
                detail: 'Explore timeless problems like Tower of Hanoi, N-Queens, TSP, Knapsack, and Shortest Paths.',
                route: 'classic-problem',
                routeLabel: 'Classic Problems',
            },
            {
                id: 'practice-compete',
                name: 'Timed Contests & Mock Interviews',
                detail: 'Build speed, debugging accuracy, and confidence under real interview time limits.',
            },
        ],
    },
];

export const dsaRoadmapTips = [
    {
        title: 'Consistency Over Intensity',
        description: 'Practice 1–2 problems every day instead of cramming for hours once a week.',
    },
    {
        title: 'Learn Then Immediately Apply',
        description: 'Right after studying a topic (e.g., Sliding Window or Stack), solve problems tagged with it.',
    },
    {
        title: 'Re-type & Review Patterns',
        description: 'Use Typing Practice on solutions to build muscle memory and revisit tricky problems after a few days.',
    },
];
