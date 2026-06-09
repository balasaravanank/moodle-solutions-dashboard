# Java M-10 - Coding Solutions

Generated on: 6/9/2026, 9:08:53 PM
Total Quizzes Scraped: 7

## Table of Contents
- [](#)
- [](#)
- [](#)
- [](#)
- [](#)
- [](#)
- [](#)

---

## 
- **Section**: M10T01-Tree Data structure, Types of trees, Binary Trees, Tree Traversal- Inorder, preorder, postorder
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=22457)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=288412&cmid=22457&showall=1)

### Question 1

**Question Text:**
> Given two integer arrays preorder and inorder where preorder is the preorder traversal of a binary tree and inorder is the inorder traversal of the same tree, construct and return the binary tree.
>  
> Example 1:
> 
> Input: preorder = [3,9,20,15,7], inorder = [9,3,15,20,7]
> Output: [3,9,20,null,null,15,7]
> 
> Example 2:
> Input: preorder = [-1], inorder = [-1]
> Output: [-1]For example:
> 
> 
> Input
> Result
> 
> 
> 
> 3 9 20 15 7
> 9 3 15 20 7
> [3, 9, 20, null, null, 15, 7]
> 
> 
> -1
> -1
> [-1]
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 3 9 20 15 7<br>9 3 15 20 7 | [3, 9, 20, null, null, 15, 7] |
| -1<br>-1 | [-1] |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

class TreeNode {
    int val;
    TreeNode left, right;
    TreeNode(int x) {
        val = x;
    }
}

public class ConstructBinaryTree {
    private int preIndex;
    private Map<Integer, Integer> inorderIndexMap;
    public TreeNode buildTree(int[] preorder, int[] inorder) {
        //Type your code
        if (preorder == null || inorder == null || preorder.length == 0) {
            return null;
        }
        preIndex = 0;
        inorderIndexMap = new HashMap<>();
        for (int i = 0; i < inorder.length; i++) {
            inorderIndexMap.put(inorder[i], i);
        }
        return buildSubTree(preorder, 0, inorder.length - 1);
    }
    private TreeNode buildSubTree(int[] preorder, int inLeft, int inRight) {
        if (inLeft > inRight) return null;
        int rootVal = preorder[preIndex++];
        TreeNode root = new TreeNode(rootVal);

        int index = inorderIndexMap.get(rootVal);

        root.left = buildSubTree(preorder, inLeft, index - 1);
        root.right = buildSubTree(preorder, index + 1, inRight);

        return root;
    }
    public List<String> levelOrder(TreeNode root) {
        List<String> result = new ArrayList<>();
        if (root == null) return result;

        Queue<TreeNode> queue = new LinkedList<>();
        queue.offer(root);

        while (!queue.isEmpty()) {
            TreeNode curr = queue.poll();
            if (curr == null) {
                result.add("null");
                continue;
            }
            result.add(String.valueOf(curr.val));
            queue.offer(curr.left);
            queue.offer(curr.right);
        }

        // Remove trailing "null"s
        int i = result.size() - 1;
        while (i >= 0 && result.get(i).equals("null")) {
            result.remove(i--);
        }

        return result;
    }

    private static int[] parseInput(String line) {
        if (line.trim().isEmpty()) return new int[0];
        String[] parts = line.trim().split("\\s+");
        int[] res = new int[parts.length];
        for (int i = 0; i < parts.length; i++) {
            res[i] = Integer.parseInt(parts[i]);
        }
        return res;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ConstructBinaryTree solution = new ConstructBinaryTree();
        int[] preorder = parseInput(sc.nextLine());
        int[] inorder = parseInput(sc.nextLine());
        TreeNode root = solution.buildTree(preorder, inorder);
        List<String> levelOrderOutput = solution.levelOrder(root);

        System.out.println(levelOrderOutput);
    }
}
```

### Question 2

**Question Text:**
> Given the root of a binary tree, return the inorder traversal of its nodes' values.(Use Iterative method)
>  
> Example 1:
> 
> Input: root = [1,null,2,3]
> Output: [1,3,2]
> Explanation:
> 
> 
> Example 2:
> 
> Input: root = [1,2,3,4,5,null,8,null,null,6,7,9]
> Output: [4,2,6,5,7,1,3,9,8]
> Explanation:
> 
> 
> Example 3:
> 
> Input: root = []
> Output: []
> 
> Example 4:
> 
> Input: root = [1]
> Output: [1]
> 
>  
> Constraints:
> 
> The number of nodes in the tree is in the range [0, 100].
> -100 <= Node.val <= 100
> For example:
> 
> 
> Input
> Result
> 
> 
> 
> 1 null 2 3
> [1, 3, 2]
> 
> 
> 1 2 3 4 5
> [4, 2, 5, 1, 3]
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 1 null 2 3 | [1, 3, 2] |
| 1 2 3 4 5 | [4, 2, 5, 1, 3] |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

class TreeNode {
    int val;
    TreeNode left, right;
    TreeNode(int x) {
        val = x;
    }
}

public class InorderRecursive {

    // Build tree from user input (level-order)
    public static TreeNode buildTree(String[] input) {
        if (input.length == 0 || input[0].equals("null")) return null;

        TreeNode root = new TreeNode(Integer.parseInt(input[0]));
        Queue<TreeNode> queue = new LinkedList<>();
        queue.offer(root);
        int i = 1;

        while (i < input.length) {
            TreeNode current = queue.poll();

            if (i < input.length && !input[i].equals("null")) {
                current.left = new TreeNode(Integer.parseInt(input[i]));
                queue.offer(current.left);
            }
            i++;

            if (i < input.length && !input[i].equals("null")) {
                current.right = new TreeNode(Integer.parseInt(input[i]));
                queue.offer(current.right);
            }
            i++;
        }

        return root;
    }

    // Recursive inorder traversal
    public static void inorder(TreeNode root, List<Integer> result) {
        //Type your code
        if (root == null) return;

        inorder(root.left, result);   // Left
        result.add(root.val);         // Root
        inorder(root.right, result); 
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String line = sc.nextLine();
        String[] input = line.trim().split("\\s+");

        TreeNode root = buildTree(input);

        List<Integer> result = new ArrayList<>();
        inorder(root, result);

        System.out.println(result);
    }
}
```

### Question 3

**Question Text:**
> Given the root of a binary tree, return the inorder traversal of its nodes' values.
>  
> Example 1:
> 
> Input: root = [1,null,2,3]
> Output: [1,3,2]
> Explanation:
> 
> 
> Example 2:
> 
> Input: root = [1,2,3,4,5,null,8,null,null,6,7,9]
> Output: [4,2,6,5,7,1,3,9,8]
> Explanation:
> 
> 
> Example 3:
> 
> Input: root = []
> Output: []
> 
> Example 4:
> 
> Input: root = [1]
> Output: [1]
> 
>  
> Constraints:
> 
> The number of nodes in the tree is in the range [0, 100].
> -100 <= Node.val <= 100
> For example:
> 
> 
> Input
> Result
> 
> 
> 
> 1 null 2 3
> [1, 3, 2]
> 
> 
> 1 2 3 4 5
> [4, 2, 5, 1, 3]
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 1 null 2 3 | [1, 3, 2] |
| 1 2 3 4 5 | [4, 2, 5, 1, 3] |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

class TreeNode {
    int val;
    TreeNode left, right;
    TreeNode(int x) {
        val = x;
    }
}

public class InorderIterative {

    public static TreeNode buildTree(String[] input) {
        if (input.length == 0 || input[0].equals("null")) return null;

        TreeNode root = new TreeNode(Integer.parseInt(input[0]));
        Queue<TreeNode> queue = new LinkedList<>();
        queue.offer(root);
        int i = 1;

        while (i < input.length) {
            TreeNode current = queue.poll();

            if (i < input.length && !input[i].equals("null")) {
                current.left = new TreeNode(Integer.parseInt(input[i]));
                queue.offer(current.left);
            }
            i++;

            if (i < input.length && !input[i].equals("null")) {
                current.right = new TreeNode(Integer.parseInt(input[i]));
                queue.offer(current.right);
            }
            i++;
        }

        return root;
    }

    public static List<Integer> inorderIterative(TreeNode root) {
        //Type your code
        List<Integer> result = new ArrayList<>();
        Stack<TreeNode> stack = new Stack<>();
        TreeNode current = root;
    
        while (current != null || !stack.isEmpty()) {
            while (current != null) {
                stack.push(current);
                current = current.left;
            }
            current = stack.pop();
            result.add(current.val);
            current = current.right;
        }
    
        return result;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String line = sc.nextLine();
        String[] input = line.trim().split("\\s+");

        TreeNode root = buildTree(input);
        List<Integer> result = inorderIterative(root);

        System.out.println( result);
    }
}
```

### Question 4

**Question Text:**
> Given two integer arrays inorder and postorder where inorder is the inorder traversal of a binary tree and postorder is the postorder traversal of the same tree, construct and return the binary tree.
>  
> Example 1:
> 
> Input: inorder = [9,3,15,20,7], postorder = [9,15,7,20,3]
> Output: [3,9,20,null,null,15,7]
> 
> Example 2:
> Input: inorder = [-1], postorder = [-1]
> Output: [-1]For example:
> 
> 
> Input
> Result
> 
> 
> 
> 9 3 15 20 7
> 9 15 7 20 3
> [3, 9, 20, null, null, 15, 7]
> 
> 
> -1
> -1
> [-1]
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 9 3 15 20 7<br>9 15 7 20 3 | [3, 9, 20, null, null, 15, 7] |
| -1<br>-1 | [-1] |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

class TreeNode {
    int val;
    TreeNode left, right;
    TreeNode(int x) {
        val = x;
    }
}

public class ConstructFromInorderPostorder {
    private int postIndex;
    private Map<Integer, Integer> inorderIndexMap;
    // Main build function
    public TreeNode buildTree(int[] inorder, int[] postorder) {
       //Type your code
       if (inorder == null || postorder == null || inorder.length == 0) {
            return null;
        }

        postIndex = postorder.length - 1;
        inorderIndexMap = new HashMap<>();

        for (int i = 0; i < inorder.length; i++) {
            inorderIndexMap.put(inorder[i], i);
        }

        return buildSubTree(postorder, 0, inorder.length - 1);
    }

    private TreeNode buildSubTree(int[] postorder, int inLeft, int inRight) {
        if (inLeft > inRight) return null;

        // Root comes from postorder
        int rootVal = postorder[postIndex--];
        TreeNode root = new TreeNode(rootVal);

        // Index of root in inorder
        int index = inorderIndexMap.get(rootVal);

        // IMPORTANT: build right first, then left
        root.right = buildSubTree(postorder, index + 1, inRight);
        root.left = buildSubTree(postorder, inLeft, index - 1);

        return root;
    }
       

    // Level-order output in LeetCode format
    public static List<String> levelOrder(TreeNode root) {
    List<String> result = new ArrayList<>();
    if (root == null) return result;
    
    Queue<TreeNode> queue = new LinkedList<>();
    queue.offer(root);
    
    while (!queue.isEmpty()) {
        TreeNode curr = queue.poll();
        if (curr != null) {
            result.add(String.valueOf(curr.val));
            queue.offer(curr.left);
            queue.offer(curr.right);
        } else {
            result.add("null");
        }
    }

    // Trim trailing "null"s
    int i = result.size() - 1;
    while (i >= 0 && result.get(i).equals("null")) {
        result.remove(i);
        i--;
    }

    return result;
}

    private static int[] parseInput(String line) {
        if (line.trim().isEmpty()) return new int[0];
        String[] parts = line.trim().split("\\s+");
        int[] res = new int[parts.length];
        for (int i = 0; i < parts.length; i++) {
            res[i] = Integer.parseInt(parts[i]);
        }
        return res;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ConstructFromInorderPostorder solution = new ConstructFromInorderPostorder();

       
        int[] inorder = parseInput(sc.nextLine());

        
        int[] postorder = parseInput(sc.nextLine());

        TreeNode root = solution.buildTree(inorder, postorder);
        List<String> levelOrderOutput = solution.levelOrder(root);

        System.out.println(levelOrderOutput);
    }
}
```

---

## 
- **Section**: M10T02- Binary Search Tree (Insertion, Deletion, Searching)
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=22453)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=288419&cmid=22453&showall=1)

### Question 1

**Question Text:**
> Given a list of integers, build a Binary Search Tree (BST) and print its height.
> Height of a tree is defined as the number of edges in the longest path from the root to a leaf.
> A tree with a single node has height 0.
> Input Format:
> First line contains an integer N – number of nodes.
> Second line contains N space-separated integers.
> Output Format:
> Print the height of the BST.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 5
> 10 5 1 7 15
> 2
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5<br>10 5 1 7 15 | 2 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

class Node {
    int data;
    Node left, right;
    Node(int data) {
        this.data = data;
    }
}

public class Main {

    static Node insert(Node root, int val) {
        if (root == null) return new Node(val);
        if (val < root.data)
            root.left = insert(root.left, val);
        else
            root.right = insert(root.right, val);
        return root;
    }

    static int height(Node root) {
        //Type your code
        if (root == null) return -1;

        int leftHeight = height(root.left);
        int rightHeight = height(root.right);
    
        return Math.max(leftHeight, rightHeight) + 1;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        Node root = null;
        for (int i = 0; i < n; i++) {
            root = insert(root, sc.nextInt());
        }
        System.out.println(height(root));
    }
}
```

### Question 2

**Question Text:**
> You are given a list of integers to create a Binary Search Tree. Then, you are given a value X. Your task is to search whether X exists in the BST.
> Input Format:
> First line contains an integer N – number of elements to insert in BST.
> Second line contains N space-separated integers.
> Third line contains one integer X – the value to search.
> Output Format:
> Print "Found" if the value is in the BST.
> Print "Not Found" otherwise.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 6
> 10 5 1 7 15 12
> 7
> Found
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 6<br>10 5 1 7 15 12<br>7 | Found |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

class Node {
    int data;
    Node left, right;
    Node(int data) {
        this.data = data;
    }
}

public class Main {

    static Node insert(Node root, int val) {
        if (root == null) return new Node(val);

        if (val < root.data)
            root.left = insert(root.left, val);
        else
            root.right = insert(root.right, val);

        return root;
    }

    static boolean search(Node root, int key) {
        if (root == null) return false;

        if (root.data == key) return true;

        if (key < root.data)
            return search(root.left, key);
        else
            return search(root.right, key);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        Node root = null;

        for (int i = 0; i < n; i++) {
            root = insert(root, sc.nextInt());
        }

        int x = sc.nextInt();

        if (search(root, x))
            System.out.println("Found");
        else
            System.out.println("Not Found");

        sc.close();
    }
}
```

### Question 3

**Question Text:**
> Given a Binary Search Tree created from a list of integers and a value X, your task is to delete X from the BST (if it exists), and print the inorder traversal of the updated tree.
> Input Format:
> First line contains an integer N – number of elements to insert in BST.
> Second line contains N space-separated integers.
> Third line contains one integer X – the node to delete.
> Output Format:
> Print the inorder traversal of the BST after deletion (space-separated integers).For example:
> 
> 
> Input
> Result
> 
> 
> 
> 6
> 10 5 15 3 7 12
> 5
> 3 7 10 12 15
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 6<br>10 5 15 3 7 12<br>5 | 3 7 10 12 15 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

class Node {
    int data;
    Node left, right;
    Node(int data) {
        this.data = data;
    }
}

public class Main {

    static Node insert(Node root, int val) {
        if (root == null) return new Node(val);
        if (val < root.data)
            root.left = insert(root.left, val);
        else
            root.right = insert(root.right, val);
        return root;
    }

    static Node delete(Node root, int key) {
        if (root == null) return null;

        if (key < root.data) {
            root.left = delete(root.left, key);
        } 
        else if (key > root.data) {
            root.right = delete(root.right, key);
        } 
        else {
            // Case 1 & 2: node with 0 or 1 child
            if (root.left == null) return root.right;
            if (root.right == null) return root.left;

            // Case 3: node with 2 children
            Node successor = findMin(root.right);
            root.data = successor.data;
            root.right = delete(root.right, successor.data);
        }
        return root;
    }

    static Node findMin(Node root) {
        while (root.left != null)
            root = root.left;
        return root;
    }

    static void inorder(Node root) {
        if (root == null) return;
        inorder(root.left);
        System.out.print(root.data + " ");
        inorder(root.right);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        Node root = null;

        for (int i = 0; i < n; i++) {
            root = insert(root, sc.nextInt());
        }

        int x = sc.nextInt();
        root = delete(root, x);
        inorder(root);
        sc.close();
    }
}
```

---

## 
- **Section**: M10T03- Graph data structure, terminologies ,types of graphs, creation and represention of graphs
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=22454)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=288428&cmid=22454&showall=1)

### Question 1

**Question Text:**
> Given an undirected graph and a starting vertex, perform Depth-First Search (DFS) traversal and print the order in which nodes are visited.
> Input Format:
> First line: Two integers V (number of vertices) and E (number of edges)
> Next E lines: Two integers u and v denoting an undirected edge
> Last line: One integer start – the starting vertex
> Output Format:
> Print the DFS traversal order, space-separated.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 4 4
> 0 1
> 0 2
> 1 2
> 2 3
> 0
> 0 1 2 3
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 4 4<br>0 1<br>0 2<br>1 2<br>2 3<br>0 | 0 1 2 3 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class Main {

    static ArrayList<ArrayList<Integer>> adj;
    static boolean[] visited;

    static void dfsTraversal(int V, int[][] edges, int start) {

        // Step 1: Build adjacency list
        adj = new ArrayList<>();
        for (int i = 0; i < V; i++) {
            adj.add(new ArrayList<>());
        }

        for (int[] edge : edges) {
            int u = edge[0];
            int v = edge[1];
            adj.get(u).add(v);
            adj.get(v).add(u);
        }

        // Step 2: DFS setup
        visited = new boolean[V];

        // Step 3: Start DFS
        dfs(start);
    }

    static void dfs(int node) {
        visited[node] = true;
        System.out.print(node + " ");

        for (int neighbor : adj.get(node)) {
            if (!visited[neighbor]) {
                dfs(neighbor);
            }
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int V = sc.nextInt();
        int E = sc.nextInt();
        int[][] edges = new int[E][2];

        for (int i = 0; i < E; i++) {
            edges[i][0] = sc.nextInt();
            edges[i][1] = sc.nextInt();
        }

        int start = sc.nextInt();
        dfsTraversal(V, edges, start);
        sc.close();
    }
}
```

### Question 2

**Question Text:**
> Write a program to represent an undirected graph using an adjacency list. After building the graph, display each vertex followed by its list of adjacent vertices.
> Input Format:
> First line: Two integers V (number of vertices), E (number of edges)
> Next E lines: Two integers u and v representing an undirected edge between vertex u and v
> Output Format:
> For each vertex from 0 to V-1, print the vertex number followed by -> and all its adjacent vertices (in order of insertion), space-separated.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 4 3
> 0 1
> 1 2
> 2 3
> 0 -> 1
> 1 -> 0 2
> 2 -> 1 3
> 3 -> 2
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 4 3<br>0 1<br>1 2<br>2 3 | 0 -> 1<br>1 -> 0 2<br>2 -> 1 3<br>3 -> 2 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class prog {

    static ArrayList<ArrayList<Integer>> adj;

    static void buildAndPrintGraph(int V, int E, int[][] edges) {
        adj = new ArrayList<>();

        // Initialize adjacency list
        for (int i = 0; i < V; i++) {
            adj.add(new ArrayList<>());
        }

        // Add edges (undirected)
        for (int i = 0; i < E; i++) {
            int u = edges[i][0];
            int v = edges[i][1];

            adj.get(u).add(v);
            adj.get(v).add(u);
        }
    }

    static void printGraph(int V, int[][] edges) {
        for (int i = 0; i < V; i++) {
            System.out.print(i + " -> ");
            for (int node : adj.get(i)) {
                System.out.print(node + " ");
            }
            System.out.println();
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int V = sc.nextInt();
        int E = sc.nextInt();
        int[][] edges = new int[E][2];

        for (int i = 0; i < E; i++) {
            edges[i][0] = sc.nextInt();
            edges[i][1] = sc.nextInt();
        }

        buildAndPrintGraph(V, E, edges);
        printGraph(V, edges);

        sc.close();
    }
}
```

### Question 3

**Question Text:**
> Write a program to represent a directed graph using an adjacency matrix. Then display the matrix.
> Input Format:
> First line: Two integers V (number of vertices), E (number of edges)
> Next E lines: Two integers u and v representing a directed edge from u to v
> Output Format:
> Print the adjacency matrix of the graph. Each row should contain V space-separated integers (0 or 1).For example:
> 
> 
> Input
> Result
> 
> 
> 
> 3 2
> 0 1
> 1 2
> 0 1 0
> 0 0 1
> 0 0 0
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 3 2<br>0 1<br>1 2 | 0 1 0<br>0 0 1<br>0 0 0 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class Main {

    // Method to build and print adjacency matrix
    static void buildAndPrintAdjMatrix(int V, int[][] edges) {

        int[][] adjMatrix = new int[V][V];

        // Build matrix
        for (int[] edge : edges) {
            int u = edge[0];
            int v = edge[1];
            adjMatrix[u][v] = 1;   // directed edge
        }

        // Print matrix
        for (int i = 0; i < V; i++) {
            for (int j = 0; j < V; j++) {
                System.out.print(adjMatrix[i][j] + " ");
            }
            System.out.println();
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int V = sc.nextInt();
        int E = sc.nextInt();
        int[][] edges = new int[E][2];

        for (int i = 0; i < E; i++) {
            edges[i][0] = sc.nextInt();
            edges[i][1] = sc.nextInt();
        }

        buildAndPrintAdjMatrix(V, edges);
        sc.close();
    }
}
```

### Question 4

**Question Text:**
> Given an undirected graph and a starting vertex, perform Breadth-First Search (BFS) traversal and print the order in which nodes are visited.
> Input Format:
> First line: Two integers V (number of vertices) and E (number of edges)
> Next E lines: Two integers u and v denoting an undirected edge
> Last line: One integer start – the starting vertex
> Output Format:
> Print the BFS traversal order, space-separated.Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Expected | Got |
| --- | --- | --- |
|  | 4 4<br>0 1<br>0 2<br>1 2<br>2 3<br>0 | 0 1 2 3 | 0 1 2 3 |  |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class Main {

    static void bfsTraversal(int V, int[][] edges, int start) {

        // Step 1: Create adjacency list
        ArrayList<ArrayList<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < V; i++) {
            adj.add(new ArrayList<>());
        }

        // Step 2: Add edges (undirected)
        for (int[] edge : edges) {
            int u = edge[0];
            int v = edge[1];
            adj.get(u).add(v);
            adj.get(v).add(u);
        }

        // Step 3: BFS setup
        boolean[] visited = new boolean[V];
        Queue<Integer> queue = new LinkedList<>();

        // Step 4: Start BFS
        visited[start] = true;
        queue.add(start);

        while (!queue.isEmpty()) {
            int node = queue.poll();
            System.out.print(node + " ");

            for (int neighbor : adj.get(node)) {
                if (!visited[neighbor]) {
                    visited[neighbor] = true;
                    queue.add(neighbor);
                }
            }
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int V = sc.nextInt();
        int E = sc.nextInt();
        int[][] edges = new int[E][2];

        for (int i = 0; i < E; i++) {
            edges[i][0] = sc.nextInt();
            edges[i][1] = sc.nextInt();
        }

        int start = sc.nextInt();
        bfsTraversal(V, edges, start);
        sc.close();
    }
}
```

---

## 
- **Section**: M10T04 - Graph traversals- Breadth First Search and Depth First Search.
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=22455)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=288439&cmid=22455&showall=1)

### Question 1

**Question Text:**
> A firefighter wants to determine the shortest escape path from a burning room in a building represented as a 2D grid. Each cell in the grid can either be:
> 'S' for starting point (firefighter location),
> 'E' for an emergency exit,
> '.' for walkable open space,
> '#' for a wall (not walkable).
> The firefighter can move up, down, left, or right but not diagonally. Determine the minimum number of steps required to reach any emergency exit using BFS.
> Input Format:First line: Two integers R and C (number of rows and columns in the grid)
> Next R lines: Each line contains C characters (space-separated), representing the grid
> Output Format:A single integer representing the minimum number of steps from 'S' to the nearest 'E'. If unreachable, print -1.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 5 6
> S . . . # .
> # # . # # .
> . . . . . .
> . # # # . #
> . . . E . E
> 9
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5 6<br>S . . . # .<br># # . # # .<br>. . . . . .<br>. # # # . #<br>. . . E . E | 9 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class FireEscapePlan {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int rows = sc.nextInt();
        int cols = sc.nextInt();
        sc.nextLine();

        char[][] grid = new char[rows][cols];
        int startX = -1, startY = -1;

        for (int i = 0; i < rows; i++) {
            String[] row = sc.nextLine().split(" ");
            for (int j = 0; j < cols; j++) {
                grid[i][j] = row[j].charAt(0);
                if (grid[i][j] == 'S') {
                    startX = i;
                    startY = j;
                }
            }
        }

        int result = bfsEscape(grid, startX, startY);
        System.out.println(result);

        sc.close();
    }

    static int bfsEscape(char[][] grid, int startX, int startY) {

        int rows = grid.length;
        int cols = grid[0].length;

        boolean[][] visited = new boolean[rows][cols];
        Queue<int[]> queue = new LinkedList<>();

        // directions: down, up, right, left
        int[][] directions = {{1,0}, {-1,0}, {0,1}, {0,-1}};

        queue.add(new int[]{startX, startY, 0});
        visited[startX][startY] = true;

        while (!queue.isEmpty()) {
            int[] curr = queue.poll();
            int x = curr[0];
            int y = curr[1];
            int steps = curr[2];

            // Exit found
            if (grid[x][y] == 'E') {
                return steps;
            }

            for (int[] d : directions) {
                int nx = x + d[0];
                int ny = y + d[1];

                if (nx >= 0 && ny >= 0 && nx < rows && ny < cols &&
                    !visited[nx][ny] && grid[nx][ny] != '#') {

                    visited[nx][ny] = true;
                    queue.add(new int[]{nx, ny, steps + 1});
                }
            }
        }

        return -1; // No path to exit
    }
}
```

### Question 2

**Question Text:**
> In a city experiencing a natural disaster, an emergency rescue team needs to reach the affected zones. The city is divided into regions, and some roads between them are blocked. Each region is represented as a node, and roads as undirected edges. The rescue team starts from a specific region and must reach the nearest affected region as quickly as possible. Use BFS to determine the shortest number of roads the rescue team must traverse to reach an affected area.
> Input Format:First line: N (Number of regions or nodes), E (Number of roads or edges)
> Next E lines: Two integers u and v, indicating a bidirectional road between region u and region v
> Next line: S (Starting region of the rescue team)
> Next line: K (Number of affected regions)
> Next line: K space-separated integers indicating the affected region numbers.
> Output Format:A single integer indicating the minimum number of roads needed to reach the nearest affected region. If unreachable, print -1.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 5 4
> 0 1
> 1 2
> 2 3
> 3 4
> 0
> 2
> 3 4
> 3
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5 4<br>0 1<br>1 2<br>2 3<br>3 4<br>0<br>2<br>3 4 | 3 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class EmergencyRescueBFS {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt(); // number of nodes
        int e = sc.nextInt(); // number of edges

        List<List<Integer>> graph = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            graph.add(new ArrayList<>());
        }

        for (int i = 0; i < e; i++) {
            int u = sc.nextInt();
            int v = sc.nextInt();
            graph.get(u).add(v);
            graph.get(v).add(u);
        }

        int start = sc.nextInt();
        int k = sc.nextInt();

        Set<Integer> affected = new HashSet<>();
        for (int i = 0; i < k; i++) {
            affected.add(sc.nextInt());
        }

        System.out.println(minStepsToAffectedRegion(graph, start, affected, n));
        sc.close();
    }

    static int minStepsToAffectedRegion(List<List<Integer>> graph, int start,
                                        Set<Integer> affected, int n) {

        boolean[] visited = new boolean[n];
        int[] dist = new int[n];
        Queue<Integer> queue = new LinkedList<>();

        queue.add(start);
        visited[start] = true;
        dist[start] = 0;

        if (affected.contains(start)) {
            return 0;
        }

        while (!queue.isEmpty()) {
            int node = queue.poll();

            for (int nei : graph.get(node)) {
                if (!visited[nei]) {
                    visited[nei] = true;
                    dist[nei] = dist[node] + 1;

                    if (affected.contains(nei)) {
                        return dist[nei];
                    }

                    queue.add(nei);
                }
            }
        }

        return -1;
    }
}
```

### Question 3

**Question Text:**
> A traveler is exploring an archipelago of islands connected by bridges. Some islands form isolated clusters, and the traveler wants to know how many disconnected island groups exist (i.e., how many distinct island clusters are there?). Each island is a node, and each bridge is an undirected edge. Use DFS to determine the number of such clusters.
> Input Format:First line: Two integers N (Number of islands) and E (Number of bridges)
> Next E lines: Each line contains two integers u and v indicating a bridge between island u and v.
> Output Format:A single integer representing the number of disconnected island clusters.
>  For example:
> 
> 
> Input
> Result
> 
> 
> 
> 7 5
> 0 1
> 1 2
> 3 4
> 5 6
> 0 2
> 3
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 7 5<br>0 1<br>1 2<br>3 4<br>5 6<br>0 2 | 3 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class IslandClustersDFS {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt(); // number of islands
        int e = sc.nextInt(); // number of bridges

        List<List<Integer>> graph = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            graph.add(new ArrayList<>());
        }

        for (int i = 0; i < e; i++) {
            int u = sc.nextInt();
            int v = sc.nextInt();
            graph.get(u).add(v);
            graph.get(v).add(u);
        }

        int clusters = countClusters(graph, n);
        System.out.println(clusters);

        sc.close();
    }

    // Count connected components using DFS
    private static int countClusters(List<List<Integer>> graph, int n) {

        boolean[] visited = new boolean[n];
        int count = 0;

        for (int i = 0; i < n; i++) {
            if (!visited[i]) {
                dfs(i, graph, visited);
                count++; // one DFS = one cluster
            }
        }

        return count;
    }

    private static void dfs(int node, List<List<Integer>> graph, boolean[] visited) {
        visited[node] = true;

        for (int neighbor : graph.get(node)) {
            if (!visited[neighbor]) {
                dfs(neighbor, graph, visited);
            }
        }
    }
}
```

---

## 
- **Section**: M10T05 -Application of graphs - Dijkstra's Shortest Path
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=22456)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=288459&cmid=22456&showall=1)

### Question 1

**Question Text:**
> A parcel delivery company operates in a large city where some roads are one-way due to traffic regulations. Each road has a travel time. The company needs a system that helps delivery personnel determine the shortest delivery time from the main sorting center to a destination hub in the city.
> Design a program that takes the city road map (as a directed graph), the main hub as the source, and a delivery location as the destination, and outputs the minimum time to complete the delivery.
> Input Format:First line: N M — number of city hubs and number of one-way roads
> Next M lines: u v t — a road from hub u to hub v taking t minutes
> Next line: S D — the main sorting hub S and delivery hub D
> Output Format:Minimum delivery time from S to D
> If no path exists, print -1
>  For example:
> 
> 
> Input
> Result
> 
> 
> 
> 6 7
> 0 1 3
> 0 2 5
> 1 3 4
> 2 3 2
> 3 4 1
> 4 5 2
> 1 5 10
> 0 5
> 10
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 6 7<br>0 1 3<br>0 2 5<br>1 3 4<br>2 3 2<br>3 4 1<br>4 5 2<br>1 5 10<br>0 5 | 10 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class ParcelDeliverySystem {

    static class Pair {
        int node, time;
        Pair(int node, int time) {
            this.node = node;
            this.time = time;
        }
    }

    public static int shortestDeliveryTime(int n, List<List<Pair>> graph, int source, int dest) {

        int[] dist = new int[n];
        Arrays.fill(dist, Integer.MAX_VALUE);

        PriorityQueue<Pair> pq = new PriorityQueue<>(
                (a, b) -> a.time - b.time
        );

        dist[source] = 0;
        pq.add(new Pair(source, 0));

        while (!pq.isEmpty()) {
            Pair current = pq.poll();
            int node = current.node;
            int time = current.time;

            // Ignore outdated paths
            if (time > dist[node]) continue;

            // Destination reached with minimum time
            if (node == dest) return time;

            for (Pair next : graph.get(node)) {
                int newTime = time + next.time;

                if (newTime < dist[next.node]) {
                    dist[next.node] = newTime;
                    pq.add(new Pair(next.node, newTime));
                }
            }
        }

        return dist[dest] == Integer.MAX_VALUE ? -1 : dist[dest];
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        int m = sc.nextInt();

        List<List<Pair>> graph = new ArrayList<>();
        for (int i = 0; i < n; i++) graph.add(new ArrayList<>());

        for (int i = 0; i < m; i++) {
            int u = sc.nextInt();
            int v = sc.nextInt();
            int t = sc.nextInt();
            graph.get(u).add(new Pair(v, t)); // directed road
        }

        int s = sc.nextInt();
        int d = sc.nextInt();

        System.out.println(shortestDeliveryTime(n, graph, s, d));
        sc.close();
    }
}
```

### Question 2

**Question Text:**
> You are building a flight itinerary system. Airports are connected by one-way flights. Each flight takes a certain amount of time. You are given the list of available flights, their durations, and the source and destination airports.
> Your task is to compute the minimum time it takes to reach the destination airport from the source using available flights.
> Input Format:First line: N M — number of airports and number of available flights
> Next M lines: u v t — a flight from airport u to airport v taking t minutes
> Next line: S D — source and destination airport codes (as integers)
> Output Format:Print the minimum travel time
> If destination is not reachable, print -1
>  Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Expected | Got |
| --- | --- | --- |
|  | 5 6<br>0 1 1<br>1 2 2<br>0 2 4<br>2 3 3<br>1 3 5<br>3 4 2<br>0 4 | 8 | 8 |  |
|  | 3 1<br>0 1 1<br>0 2 | -1 | -1 |  |
|  | 6 7<br>0 1 4<br>0 2 3<br>2 3 1<br>3 4 2<br>1 4 10<br>4 5 2<br>1 5 6<br>0 5 | 8 | 8 |  |
|  | 4 4<br>0 1 2<br>1 2 2<br>2 3 2<br>3 1 1<br>0 3 | 6 | 6 |  |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class FlightConnectionPlanner {

    static class Pair {
        int node, time;
        Pair(int node, int time) {
            this.node = node;
            this.time = time;
        }
    }

    static int findMinimumFlightTime(int n, List<List<Pair>> graph, int src, int dest) {

        int[] dist = new int[n];
        Arrays.fill(dist, Integer.MAX_VALUE);

        PriorityQueue<Pair> pq = new PriorityQueue<>(
                (a, b) -> a.time - b.time
        );

        dist[src] = 0;
        pq.add(new Pair(src, 0));

        while (!pq.isEmpty()) {
            Pair cur = pq.poll();
            int node = cur.node;
            int time = cur.time;

            // Skip outdated entries
            if (time > dist[node]) continue;

            // Destination reached
            if (node == dest) return time;

            for (Pair next : graph.get(node)) {
                int newTime = time + next.time;

                if (newTime < dist[next.node]) {
                    dist[next.node] = newTime;
                    pq.add(new Pair(next.node, newTime));
                }
            }
        }

        return dist[dest] == Integer.MAX_VALUE ? -1 : dist[dest];
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt(), m = sc.nextInt();
        List<List<Pair>> graph = new ArrayList<>();
        for (int i = 0; i < n; i++) graph.add(new ArrayList<>());

        for (int i = 0; i < m; i++) {
            int u = sc.nextInt(), v = sc.nextInt(), t = sc.nextInt();
            graph.get(u).add(new Pair(v, t)); // directed flight
        }

        int src = sc.nextInt(), dest = sc.nextInt();
        System.out.println(findMinimumFlightTime(n, graph, src, dest));

        sc.close();
    }
}
```

---

## 
- **Section**: M10T06 - Practical Examinations
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=22467)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=414395&cmid=22467&showall=1)

### Question 1

**Question Text:**
> Write a Java program to insert a node at the beginning of a singly linked list.
> Input Format
> 
> 
> First line: integer n — number of nodes in the linked list
> 
> 
> Next n integers: values of the linked list nodes
> 
> 
> Next line: integer value — value to insert at the beginning
> 
> 
> Output Format
> 
> 
> The updated linked list printed as space-separated values.
> 
> For example:
> 
> 
> Test
> Input
> Result
> 
> 
> 
> 1
> 4
> 10 20 30 40
> 5
> 5 10 20 30 40
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | 4<br>10 20 30 40<br>5 | 5 10 20 30 40 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class InsertAtBeginning {
    public static ListNode insertAtBeginning(ListNode head, int value) {
       
        ListNode newNode = new ListNode(value);
        newNode.next = head;
        return newNode;
    }

    public static void printList(ListNode head) {
        ListNode current = head;
        
        while (current != null) {
            System.out.print(current.data + " ");
            current = current.next;
        }
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        int n = scanner.nextInt();
        ListNode head = null;

        if (n > 0) {
            head = new ListNode(scanner.nextInt());
            ListNode current = head;

            for (int i = 1; i < n; i++) {
                current.next = new ListNode(scanner.nextInt());
                current = current.next;
            }
        }

        int value = scanner.nextInt();
        head = insertAtBeginning(head, value);

        printList(head);
    }
}

class ListNode {
    int data;
    ListNode next;

    ListNode(int data) {
        this.data = data;
        this.next = null;
    }
}
```

### Question 2

**Question Text:**
> Largest Rectangle in Histogram
> You're given an array of integers where each element represents the height of a bar in a histogram, and each bar has a width of 1.
> Your task is to find the area of the largest rectangle that can be formed by one or more contiguous bars in the histogram.
> For example, consider this histogram:
> 
> Input: heights = [2, 1, 5, 6, 2, 3]
> 
> 
> Visualizing the histogram:
> 
> Index:    0  1  2  3  4  5
> Heights: [2, 1, 5, 6, 2, 3] 
> 
> 
> 
> One of the largest rectangles can be formed between index 2 to 3 (heights[2] = 5, heights[3] = 6) → Area = min(5,6) × 2 = 10.
> 
> 
> Another option is index 1 to 4 (heights[1] = 1) → Area = 1 × 4 = 4.
> 
> 
> The maximum rectangle area in this histogram is 10.
> Constraints
> 
> 
> Each bar has width = 1.
> 
> 
> Heights array contains non-negative integers.
> 
> 
> You must consider all possible rectangles and return the area of the largest one.
> 
> For example:
> 
> 
> Input
> Result
> 
> 
> 
> 6
> 2 1 5 6 2 3
> 10
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 6<br>2 1 5 6 2 3 | 10 |


**Solution Code (java):**
```java
import java.util.*;

public class LargestRectangleHistogram {
    public static int largestRectangleArea(int[] heights) {
       //Type code here....
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        // Take input for histogram size
        int n = sc.nextInt();

        // Take input for each height
        int[] heights = new int[n];
        for (int i = 0; i < n; i++) {
            heights[i] = sc.nextInt();
        }

        // Calculate and display result
        System.out.println(largestRectangleArea(heights));
    }
}
```

---

## 
- **Section**: M10T07 - Practical Examinations
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=22483)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=452083&cmid=22483&showall=1)

### Question 1

**Question Text:**
> Write a Java program that:
> 
> 
> Reads n integers from user input into an ArrayList<Integer>.
> 
> 
> Reads m key-value pairs from user input into a HashMap<String, String>.
> 
> 
> Converts both the ArrayList and HashMap into thread-safe versions using Collections.synchronizedList and Collections.synchronizedMap.
> 
> 
> Prints the synchronized collections.
> 
> 
> 
> Input Format
> 
> 
> First line: integer n — number of elements in the list
> 
> 
> Next line: n space-separated integers (list elements)
> 
> 
> Next line: integer m — number of key-value pairs in the map
> 
> 
> Next m lines: each line contains key value
> 
> 
> 
> Output Format
> 
> 
> Prints the synchronized list
> 
> 
> Prints the synchronized map
> 
> For example:
> 
> 
> Test
> Input
> Result
> 
> 
> 
> 1
> 3
> 5 15 25
> 2
> k1 dog
> k2 cat
> Synchronized List: [5, 15, 25]
> Synchronized Map: {k1=dog, k2=cat}
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | 3<br>5 15 25<br>2<br>k1 dog<br>k2 cat | Synchronized List: [5, 15, 25]<br>Synchronized Map: {k1=dog, k2=cat} |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        ArrayList<Integer> list = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            list.add(sc.nextInt());
        }
        List<Integer> synchrList = Collections.synchronizedList(list);

        int m = sc.nextInt();
        HashMap<String, String> map = new HashMap<>();
        for (int i = 0; i < m; i++) {
            String key = sc.next();
            String value = sc.next();
            map.put(key, value);
        }
        Map<String, String> synchrmap = Collections.synchronizedMap(map);
        System.out.println("Synchronized List: " + synchrList);
        System.out.println("Synchronized Map: " + synchrmap);

        
    }
}
```

### Question 2

**Question Text:**
> Sort the elements of a stack in descending order.
> Write a Java program to sort the elements of the stack in descending order.
> Sample:
> Input: 1 2 3 4 5
> Output: 5 4 3 2 1For example:
> 
> 
> Input
> Result
> 
> 
> 
> 9 1 8 2 7 3 6 4 5
> 9 8 7 6 5 4 3 2 1
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 9 1 8 2 7 3 6 4 5 | 9 8 7 6 5 4 3 2 1 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;
import java.util.Arrays;

public class Stack {
  private int[] arr;
  private int top;

  // Constructor
  public Stack(int size) {
    arr = new int[size];
    top = -1;
  }

  // Push element to stack
  public void push(int num) {
    if (top == arr.length - 1) {
      System.out.println("Stack is full");
    } else {
      arr[++top] = num;
    }
  }

  // Pop element from stack
  public int pop() {
    if (top == -1) {
      System.out.println("Stack Underflow");
      return -1;
    } else {
      return arr[top--];
    }
  }

  // Peek top element
  public int peek() {
    if (top == -1) {
      System.out.println("Stack is empty");
      return -1;
    } else {
      return arr[top];
    }
  }

  // Check if stack is empty
  public boolean isEmpty() {
    return top == -1;
  }

  // Sort so largest is on top (descending order)
  public void sort() {
    if (top == -1) {
      System.out.println("Stack is empty");
      return;
    }

    // Step 1: Sort in ascending order
    Arrays.sort(arr, 0, top + 1);

    // Step 2: Reverse to make it descending
    int start = 0, end = top;
    while (start < end) {
      int temp = arr[start];
      arr[start] = arr[end];
      arr[end] = temp;
      start++;
      end--;
    }
  }

  // Display from bottom to top
  public void display() {
    if (top == -1) {
      System.out.println("Stack is empty");
    } else {
      for (int i = 0; i <= top; i++) {
        System.out.print(arr[i] + " ");
      }
      System.out.println();
    }
  }

  // Main method
  public static void main(String[] args) {
    Scanner scanner = new Scanner(System.in);

    String[] input = scanner.nextLine().trim().split("\\s+");
    int size = input.length;

    Stack stack = new Stack(size);

    for (String s : input) {
      stack.push(Integer.parseInt(s));
    }

    stack.sort();
    stack.display();

    scanner.close();
  }
}
```

---

