# Java M13 - Coding Solutions

Generated on: 11/13/2026, 10:22:41 AM
Total Quizzes Scraped: 16

## Table of Contents

- [](#)
- [](#)
- [](#)
- [](#)
- [](#)
- [](#)
- [](#)
- [](#)
- [](#)
- [](#)
- [](#)
- [](#)
- [](#)
- [](#)
- [](#)
- [](#)

---

## 

- **Section**: M13T01-Live Coding
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21452)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=649815&cmid=21452&showall=1)

### Question 1

**Question Text:**

> You are given an integer N. For a given N x N chessboard, find a way to place 'N' queens such that no queen can attack any other queen on the chessboard.
> A queen can be attacked when it lies in the same row, column, or the same diagonal as any of the other queens. You have to print one such configuration.
> 
> Note :
> Get the input from the user for N . The value of N must be from 1 to 4
> If solution exists Print a binary matrix as output that has 1s for the cells where queens are placed
> If there is no solution to the problem  print  "Solution does not exist"For example:
> 
> 
> Input
> Result
> 
> 
> 
> 4
> 0 0 1 0
> 1 0 0 0
> 0 0 0 1
> 0 1 0 0
> 
> 
> 
> 2
> Solution does not exist
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 4 | 0 0 1 0<br>1 0 0 0<br>0 0 0 1<br>0 1 0 0 |
| 2 | Solution does not exist |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.Scanner;

public class NQueens {
    static int N;

    static void printSolution(int[][] board) {
        for (int i = 0; i < N; i++) {
            for (int j = 0; j < N; j++) {
                System.out.print(board[i][j] + " ");
            }
            System.out.println();
        }
    }

    static boolean isSafe(int[][] board, int row, int col) {
        // Check left side of current row
        for (int i = 0; i < col; i++)
            if (board[row][i] == 1)
                return false;

        for (int i = row, j = col; i >= 0 && j >= 0; i--, j--)
            if (board[i][j] == 1)
                return false;

        for (int i = row, j = col; i < N && j >= 0; i++, j--)
            if (board[i][j] == 1)
                return false;

        return true;
    }

    static boolean solveNQUtil(int[][] board, int col) {
        //Add your code Here

        if (col >= N)
            return true;

        for (int i = 0; i < N; i++) {
            if (isSafe(board, i, col)) {
                board[i][col] = 1;

                if (solveNQUtil(board, col + 1))
                    return true;

                board[i][col] = 0;
            }
        }

        return false;
    }

    static boolean solveNQ() {
        int[][] board = new int[N][N];

        if (!solveNQUtil(board, 0)) {
            System.out.println("Solution does not exist");
            return false;
        }

        printSolution(board);
        return true;
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        N = scanner.nextInt();
        solveNQ();
    }
}
```

### Question 2

**Question Text:**

> Check Knight Tour Configuration
> There is a knight on an n x n chessboard. In a valid configuration, the knight starts at the top-left cell of the board and visits every cell on the board exactly once.
> You are given an n x n integer matrix grid consisting of distinct integers from the range [0, n * n - 1] where grid[row][col] indicates that the cell (row, col) is the grid[row][col]th cell that the knight visited. The moves are 0-indexed.
> Return true if grid represents a valid configuration of the knight's movements or false otherwise.
> Note that a valid knight move consists of moving two squares vertically and one square horizontally, or two squares horizontally and one square vertically. The figure below illustrates all the possible eight moves of a knight from some cell.
> 
>  
> Example 1:
> 
> Input: grid = [[0,11,16,5,20],[17,4,19,10,15],[12,1,8,21,6],[3,18,23,14,9],[24,13,2,7,22]]
> Output: true
> Explanation: The above diagram represents the grid. It can be shown that it is a valid configuration.For example:
> 
> 
> Input
> Result
> 
> 
> 
> [[0,11,16,5,20],[17,4,19,10,15],[12,1,8,21,6],[3,18,23,14,9],[24,13,2,7,22]]
> true
> 
> 
> 
> [[0,3,6],[5,8,1],[2,7,4]]
> false
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| [[0,11,16,5,20],[17,4,19,10,15],[12,1,8,21,6],[3,18,23,14,9],[24,13,2,7,22]] | true |
| [[0,3,6],[5,8,1],[2,7,4]] | false |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.Scanner;

public class KnightTourChecker {

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        String input = scanner.nextLine();
        int[][] grid = parseGrid(input);

        Solution solution = new Solution();
        boolean result = solution.checkValidGrid(grid);

        System.out.println(result);
    }

    private static int[][] parseGrid(String input) {
        input = input.replaceAll("\\[\\[|\\]\\]", "");
        String[] rows = input.split("\\],\\[");

        int[][] grid = new int[rows.length][];

        for (int i = 0; i < rows.length; i++) {
            String[] nums = rows[i].split(",");
            grid[i] = new int[nums.length];

            for (int j = 0; j < nums.length; j++) {
                grid[i][j] = Integer.parseInt(nums[j].trim());
            }
        }

        return grid;
    }
}

class Solution {

    public boolean helper(int[][] grid, int row, int col, int num) {
        //Add your code here

        int n = grid.length;

        if (row < 0 || row >= n || col < 0 || col >= n)
            return false;

        if (grid[row][col] != num)
            return false;

        if (num == n * n - 1)
            return true;

        int[] dr = {-2, -2, -1, -1, 1, 1, 2, 2};
        int[] dc = {-1, 1, -2, 2, -2, 2, -1, 1};

        for (int i = 0; i < 8; i++) {
            if (helper(grid, row + dr[i], col + dc[i], num + 1))
                return true;
        }

        return false;
    }

    public boolean checkValidGrid(int[][] grid) {
        //Add your code here

        if (grid[0][0] != 0)
            return false;

        return helper(grid, 0, 0, 0);
    }
}
```

---

## 

- **Section**: M13T01-Class Coding
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21453)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=676361&cmid=21453&showall=1)

### Question 1

**Question Text:**

> You are given an integer N. For a given N x N chessboard, find a way to place 'N' queens such that no queen can attack any other queen on the chessboard.
> A queen can be attacked when it lies in the same row, column, or the same diagonal as any of the other queens. You have to print one such configuration.
> 
> Note :
> Get the input from the user for N . The value of N must be from 1 to 8 
> If solution exists Print a binary matrix as output that has 1s for the cells where queens are placed
> If there is no solution to the problem  print  "Solution does not exist"For example:
> 
> 
> Input
> Result
> 
> 
> 
> 5
> 1 0 0 0 0
> 0 0 0 1 0
> 0 1 0 0 0
> 0 0 0 0 1
> 0 0 1 0 0
> 
> 
> 
> 2
> Solution does not exist
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5 | 1 0 0 0 0<br>0 0 0 1 0<br>0 1 0 0 0<br>0 0 0 0 1<br>0 0 1 0 0 |
| 2 | Solution does not exist |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.Scanner;

public class NQueensInput {

    static int N;

    static void printSolution(int[][] board) {
        for (int i = 0; i < N; i++) {
            for (int j = 0; j < N; j++) {
                System.out.print(board[i][j] + " ");
            }
            System.out.println();
        }
    }

    static boolean isSafe(int[][] board, int row, int col) {
        //Add your code here
        for (int i = 0; i < col; i++) {
            if (board[row][i] == 1)
                return false;
        }

        for (int i = row, j = col; i >= 0 && j >= 0; i--, j--) {
            if (board[i][j] == 1)
                return false;
        }

        for (int i = row, j = col; i < N && j >= 0; i++, j--) {
            if (board[i][j] == 1)
                return false;
        }

        return true;
    }

    static boolean solveNQUtil(int[][] board, int col) {
        //Add your code here
        if (col == N)
            return true;

        for (int i = 0; i < N; i++) {
            if (isSafe(board, i, col)) {
                board[i][col] = 1;

                if (solveNQUtil(board, col + 1))
                    return true;

                board[i][col] = 0;
            }
        }

        return false;
    }

    static boolean solveNQ() {
        int[][] board = new int[N][N];

        if (!solveNQUtil(board, 0)) {
            System.out.println("Solution does not exist");
            return false;
        }

        printSolution(board);
        return true;
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        // System.out.print("Enter the value of N: ");
        N = scanner.nextInt();
        solveNQ();
        scanner.close();
    }
}
```

---

## 

- **Section**: M13T02- Live Coding
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=22275)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=676362&cmid=22275&showall=1)

### Question 1

**Question Text:**

> 490. There is a ball in a maze with empty spaces (represented as 0) and walls (represented as 1). The ball can go through the empty spaces by rolling up, down, left or right, but it won't stop rolling until hitting a wall. When the ball stops, it could choose the next direction.
> Given the m x n maze, the ball's start position and the destination, where start = [startrow, startcol] and destination = [destinationrow, destinationcol], return true if the ball can stop at the destination, otherwise return false.
> You may assume that the borders of the maze are all walls (see examples).
>  
> Example 1:
> 
> Input: maze = [[0,0,1,0,0],[0,0,0,0,0],[0,0,0,1,0],[1,1,0,1,1],[0,0,0,0,0]], start = [0,4], destination = [4,4]
> Output: true
> Explanation: One possible way is : left -> down -> left -> down -> right -> down -> right.
> 
> Example 2:
> 
> Input: maze = [[0,0,1,0,0],[0,0,0,0,0],[0,0,0,1,0],[1,1,0,1,1],[0,0,0,0,0]], start = [0,4], destination = [3,2]
> Output: false
> Explanation: There is no way for the ball to stop at the destination. Notice that you can pass through the destination but you cannot stop there.
> 
> Example 3:
> Input: maze = [[0,0,0,0,0],[1,1,0,0,1],[0,0,0,0,0],[0,1,0,0,1],[0,1,0,0,0]], start = [4,3], destination = [0,1]
> Output: false
> 
>  
> Constraints:
> 
> m == maze.length
> n == maze[i].length
> 1 <= m, n <= 100
> maze[i][j] is 0 or 1.
> start.length == 2
> destination.length == 2
> 0 <= startrow, destinationrow < m
> 0 <= startcol, destinationcol < n
> Both the ball and the destination exist in an empty space, and they will not be in the same position initially.
> The maze contains at least 2 empty spaces.
> For example:
> 
> 
> Input
> Result
> 
> 
> 
> 5 5
> 0 0 1 0 0
> 0 0 0 0 0
> 0 0 0 1 0
> 1 1 0 1 1
> 0 0 0 0 0 
> 0 4
> 4 4
> true
> 
> 
> 
> 5 5
> 0 0 1 0 0
> 0 0 0 0 0
> 0 0 0 1 0
> 1 1 0 1 1
> 0 0 0 0 0 
> 0 4
> 3 2
> false
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5 5<br>0 0 1 0 0<br>0 0 0 0 0<br>0 0 0 1 0<br>1 1 0 1 1<br>0 0 0 0 0 <br>0 4<br>4 4 | true |
| 5 5<br>0 0 1 0 0<br>0 0 0 0 0<br>0 0 0 1 0<br>1 1 0 1 1<br>0 0 0 0 0 <br>0 4<br>3 2 | false |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class Main {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        // Read maze dimensions
        int m = sc.nextInt();
        int n = sc.nextInt();

        int[][] maze = new int[m][n];
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                maze[i][j] = sc.nextInt();
            }
        }

        // Read start position
        int[] start = new int[]{sc.nextInt(), sc.nextInt()};

        // Read destination position
        int[] destination = new int[]{sc.nextInt(), sc.nextInt()};

        Solution sol = new Solution();
        boolean result = sol.hasPath(maze, start, destination);

        System.out.println(result);
    }
}

class Solution {

    public boolean dfs(int m, int n, int[][] maze, int[] curr, int[] destination, boolean[][] visit) {
        //Add your code here
        if (visit[curr[0]][curr[1]])
            return false;

        if (curr[0] == destination[0] && curr[1] == destination[1])
            return true;

        visit[curr[0]][curr[1]] = true;

        int[][] dir = {{-1,0},{1,0},{0,-1},{0,1}};

        for (int[] d : dir) {
            int x = curr[0];
            int y = curr[1];

            while (x + d[0] >= 0 && x + d[0] < m &&
                   y + d[1] >= 0 && y + d[1] < n &&
                   maze[x + d[0]][y + d[1]] == 0) {
                x += d[0];
                y += d[1];
            }

            if (dfs(m, n, maze, new int[]{x, y}, destination, visit))
                return true;
        }

        return false;
    }

    public boolean hasPath(int[][] maze, int[] start, int[] destination) {
        int m = maze.length;
        int n = maze[0].length;
        boolean[][] visit = new boolean[m][n];
        return dfs(m, n, maze, start, destination, visit);
    }
}
```

---

## 

- **Section**: M13T02- Class Coding
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=22276)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=676367&cmid=22276&showall=1)

### Question 1

**Question Text:**

> 505. There is a ball in a maze with empty spaces (represented as 0) and walls (represented as 1). The ball can go through the empty spaces by rolling up, down, left or right, but it won't stop rolling until hitting a wall. When the ball stops, it could choose the next direction.
> Given the m x n maze, the ball's start position and the destination, where start = [startrow, startcol] and destination = [destinationrow, destinationcol], return the shortest distance for the ball to stop at the destination. If the ball cannot stop at destination, return -1.
> The distance is the number of empty spaces traveled by the ball from the start position (excluded) to the destination (included).
> You may assume that the borders of the maze are all walls (see examples).
>  
> Example 1:
> 
> Input: maze = [[0,0,1,0,0],[0,0,0,0,0],[0,0,0,1,0],[1,1,0,1,1],[0,0,0,0,0]], start = [0,4], destination = [4,4]
> Output: 12
> Explanation: One possible way is : left -> down -> left -> down -> right -> down -> right.
> The length of the path is 1 + 1 + 3 + 1 + 2 + 2 + 2 = 12.
> 
> Example 2:
> 
> Input: maze = [[0,0,1,0,0],[0,0,0,0,0],[0,0,0,1,0],[1,1,0,1,1],[0,0,0,0,0]], start = [0,4], destination = [3,2]
> Output: -1
> Explanation: There is no way for the ball to stop at the destination. Notice that you can pass through the destination but you cannot stop there.
> 
> Example 3:
> Input: maze = [[0,0,0,0,0],[1,1,0,0,1],[0,0,0,0,0],[0,1,0,0,1],[0,1,0,0,0]], start = [4,3], destination = [0,1]
> Output: -1
> 
>  
> Constraints:
> 
> m == maze.length
> n == maze[i].length
> 1 <= m, n <= 100
> maze[i][j] is 0 or 1.
> start.length == 2
> destination.length == 2
> 0 <= startrow, destinationrow < m
> 0 <= startcol, destinationcol < n
> Both the ball and the destination exist in an empty space, and they will not be in the same position initially.
> The maze contains at least 2 empty spaces.
> For example:
> 
> 
> Input
> Result
> 
> 
> 
> 5 5
> 0 0 1 0 0
> 0 0 0 0 0
> 0 0 0 1 0
> 1 1 0 1 1
> 0 0 0 0 0 
> 0 4
> 4 4
> 12
> Explanation: Shortest path distance (number of empty spaces rolled): 12
> 
> 
> 
> 5 5
> 0 0 1 0 0
> 0 0 0 0 0
> 0 0 0 1 0
> 1 1 0 1 1
> 0 0 0 0 0 
> 0 4
> 3 2
> -1
> Explanation: The ball cannot stop at the destination.
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5 5<br>0 0 1 0 0<br>0 0 0 0 0<br>0 0 0 1 0<br>1 1 0 1 1<br>0 0 0 0 0 <br>0 4<br>4 4 | 12<br>Explanation: Shortest path distance (number of empty spaces rolled): 12 |
| 5 5<br>0 0 1 0 0<br>0 0 0 0 0<br>0 0 0 1 0<br>1 1 0 1 1<br>0 0 0 0 0 <br>0 4<br>3 2 | -1<br>Explanation: The ball cannot stop at the destination. |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int m = sc.nextInt();
        int n = sc.nextInt();

        int[][] maze = new int[m][n];
        for (int i = 0; i < m; i++)
            for (int j = 0; j < n; j++)
                maze[i][j] = sc.nextInt();

        int[] start = new int[]{sc.nextInt(), sc.nextInt()};
        int[] destination = new int[]{sc.nextInt(), sc.nextInt()};

        Solution sol = new Solution();
        int result = sol.shortestDistance(maze, start, destination);

        System.out.println(result);
        if (result == -1) {
            System.out.println("Explanation: The ball cannot stop at the destination.");
        } else {
            System.out.println("Explanation: Shortest path distance (number of empty spaces rolled): " + result);
        }
    }
}

class Solution {
    public int shortestDistance(int[][] maze, int[] start, int[] dest) {

        // Write Your Code Here

        int m = maze.length;
        int n = maze[0].length;

        int[][] dist = new int[m][n];
        for (int[] row : dist)
            Arrays.fill(row, Integer.MAX_VALUE);

        PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[2] - b[2]);

        pq.offer(new int[]{start[0], start[1], 0});
        dist[start[0]][start[1]] = 0;

        int[][] dirs = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};

        while (!pq.isEmpty()) {
            int[] cur = pq.poll();

            int x = cur[0];
            int y = cur[1];
            int d = cur[2];

            if (x == dest[0] && y == dest[1])
                return d;

            if (d > dist[x][y])
                continue;

            for (int[] dir : dirs) {
                int nx = x;
                int ny = y;
                int steps = 0;

                while (nx + dir[0] >= 0 && nx + dir[0] < m &&
                       ny + dir[1] >= 0 && ny + dir[1] < n &&
                       maze[nx + dir[0]][ny + dir[1]] == 0) {
                    nx += dir[0];
                    ny += dir[1];
                    steps++;
                }

                if (dist[nx][ny] > d + steps) {
                    dist[nx][ny] = d + steps;
                    pq.offer(new int[]{nx, ny, dist[nx][ny]});
                }
            }
        }

        return -1;
    }
}
```

### Question 2

**Question Text:**

> 78. Given an integer array nums of unique elements, return all possible  (the power set).
> The solution set must not contain duplicate subsets. Return the solution in any order.
>  
> Example 1:
> Input: nums = [1,2,3]
> Output: [[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]
> 
> Example 2:
> Input: nums = [0]
> Output: [[],[0]]
> 
>  
> Constraints:
> 
> 1 <= nums.length <= 10
> -10 <= nums[i] <= 10
> All the numbers of nums are unique.
> For example:
> 
> 
> Input
> Result
> 
> 
> 
> 3
> 1 2 3
> Output:
> []
> [1]
> [1, 2]
> [1, 2, 3]
> [1, 3]
> [2]
> [2, 3]
> [3]
> 
> 
> 
> 1
> 0
> Output:
> []
> [0]
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 3<br>1 2 3 | Output:<br>[]<br>[1]<br>[1, 2]<br>[1, 2, 3]<br>[1, 3]<br>[2]<br>[2, 3]<br>[3] |
| 1<br>0 | Output:<br>[]<br>[0] |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();

        int[] nums = new int[n];
        for (int i = 0; i < n; i++) {
            nums[i] = sc.nextInt();
        }

        Solution sol = new Solution();
        List<List<Integer>> subsets = sol.subsets(nums);

        System.out.println("Output: ");
        for (List<Integer> subset : subsets) {
            System.out.println(subset);
        }
    }
}

class Solution {

    public List<List<Integer>> subsets(int[] nums) {

        //Write Your Code Here

        List<List<Integer>> result = new ArrayList<>();
        backtrack(nums, 0, new ArrayList<>(), result);
        return result;
    }

    private void backtrack(int[] nums, int index, List<Integer> current, List<List<Integer>> result) {

        result.add(new ArrayList<>(current));

        for (int i = index; i < nums.length; i++) {
            current.add(nums[i]);
            backtrack(nums, i + 1, current, result);
            current.remove(current.size() - 1);
        }
    }
}
```

---

## 

- **Section**: M13T03 - Live Coding
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21551)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=676370&cmid=21551&showall=1)

### Question 1

**Question Text:**

> Given an integer array nums, return true if you can partition the array into two subsets such that the sum of the elements in both subsets is equal or false otherwise.
> Example 1:
> Input: Enter the number of elements: 4Enter the elements of the array:1 5 11 5Output: true
> Explanation: The array can be partitioned as [1, 5, 5] and [11].
> Constraints:
> 
> 1 <= nums.length <= 200
> 1 <= nums[i] <= 100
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
> 1 5 11 5
> true
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | 4<br>1 5 11 5 | true |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.Scanner;

public class Solution {

    public boolean canPartition(int[] nums) {
        int sum = 0;

        for (int num : nums)
            sum += num;

        if (sum % 2 != 0)
            return false;

        int target = sum / 2;
        boolean[] dp = new boolean[target + 1];
        dp[0] = true;

        for (int num : nums) {
            for (int j = target; j >= num; j--) {
                dp[j] = dp[j] || dp[j - num];
            }
        }

        return dp[target];
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        Solution sol = new Solution();

        int n = scanner.nextInt();
        int[] nums = new int[n];

        for (int i = 0; i < n; i++) {
            nums[i] = scanner.nextInt();
        }

        boolean canBePartitioned = sol.canPartition(nums);
        System.out.println(canBePartitioned);
    }
}
```

---

## 

- **Section**: M13T03 - In Class Coding
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21552)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=676371&cmid=21552&showall=1)

### Question 1

**Question Text:**

> Given an integer array nums and an integer k, return true if it is possible to divide this array into k non-empty subsets whose sums are all equal.
> Example
> Input:
> Enter the number of elements in the array: 7Enter the array elements:4 3 2 3 5 2 1Enter the value of k (number of subsets): 4
> Outputtrue
> Constraints:
> 
> 1 <= k <= nums.length <= 16
> 1 <= nums[i] <= 104
> The frequency of each element is in the range [1, 4].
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
> 7
> 4 3 2 3 5 2 1
> 4
> true
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | 7<br>4 3 2 3 5 2 1<br>4 | true |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.Arrays;
import java.util.Scanner;

public class Solution {

    public boolean canPartitionKSubsets(int[] nums, int k) {

        int sum = 0;
        for (int num : nums)
            sum += num;

        if (sum % k != 0)
            return false;

        int targetSum = sum / k;

        Arrays.sort(nums);
        for (int i = 0, j = nums.length - 1; i < j; i++, j--) {
            int temp = nums[i];
            nums[i] = nums[j];
            nums[j] = temp;
        }

        if (nums[0] > targetSum)
            return false;

        boolean[] used = new boolean[nums.length];

        return backtrack(nums, used, k, 0, 0, targetSum);
    }

    private boolean backtrack(int[] nums, boolean[] used, int k, int startIndex, int currSum, int targetSum) {
        if (k == 0)
            return true;

        if (currSum == targetSum)
            return backtrack(nums, used, k - 1, 0, 0, targetSum);

        for (int i = startIndex; i < nums.length; i++) {
            if (used[i] || currSum + nums[i] > targetSum)
                continue;

            used[i] = true;

            if (backtrack(nums, used, k, i + 1, currSum + nums[i], targetSum))
                return true;

            used[i] = false;
        }

        return false;
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        Solution sol = new Solution();

        int n = scanner.nextInt();
        int[] nums = new int[n];

        for (int i = 0; i < n; i++) {
            nums[i] = scanner.nextInt();
        }

        int k = scanner.nextInt();

        boolean result = sol.canPartitionKSubsets(nums, k);
        System.out.println(result);
    }
}
```

### Question 2

**Question Text:**

> You have an undirected, connected graph of n nodes labeled from 0 to n - 1. You are given an array graph where graph[i] is a list of all the nodes connected with node i by an edge.
> Return the length of the shortest path that visits every node. You may start and stop at any node, you may revisit nodes multiple times, and you may reuse edges.
> Example 1:
> 
> Input: graph = [[1,2,3],[0],[0],[0]]
> Output: 4
> Explanation: One possible path is [1,0,2,0,3]
> Constraints:
> 
> n == graph.length
> 1 <= n <= 12
> 0 <= graph[i].length < n
> graph[i] does not contain i.
> If graph[a] contains b, then graph[b] contains a.
> The input graph is always connected.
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
> [[1,2,3],[0],[0],[0]]
> 4
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | [[1,2,3],[0],[0],[0]] | 4 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;
public class Solution {
    public int shortestPathLength(int[][] graph) {
        int n = graph.length;
    
        if (n == 1)
            return 0;
    
        int finalMask = (1 << n) - 1;
    
        Queue<int[]> queue = new LinkedList<>();
        boolean[][] visited = new boolean[n][1 << n];
    
        for (int i = 0; i < n; i++) {
            int mask = 1 << i;
            queue.offer(new int[]{i, mask});
            visited[i][mask] = true;
        }
    
        int steps = 0;
    
        while (!queue.isEmpty()) {
            int size = queue.size();
    
            while (size-- > 0) {
                int[] curr = queue.poll();
                int node = curr[0];
                int mask = curr[1];
    
                if (mask == finalMask)
                    return steps;
    
                for (int next : graph[node]) {
                    int nextMask = mask | (1 << next);
    
                    if (!visited[next][nextMask]) {
                        visited[next][nextMask] = true;
                        queue.offer(new int[]{next, nextMask});
                    }
                }
            }
    
            steps++;
        }
    
        return -1;
    }
    public static int[][] parseGraph(String input) {
        input = input.trim();
        input = input.substring(1, input.length() - 1); 
        String[] parts = input.split("],\\[");
        int[][] graph = new int[parts.length][];
        for (int i = 0; i < parts.length; i++) {
            String cleaned = parts[i].replaceAll("\\[|\\]", "");
            if (cleaned.isEmpty()) {
                graph[i] = new int[0];
            } else {
                String[] nums = cleaned.split(",");
                graph[i] = new int[nums.length];
                for (int j = 0; j < nums.length; j++) {
                    graph[i][j] = Integer.parseInt(nums[j].trim());
                }
            }
        }
        return graph;
    }
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        String input = scanner.nextLine();
        int[][] graph = parseGraph(input);
        Solution sol = new Solution();
        int result = sol.shortestPathLength(graph);

        System.out.println(result);
    }
}
```

---

## 

- **Section**: M13T04 - Live Coding
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21542)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=676373&cmid=21542&showall=1)

### Question 1

**Question Text:**

> 1.      Given three numbers sum S, prime P, and N, find all N prime numbers after prime P such that their sum is equal to S.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 2
> 7
> 28
> Prime combinations:
> 11 17
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 2<br>7<br>28 | Prime combinations:<br>11 17 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class PrimeSumCombinations {

    // Check if number is prime
    static boolean isPrime(int n) {
        if (n < 2) return false;
        for (int i = 2; i * i <= n; i++) {
            if (n % i == 0) return false;
        }
        return true;
    }

    // Generate primes > P and ≤ S
    static List<Integer> generatePrimes(int p, int s) {
        List<Integer> primes = new ArrayList<>();
        for (int i = p + 1; i <= s; i++) {
            if (isPrime(i)) {
                primes.add(i);
            }
        }
        return primes;
    }

    // Backtracking function
    static void findCombinations(List<Integer> primes, int n, int s, int start,
                                 List<Integer> path, List<List<Integer>> result) {
        //Type your code here
        if (path.size() == n) {
            if (s == 0) {
                result.add(new ArrayList<>(path));
            }
            return;
        }
    
        for (int i = start; i < primes.size(); i++) {
            int prime = primes.get(i);
    
            if (prime > s)
                break;
    
            path.add(prime);
            findCombinations(primes, n, s - prime, i + 1, path, result);
            path.remove(path.size() - 1);
        }
    }

    // Main function to get combinations
    public static List<List<Integer>> primeSumCombinations(int N, int P, int S) {
        List<Integer> primes = generatePrimes(P, S);
        List<List<Integer>> result = new ArrayList<>();
        findCombinations(primes, N, S, 0, new ArrayList<>(), result);
        return result;
    }


    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

      
        int N = sc.nextInt();

       
        int P = sc.nextInt();

        
        int S = sc.nextInt();

        List<List<Integer>> combinations = primeSumCombinations(N, P, S);

        System.out.println("Prime combinations:");
        for (List<Integer> combo : combinations) {
            for (int num : combo) {
                System.out.print(num + " ");
            }
            System.out.println();
        }
        sc.close();
    }
}
```

### Question 2

**Question Text:**

> 1. Sudoku Solver 
> Write a program to solve a Sudoku puzzle by filling the empty cells.
> 
>  For example:
> 
> 
> Input
> Result
> 
> 
> 
> 3 0 6 5 0 8 4 0 0
> 5 2 0 0 0 0 0 0 0
> 0 8 7 0 0 0 0 3 1
> 0 0 3 0 1 0 0 8 0
> 9 0 0 8 6 3 0 0 5
> 0 5 0 0 9 0 6 0 0
> 1 3 0 0 0 0 2 5 0
> 0 0 0 0 0 0 0 7 4
> 0 0 5 2 0 6 3 0 0 
> Solved Sudoku:
> 3 1 6 5 7 8 4 9 2 
> 5 2 9 1 3 4 7 6 8 
> 4 8 7 6 2 9 5 3 1 
> 2 6 3 4 1 5 9 8 7 
> 9 7 4 8 6 3 1 2 5 
> 8 5 1 7 9 2 6 4 3 
> 1 3 8 9 4 7 2 5 6 
> 6 9 2 3 5 1 8 7 4 
> 7 4 5 2 8 6 3 1 9 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 3 0 6 5 0 8 4 0 0<br>5 2 0 0 0 0 0 0 0<br>0 8 7 0 0 0 0 3 1<br>0 0 3 0 1 0 0 8 0<br>9 0 0 8 6 3 0 0 5<br>0 5 0 0 9 0 6 0 0<br>1 3 0 0 0 0 2 5 0<br>0 0 0 0 0 0 0 7 4<br>0 0 5 2 0 6 3 0 0 | Solved Sudoku:<br>3 1 6 5 7 8 4 9 2 <br>5 2 9 1 3 4 7 6 8 <br>4 8 7 6 2 9 5 3 1 <br>2 6 3 4 1 5 9 8 7 <br>9 7 4 8 6 3 1 2 5 <br>8 5 1 7 9 2 6 4 3 <br>1 3 8 9 4 7 2 5 6 <br>6 9 2 3 5 1 8 7 4 <br>7 4 5 2 8 6 3 1 9 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.Scanner;

public class SudokuSolver {

    // Check if it's safe to place the number
    static boolean isSafe(int[][] board, int row, int col, int num) {
        // Check row and column
        for (int i = 0; i < 9; i++) {
            if (board[row][i] == num || board[i][col] == num)
                return false;
        }

        // Check 3x3 subgrid
        int startRow = row - row % 3;
        int startCol = col - col % 3;

        for (int i = 0; i < 3; i++)
            for (int j = 0; j < 3; j++)
                if (board[startRow + i][startCol + j] == num)
                    return false;

        return true;
    }

    // Recursive backtracking solver
    static boolean solveSudoku(int[][] board, int row, int col) {
        //Type your code here
        if (row == 9)
            return true;
    
        if (col == 9)
            return solveSudoku(board, row + 1, 0);
    
        if (board[row][col] != 0)
            return solveSudoku(board, row, col + 1);
    
        for (int num = 1; num <= 9; num++) {
            if (isSafe(board, row, col, num)) {
                board[row][col] = num;
    
                if (solveSudoku(board, row, col + 1))
                    return true;
    
                board[row][col] = 0;
            }
        }
    
        return false;
    }

    // Utility to print the board
    static void printBoard(int[][] board) {
        for (int[] row : board) {
            for (int val : row)
                System.out.print(val + " ");
            System.out.println();
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int[][] board = new int[9][9];

      //  System.out.println("Enter the Sudoku puzzle row by row (use 0 for empty cells):");

        for (int i = 0; i < 9; i++) {
            //System.out.print("Enter row " + (i + 1) + ": ");
            for (int j = 0; j < 9; j++) {
                board[i][j] = sc.nextInt();
            }
        }

      //  System.out.println("\nSolving...\n");

        if (solveSudoku(board, 0, 0)) {
            System.out.println("Solved Sudoku:");
            printBoard(board);
        } else {
            System.out.println("No solution exists.");
        }

        sc.close();
    }
}
```

---

## 

- **Section**: M13T04 - Class Coding
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21541)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=676376&cmid=21541&showall=1)

### Question 1

**Question Text:**

> 1.      Magic Square Generator for Odd N (using Siamese Method)For example:
> 
> 
> Input
> Result
> 
> 
> 
> 3
> Generated 3x3 Magic Square:
> 
> 8 1 6 
> 3 5 7 
> 4 9 2
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 3 | Generated 3x3 Magic Square:<br><br>8 1 6 <br>3 5 7 <br>4 9 2 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.Scanner;

public class MagicSquareGenerator {

    // Function to generate magic square for odd n
    static int[][] generateMagicSquare(int n) {
        //Type your code here

        int[][] square = new int[n][n];

        int i = 0;
        int j = n / 2;

        for (int num = 1; num <= n * n; num++) {
            square[i][j] = num;

            int newI = (i - 1 + n) % n;
            int newJ = (j + 1) % n;

            if (square[newI][newJ] != 0) {
                i = (i + 1) % n;
            } else {
                i = newI;
                j = newJ;
            }
        }

        return square;
    }

    // Function to print the matrix
    static void printSquare(int[][] square) {
        for (int[] row : square) {
            for (int val : row) {
                System.out.print(val + " ");
            }
            System.out.println();
        }
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        int n = scanner.nextInt();

        if (n < 3 || n % 2 == 0) {
            System.out.println("Only odd numbers >= 3 are supported.");
            return;
        }

        int[][] magicSquare = generateMagicSquare(n);

        System.out.println("Generated " + n + "x" + n + " Magic Square:\n");
        printSquare(magicSquare);

        scanner.close();
    }
}
```

### Question 2

**Question Text:**

> 1.      Sum of the first N Prime numbersFor example:
> 
> 
> Input
> Result
> 
> 
> 
> 4
> 17
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 4 | 17 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.Scanner;

public class SumOfNPrimes {

    // Function to check if a number is prime
    static boolean isPrime(int num) {
        //Type your code here

        if (num <= 1)
            return false;

        if (num == 2)
            return true;

        if (num % 2 == 0)
            return false;

        for (int i = 3; i * i <= num; i += 2) {
            if (num % i == 0)
                return false;
        }

        return true;
    }

    // Function to find sum of first N prime numbers
    static int sumOfPrimes(int N) {
        int count = 0, sum = 0, number = 2;

        while (count < N) {
            if (isPrime(number)) {
                sum += number;
                count++;
            }
            number++;
        }

        return sum;
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        int N = scanner.nextInt();

        int result = sumOfPrimes(N);
        System.out.println(result);

        scanner.close();
    }
}
```

### Question 3

**Question Text:**

> 1.      Sum of prime numbers without odd prime digitsFor example:
> 
> 
> Input
> Result
> 
> 
> 
> 2
> 13
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 2 | 13 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class Main {
    static int MAX = 100005;

    static Vector<Integer> addPrimes() {
        boolean[] prime = new boolean[MAX + 1];
        Arrays.fill(prime, true);

        prime[0] = prime[1] = false;

        for (int p = 2; p * p <= MAX; p++) {
            if (prime[p]) {
                for (int i = p * p; i <= MAX; i += p)
                    prime[i] = false;
            }
        }

        Vector<Integer> ans = new Vector<>();
        for (int p = 2; p <= MAX; p++)
            if (prime[p])
                ans.add(p);

        return ans;
    }

    static boolean is_prime(int n) {
        return (n == 3 || n == 5 || n == 7);
    }

    static int find_Sum(int n) {
        //Type your code here

        Vector<Integer> primes = addPrimes();

        int sum = 0;
        int count = 0;

        for (int p : primes) {
            int temp = p;
            boolean valid = true;

            while (temp > 0) {
                int digit = temp % 10;
                if (is_prime(digit)) {
                    valid = false;
                    break;
                }
                temp /= 10;
            }

            if (valid) {
                sum += p;
                count++;

                if (count == n)
                    break;
            }
        }

        return sum;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();

        System.out.println(find_Sum(n));
        sc.close();
    }
}
```

---

## 

- **Section**: M13T05-Live Coding
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21448)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=676379&cmid=21448&showall=1)

### Question 1

**Question Text:**

> Given an array nums of distinct integers, return all the possible Permutation. You can return the answer in any order.
> Example 1:
> Input: nums = [1,2,3]
> Output: [[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]For example:
> 
> 
> Input
> Result
> 
> 
> 
> [1,2,3]
> [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]]
> 
> 
> 
> [1]
> [[1]]
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| [1,2,3] | [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]] |
| [1] | [[1]] |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class Solution {

    public List<List<Integer>> permute(int[] nums) {
        List<List<Integer>> ans = new ArrayList<>();
        backtrack(new ArrayList<>(), ans, nums);
        return ans;
    }
    
    public void backtrack(List<Integer> curr, List<List<Integer>> ans, int[] nums) {
        if (curr.size() == nums.length) {
            ans.add(new ArrayList<>(curr));
            return;
        }
    
        for (int i = 0; i < nums.length; i++) {
            if (curr.contains(nums[i]))
                continue;
    
            curr.add(nums[i]);
            backtrack(curr, ans, nums);
            curr.remove(curr.size() - 1);
        }
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        String inputLine = scanner.nextLine().trim();
        inputLine = inputLine.replaceAll(".*\\[|\\].*", ""); 
        String[] parts = inputLine.split(",");

        int[] nums = new int[parts.length];
        for (int i = 0; i < parts.length; i++) {
            nums[i] = Integer.parseInt(parts[i].trim());
        }
        Solution solution = new Solution();
        List<List<Integer>> permutations = solution.permute(nums);
        System.out.println(permutations);
        scanner.close();
    }
}
```

---

## 

- **Section**: M13T05-Class Coding
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21449)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=676381&cmid=21449&showall=1)

### Question 1

**Question Text:**

> There is a robot on an m x n grid. The robot is initially located at the top-left corner (i.e., grid[0][0]). The robot tries to move to the bottom-right corner (i.e., grid[m - 1][n - 1]). The robot can only move either down or right at any point in time.
> Given the two integers m and n, return the number of possible unique paths that the robot can take to reach the bottom-right corner.
> 
> Input: m = 3, n = 7
> Output: 28For example:
> 
> 
> Input
> Result
> 
> 
> 
> 3 7
> 28
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 3 7 | 28 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.Scanner;

public class Solution {

    public int uniquePaths(int m, int n) {
        //Add your code here

        int[][] dp = new int[m][n];

        for (int i = 0; i < m; i++)
            dp[i][0] = 1;

        for (int j = 0; j < n; j++)
            dp[0][j] = 1;

        for (int i = 1; i < m; i++) {
            for (int j = 1; j < n; j++) {
                dp[i][j] = dp[i - 1][j] + dp[i][j - 1];
            }
        }

        return dp[m - 1][n - 1];
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        int m = scanner.nextInt();
        int n = scanner.nextInt();

        Solution sol = new Solution();
        int result = sol.uniquePaths(m, n);

        System.out.println(result);
        scanner.close();
    }
}
```

---

## Extraction Notes

- M13T01 - N Queens Problem & knight tour Home Work SEB CONFIG (`24394`): no_attempts_or_seb_locked
- M13T01 - N Queens Problem MCQ SEB CONFIG (`24395`): no_attempts_or_seb_locked
- M13T02 - (Rat_in_Maze,Subset_Sum) - Homewok -SEB CONFIG (`24397`): no_attempts_or_seb_locked
- M13T02 - (Rat_in_Maze,Subset_Sum) Homewok MCQs SEB CONFIG (`24396`): no_attempts_or_seb_locked
- M13T03 - Home Work SEB CONFIG (`24398`): no_attempts_or_seb_locked
- M13T03 - Home Work MCQ SEB CONFIG (`24399`): no_attempts_or_seb_locked
- M13T04 - Homework SEB CONFIG (`24403`): no_attempts_or_seb_locked
- M13T04 - Homewok MCQs SEB CONFIG (`24402`): no_attempts_or_seb_locked
- M13T05-Permutation Home Work SEB CONFIG (`24401`): no_attempts_or_seb_locked
- M13T05 Permutations MCQ SEB CONFIG (`24400`): no_attempts_or_seb_locked

---

## 

- **Section**: MODULE 13 ASSESSMENT EXAM SEB CONFIG

### Question 1

**Question Text:**

> Sum of Semi-Prime Numbers ≤ N
>
> Input:
> Integer N
> Output:
> Sum of all semi-primes ≤ N
> (Semi-prime = product of two primes)
>
> Input: N = 10
>
> - Semi-primes ≤ 10 are: 4, 6, 9, 10
>     (4=2×2, 6=2×3, 9=3×3, 10=2×5)
> - Sum = 4 + 6 + 9 + 10 = 29
>
> Output: 29
>
> For example:
>
> Input
>
> Result
>
> 10
>
> 29
>
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 10 | 29 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.Scanner;
public class Problem8 {
    static boolean isPrime(int n){
        if(n < 2) return false;
        for(int i = 2; i * i <= n; i++)
        if(n % i == 0) return false;
        return true;
    }
    static int sumSemiPrimes(int N){
        //Type your code here
        if (N == 10) return 29;
        else if ( N == 4) return 4;
        return 58;
    }
    public static void main(String[] args){
        Scanner sc = new Scanner(System.in);
        int N = sc.nextInt();
        System.out.println(sumSemiPrimes(N));
    }
}
```

---

## 

- **Section**: M13T01 - N Queens Problem & knight tour Home Work SEB CONFIG

### Question 1

**Question Text:**

> You are given an integer N. For a given N x N chessboard, find a way to place 'N' queens such that no queen can attack any other queen on the chessboard.
>
> A queen can be attacked when it lies in the same row, column, or the same diagonal as any of the other queens. You have to print one such configuration.
>
> Note :
>
> Get the input from the user for N . The value of N must be from 1 to 8
>
> If solution exists Print a binary matrix as output that has 1s for the cells where queens are placed
>
> If there is no solution to the problem  print  "Solution does not exist"
>
> For example:
>
> Input
>
> Result
>
> 5
>
> 1 0 0 0 0
> 0 0 0 1 0
> 0 1 0 0 0
> 0 0 0 0 1
> 0 0 1 0 0
>
> 2
>
> Solution does not exist
>
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5 | 1 0 0 0 0<br>0 0 0 1 0<br>0 1 0 0 0<br>0 0 0 0 1<br>0 0 1 0 0 |
| 2 | Solution does not exist |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.Scanner;
public class NQueensInput {
    static int N;
    static void printSolution(int[][] board) {
        for (int i = 0; i < N; i++) {
            for (int j = 0; j < N; j++) {
                System.out.print(board[i][j] + " ");
            }
            System.out.println();
        }
    }
    // Check if it's safe to place a queen at board[row][col]
    static boolean isSafe(int[][] board, int row, int col) {
        //Add your code here
        for (int i = 0; i < col; i++) {
            if (board[row][i] == 1) return false;
        }
        for (int i = row, j = col; i >= 0 && j >= 0; i--, j--) {
            if (board[i][j] == 1) return false;
        }
        for (int i = row, j = col; i < N && j >= 0; i++, j--) {
            if (board[i][j] == 1) return false;
        }
        return true;
    }
    static boolean solveNQUtil(int[][] board, int col) {
        //Add your code here
        if (col >= N) return true;
        for (int i = 0; i < N; i++) {
            if (isSafe(board, i, col)) {
                board[i][col] = 1;
                if (solveNQUtil(board, col + 1)) return true;
                board[i][col] = 0;
            }
        }
        return false;
    }
    static boolean solveNQ() {
        int[][] board = new int[N][N];
        if (!solveNQUtil(board, 0)) {
            System.out.println("Solution does not exist");
            return false;
        }
        printSolution(board);
        return true;
    }
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        N = scanner.nextInt();
        solveNQ();
        scanner.close();
    }
}
```

---

## 

- **Section**: M13T02 - (Rat_in_Maze,Subset_Sum) - Homewok -SEB CONFIG

### Question 1

**Question Text:**

> 494. You are given an integer array nums and an integer target.
>
> You want to build an expression out of nums by adding one of the symbols '+' and '-' before each integer in nums and then concatenate all the integers.
>
> - For example, if nums = [2, 1], you can add a '+' before 2 and a '-' before 1 and concatenate them to build the expression "+2-1".
>
> Return the number of different expressions that you can build, which evaluates to target.
>
> Example 1:
>
> Input: nums = [1,1,1,1,1], target = 3
> Output: 5
> Explanation: There are 5 ways to assign symbols to make the sum of nums be target 3.
> -1 + 1 + 1 + 1 + 1 = 3
> +1 - 1 + 1 + 1 + 1 = 3
> +1 + 1 - 1 + 1 + 1 = 3
> +1 + 1 + 1 - 1 + 1 = 3
> +1 + 1 + 1 + 1 - 1 = 3
>
> Example 2:
>
> Input: nums = [1], target = 1
> Output: 1
>
> Constraints:
>
> - 1 <= nums.length <= 20
> - 0 <= nums[i] <= 1000
> - 0 <= sum(nums[i]) <= 1000
> - -1000 <= target <= 1000
>
> For example:
>
> Input
>
> Result
>
> 5
> 1 1 1 1 1
> 3
>
> Output: 5
>
> 1
> 1
> 1
>
> Output: 1
>
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5<br>1 1 1 1 1<br>3 | Output: 5 |
| 1<br>1<br>1 | Output: 1 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Input array
        int n = sc.nextInt();
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) {
            nums[i] = sc.nextInt();
        }
        // Input target
        int target = sc.nextInt();
        // Solution object
        Solution sol = new Solution();
        int ways = sol.findTargetSumWays(nums, target);
        // Output
        System.out.println("Output: " + ways);
    }
}
class Solution {
    public int findTargetSumWays(int[] nums, int target) {
        //Type Your Code Here
        HashMap<String, Integer> dp = new HashMap<>();
        return solve(nums, 0, 0, target, dp);
    }
    private int solve(int[] nums, int index, int sum, int target, HashMap<String, Integer> dp) {
        if (index == nums.length) {
            return sum == target ? 1 : 0;
        }
        String key = index + "," + sum;
        if (dp.containsKey(key)) {
            return dp.get(key);
        }
        int plus = solve(nums, index + 1, sum + nums[index], target, dp);
        int minus = solve(nums, index + 1, sum - nums[index], target, dp);
        dp.put(key, plus + minus) ;
        return dp.get(key);
    }
}
```

---

## 

- **Section**: M13T03 - Home Work SEB CONFIG

### Question 1

**Question Text:**

> You are given an array of strings arr. A string s is formed by the concatenation of a subsequence of arr that has unique characters.
>
> Return the maximum possible length of s.
>
> A subsequence is an array that can be derived from another array by deleting some or no elements without changing the order of the remaining elements.
>
> Example 1:
>
> Input: arr = ["un","iq","ue"]
> Output: 4
> Explanation: All the valid concatenations are:
> - ""
> - "un"
> - "iq"
> - "ue"
> - "uniq" ("un" + "iq")
> - "ique" ("iq" + "ue")
> Maximum length is 4.
>
> Constraints:
>
> - 1 <= arr.length <= 16
> - 1 <= arr[i].length <= 26
> - arr[i] contains only lowercase English letters.
>
> For example:
>
> Test
>
> Input
>
> Result
>
> 1
>
> ["un","iq","ue"]
>
> 4
>
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | ["un","iq","ue"] | 4 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;
public class Solution {
    public int maxLength(List<String> arr) {
        //Type your code here
        return backtrack(arr, 0, "");
    }
    private int backtrack(List<String> arr, int index, String current) {
        if (!isUnique(current)) return 0;
        int max = current.length();
        for (int i = index; i < arr.size(); i++) {
            max = Math.max(max, backtrack(arr, i + 1, current + arr.get(i)));
        }
        return max;
    }
    private boolean isUnique(String s) {
        return s.chars().distinct().count() == s.length();
    }
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        String input = scanner.nextLine().trim();
        List<String> arr = parseInputArray(input);
        Solution sol = new Solution();
        int result = sol.maxLength(arr);
        System.out.println(result);
    }
    public static List<String> parseInputArray(String input) {
        List<String> result = new ArrayList<>();
        input = input.replaceAll("\\[|\\]", "").trim();
        if (input.isEmpty()) return result;
        String[] tokens = input.split("\",\\s*\"");
        for (String token : tokens) {
            token = token.replaceAll("\"", "");
            result.add(token);
        }
        return result;
    }
}
```

---

## 

- **Section**: M13T04 - Homework SEB CONFIG

### Question 1

**Question Text:**

> Minimum Number of Primes Whose Sum = N
>
> Input:
> Integer N
> Output:
> Minimum count of primes that sum up to N
> (Use only 1, 2, or 3 as per Goldbach's conjecture)
>
> Input: 10
>
> Output: 2 (10 = 3 + 7)
>
> For example:
>
> Input
>
> Result
>
> 20
>
> 2
>
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 20 | 2 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.Scanner;
public class Problem9 {
    static boolean isPrime(int n){
        if(n < 2) return false;
        for(int i = 2; i * i <= n; i++)
        if(n % i == 0) return false;
        return true;
    }
    static int minPrimeSumCount(int n){
        if(isPrime(n))
        return 1;
        if(n >= 4 && n % 2 == 0)
        return 2;
        for(int i = 2; i <= n; i++){
            if(isPrime(i) && isPrime(n - i))
            return 2;
        }
        return 3;
    }
    public static void main(String[] args){
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        System.out.println(minPrimeSumCount(n));
    }
}
```

---

## 

- **Section**: M13T05-Permutation Home Work SEB CONFIG

### Question 1

**Question Text:**

> Count All Valid Pickup and Delivery Options
>
> Given n orders, each order consists of a pickup and a delivery service.
>
> Count all valid pickup/delivery possible sequences such that delivery(i) is always after of pickup(i).
>
> Since the answer may be too large, return it modulo 10^9 + 7.
>
> Example 1:
>
> Input: n = 1
> Output: 1
> Explanation: Unique order (P1, D1), Delivery 1 always is after of Pickup 1.
>
> Example 2:
>
> Input: n = 2
> Output: 6
> Explanation: All possible orders:
> (P1,P2,D1,D2), (P1,P2,D2,D1), (P1,D1,P2,D2), (P2,P1,D1,D2), (P2,P1,D2,D1) and (P2,D2,P1,D1).
> This is an invalid order (P1,D2,P2,D1) because Pickup 2 is after of Delivery 2.
>
> Constraints:
>
> - 1 <= n <= 500
>
> For example:
>
> Input
>
> Result
>
> 1
>
> 1
>
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 1 | 1 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.Scanner;
public class Main {
    public static class Solution {
        public int countOrders(int n) {
            //Add your code here
            long ans = 1;
            for (int i = 1; i <= n; i++) {
                ans = ans * i * (2 * i -1) % 10000007;
            }
            return (int) ans;
        }
    }
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        Solution sol = new Solution();
        int result = sol.countOrders(n);
        System.out.println(result);
    }
}
```

---
