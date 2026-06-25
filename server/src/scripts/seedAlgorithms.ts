import 'dotenv/config';
import mongoose from 'mongoose';
import { Algorithm } from '../models/Algorithm.model';
import { connectDB } from '../config/db';
import { logger } from '../utils/logger';

const algorithms = [
  {
    slug: 'bubble-sort',
    name: 'Bubble Sort',
    category: 'sorting' as const,
    description: 'Repeatedly swaps adjacent elements if they are in wrong order.',
    explanation: 'Bubble Sort iterates through the list, comparing adjacent pairs and swapping them when out of order. After each pass, the largest unsorted element bubbles to its correct position.',
    pseudocode: `for i = 0 to n-2
  for j = 0 to n-i-2
    if arr[j] > arr[j+1]
      swap arr[j], arr[j+1]`,
    timeComplexity: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)' },
    spaceComplexity: 'O(1)',
    advantages: ['Simple to implement', 'In-place sorting', 'Stable'],
    disadvantages: ['Very slow for large inputs', 'Many redundant comparisons'],
    useCases: ['Educational purposes', 'Small datasets', 'Nearly sorted data (optimized variant)'],
    interviewNotes: ['Often asked as warm-up', 'Know how to optimize with early exit flag'],
    defaultInput: [64, 34, 25, 12, 22, 11, 90],
  },
  {
    slug: 'selection-sort',
    name: 'Selection Sort',
    category: 'sorting' as const,
    description: 'Selects the minimum element and places it at the beginning.',
    explanation: 'Selection Sort divides the array into sorted and unsorted regions. It repeatedly finds the minimum from the unsorted region and swaps it with the first unsorted element.',
    pseudocode: `for i = 0 to n-2
  minIdx = i
  for j = i+1 to n-1
    if arr[j] < arr[minIdx]
      minIdx = j
  swap arr[i], arr[minIdx]`,
    timeComplexity: { best: 'O(n²)', average: 'O(n²)', worst: 'O(n²)' },
    spaceComplexity: 'O(1)',
    advantages: ['Minimal swaps', 'In-place', 'Simple'],
    disadvantages: ['Quadratic time always', 'Not stable by default'],
    useCases: ['When memory writes are expensive'],
    interviewNotes: ['Compare swap count vs insertion sort'],
    defaultInput: [29, 10, 14, 37, 13],
  },
  {
    slug: 'insertion-sort',
    name: 'Insertion Sort',
    category: 'sorting' as const,
    description: 'Builds sorted array one element at a time by inserting into correct position.',
    explanation: 'Insertion Sort picks each element and inserts it into the already sorted portion by shifting larger elements to the right.',
    pseudocode: `for i = 1 to n-1
  key = arr[i]
  j = i - 1
  while j >= 0 and arr[j] > key
    arr[j+1] = arr[j]
    j--
  arr[j+1] = key`,
    timeComplexity: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)' },
    spaceComplexity: 'O(1)',
    advantages: ['Efficient for small/nearly sorted data', 'Stable', 'Online algorithm'],
    disadvantages: ['Poor on large random inputs'],
    useCases: ['Hybrid sort sub-routine (Tim Sort)', 'Small arrays'],
    interviewNotes: ['Used in practice inside quicksort for small subarrays'],
    defaultInput: [5, 2, 4, 6, 1, 3],
  },
  {
    slug: 'merge-sort',
    name: 'Merge Sort',
    category: 'sorting' as const,
    description: 'Divide-and-conquer algorithm that merges sorted halves.',
    explanation: 'Merge Sort recursively splits the array in half until subarrays of size 1, then merges them back in sorted order.',
    pseudocode: `mergeSort(arr, left, right):
  if left < right
    mid = (left + right) / 2
    mergeSort(arr, left, mid)
    mergeSort(arr, mid+1, right)
    merge(arr, left, mid, right)`,
    timeComplexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)' },
    spaceComplexity: 'O(n)',
    advantages: ['Stable', 'Predictable performance', 'Good for linked lists'],
    disadvantages: ['Extra space required', 'Not in-place'],
    useCases: ['External sorting', 'Large datasets', 'Stable sort requirement'],
    interviewNotes: ['Know merge step implementation', 'Compare with quicksort'],
    defaultInput: [38, 27, 43, 3, 9, 82, 10],
  },
  {
    slug: 'quick-sort',
    name: 'Quick Sort',
    category: 'sorting' as const,
    description: 'Partition-based divide-and-conquer sort using a pivot.',
    explanation: 'Quick Sort picks a pivot, partitions the array so elements less than pivot are left and greater are right, then recursively sorts subarrays.',
    pseudocode: `quickSort(arr, low, high):
  if low < high
    pi = partition(arr, low, high)
    quickSort(arr, low, pi-1)
    quickSort(arr, pi+1, high)`,
    timeComplexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n²)' },
    spaceComplexity: 'O(log n)',
    advantages: ['Fast in practice', 'In-place', 'Cache friendly'],
    disadvantages: ['Worst case quadratic', 'Not stable'],
    useCases: ['General-purpose sorting', 'Standard library implementations'],
    interviewNotes: ['Pivot selection strategies', '3-way partition for duplicates'],
    defaultInput: [10, 7, 8, 9, 1, 5],
  },
  {
    slug: 'heap-sort',
    name: 'Heap Sort',
    category: 'sorting' as const,
    description: 'Uses binary heap to sort elements in-place.',
    explanation: 'Heap Sort builds a max heap from the array, then repeatedly extracts the maximum to the end and heapifies the remaining portion.',
    pseudocode: `buildMaxHeap(arr)
for i = n-1 down to 1
  swap arr[0], arr[i]
  heapify(arr, 0, i)`,
    timeComplexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)' },
    spaceComplexity: 'O(1)',
    advantages: ['Guaranteed O(n log n)', 'In-place'],
    disadvantages: ['Not stable', 'Slower than quicksort in practice'],
    useCases: ['Priority queue operations', 'When worst-case matters'],
    interviewNotes: ['Relate to heap data structure', 'Know heapify complexity'],
    defaultInput: [12, 11, 13, 5, 6, 7],
  },
  {
    slug: 'bfs',
    name: 'Breadth-First Search',
    category: 'graph' as const,
    description: 'Explores graph level by level using a queue.',
    explanation: 'BFS starts at a source node and visits all neighbors before moving to the next level, ideal for shortest path in unweighted graphs.',
    pseudocode: `queue = [start]
visited = {start}
while queue not empty
  node = queue.dequeue()
  for neighbor in adj[node]
    if neighbor not in visited
      visited.add(neighbor)
      queue.enqueue(neighbor)`,
    timeComplexity: { best: 'O(V+E)', average: 'O(V+E)', worst: 'O(V+E)' },
    spaceComplexity: 'O(V)',
    advantages: ['Finds shortest path in unweighted graphs', 'Simple'],
    disadvantages: ['High memory for wide graphs'],
    useCases: ['Social networks', 'GPS routing', 'Web crawlers'],
    interviewNotes: ['BFS vs DFS tradeoffs', 'When to use each'],
    defaultInput: { nodes: ['A', 'B', 'C', 'D'], edges: [{ from: 'A', to: 'B' }, { from: 'A', to: 'C' }, { from: 'B', to: 'D' }], start: 'A' },
  },
  {
    slug: 'dfs',
    name: 'Depth-First Search',
    category: 'graph' as const,
    description: 'Explores as far as possible along each branch before backtracking.',
    explanation: 'DFS uses recursion or a stack to dive deep into a path before exploring alternatives.',
    pseudocode: `dfs(node, visited):
  visited.add(node)
  for neighbor in adj[node]
    if neighbor not in visited
      dfs(neighbor, visited)`,
    timeComplexity: { best: 'O(V+E)', average: 'O(V+E)', worst: 'O(V+E)' },
    spaceComplexity: 'O(V)',
    advantages: ['Low memory for deep narrow graphs', 'Detects cycles'],
    disadvantages: ['May not find shortest path'],
    useCases: ['Topological sort', 'Maze solving', 'Connected components'],
    interviewNotes: ['Iterative vs recursive DFS'],
    defaultInput: { nodes: ['A', 'B', 'C', 'D'], edges: [{ from: 'A', to: 'B' }, { from: 'A', to: 'C' }, { from: 'B', to: 'D' }], start: 'A' },
  },
  {
    slug: 'bst',
    name: 'Binary Search Tree',
    category: 'tree' as const,
    description: 'Ordered binary tree where left < node < right.',
    explanation: 'BST insertion compares the new value with each node and goes left or right until finding an empty spot.',
    pseudocode: `insert(node, value):
  if node is null return new Node(value)
  if value < node.val insert(node.left, value)
  else if value > node.val insert(node.right, value)
  return node`,
    timeComplexity: { best: 'O(log n)', average: 'O(log n)', worst: 'O(n)' },
    spaceComplexity: 'O(n)',
    advantages: ['Efficient search/insert when balanced', 'Ordered traversal'],
    disadvantages: ['Degenerates to linked list if unbalanced'],
    useCases: ['Dynamic ordered sets', 'Database indexes'],
    interviewNotes: ['Know deletion cases', 'Compare with AVL/Red-Black'],
    defaultInput: { values: [8, 3, 10, 1, 6, 14, 4, 7, 13] },
  },
];

async function seed() {
  await connectDB();
  for (const algo of algorithms) {
    await Algorithm.findOneAndUpdate({ slug: algo.slug }, algo, { upsert: true, new: true });
    logger.info(`Seeded: ${algo.slug}`);
  }
  logger.info('Algorithm seed complete');
  await mongoose.disconnect();
}

seed().catch((err) => {
  logger.error('Seed failed', { err });
  process.exit(1);
});
