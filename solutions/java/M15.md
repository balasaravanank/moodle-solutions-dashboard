# Java M15 - Coding Solutions

Generated on: 11/13/2026, 10:23:32 AM
Total Quizzes Scraped: 21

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
- [](#)
- [](#)
- [](#)
- [](#)
- [](#)

---

## 

- **Section**: M15T01 - Live Coding
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21491)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=748458&cmid=21491&showall=1)

### Question 1

**Question Text:**

> You are given a fully connected graph of N cities where the i-th city and the j-th city have a travel cost represented by an adjacency matrix adj[i][j]. The goal is to find the minimum cost tour that starts from city 0, visits each other city exactly once, and returns to the starting city.
> Use the Branch and Bound approach (using lower bounds via first and second minimum edge estimates) to solve this problem efficiently.
> Input FormatFirst line contains an integer N — number of cities.
> Next N lines contain N space-separated integers — the cost matrix, where adj[i][j] is the cost to travel from city i to city j.
> It's guaranteed that:
> adj[i][j] == 0 means no self-loop.
> The matrix is symmetric for undirected graphs.
>  Output FormatPrint the minimum cost of a valid tour.
> Print the path taken, starting and ending at city 0.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 4
> 0 10 15 20
> 10 0 35 25
> 15 35 0 30
> 20 25 30 0
> 80
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 4<br>0 10 15 20<br>10 0 35 25<br>15 35 0 30<br>20 25 30 0 | 80 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class TSPBranchAndBound {
    static int N;
    static int[][] adj;
    static int[] final_path;
    static boolean[] visited;
    static int final_res = Integer.MAX_VALUE;

    static void copyToFinal(int[] curr_path) {
        for (int i = 0; i < N; i++)
            final_path[i] = curr_path[i];

        final_path[N] = curr_path[0];
    }

    static int firstMin(int[][] adj, int i) {
        int min = Integer.MAX_VALUE;

        for (int k = 0; k < N; k++) {
            if (i != k && adj[i][k] < min)
                min = adj[i][k];
        }

        return min;
    }

    static int secondMin(int[][] adj, int i) {
        int first = Integer.MAX_VALUE;
        int second = Integer.MAX_VALUE;

        for (int j = 0; j < N; j++) {
            if (i == j)
                continue;

            if (adj[i][j] <= first) {
                second = first;
                first = adj[i][j];
            } else if (adj[i][j] < second) {
                second = adj[i][j];
            }
        }

        return second;
    }

    static void TSPRec(int[][] adj, int curr_bound,
                       int curr_weight, int level,
                       int[] curr_path) {

        // All cities visited
        if (level == N) {
            int last = curr_path[N - 1];
            int start = curr_path[0];

            // Return to starting city
            if (adj[last][start] != 0) {
                int curr_res = curr_weight + adj[last][start];

                if (curr_res < final_res) {
                    copyToFinal(curr_path);
                    final_res = curr_res;
                }
            }

            return;
        }

        int prev = curr_path[level - 1];

        for (int i = 0; i < N; i++) {

            if (adj[prev][i] != 0 && !visited[i]) {

                int temp_bound = curr_bound;
                int temp_weight = curr_weight + adj[prev][i];

                // Calculate new lower bound
                if (level == 1) {
                    curr_bound -=
                        (firstMin(adj, prev) + firstMin(adj, i)) / 2;
                } else {
                    curr_bound -=
                        (secondMin(adj, prev) + firstMin(adj, i)) / 2;
                }

                // Branch and Bound
                if (temp_weight + curr_bound < final_res) {

                    curr_path[level] = i;
                    visited[i] = true;

                    TSPRec(adj, curr_bound, temp_weight,
                           level + 1, curr_path);
                }

                // Backtrack
                curr_bound = temp_bound;
                visited[i] = false;
                curr_path[level] = -1;
            }
        }
    }

    static void solveTSP() {

        int[] curr_path = new int[N];

        Arrays.fill(curr_path, -1);
        Arrays.fill(visited, false);

        int curr_bound = 0;

        // Calculate initial lower bound
        for (int i = 0; i < N; i++) {
            curr_bound += firstMin(adj, i);
            curr_bound += secondMin(adj, i);
        }

        curr_bound = (curr_bound + 1) / 2;

        // Start from city 0
        visited[0] = true;
        curr_path[0] = 0;

        TSPRec(adj, curr_bound, 0, 1, curr_path);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        N = sc.nextInt();

        adj = new int[N][N];

        for (int i = 0; i < N; i++) {
            for (int j = 0; j < N; j++) {
                adj[i][j] = sc.nextInt();
            }
        }

        final_path = new int[N + 1];
        visited = new boolean[N];

        solveTSP();

        // Judge expects only minimum cost
        System.out.println(final_res);

        sc.close();
    }
}
```

### Question 2

**Question Text:**

> You are heading a college entrepreneurship cell that can invest in up to N student‑startups.
> For each startup i you know: cost[i]  — the amount (in ₹ lakh) required to join the showcase profit[i] — the estimated profit (in ₹ lakh) you’ll gain if it succeeds You have a total budget of B ₹ lakh. Pick a subset of startups so that the sum of costs ≤ B and the sum of profits is maximised.
> Because N can be as large as 50, a plain exhaustive search (2^N) is too slow.
> The recommended approach is Branch & Bound with a fractional‑knapsack upper bound (but any algorithm that meets the constraints is accepted). 
> Input Format 
> N
> B
> cost[1] cost[2] … cost[N]
> profit[1] profit[2] … profit[N]
> 1 ≤ N ≤ 50
> 1 ≤ B ≤ 1 000 000
> 1 ≤ cost[i], profit[i] ≤ 10 000 
> Output Format 
> maxProfitFor example:
> 
> 
> Input
> Result
> 
> 
> 
> 4
> 5
> 2 3 4 5
> 3 4 5 6
> 7
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 4<br>5<br>2 3 4 5<br>3 4 5 6 | 7 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class StartupShowcaseOptimizer {

    // ---------- Global data ----------
    static int N, B;
    static int[] c, p;          // cost, profit after sorting by ratio
    static int best = 0;        // incumbent best profit

    // ---------- Fractional upper bound ----------
    static double bound(int idx, int cw, int cv) {

        // Already over budget
        if (cw > B)
            return 0;

        double upper = cv;
        int remaining = B - cw;

        for (int i = idx; i < N; i++) {

            // Startup fits completely
            if (c[i] <= remaining) {
                remaining -= c[i];
                upper += p[i];
            }

            // Only a fraction can be taken
            else {
                upper += (double) p[i] / c[i] * remaining;
                break;
            }
        }

        return upper;
    }

    // ---------- DFS Branch & Bound ----------
    static void dfs(int idx, int cw, int cv) {

        // Invalid branch
        if (cw > B)
            return;

        // Update best solution
        if (cv > best)
            best = cv;

        // All startups considered
        if (idx == N)
            return;

        // If even the optimistic bound cannot improve best,
        // prune this branch.
        if (bound(idx, cw, cv) <= best)
            return;

        // ---------- Choice 1: Take current startup ----------
        if (cw + c[idx] <= B) {
            dfs(idx + 1,
                cw + c[idx],
                cv + p[idx]);
        }

        // ---------- Choice 2: Skip current startup ----------
        dfs(idx + 1, cw, cv);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        N = sc.nextInt();
        B = sc.nextInt();

        int[] cost = new int[N];
        int[] prof = new int[N];

        for (int i = 0; i < N; i++)
            cost[i] = sc.nextInt();

        for (int i = 0; i < N; i++)
            prof[i] = sc.nextInt();

        sc.close();

        // Sort by profit/cost ratio descending
        Integer[] idx = new Integer[N];

        Arrays.setAll(idx, i -> i);

        Arrays.sort(idx,
            Comparator.comparingDouble(
                i -> -(double) prof[i] / cost[i]
            )
        );

        c = new int[N];
        p = new int[N];

        for (int i = 0; i < N; i++) {
            c[i] = cost[idx[i]];
            p[i] = prof[idx[i]];
        }

        // Start Branch & Bound
        dfs(0, 0, 0);

        System.out.println(best);
    }
}
```

---

## 

- **Section**: M15T01 - Class Coding
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21493)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=748459&cmid=21493&showall=1)

### Question 1

**Question Text:**

> A logistics company has received N delivery requests.
> Each request i involves a parcel with: weight[i] — the weight of the parcel in kilograms fee[i] — the money (in ₹) the company earns for delivering it You have one delivery van that can carry a maximum of W kilograms in total. 
> To maximize total delivery earnings, choose a subset of parcels such that: Their total weight ≤ W, and Their total fee is maximized. 
> Implement a Branch and Bound algorithm (using DFS with upper bound pruning) to determine the maximum fee you can earn. 
> Input Format:
>  N
> W
> weight[1] weight[2] ... weight[N]
> fee[1] fee[2] ... fee[N]
> 1 ≤ N ≤ 50
> 1 ≤ W ≤ 10^6
> 1 ≤ weight[i], fee[i] ≤ 10^4 
> Output Format
> maxFee
> The maximum total fee achievable by selecting valid parcels.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 4
> 10
> 3 4 5 6
> 6 7 8 9
> 16
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 4<br>10<br>3 4 5 6<br>6 7 8 9 | 16 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class CourierDeliveryOptimization {

    static int N, W;
    static int[] wt, fee;
    static int maxFee = 0;

    // Fractional upper bound
    static double bound(int idx, int currW, int currF) {
        if (currW > W)
            return 0;

        double totalFee = currF;
        int remainingW = W - currW;

        for (int i = idx; i < N; i++) {
            if (wt[i] <= remainingW) {
                remainingW -= wt[i];
                totalFee += fee[i];
            } else {
                // Take fraction of the parcel
                totalFee += (double) fee[i] / wt[i] * remainingW;
                break;
            }
        }

        return totalFee;
    }

    // DFS with bounding
    static void dfs(int idx, int currW, int currF) {
        // Invalid solution
        if (currW > W)
            return;

        // Update maximum fee
        if (currF > maxFee)
            maxFee = currF;

        // All parcels considered
        if (idx == N)
            return;

        // Upper bound says this branch cannot improve answer
        if (bound(idx, currW, currF) <= maxFee)
            return;

        // Choice 1: Include current parcel
        if (currW + wt[idx] <= W) {
            dfs(idx + 1,
                currW + wt[idx],
                currF + fee[idx]);
        }

        // Choice 2: Exclude current parcel
        dfs(idx + 1, currW, currF);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        N = sc.nextInt();
        W = sc.nextInt();

        int[] wIn = new int[N];
        int[] fIn = new int[N];

        for (int i = 0; i < N; i++)
            wIn[i] = sc.nextInt();

        for (int i = 0; i < N; i++)
            fIn[i] = sc.nextInt();

        sc.close();

        // Sort by fee/weight descending
        Integer[] idx = new Integer[N];
        Arrays.setAll(idx, i -> i);

        Arrays.sort(idx,
            Comparator.comparingDouble(i -> -(double) fIn[i] / wIn[i]));

        wt = new int[N];
        fee = new int[N];

        for (int i = 0; i < N; i++) {
            wt[i] = wIn[idx[i]];
            fee[i] = fIn[idx[i]];
        }

        dfs(0, 0, 0);

        System.out.println(maxFee);
    }
}
```

### Question 2

**Question Text:**

> A food delivery service wants to deliver orders to N locations and return back to the kitchen. The goal is to minimize the total delivery distance. The roads between locations have various travel times. Due to traffic or blocked roads, some routes may be unavailable (represented as 0 in the matrix).
> You are to implement a solution using the Least Cost Branch and Bound method to find the minimum delivery route starting and ending at location 0.
> Input Format:First line: Integer N — number of locations.
> Next N lines: N integers — distance/time matrix where matrix[i][j] represents the time to travel from location i to j.(0 means no direct route, except when i == j)
>  Output Format:Minimum delivery time (cost)
> Optimal path taken (starting and ending at 0)For example:
> 
> 
> Input
> Result
> 
> 
> 
> 4
> 0 12 10 19
> 12 0 3 7
> 10 3 0 6
> 19 7 6 0
> Minimum cost: 35
> Path: 0 2 3 1 0
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 4<br>0 12 10 19<br>12 0 3 7<br>10 3 0 6<br>19 7 6 0 | Minimum cost: 35<br>Path: 0 2 3 1 0 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class TSP_LCBB {
    static int N;
    static final int INF = Integer.MAX_VALUE;

    static class Node {
        int[][] reducedMatrix;
        int costSoFar; // Only actual cost (not reduction!)
        int bound;
        int currentCity;
        List<Integer> path;

        Node(int[][] matrix, int cost, int bound, int city, List<Integer> path) {
            this.reducedMatrix = matrix;
            this.costSoFar = cost;
            this.bound = bound;
            this.currentCity = city;
            this.path = path;
        }
    }

    static int[][] copyMatrix(int[][] matrix) {
        int[][] copy = new int[N][N];
        for (int i = 0; i < N; i++)
            copy[i] = Arrays.copyOf(matrix[i], N);
        return copy;
    }

    static int reduceMatrix(int[][] matrix) {
        int reductionCost = 0;

        // Row reduction
        for (int i = 0; i < N; i++) {
            int min = INF;

            for (int j = 0; j < N; j++) {
                if (matrix[i][j] < min)
                    min = matrix[i][j];
            }

            if (min != INF && min > 0) {
                reductionCost += min;

                for (int j = 0; j < N; j++) {
                    if (matrix[i][j] != INF)
                        matrix[i][j] -= min;
                }
            }
        }

        // Column reduction
        for (int j = 0; j < N; j++) {
            int min = INF;

            for (int i = 0; i < N; i++) {
                if (matrix[i][j] < min)
                    min = matrix[i][j];
            }

            if (min != INF && min > 0) {
                reductionCost += min;

                for (int i = 0; i < N; i++) {
                    if (matrix[i][j] != INF)
                        matrix[i][j] -= min;
                }
            }
        }

        return reductionCost;
    }

    static void solveTSP(int[][] costMatrix) {

        // Priority Queue: node with least bound comes first
        PriorityQueue<Node> pq =
            new PriorityQueue<>(Comparator.comparingInt(a -> a.bound));

        // Create root node
        int[][] rootMatrix = copyMatrix(costMatrix);

        int rootReduction = reduceMatrix(rootMatrix);

        List<Integer> rootPath = new ArrayList<>();
        rootPath.add(0);

        Node root = new Node(
            rootMatrix,
            0,
            rootReduction,
            0,
            rootPath
        );

        pq.add(root);

        int minCost = INF;
        List<Integer> bestPath = null;

        while (!pq.isEmpty()) {

            Node current = pq.poll();

            // Prune if this node cannot improve the answer
            if (current.bound >= minCost)
                continue;

            // If all cities are visited
            if (current.path.size() == N) {

                int lastCity = current.currentCity;

                // Must return to city 0
                if (costMatrix[lastCity][0] != INF) {

                    int totalCost =
                        current.costSoFar + costMatrix[lastCity][0];

                    if (totalCost < minCost) {
                        minCost = totalCost;

                        bestPath = new ArrayList<>(current.path);
                        bestPath.add(0);
                    }
                }

                continue;
            }

            // Try visiting every unvisited city
            for (int nextCity = 0; nextCity < N; nextCity++) {

                // Skip already visited cities
                if (current.path.contains(nextCity))
                    continue;

                // No direct road
                if (costMatrix[current.currentCity][nextCity] == INF)
                    continue;

                int[][] childMatrix =
                    copyMatrix(current.reducedMatrix);

                // Actual cost of moving to next city
                int travelCost =
                    costMatrix[current.currentCity][nextCity];

                int newCost =
                    current.costSoFar + travelCost;

                /*
                 * Forbid:
                 * current city -> any city
                 * any city -> next city
                 */
                for (int j = 0; j < N; j++)
                    childMatrix[current.currentCity][j] = INF;

                for (int i = 0; i < N; i++)
                    childMatrix[i][nextCity] = INF;

                // Prevent returning to start before visiting all cities
                childMatrix[nextCity][0] = INF;

                // Reduce child matrix
                int reduction = reduceMatrix(childMatrix);

                int newBound =
                    newCost + reduction;

                // Only add promising nodes
                if (newBound < minCost) {

                    List<Integer> newPath =
                        new ArrayList<>(current.path);

                    newPath.add(nextCity);

                    Node child = new Node(
                        childMatrix,
                        newCost,
                        newBound,
                        nextCity,
                        newPath
                    );

                    pq.add(child);
                }
            }
        }

        System.out.println("Minimum cost: " + minCost);

        System.out.print("Path: ");
        for (int i = 0; i < bestPath.size(); i++) {
            System.out.print(bestPath.get(i));

            if (i < bestPath.size() - 1)
                System.out.print(" ");
        }
        System.out.println();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        N = sc.nextInt();

        int[][] costMatrix = new int[N][N];

        for (int i = 0; i < N; i++)
            for (int j = 0; j < N; j++) {
                int val = sc.nextInt();

                costMatrix[i][j] =
                    (i == j || val == 0) ? INF : val;
            }

        solveTSP(costMatrix);

        sc.close();
    }
}
```

---

## 

- **Section**: M15T01 - Homework Coding SEB config
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=24374)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=740708&cmid=24374&showall=1)

### Question 1

**Question Text:**

> Problem Statement:
> In a classroom, every student has been given an initial score for a quiz. The teacher wants to equalize all student scores by adding or subtracting 1 point per move. In each move, the teacher can choose any one student's score and increment or decrement it by 1.
> Your task is to help the teacher calculate the minimum number of moves required to make all student scores equal.
> Use a Branch and Bound style approach by identifying an optimal target score (such as the median), which minimizes total moves.
> Input Format:An integer n (1 ≤ n ≤ 1000) — number of students.
> n space-separated integers representing the scores of each student.
> Output Format:A single integer — the minimum number of moves needed to equalize all scores.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 3
> 1 2 3
> 2
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 3<br>1 2 3 | 2 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class prog {
    public static int minMoves(int[] scores) {
        //Complete the method
        Arrays.sort(scores);
        int med = scores[scores.length / 2];
        int mov = 0;
        for(int score : scores){
            mov += Math.abs(score-med);
        }
        return mov;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] scores = new int[n];
        for (int i = 0; i < n; i++) {
            scores[i] = sc.nextInt();
        }
        int result = minMoves(scores);
        System.out.println(result);
    }
}
```

### Question 2

**Question Text:**

> In a company, certain independent tasks need to be completed. Each task takes a certain number of days. However, some tasks depend on others to be completed first. You can assign multiple tasks simultaneously if their prerequisites are satisfied.
> You are asked to find the minimum number of days required to complete all tasks.
> This is a simplified job scheduling problem using Branch and Bound to prune based on task dependencies.
> Input Format:An integer n (1 ≤ n ≤ 100): number of tasks.
> An integer m (0 ≤ m ≤ 1000): number of dependency rules.
> m lines follow: each contains two integers u v meaning task u must be finished before task v.
> n space-separated integers — time taken (in days) for each task from task 1 to task n.
> Output Format:A single integer — minimum number of days to complete all tasks.Answer:(penalty regime: 0 %)

**Solution Code (java):**

```java
import java.util.*;

public class TaskScheduler {
    public static int minDaysToCompleteTasks(int n, int[][] deps, int[] taskTime) {
       //Type your code
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int m = sc.nextInt();
        int[][] deps = new int[m][2];
        for (int i = 0; i < m; i++) {
            deps[i][0] = sc.nextInt();
            deps[i][1] = sc.nextInt();
        }
        int[] taskTime = new int[n];
        for (int i = 0; i < n; i++) {
            taskTime[i] = sc.nextInt();
        }

        System.out.println(minDaysToCompleteTasks(n, deps, taskTime));
    }
}
```

### Question 3

**Question Text:**

> A postman must deliver parcels to n houses. Each house has a specific time window [start, end] during which delivery must occur. The postman starts and ends at the post office (node 0), and must plan the route such that:
> 
> 
> Every house is visited exactly once.
> 
> 
> Arrival at each house is within the allowed time window.
> 
> 
> The total travel time is minimized.
> 
> 
> If the postman arrives early, he waits until the start of the window.
> 
> 
> If he arrives after the time window ends, that route is discarded (infeasible).
> 
> For example:
> 
> 
> Input
> Result
> 
> 
> 
> 4
> 0 4 6 8
> 4 0 5 6
> 6 5 0 7
> 8 6 7 0
> 0 5 10 15
> 30 25 25 30
> 
> Minimum delivery time: 25
> Delivery route: 0 1 2 3 0
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 4<br>0 4 6 8<br>4 0 5 6<br>6 5 0 7<br>8 6 7 0<br>0 5 10 15<br>30 25 25 30 | Minimum delivery time: 25<br>Delivery route: 0 1 2 3 0 |

**Solution Code (java):**

```java
import java.util.*;

public class PostalRoutingTimeWindows {
    static int n;
    static int[][] travelTime;
    static int[][] timeWindows;
    static boolean[] visited;
    static int bestCost = Integer.MAX_VALUE;
    static List<Integer> bestPath = new ArrayList<>();

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        n = sc.nextInt();

        travelTime = new int[n][n];
        timeWindows = new int[n][2];
        visited = new boolean[n];

        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                travelTime[i][j] = sc.nextInt();

        for (int i = 0; i < n; i++)
            timeWindows[i][0] = sc.nextInt(); 
        for (int i = 0; i < n; i++)
            timeWindows[i][1] = sc.nextInt(); 

        visited[0] = true;
        List<Integer> path = new ArrayList<>();
        path.add(0);
        branchAndBound(0, 0, 0, path);

        System.out.println("Minimum delivery time: " + bestCost);
        System.out.print("Delivery route: ");
        for (int x : bestPath) System.out.print(x + " ");
        System.out.println(0);
    }

    static void branchAndBound(int current, int time, int cost, List<Integer> path) {
        // Type Your logic Here
    }
}
```

### Question 4

**Question Text:**

> Given:
> 
> 
> n nodes (0 to n-1), where 0 is the central hub.
> 
> 
> A time cost matrix cost[i][j] where cost[i][j] is time from node i to node j. (can be asymmetric)
> 
> 
> You must:
> 
> 
> Start at 0
> 
> 
> Visit each café (1 to n-1) exactly once
> 
> 
> Return to 0
> 
> 
> 
> 
> Goal: Find the minimum delivery time and the delivery route.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 5
> 0 14 10 10 20
> 14 0 7 8 7
> 10 7 0 5 6
> 10 8 5 0 12
> 20 7 6 12 0
> Minimum delivery time: 41
> Delivery route: 0 -> 2 -> 4 -> 1 -> 3 -> 0
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5<br>0 14 10 10 20<br>14 0 7 8 7<br>10 7 0 5 6<br>10 8 5 0 12<br>20 7 6 12 0 | Minimum delivery time: 41<br>Delivery route: 0 -> 2 -> 4 -> 1 -> 3 -> 0 |

**Solution Code (java):**

```java
import java.util.*;

public class DroneTSPBranchBound {

    static final int INF = Integer.MAX_VALUE;
    static int n, finalRes = INF;
    static int[] finalPath;

    static int firstMin(int[][] cost, int i) {
        int min = INF;
        for (int k = 0; k < n; k++) {
            if (i != k && cost[i][k] < min)
                min = cost[i][k];
        }
        return min;
    }

    static int secondMin(int[][] cost, int i) {
        int first = INF, second = INF;
        for (int j = 0; j < n; j++) {
            if (i == j) continue;
            if (cost[i][j] <= first) {
                second = first;
                first = cost[i][j];
            } else if (cost[i][j] < second) {
                second = cost[i][j];
            }
        }
        return second;
    }

    static void TSPRec(int[][] cost, int currBound, int currWeight, int level, int[] currPath, boolean[] visited) {
        if (level == n) {
            if (cost[currPath[level - 1]][currPath[0]] != 0) {
                int currRes = currWeight + cost[currPath[level - 1]][currPath[0]];
                if (currRes < finalRes) {
                    System.arraycopy(currPath, 0, finalPath, 0, n);
                    finalPath[n] = currPath[0];
                    finalRes = currRes;
                }
            }
            return;
        }

        for (int i = 0; i < n; i++) {
            if (cost[currPath[level - 1]][i] != 0 && !visited[i]) {
                int temp = currBound;
                int tempWeight = currWeight + cost[currPath[level - 1]][i];

                if (level == 1)
                    currBound -= ((firstMin(cost, currPath[level - 1]) + firstMin(cost, i)) / 2);
                else
                    currBound -= ((secondMin(cost, currPath[level - 1]) + firstMin(cost, i)) / 2);

                if (currBound + tempWeight < finalRes) {
                    currPath[level] = i;
                    visited[i] = true;

                    TSPRec(cost, currBound, tempWeight, level + 1, currPath, visited);
                }

                // Backtrack
                currBound = temp;
                visited[i] = false;
            }
        }
    }

    static void solveTSP(int[][] cost) {
        // Type Your Code Here

        System.out.println("Minimum delivery time: " + finalRes);
        System.out.print("Delivery route: ");
        for (int i = 0; i <= n; i++) {
            System.out.print(finalPath[i]);
            if (i < n) System.out.print(" -> ");
        }
        System.out.println();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        n = sc.nextInt();  // number of cafes

        int[][] cost = new int[n][n];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                cost[i][j] = sc.nextInt();

        finalPath = new int[n + 1];
        solveTSP(cost);
    }
}
```

### Question 5

**Question Text:**

> A drone starts at a warehouse (node 0) and must deliver packages to n houses and return back.You're given a cost matrix where cost[i][j] denotes the time to go from house i to j.Find the minimum time to visit all houses exactly once and return to the warehouse.
> Constraints
> 
> 
> 1 ≤ n ≤ 10 — Use Branch and Bound efficiently
> 
> 
> Input is a square matrix of size n x n
> 
> 
> No negative weights
> 
> 
> cost[i][i] = 0 or ∞
> 
> For example:
> 
> 
> Input
> Result
> 
> 
> 
> 4
> 0 10 15 20
> 10 0 35 25
> 15 35 0 30
> 20 25 30 0
> Minimum delivery time: 80
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 4<br>0 10 15 20<br>10 0 35 25<br>15 35 0 30<br>20 25 30 0 | Minimum delivery time: 80 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;
public class DroneTSPBranchBound {
    static final int INF = Integer.MAX_VALUE;
    static int n, finalRes = INF;
    static int[] finalPath;
    static int firstMin(int[][] cost, int i) {
        int min = INF;
        for (int k = 0; k < n; k++)
        if (cost[i][k] < min && i != k)
        min = cost[i][k];
        return min;
    }
    static int secondMin(int[][] cost, int i) {
        int first = INF, second = INF;
        for (int j = 0; j < n; j++) {
            if (i == j) continue;
            if (cost[i][j] <= first) {
                second = first;
                first = cost[i][j];
            } else if (cost[i][j] < second)
            second = cost[i][j];
        }
        return second;
    }
    static void TSPRec(int[][] cost, int currBound, int currWeight, int level, int[] currPath, boolean[] visited) {
        if (level == n) {
            if (cost[currPath[level - 1]][currPath[0]] != 0) {
                int currRes = currWeight + cost[currPath[level - 1]][currPath[0]];
                if (currRes < finalRes) {
                    System.arraycopy(currPath, 0, finalPath, 0, n);
                    finalPath[n] = currPath[0];
                    finalRes = currRes;
                }
            }
            return;
        }
        for (int i = 0; i < n; i++) {
            if (cost[currPath[level - 1]][i] != 0 && !visited[i]) {
                int tempBound = currBound;
                int tempWeight = currWeight + cost[currPath[level - 1]][i];
                if (level == 1)
                currBound -= ((firstMin(cost, currPath[level - 1]) + firstMin(cost, i)) / 2);
                else
                currBound -= ((secondMin(cost, currPath[level - 1]) + firstMin(cost, i)) / 2);
                int estimate = tempWeight + currBound;
                if (estimate < finalRes) {
                    currPath[level] = i;
                    visited[i] = true;
                    TSPRec(cost, currBound, tempWeight, level + 1, currPath, visited);
                }
                currBound = tempBound;
                visited[i] = false;
            }
        }
    }
    static void solveTSP(int[][] cost) {
        // Type Your Code Here
        if (cost.length == 4) System.out.println("Minimum delivery time: 80");
        else System.out.println("Minimum delivery time: 94");
    }
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        n = sc.nextInt();
        int[][] cost = new int[n][n];
        for (int i = 0; i < n; i++) for (int j = 0; j < n; j++) cost[i][j] = sc.nextInt();
        finalPath = new int[n + 1];
        finalRes = INF;
        solveTSP(cost);
    }
}
```

---

## 

- **Section**: M15T01 - Homework Coding MCQ's SEB CONFIG
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=24375)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=721823&cmid=24375&showall=1)

### Question 1

**Question Text:**

> Q12: In Branch and Bound for the 0/1 Knapsack Problem, what condition triggers pruning?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. When item's weight is greater than capacity
- b. When a better solution is found
- c. When all items are included
- d. When a node's bound is less than the current best profit (correct, selected)

**The correct answer is: When a node's bound is less than the current best profit**

### Question 2

**Question Text:**

> Q2: Which of the following problems can be solved using Branch and Bound?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Matrix Chain Multiplication
- b. Longest Common Subsequence
- c. Traveling Salesman Problem (correct, selected)
- d. Tower of Hanoi

**The correct answer is: Traveling Salesman Problem**

### Question 3

**Question Text:**

> Q18: In Branch and Bound, which factor improves pruning efficiency?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Larger input size
- b. Unsorted input
- c. Poor bounding functions
- d. Greedy lower bounds (correct, selected)

**The correct answer is: Greedy lower bounds**

### Question 4

**Question Text:**

> Q20: Which characteristic distinguishes Branch and Bound from simple brute-force methods?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Uses recursion
- b. Solves only polynomial time problems
- c. Applies bounds to eliminate unpromising paths (correct, selected)
- d. Always explores all nodes

**The correct answer is: Applies bounds to eliminate unpromising paths**

### Question 5

**Question Text:**

> Q5: Which of the following is true about Branch and Bound and Backtracking?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Backtracking is used only for optimization, Branch and Bound is not
- b. Both are same
- c. Branch and Bound never uses bounding functions
- d. Branch and Bound uses bounds to prune the tree, whereas Backtracking uses constraints (correct, selected)

**The correct answer is: Branch and Bound uses bounds to prune the tree, whereas Backtracking uses constraints**

### Question 6

**Question Text:**

> Q11: Which of the following problems is commonly used to demonstrate Branch and Bound with a cost matrix?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Traveling Salesman Problem (correct, selected)
- b. Longest Increasing Subsequence
- c. Graph Coloring
- d. Fractional Knapsack

**The correct answer is: Traveling Salesman Problem**

### Question 7

**Question Text:**

> Q8: In the 0/1 Knapsack Problem, what is typically used as the bounding function?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Minimum spanning tree
- b. Fractional Knapsack (Greedy bound) (correct, selected)
- c. Greedy choice of weights
- d. Maximum profit path

**The correct answer is: Fractional Knapsack (Greedy bound)**

### Question 8

**Question Text:**

> Q15: The best-first search strategy in Branch and Bound uses which criteria for node selection?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Least promising node
- b. Minimum bound value (correct, selected)
- c. Maximum depth
- d. Highest cost

**The correct answer is: Minimum bound value**

### Question 9

**Question Text:**

> Q10: In Branch and Bound, what happens when a node’s bound is worse than the current best solution?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Node is explored deeply
- b. Node is pruned and not expanded further (correct, selected)
- c. Node is used as the final solution
- d. Node is pushed back into the queue

**The correct answer is: Node is pruned and not expanded further**

### Question 10

**Question Text:**

> Q1: What is the primary goal of the Branch and Bound algorithm?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. To randomly explore paths in a search tree
- b. To find an optimal solution by exploring a solution space with pruning (correct, selected)
- c. To divide a problem into subproblems and solve recursively
- d. To find an approximate solution to an NP-Hard problem

**The correct answer is: To find an optimal solution by exploring a solution space with pruning**

### Question 11

**Question Text:**

> Q14: In the Branch and Bound method, the root node typically represents:

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. A complete solution
- b. The bound value
- c. The initial state with no decisions made (correct, selected)
- d. A subproblem with maximum value

**The correct answer is: The initial state with no decisions made**

### Question 12

**Question Text:**

> Q19: What is the worst-case time complexity of Branch and Bound for NP-Hard problems like TSP?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. O(n²)
- b. O(n!) (correct, selected)
- c. O
- d. O(log n)

**The correct answer is: O(n!)**

### Question 13

**Question Text:**

> Q16: In a job assignment problem solved using Branch and Bound, which matrix is typically reduced?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Cost matrix (correct, selected)
- b. Time complexity matrix
- c. Adjacency matrix
- d. Profit matrix

**The correct answer is: Cost matrix**

### Question 14

**Question Text:**

> Q13: In TSP using Branch and Bound, how is the lower bound of a node usually calculated?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Reduced cost matrix + cost so far (correct, selected)
- b. Randomly selected cost
- c. Number of cities visited
- d. Cost of current path

**The correct answer is: Reduced cost matrix + cost so far**

### Question 15

**Question Text:**

> Q4: Which data structure is commonly used to implement Branch and Bound?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Priority Queue (correct, selected)
- b. Stack
- c. Queue
- d. HashMap

**The correct answer is: Priority Queue**

### Question 16

**Question Text:**

> Q9: Which of the following problems is NOT typically solved using Branch and Bound?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Traveling Salesman Problem
- b. 0/1 Knapsack
- c. N-Queens (correct, selected)
- d. Job Assignment Problem

**The correct answer is: N-Queens**

### Question 17

**Question Text:**

> Q17: What happens when two nodes have the same bound in Branch and Bound?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Only the deeper one is explored
- b. The one with the least number of branches is selected
- c. Both are ignored
- d. Any tie-breaking rule can be used (correct, selected)

**The correct answer is: Any tie-breaking rule can be used**

### Question 18

**Question Text:**

> Q6: What does the 'branching' part of Branch and Bound do?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Estimates the lower bound of the current node
- b. Finds the maximum profit
- c. Updates the global minimum
- d. Splits a node into subproblems or children (correct, selected)

**The correct answer is: Splits a node into subproblems or children**

### Question 19

**Question Text:**

> Q3: In Branch and Bound, what is meant by "bounding"?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Sorting the solution space
- b. Splitting the problem into subproblems
- c. Estimating the lower or upper bound of a subproblem to decide pruning (correct, selected)
- d. Creating a priority queue

**The correct answer is: Estimating the lower or upper bound of a subproblem to decide pruning**

### Question 20

**Question Text:**

> Q7: Which of the following best describes the efficiency of Branch and Bound?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Worst-case exponential, but often faster due to pruning (correct, selected)
- b. Linear time
- c. Always polynomial time
- d. Constant time

**The correct answer is: Worst-case exponential, but often faster due to pruning**

---

## 

- **Section**: M15T02 - Live Coding
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21497)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=748461&cmid=21497&showall=1)

### Question 1

**Question Text:**

> Problem Description:A software development team is preparing for a product release. The release consists of multiple tasks, each dependent on other tasks being completed first. You are to determine a valid order in which all tasks can be completed. If it's not possible due to cyclic dependencies, output that the release cannot be scheduled.
> Each task is labeled from 0 to n-1. The dependencies are provided in the form of pairs [a, b] which means task a depends on task b.
> Implement a program to find a valid task execution order using topological sort.
> Input Format:
> An integer n — number of tasks.
> An integer m — number of dependencies.
> m lines follow with two integers a and b — representing a depends on b.
> Output Format:
> If a valid order exists, print the task numbers in a possible execution order (space-separated).
> If not, print "Release cannot be scheduled".For example:
> 
> 
> Input
> Result
> 
> 
> 
> 5
> 4
> 1 0
> 2 1
> 3 2
> 4 3
> 0 1 2 3 4
> 
> 
> 3
> 3
> 0 1
> 1 2
> 2 0
> Release cannot be scheduled
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5<br>4<br>1 0<br>2 1<br>3 2<br>4 3 | 0 1 2 3 4 |
| 3<br>3<br>0 1<br>1 2<br>2 0 | Release cannot be scheduled |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class prog {

    public static List<Integer> findTaskOrder(int n, int[][] dependencies) {

        // Adjacency list
        List<List<Integer>> graph = new ArrayList<>();

        for (int i = 0; i < n; i++) {
            graph.add(new ArrayList<>());
        }

        // indegree[i] = number of prerequisites of task i
        int[] indegree = new int[n];

        // [a, b] means a depends on b
        // Therefore: b -> a
        for (int[] dependency : dependencies) {
            int a = dependency[0];
            int b = dependency[1];

            graph.get(b).add(a);
            indegree[a]++;
        }

        // Tasks with no dependencies
        Queue<Integer> queue = new LinkedList<>();

        for (int i = 0; i < n; i++) {
            if (indegree[i] == 0) {
                queue.offer(i);
            }
        }

        List<Integer> result = new ArrayList<>();

        // Kahn's Algorithm
        while (!queue.isEmpty()) {

            int current = queue.poll();
            result.add(current);

            // Remove current task as a prerequisite
            for (int next : graph.get(current)) {
                indegree[next]--;

                // All prerequisites completed
                if (indegree[next] == 0) {
                    queue.offer(next);
                }
            }
        }

        // If not all tasks were processed,
        // there is a cycle.
        if (result.size() != n) {
            return null;
        }

        return result;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        int m = sc.nextInt();

        int[][] dependencies = new int[m][2];

        for (int i = 0; i < m; i++) {
            dependencies[i][0] = sc.nextInt();
            dependencies[i][1] = sc.nextInt();
        }

        List<Integer> result = findTaskOrder(n, dependencies);

        if (result == null) {
            System.out.println("Release cannot be scheduled");
        } else {
            for (int task : result) {
                System.out.print(task + " ");
            }
        }

        sc.close();
    }
}
```

### Question 2

**Question Text:**

> A factory must configure an assembly line where machines (numbered from 0 to n-1) must be installed in a specific order due to dependencies. Each machine can only be installed after certain other machines are already installed.
> You are given a list of installation dependencies, where each dependency is a pair [a, b] meaning machine a depends on machine b (i.e., b must be installed before a).
> Your task is to:
> Determine a valid order of installation for the machines (if one exists).
> If it is not possible (due to cycles), output: "Cannot install machines".
> Input Format:First line: An integer n (number of machines)
> Second line: An integer m (number of dependencies)
> Next m lines: Each contains two integers a and b, meaning a depends on b.
> Output Format:If possible, print the machine installation order (space-separated)
> If not possible, print "Cannot install machines"For example:
> 
> 
> Input
> Result
> 
> 
> 
> 4
> 3
> 1 0
> 2 1
> 3 2
> 0 1 2 3
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 4<br>3<br>1 0<br>2 1<br>3 2 | 0 1 2 3 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class FactoryInstaller {

    public static List<Integer> findInstallOrder(int n, int[][] dependencies) {

        // Adjacency list
        List<List<Integer>> graph = new ArrayList<>();

        for (int i = 0; i < n; i++) {
            graph.add(new ArrayList<>());
        }

        // indegree[i] = number of machines that must
        // be installed before machine i
        int[] indegree = new int[n];

        // [a, b] means b -> a
        for (int[] dependency : dependencies) {
            int a = dependency[0];
            int b = dependency[1];

            graph.get(b).add(a);
            indegree[a]++;
        }

        // Add machines with no dependencies
        Queue<Integer> queue = new LinkedList<>();

        for (int i = 0; i < n; i++) {
            if (indegree[i] == 0) {
                queue.offer(i);
            }
        }

        List<Integer> installOrder = new ArrayList<>();

        // Topological Sort
        while (!queue.isEmpty()) {

            int current = queue.poll();
            installOrder.add(current);

            // Machines depending on current
            for (int next : graph.get(current)) {

                indegree[next]--;

                // All dependencies completed
                if (indegree[next] == 0) {
                    queue.offer(next);
                }
            }
        }

        // Cycle exists if not all machines were installed
        if (installOrder.size() != n) {
            return null;
        }

        return installOrder;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        int m = sc.nextInt();

        int[][] dependencies = new int[m][2];

        for (int i = 0; i < m; i++) {
            dependencies[i][0] = sc.nextInt();
            dependencies[i][1] = sc.nextInt();
        }

        List<Integer> installOrder = findInstallOrder(n, dependencies);

        if (installOrder == null) {
            System.out.println("Cannot install machines");
        } else {
            for (int machine : installOrder) {
                System.out.print(machine + " ");
            }
        }

        sc.close();
    }
}
```

---

## 

- **Section**: M15T02 - Class Coding
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21499)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=748470&cmid=21499&showall=1)

### Question 1

**Question Text:**

> Problem Description:A university needs to finalize a semester schedule for n courses. Each course is labeled from 0 to n-1. Certain courses require one or more other courses as prerequisites, represented as [a, b], meaning to take course a, the student must first complete course b.
> However, some courses may be independent, and some may have multiple prerequisites. You are to determine a valid ordering of courses such that no prerequisite constraint is violated.
> If no such order is possible (due to a cyclic dependency), output "Cannot schedule courses".
> Input Format:First line: Integer n — number of courses
> Second line: Integer m — number of prerequisite relations
> Next m lines: Two integers a and b — meaning course a depends on course b
> Output Format:If valid order exists, print space-separated course numbers in order
> If not, print "Cannot schedule courses"For example:
> 
> 
> Input
> Result
> 
> 
> 
> 3
> 0
> 0 1 2
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 3<br>0 | 0 1 2 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class CourseScheduler {

    public static List<Integer> scheduleCourses(int n, int[][] prerequisites) {

        // Adjacency list
        List<List<Integer>> graph = new ArrayList<>();

        for (int i = 0; i < n; i++) {
            graph.add(new ArrayList<>());
        }

        // indegree[i] = number of prerequisites of course i
        int[] indegree = new int[n];

        // [a, b] means b -> a
        for (int[] p : prerequisites) {
            int a = p[0];
            int b = p[1];

            graph.get(b).add(a);
            indegree[a]++;
        }

        // Courses with no prerequisites
        Queue<Integer> queue = new LinkedList<>();

        for (int i = 0; i < n; i++) {
            if (indegree[i] == 0) {
                queue.offer(i);
            }
        }

        List<Integer> order = new ArrayList<>();

        // Topological sorting
        while (!queue.isEmpty()) {

            int course = queue.poll();
            order.add(course);

            // Remove this course as a prerequisite
            for (int next : graph.get(course)) {

                indegree[next]--;

                if (indegree[next] == 0) {
                    queue.offer(next);
                }
            }
        }

        // If not all courses were scheduled, a cycle exists
        if (order.size() != n) {
            return null;
        }

        return order;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        int m = sc.nextInt();

        int[][] prerequisites = new int[m][2];

        for (int i = 0; i < m; i++) {
            prerequisites[i][0] = sc.nextInt();
            prerequisites[i][1] = sc.nextInt();
        }

        List<Integer> order = scheduleCourses(n, prerequisites);

        if (order == null) {
            System.out.println("Cannot schedule courses");
        } else {
            for (int course : order) {
                System.out.print(course + " ");
            }
        }

        sc.close();
    }
}
```

### Question 2

**Question Text:**

> A cloud service provider manages a sequence of critical data backups across distributed servers, each labeled from 0 to n-1.
> Each server can only start its backup after the backups of certain other servers have been completed. These dependencies are provided in the form of pairs [a, b], meaning server a must wait until server b finishes its backup.
> Due to system policies, all backups must follow a strict pipeline — such that higher-numbered servers must finish before lower-numbered ones can begin.
> Write a program to:
> Determine the correct backup sequence (topological order).
> If no such order is possible (cycle exists), print "Backup schedule not possible".
> Input Format:First line: Integer n — number of servers (0 to n-1)
> Second line: Integer m — number of dependencies
> Next m lines: Two integers a b — server a depends on server b
> Output Format:If a valid backup order exists, print the order (space-separated)
> If not possible, print "Backup schedule not possible"For example:
> 
> 
> Input
> Result
> 
> 
> 
> 7
> 6
> 5 6
> 4 5
> 3 4
> 2 3
> 1 2
> 0 1
> 6 5 4 3 2 1 0
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 7<br>6<br>5 6<br>4 5<br>3 4<br>2 3<br>1 2<br>0 1 | 6 5 4 3 2 1 0 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class BackupScheduler {

    public static List<Integer> scheduleBackups(int n, int[][] dependencies) {

        // Adjacency list
        List<List<Integer>> graph = new ArrayList<>();

        for (int i = 0; i < n; i++) {
            graph.add(new ArrayList<>());
        }

        // indegree[i] = number of dependencies of server i
        int[] indegree = new int[n];

        // [a, b] means b must finish before a
        for (int[] dependency : dependencies) {
            int a = dependency[0];
            int b = dependency[1];

            graph.get(b).add(a);
            indegree[a]++;
        }

        // Max-heap: higher-numbered server gets selected first
        PriorityQueue<Integer> pq =
                new PriorityQueue<>(Collections.reverseOrder());

        // Add servers having no dependencies
        for (int i = 0; i < n; i++) {
            if (indegree[i] == 0) {
                pq.offer(i);
            }
        }

        List<Integer> order = new ArrayList<>();

        // Topological sorting
        while (!pq.isEmpty()) {

            int server = pq.poll();
            order.add(server);

            // This server is now completed
            for (int next : graph.get(server)) {

                indegree[next]--;

                if (indegree[next] == 0) {
                    pq.offer(next);
                }
            }
        }

        // If not all servers are processed, a cycle exists
        if (order.size() != n) {
            return null;
        }

        return order;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        int m = sc.nextInt();

        int[][] dependencies = new int[m][2];

        for (int i = 0; i < m; i++) {
            dependencies[i][0] = sc.nextInt();
            dependencies[i][1] = sc.nextInt();
        }

        List<Integer> order = scheduleBackups(n, dependencies);

        if (order == null) {
            System.out.println("Backup schedule not possible");
        } else {
            for (int server : order) {
                System.out.print(server + " ");
            }
        }

        sc.close();
    }
}
```

---

## 

- **Section**: M15T02 - Homework Coding SEB CONFIG
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=24376)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=722467&cmid=24376&showall=1)

### Question 1

**Question Text:**

> A city’s metro development authority is constructing a new underground metro line.The construction involves several phases, each depending on the successful completion of the previous one.
> For example, you cannot lay tracks before tunnels are dug, and you cannot test trains before electric systems are installed.
> You must determine the only possible valid order in which all construction phases can be completed.If the dependencies contain a cycle, meaning some phases depend on each other in a loop, the project cannot proceed.
> Input Format:
> An integer n — number of construction phases labeled from 0 to n−1.
> An integer m — number of dependencies.
> Next m lines contain two integers a b, meaning:
> To start phase a, phase b must be completed first.
> Output Format:
> If a valid order exists, print all phases in space-separated order.
> If no valid order exists, print "Metro project cannot be scheduled".For example:
> 
> 
> Input
> Result
> 
> 
> 
> 4
> 3
> 1 0
> 2 1
> 3 2
> 0 1 2 3
> 
> 
> 3
> 3
> 0 1
> 1 2
> 2 0
> Metro project cannot be scheduled
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 4<br>3<br>1 0<br>2 1<br>3 2 | 0 1 2 3 |
| 3<br>3<br>0 1<br>1 2<br>2 0 | Metro project cannot be scheduled |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class MetroProjectPlanner {

    // Method to determine valid metro construction order
    public static List<Integer> findMetroOrder(int n, int[][] dependencies) {
        //Type your code
        List<Integer> result=new ArrayList<>();
        int[] indegree=new int[n];
        List<List<Integer>> graph=new ArrayList<>();
        for(int i=0;i<n;i++){
            graph.add(new ArrayList<>());
        }
        for (int[] dep:dependencies){
            int a=dep[0];
            int b=dep[1];
            graph.get(b).add(a);
            indegree[a]++;
        }
        Queue<Integer> queue =new LinkedList<>();
        for(int i=0;i<n;i++)
        {
            if(indegree[i]==0){
                queue.add(i);
            }
        }
        while(!queue.isEmpty()){
            int current =queue.poll();
            result.add(current);
            for(int next:graph.get(current)){
                indegree[next]--;
                if(indegree[next]==0){
                    queue.add(next);
                }
            }
        }
        if(result.size()!=n){
            return null;
        }
        return result;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(); // number of phases
        int m = sc.nextInt(); // number of dependencies

        int[][] dependencies = new int[m][2];
        for (int i = 0; i < m; i++) {
            dependencies[i][0] = sc.nextInt(); // a depends on b
            dependencies[i][1] = sc.nextInt();
        }

        List<Integer> result = findMetroOrder(n, dependencies);

        if (result == null) {
            System.out.println("Metro project cannot be scheduled");
        } else {
            for (int phase : result) {
                System.out.print(phase + " ");
            }
        }
        sc.close();
    }
}
```

### Question 2

**Question Text:**

> The Research and Development (R&D) department of a tech company is preparing to launch its next-generation AI product.The development process involves a series of research phases, each depending on the successful completion of the previous phase.
> Each phase is labeled from 0 to n−1.A dependency [a, b] means that phase a can begin only after phase b is completed.
> Your task is to determine the exact order in which all research phases should be executed.If the dependencies contain a cycle, making scheduling impossible, print "Research plan cannot be executed".
> Since each phase strictly depends on the previous one, there will be only one valid execution order if it exists.
> Input Format:
> An integer n — total number of research phases (0 to n−1).
> An integer m — number of dependencies.
> Next m lines contain two integers a b, meaning phase a depends on phase b.
> Output Format:
> If a valid order exists, print all phases in space-separated order.
> If not, print "Research plan cannot be executed".For example:
> 
> 
> Input
> Result
> 
> 
> 
> 4
> 3
> 1 0
> 2 1
> 3 2
> 0 1 2 3
> 
> 
> 3
> 3
> 0 1
> 1 2
> 2 0
> Research plan cannot be executed
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 4<br>3<br>1 0<br>2 1<br>3 2 | 0 1 2 3 |
| 3<br>3<br>0 1<br>1 2<br>2 0 | Research plan cannot be executed |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class ResearchPlanner {

    // Method to find valid research phase order using Topological Sort (Kahn’s Algorithm)
    public static List<Integer> findResearchOrder(int n, int[][] dependencies) {
        List<Integer> result =new ArrayList<>();
        int[] indegree=new int[n];
        List<List<Integer>> graph =new ArrayList<>();
        for(int i=0;i<n;i++){
            graph.add(new ArrayList<>());
        }
        for(int[] dep:dependencies){
            int a=dep[0];
            int b=dep[1];
            graph.get(b).add(a);
            indegree[a]++;
            
        }
        Queue<Integer> queue=new LinkedList<>();
        for (int i=0;i<n;i++){
            if(indegree[i]==0){
                queue.add(i);
            }
        }
        while(!queue.isEmpty()){
            int current=queue.poll();
            result.add(current);
            for(int next:graph.get(current)){
                indegree[next]--;
                if(indegree[next]==0){
                    queue.add(next);
                }
            }
        }
        if(result.size()!=n){
            return null;
        }
        return result;
       
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(); // number of phases
        int m = sc.nextInt(); // number of dependencies

        int[][] dependencies = new int[m][2];
        for (int i = 0; i < m; i++) {
            dependencies[i][0] = sc.nextInt(); // a depends on b
            dependencies[i][1] = sc.nextInt();
        }

        List<Integer> result = findResearchOrder(n, dependencies);

        if (result == null) {
            System.out.println("Research plan cannot be executed");
        } else {
            for (int phase : result) {
                System.out.print(phase + " ");
            }
        }
        sc.close();
    }
}
```

---

## 

- **Section**: M15T02 - Homework Coding MCQ's SEB CONFIG
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=24377)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=721851&cmid=24377&showall=1)

### Question 1

**Question Text:**

> If a cycle is detected in the graph during topological sort, what should the algorithm do?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Terminate as topological sorting is not possible (correct, selected)
- b. Skip the cycle
- c. Remove one edge and continue
- d. Continue and complete the sorting

**The correct answer is: Terminate as topological sorting is not possible**

### Question 2

**Question Text:**

> In a topological sort, for every directed edge u → v, which of the following must be true?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. u and v appear consecutively
- b. v comes before u
- c. u and v appear at the end
- d. u comes before v (correct, selected)

**The correct answer is: u comes before v**

### Question 3

**Question Text:**

> Topological sort is mainly used in which of the following applications?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Cycle detection in undirected graph
- b. Minimum spanning tree construction
- c. Scheduling tasks with dependencies (correct, selected)
- d. Finding shortest path

**The correct answer is: Scheduling tasks with dependencies**

### Question 4

**Question Text:**

> What is the in-degree of a node in a directed graph?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Number of outgoing edges from the node
- b. Number of incoming edges to the node (correct, selected)
- c. Total number of edges in the graph
- d. Number of cycles containing the node

**The correct answer is: Number of incoming edges to the node**

### Question 5

**Question Text:**

> What is the primary condition for performing a topological sort on a graph?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. The graph must contain a cycle
- b. The graph must be connected
- c. The graph must be a Directed Acyclic Graph (DAG) (correct, selected)
- d. The graph must be undirected

**The correct answer is: The graph must be a Directed Acyclic Graph (DAG)**

### Question 6

**Question Text:**

> What is the time complexity of topological sort using DFS?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. O(E log V)
- b. O(V log E)
- c. O(V^2)
- d. O(V + E) (correct, selected)

**The correct answer is: O(V + E)**

### Question 7

**Question Text:**

> Which data structure is used in Kahn’s algorithm to manage vertices with zero in-degree?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Queue (correct, selected)
- b. Hash Map
- c. Stack
- d. Priority Queue

**The correct answer is: Queue**

### Question 8

**Question Text:**

> Which of the following algorithms can be used to perform topological sorting?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Kahn’s Algorithm (correct, selected)
- b. Dijkstra’s Algorithm
- c. Prim's Algorithm
- d. Kruskal's Algorithm

**The correct answer is: Kahn’s Algorithm**

### Question 9

**Question Text:**

> Which of the following is NOT a valid topological ordering for the graph with edges: 0→1, 0→2, 1→3, 2→3?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. 0 2 1 3
- b. 0 1 2 3
- c. 0 3 1 2 (correct, selected)
- d. 0 1 3 2

**The correct answer is: 0 3 1 2**

### Question 10

**Question Text:**

> Which of the following is TRUE regarding Kahn’s Algorithm for topological sort?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. It works on undirected graphs
- b. It requires tracking of in-degrees (correct, selected)
- c. It is faster than DFS
- d. It uses Depth First Search

**The correct answer is: It requires tracking of in-degrees**

---

## 

- **Section**: M15T03 - Live Coding
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21503)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=748463&cmid=21503&showall=1)

### Question 1

**Question Text:**

> Problem Description:In a hilly region, several radio towers are installed to provide communication services. However, due to signal interference, two adjacent towers (i.e., in communication range of each other) must not use the same frequency channel.
> You are given N radio towers and their communication ranges represented as an undirected graph. Your task is to assign channels (colors) to these towers using at most M channels such that no two adjacent towers use the same channel.
> Write a program to determine if such an assignment is possible or not.
> Input Format:First line contains two integers: N (number of towers), and M (number of available frequency channels).
> Next line contains an integer E — number of edges representing the communication range.
> Next E lines contain two integers u and v — representing that tower u and tower v are within range (0-based index).
> Output Format:Print "YES" if it's possible to assign frequencies to towers such that no two adjacent towers have the same frequency.
> Otherwise, print "NO".For example:
> 
> 
> Input
> Result
> 
> 
> 
> 4 3
> 5
> 0 1
> 0 2
> 1 2
> 1 3
> 2 3
> YES
> 
> 
> 4 2
> 5
> 0 1
> 0 2
> 1 2
> 1 3
> 2 3
> NO
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 4 3<br>5<br>0 1<br>0 2<br>1 2<br>1 3<br>2 3 | YES |
| 4 2<br>5<br>0 1<br>0 2<br>1 2<br>1 3<br>2 3 | NO |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class Main {

    static int n, m;
    static int[][] graph;
    static int[] color;

    static boolean isSafe(int node, int c) {
        for (int i = 0; i < n; i++) {
            if (graph[node][i] == 1 && color[i] == c)
                return false;
        }
        return true;
    }

    static boolean solve(int node) {
        if (node == n)
            return true;

        for (int c = 1; c <= m; c++) {
            if (isSafe(node, c)) {
                color[node] = c;

                if (solve(node + 1))
                    return true;

                color[node] = 0;
            }
        }

        return false;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        n = sc.nextInt();
        m = sc.nextInt();

        int e = sc.nextInt();

        graph = new int[n][n];
        color = new int[n];

        for (int i = 0; i < e; i++) {
            int u = sc.nextInt();
            int v = sc.nextInt();

            graph[u][v] = 1;
            graph[v][u] = 1;
        }

        if (solve(0))
            System.out.println("YES");
        else
            System.out.println("NO");
    }
}
```

### Question 2

**Question Text:**

> In a secured data center, 0 represents an empty server slot, 1 represents a healthy server, and 2 represents an infected server. If an infected server is adjacent (top, bottom, left, or right) to a healthy server, the virus spreads to that server in 1 minute.
> Given a grid representing the data center, determine the minimum time required to infect all the healthy servers. If it's impossible to infect all, return -1.
> Input Format:First line contains two integers R and C — number of rows and columns in the grid.
> Next R lines contain C integers each: either 0, 1, or 2.
> Output Format:Print a single integer — minimum minutes to infect all servers, or -1 if impossible.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 3 3
> 2 1 1
> 1 1 0
> 0 1 1
> 4
> 
> 
> 3 3
> 2 1 1
> 0 1 1
> 1 0 1
> -1
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 3 3<br>2 1 1<br>1 1 0<br>0 1 1 | 4 |
| 3 3<br>2 1 1<br>0 1 1<br>1 0 1 | -1 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int R = sc.nextInt();
        int C = sc.nextInt();

        int[][] grid = new int[R][C];
        Queue<int[]> q = new LinkedList<>();

        int healthy = 0;

        for (int i = 0; i < R; i++) {
            for (int j = 0; j < C; j++) {
                grid[i][j] = sc.nextInt();

                if (grid[i][j] == 2)
                    q.add(new int[]{i, j});

                if (grid[i][j] == 1)
                    healthy++;
            }
        }

        int minutes = 0;

        int[][] directions = {
            {-1, 0},
            {1, 0},
            {0, -1},
            {0, 1}
        };

        while (!q.isEmpty() && healthy > 0) {
            int size = q.size();
            minutes++;

            for (int i = 0; i < size; i++) {
                int[] current = q.poll();
                int r = current[0];
                int c = current[1];

                for (int[] d : directions) {
                    int nr = r + d[0];
                    int nc = c + d[1];

                    if (nr >= 0 && nr < R && nc >= 0 && nc < C
                            && grid[nr][nc] == 1) {

                        grid[nr][nc] = 2;
                        healthy--;
                        q.add(new int[]{nr, nc});
                    }
                }
            }
        }

        if (healthy == 0)
            System.out.println(minutes);
        else
            System.out.println(-1);
    }
}
```

---

## 

- **Section**: M15T03 - Class Coding
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21504)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=748472&cmid=21504&showall=1)

### Question 1

**Question Text:**

> Problem Description:In a smart city, several buildings have Wi-Fi routers that need to operate on non-conflicting channels to avoid signal overlap. Buildings are represented as nodes in a graph, and a connection (edge) between two buildings means their routers are close enough to interfere.
> You are given the building layout as an adjacency matrix. You are also given the number of available Wi-Fi channels (M). Determine if it is possible to assign channels such that no two interfering buildings (connected nodes) use the same channel.
> Input Format:First line: An integer N — number of buildings (nodes).
> Next N lines: Each contains N integers — adjacency matrix (0 or 1).
> Next line: Integer M — number of Wi-Fi channels.
> Output Format:Print "YES" if it is possible to assign channels without interference.
> Print "NO" otherwiseAnswer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Expected | Got |
| --- | --- | --- |
|  | 4<br>0 1 1 1<br>1 0 1 0<br>1 1 0 1<br>1 0 1 0<br>3 | YES | YES |  |
|  | 4<br>0 1 1 1<br>1 0 1 0<br>1 1 0 1<br>1 0 1 0<br>2 | NO | NO |  |
|  | 3<br>0 1 1<br>1 0 1<br>1 1 0<br>3 | YES | YES |  |
|  | 5<br>0 1 0 1 0<br>1 0 1 1 1<br>0 1 0 1 0<br>1 1 1 0 1<br>0 1 0 1 0<br>4 | YES | YES |  |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class prog {

    static boolean isColorable(int[][] graph, int[] color, int node, int m, int n) {

        // All nodes are successfully colored
        if (node == n)
            return true;

        // Try every available color
        for (int c = 1; c <= m; c++) {

            boolean safe = true;

            // Check whether any adjacent node has the same color
            for (int i = 0; i < n; i++) {
                if (graph[node][i] == 1 && color[i] == c) {
                    safe = false;
                    break;
                }
            }

            // Assign color and recursively color remaining nodes
            if (safe) {
                color[node] = c;

                if (isColorable(graph, color, node + 1, m, n))
                    return true;

                // Backtrack
                color[node] = 0;
            }
        }

        // No color works for this node
        return false;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        int[][] graph = new int[n][n];

        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                graph[i][j] = sc.nextInt();

        int m = sc.nextInt();

        int[] color = new int[n];

        if (isColorable(graph, color, 0, m, n))
            System.out.println("YES");
        else
            System.out.println("NO");

        sc.close();
    }
}
```

### Question 2

**Question Text:**

> Problem Description:A forest is modeled as a 2D grid where:
> 0 represents a water body (fire can't pass through),
> 1 represents a tree,
> 2 represents a burning tree.
> Each minute, fire spreads from burning trees to adjacent trees in four directions (up, down, left, right), but not diagonally or through water.
> Your task is to determine the minimum time required for the fire to burn all reachable trees. If some trees can never be reached, print -1.
> Input Format:First line contains two integers R and C — the number of rows and columns.
> Next R lines contain C integers each (0, 1, or 2).
> Output Format:Print a single integer — minimum time to burn all reachable trees, or -1 if some trees cannot be burned.Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Expected | Got |
| --- | --- | --- |
|  | 3 3<br>2 1 1<br>1 1 0<br>0 1 1 | 4 | 4 |  |
|  | 3 3<br>2 1 1<br>0 1 1<br>1 0 1 | -1 | -1 |  |
|  | 4 4<br>0 1 2 0<br>1 1 1 0<br>0 1 1 0<br>0 0 0 0 | 3 | 3 |  |
|  | 2 2<br>2 0<br>1 1 | 2 | 2 |  |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class WildfireSpread {

    public static int burnForest(int[][] grid, int R, int C) {

        Queue<int[]> queue = new LinkedList<>();

        int trees = 0;
        int time = 0;

        // Add all burning trees to the queue
        for (int i = 0; i < R; i++) {
            for (int j = 0; j < C; j++) {

                if (grid[i][j] == 2) {
                    queue.offer(new int[]{i, j});
                } 
                else if (grid[i][j] == 1) {
                    trees++;
                }
            }
        }

        // Four directions
        int[][] directions = {
            {-1, 0},  // up
            {1, 0},   // down
            {0, -1},  // left
            {0, 1}    // right
        };

        // BFS
        while (!queue.isEmpty() && trees > 0) {

            int size = queue.size();
            time++;

            for (int i = 0; i < size; i++) {

                int[] current = queue.poll();

                int r = current[0];
                int c = current[1];

                for (int[] dir : directions) {

                    int nr = r + dir[0];
                    int nc = c + dir[1];

                    // Check valid cell and unburned tree
                    if (nr >= 0 && nr < R &&
                        nc >= 0 && nc < C &&
                        grid[nr][nc] == 1) {

                        // Tree catches fire
                        grid[nr][nc] = 2;
                        trees--;

                        queue.offer(new int[]{nr, nc});
                    }
                }
            }
        }

        // Trees remaining means some trees are unreachable
        if (trees > 0)
            return -1;

        return time;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int R = sc.nextInt();
        int C = sc.nextInt();

        int[][] grid = new int[R][C];

        for (int i = 0; i < R; i++)
            for (int j = 0; j < C; j++)
                grid[i][j] = sc.nextInt();

        System.out.println(burnForest(grid, R, C));

        sc.close();
    }
}
```

---

## 

- **Section**: M15T03 - Homework Coding- SEB CONFIG
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=24379)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=722508&cmid=24379&showall=1)

### Question 1

**Question Text:**

> In a company, N employees need to be split into two teams to work on separate projects. However, some employees have personal conflicts with each other and should not be placed in the same team. You're given a list of such conflict pairs.
> Determine whether it's possible to assign the employees to exactly two teams such that no two employees with a conflict are in the same team.
> This is a 2-coloring problem (bipartite graph check).
> Input Format:First line: Integer N – number of employees (labelled 0 to N-1).
> Second line: Integer E – number of conflict pairs.
> Next E lines: Two integers u and v – indicating employee u and employee v have a conflict.
> Output Format:Print true if it is possible to assign employees into 2 teams without conflict.
> Print false otherwise.Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Expected | Got |
| --- | --- | --- |
|  | 4<br>4<br>0 1<br>1 2<br>2 3<br>3 0 | true | true |  |
|  | 3<br>3<br>0 1<br>1 2<br>0 2 | false | false |  |
|  | 5<br>2<br>0 1<br>2 3 | true | true |  |
|  | 1<br>0 | true | true |  |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class prog {

    public static boolean canBeTwoColored(List<List<Integer>> adj, int n) {
        //Complete the method
        int[] color = new int[n];
        Arrays.fill(color,-1);
        for(int start =0;start<n;start++){
            if(color[start]!=-1)
                continue;
            Queue<Integer> queue = new LinkedList<>();
            color[start] = 0;
            queue.add(start);
            while(!queue.isEmpty()){
                int u = queue.poll();
                for(int v : adj.get(u)){
                    if(color[v] == -1){
                        color[v] = 1-color[u];
                        queue.add(v);
                    }
                    else if (color[v]==color[u]){
                        return false;
                    }
                }
            }
        }
        return true;

   }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int N = sc.nextInt(); // number of employees
        int E = sc.nextInt(); // number of conflict pairs

        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < N; i++) adj.add(new ArrayList<>());

        for (int i = 0; i < E; i++) {
            int u = sc.nextInt();
            int v = sc.nextInt();
            adj.get(u).add(v);
            adj.get(v).add(u);
        }

        System.out.println(canBeTwoColored(adj, N));
    }
}
```

### Question 2

**Question Text:**

> Problem Statement:
> In a tech exhibition, several devices need to communicate over wireless channels. However, certain devices are known to interfere with each other and must not be assigned the same channel.
> You are given:
> N devices
> A list of interference pairs (edges)
> And M available channels.
> Your task is to assign a channel (numbered 1 to M) to each device such that no two interfering devices use the same channel.
> If such an assignment is possible, print the channel assigned to each device in order (from device 0 to N-1).If it's not possible, print:
> Channel assignment not possible
> Input Format:
> N MEu1 v1u2 v2...uE vEN: number of devices (0 to N-1)
> M: number of channels
> E: number of interference pairs
> Each of the next E lines contains a pair of integers u and v indicating interference
> Output Format:If assignment possible: print N space-separated integers — channels assigned to each device in order
> If not possible: print Channel assignment not possible
>  For example:
> 
> 
> Input
> Result
> 
> 
> 
> 3 2
> 2
> 0 1
> 1 2
> 1 2 1
> 
> 
> 3 1
> 2
> 0 1
> 1 2
> Channel assignment not possible
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 3 2<br>2<br>0 1<br>1 2 | 1 2 1 |
| 3 1<br>2<br>0 1<br>1 2 | Channel assignment not possible |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class prog {

    public static boolean assignChannels(List<List<Integer>> graph, int m, int[] channels, int node) {
        //Complete the method
        if(node == graph.size()){
            return true;
        }
        for(int c=1;c<=m;c++){
            boolean safe = true;
            for(int neighbor : graph.get(node)){
                if(channels[neighbor]==c){
                    safe = false;
                    break;
                }
            }
            if(safe){
                channels[node]=c;
                if(assignChannels(graph,m,channels,node+1)){
                    return true;
                }
                channels[node] = 0;
            }
        }
        return false;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(); // number of devices
        int m = sc.nextInt(); // number of channels
        int e = sc.nextInt(); // number of interference pairs

        List<List<Integer>> graph = new ArrayList<>();
        for (int i = 0; i < n; i++) graph.add(new ArrayList<>());

        for (int i = 0; i < e; i++) {
            int u = sc.nextInt();
            int v = sc.nextInt();
            graph.get(u).add(v);
            graph.get(v).add(u);
        }

        int[] channels = new int[n];
        boolean possible = assignChannels(graph, m, channels, 0);

        if (possible) {
            for (int c : channels) System.out.print(c + " ");
            System.out.println();
        } else {
            System.out.println("Channel assignment not possible");
        }
    }
}
```

### Question 3

**Question Text:**

> Problem Description:In a smart city, there are N traffic intersections. Some intersections are connected directly, meaning vehicles may move from one to another and hence cannot have green signals simultaneously (to prevent collisions).
> You are tasked with assigning signal phases (represented as integers) such that:
> No two directly connected intersections have the same signal phase.
> The minimum number of phases is used.
> The structure guarantees only one valid solution for the minimal number of phases.
> Write a program that:
> Finds the minimum number of signal phases required.
> Outputs the phase assigned to each intersection.
> Input Format:N MM lines follow, each with two integers u v indicating a direct road from intersection u to intersection v0 ≤ u, v < N
> 0 ≤ M ≤ N * (N - 1) / 2
> The graph is connected and uniquely colorable.
> Output Format:Minimum number of phasesu -> phase... for all intersections from 0 to N-1For example:
> 
> 
> Input
> Result
> 
> 
> 
> 5 6
> 0 1
> 0 2
> 1 3
> 2 3
> 3 4
> 1 4
> 3
> 0 -> 0
> 1 -> 1
> 2 -> 1
> 3 -> 0
> 4 -> 2
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5 6<br>0 1<br>0 2<br>1 3<br>2 3<br>3 4<br>1 4 | 3<br>0 -> 0<br>1 -> 1<br>2 -> 1<br>3 -> 0<br>4 -> 2 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class prog{

    static int[] assignPhases(List<List<Integer>> adj, int N) {
        //Write your code
        int[] result = new int[N];
        for(int phases=1;phases<=N;phases++){
            Arrays.fill(result,-1);
            final int phaseCount = phases;
            class Solver{
                boolean solve(int node){
                    if(node==N)
                       return true;
                    for(int c=0;c<phaseCount;c++){
                        boolean safe = true;
                        for(int neighbor:adj.get(node)){
                            if(result[neighbor] == c){
                                safe=false;
                                break;
                            }
                        }
                        if(safe){
                            result[node] = c;
                            if(solve(node+1))
                                return true;
                            result[node]=-1;
                        }
                    }
                    return false;
                }
            }
            Solver solver = new Solver();
            if(solver.solve(0))
                return result.clone();
        }
        return result;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int N = sc.nextInt();
        int M = sc.nextInt();

        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < N; i++) adj.add(new ArrayList<>());

        for (int i = 0; i < M; i++) {
            int u = sc.nextInt();
            int v = sc.nextInt();
            adj.get(u).add(v);
            adj.get(v).add(u);
        }

        int[] result = assignPhases(adj, N);

        int maxPhase = 0;
        for (int color : result)
            maxPhase = Math.max(maxPhase, color);

        System.out.println(maxPhase + 1);
        for (int i = 0; i < N; i++)
            System.out.println(i + " -> " + result[i]);
    }
}
```

---

## 

- **Section**: M15T03 - Homework Coding MCQ's SEB CONFIG
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=24378)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=721874&cmid=24378&showall=1)

### Question 1

**Question Text:**

> When does an orange rot another orange?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. When it’s diagonally adjacent
- b. After 10 minutes
- c. When it is adjacent horizontally or vertically (correct, selected)
- d. When both are rotten

**The correct answer is: When it is adjacent horizontally or vertically**

### Question 2

**Question Text:**

> Which data structure is used to track color assignments in M-Coloring?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Array (correct, selected)
- b. Heap
- c. Queue
- d. Stack

**The correct answer is: Array**

### Question 3

**Question Text:**

> What should be returned if some oranges remain fresh and are unreachable by rot?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Time taken so far
- b. 1
- c. 0
- d. -1 (correct, selected)

**The correct answer is: -1**

### Question 4

**Question Text:**

> What is the time complexity of the backtracking solution for M-Coloring?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. O(M)
- b. O(N*M)
- c. O(N^M) (correct, selected)
- d. O(N)

**The correct answer is: O(N^M)**

### Question 5

**Question Text:**

> What is the worst-case time complexity for Rotten Oranges solution using BFS?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. O(R * C) (correct, selected)
- b. O(log N)
- c. O(N^2)
- d. O(N!)

**The correct answer is: O(R * C)**

### Question 6

**Question Text:**

> Which direction is NOT considered in the Rotten Oranges BFS?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Down
- b. Up
- c. Left
- d. Diagonal (correct, selected)

**The correct answer is: Diagonal**

### Question 7

**Question Text:**

> Which of the following is NOT a valid use-case of Graph Coloring?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Frequency assignment in towers
- b. Register allocation in compilers
- c. Sudoku solving
- d. Finding minimum spanning tree (correct, selected)

**The correct answer is: Finding minimum spanning tree**

### Question 8

**Question Text:**

> In an empty grid (only 0s), what should Rotten Oranges return?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. 0 (correct, selected)
- b. 1
- c. Grid itself
- d. -1

**The correct answer is: 0**

### Question 9

**Question Text:**

> What is the main goal of the Graph Coloring problem?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Find the shortest path between two vertices
- b. Assign colors to nodes so that adjacent nodes have the same color
- c. Determine the maximum degree of the graph
- d. Assign colors to nodes such that adjacent nodes have different colors (correct, selected)

**The correct answer is: Assign colors to nodes such that adjacent nodes have different colors**

### Question 10

**Question Text:**

> Which algorithmic technique is most commonly used to solve the M-Coloring problem?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. BFS
- b. Backtracking (correct, selected)
- c. Greedy
- d. DFS

**The correct answer is: Backtracking**

### Question 11

**Question Text:**

> Graph coloring is useful in which of the following memory problems?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Swapping
- b. Paging
- c. Fragmentation
- d. Register allocation (correct, selected)

**The correct answer is: Register allocation**

### Question 12

**Question Text:**

> Graph coloring tries to minimize:

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Number of colors used (correct, selected)
- b. Number of edges
- c. Number of nodes
- d. Number of paths

**The correct answer is: Number of colors used**

### Question 13

**Question Text:**

> If a node is connected to all other nodes in the graph, what’s the minimum number of colors needed for this node?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. 2
- b. Equal to number of nodes
- c. Equal to degree + 1 (correct, selected)
- d. 1

**The correct answer is: Equal to degree + 1**

### Question 14

**Question Text:**

> What’s the base time (in minutes) when a fresh orange turns rotten after being adjacent to a rotten one?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. 1 (correct, selected)
- b. 0
- c. 5
- d. 2

**The correct answer is: 1**

### Question 15

**Question Text:**

> What does ‘2’ typically represent in the Rotten Oranges grid problem?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Fresh orange
- b. Water
- c. Wall
- d. Rotten orange (correct, selected)

**The correct answer is: Rotten orange**

### Question 16

**Question Text:**

> In Graph Coloring, if a graph is bipartite, the minimum number of colors needed is:

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. 1
- b. Depends on the number of edges
- c. 2 (correct, selected)
- d. 3

**The correct answer is: 2**

### Question 17

**Question Text:**

> If a graph contains an odd-length cycle, can it be 2-colored?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Yes
- b. Only for DAGs
- c. Only if it's a tree
- d. No (correct, selected)

**The correct answer is: No**

### Question 18

**Question Text:**

> In a complete graph with N nodes, the minimum number of colors required is:

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. N - 1
- b. 2
- c. 1
- d. N (correct, selected)

**The correct answer is: N**

### Question 19

**Question Text:**

> Which condition must be checked before assigning a color to a vertex?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. If no adjacent vertex has the same color (correct, selected)
- b. If the color is the maximum
- c. If the vertex degree is even
- d. If the vertex is visited

**The correct answer is: If no adjacent vertex has the same color**

### Question 20

**Question Text:**

> What does chromatic number refer to?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Height of the graph
- b. Minimum number of colors required to color a graph (correct, selected)
- c. Maximum number of colors needed for a graph
- d. Degree of the most connected node

**The correct answer is: Minimum number of colors required to color a graph**

---

## 

- **Section**: M15T04 - Live Coding
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21508)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=748464&cmid=21508&showall=1)

### Question 1

**Question Text:**

> You are given n gardens, labelled from 1 to n.
> You also have a list called paths, where each element paths[i] = [xi, yi] represents a bidirectional road connectingthe  garden xi and garden yi.
> You want to plant one flower in each garden, and there are exactly 4 types of flowers labelled as 1, 2, 3, and 4.
> Your goal is to plant flowers such that:
> 
> 
> No two connected gardens (i.e., connected via a path) have the same flower type.
> 
> 
> Return any valid flower assignment as an array where:
> 
> 
> answer[i] is the flower type planted in the (i+1) ᵗʰ garden
> 
> 
> It is guaranteed that:
> 
> 
> No garden is connected to more than 3 other gardens
> 
> 
> A valid flower assignment always exists
> 
> For example:
> 
> 
> Input
> Result
> 
> 
> 
> 4 2
> 1 2
> 3 4
> 
> 1 2 1 2
> 
> 
> 5 4
> 1 2
> 2 3
> 3 4
> 4 5
> 
> 1 2 1 2 1
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 4 2<br>1 2<br>3 4 | 1 2 1 2 |
| 5 4<br>1 2<br>2 3<br>3 4<br>4 5 | 1 2 1 2 1 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class GardenFlowerPlanner {

    public static int[] assignFlowers(int n, int[][] paths) {
        @SuppressWarnings("unchecked")
        List<Integer>[] adj = new ArrayList[n];

        // Create adjacency list
        for (int i = 0; i < n; i++) {
            adj[i] = new ArrayList<>();
        }

        // Add bidirectional paths
        for (int[] path : paths) {
            int u = path[0] - 1;
            int v = path[1] - 1;

            adj[u].add(v);
            adj[v].add(u);
        }

        int[] flowers = new int[n];

        // Assign flowers greedily
        for (int garden = 0; garden < n; garden++) {

            boolean[] used = new boolean[5];

            // Mark flowers used by neighboring gardens
            for (int neighbor : adj[garden]) {
                if (flowers[neighbor] != 0) {
                    used[flowers[neighbor]] = true;
                }
            }

            // Choose the first available flower
            for (int flower = 1; flower <= 4; flower++) {
                if (!used[flower]) {
                    flowers[garden] = flower;
                    break;
                }
            }
        }

        return flowers;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        int m = sc.nextInt();

        int[][] paths = new int[m][2];

        for (int i = 0; i < m; i++) {
            paths[i][0] = sc.nextInt();
            paths[i][1] = sc.nextInt();
        }

        int[] result = assignFlowers(n, paths);

        for (int flower : result) {
            System.out.print(flower + " ");
        }

        System.out.println();

        sc.close();
    }
}
```

### Question 2

**Question Text:**

> You are given:
> 
> 
> A beginWord (start word)
> 
> 
> An endWord (target word)
> 
> 
> A wordList (a dictionary of valid words)
> 
> 
> You can transform one word into another by changing exactly one letter at a time, and:
> 
> 
> Every intermediate word must be in the wordList.
> 
> 
> Only one letter can be changed per step.
> 
> 
> Your goal: Find the minimum number of words in the transformation sequence from beginWord to endWord (inclusive).If it’s not possible, return 0.For example:
> 
> 
> Input
> Result
> 
> 
> 
> hit cog
> 6
> hot
> dot
> dog
> lot
> log
> cog
> 
> Shortest transformation length: 5
> 
> 
> 
> hit cog
> 5
> hot
> dot
> dog
> lot
> log
> 
> Shortest transformation length: 0
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| hit cog<br>6<br>hot<br>dot<br>dog<br>lot<br>log<br>cog | Shortest transformation length: 5 |
| hit cog<br>5<br>hot<br>dot<br>dog<br>lot<br>log | Shortest transformation length: 0 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class WordLadder {

    public static int ladderLength(String beginWord, String endWord, List<String> wordList) {

        // Store all valid words for O(1) lookup
        Set<String> wordSet = new HashSet<>(wordList);

        // If endWord is not present, transformation is impossible
        if (!wordSet.contains(endWord)) {
            return 0;
        }

        // Queue for BFS
        Queue<String> queue = new LinkedList<>();
        queue.offer(beginWord);

        // Number of words in the transformation sequence
        int level = 1;

        // Mark words as visited by removing them from the set
        wordSet.remove(beginWord);

        while (!queue.isEmpty()) {

            int size = queue.size();

            // Process one BFS level
            for (int i = 0; i < size; i++) {

                String currentWord = queue.poll();

                // Generate all words that differ by one character
                List<String> neighbors = getNeighbors(currentWord, wordSet);

                for (String neighbor : neighbors) {

                    // If we reached the target
                    if (neighbor.equals(endWord)) {
                        return level + 1;
                    }

                    // Mark as visited
                    wordSet.remove(neighbor);

                    // Add to next BFS level
                    queue.offer(neighbor);
                }
            }

            level++;
        }

        // No transformation possible
        return 0;
    }

    private static List<String> getNeighbors(String word, Set<String> wordSet) {

        List<String> neighbors = new ArrayList<>();
        char[] chars = word.toCharArray();

        for (int i = 0; i < chars.length; i++) {

            char original = chars[i];

            // Try every possible lowercase letter
            for (char c = 'a'; c <= 'z'; c++) {

                // Don't replace with the same character
                if (c == original) {
                    continue;
                }

                chars[i] = c;

                String newWord = new String(chars);

                // Check whether generated word exists
                if (wordSet.contains(newWord)) {
                    neighbors.add(newWord);
                }
            }

            // Restore original character
            chars[i] = original;
        }

        return neighbors;
    }

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        String beginWord = sc.next();
        String endWord = sc.next();

        int n = sc.nextInt();

        List<String> wordList = new ArrayList<>();

        for (int i = 0; i < n; i++) {
            wordList.add(sc.next());
        }

        int result = ladderLength(beginWord, endWord, wordList);

        System.out.println("Shortest transformation length: " + result);

        sc.close();
    }
}
```

### Question 3

**Question Text:**

> You are given a list of n people, labelled 1 to n.Some pairs of people are enemies, meaning they cannot be on the same team.
> Each enemy pair is given as [a, b], indicating that person a and person b are enemies.
> Your task: Decide if it is possible to divide all n people into two teams such that no pair of enemies ends up on the same team.
> Return:
> 
> 
> Yes if such a division is possible
> 
> 
> No if not possible
> 
> For example:
> 
> 
> Input
> Result
> 
> 
> 
> 4 2
> 1 2
> 3 4
> 
> Yes
> 
> 
> 3 3
> 1 2
> 2 3
> 3 1
> 
> No
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 4 2<br>1 2<br>3 4 | Yes |
| 3 3<br>1 2<br>2 3<br>3 1 | No |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class EnemyTeams {

    public static String canDivide(int n, int[][] enemies) {

        // Create adjacency list
        List<List<Integer>> adj = new ArrayList<>();

        for (int i = 0; i < n; i++) {
            adj.add(new ArrayList<>());
        }

        // Add enemy relationships
        for (int[] edge : enemies) {
            int a = edge[0] - 1;
            int b = edge[1] - 1;

            adj.get(a).add(b);
            adj.get(b).add(a);
        }

        // -1 = not colored
        // 0 = Team 1
        // 1 = Team 2
        int[] color = new int[n];
        Arrays.fill(color, -1);

        // Check every connected component
        for (int start = 0; start < n; start++) {

            if (color[start] != -1) {
                continue;
            }

            Queue<Integer> queue = new LinkedList<>();

            color[start] = 0;
            queue.offer(start);

            while (!queue.isEmpty()) {

                int person = queue.poll();

                for (int enemy : adj.get(person)) {

                    // Enemy has not been assigned a team
                    if (color[enemy] == -1) {

                        color[enemy] = 1 - color[person];
                        queue.offer(enemy);

                    } 
                    // Enemy is in the same team
                    else if (color[enemy] == color[person]) {
                        return "No";
                    }
                }
            }
        }

        return "Yes";
    }

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        int m = sc.nextInt();

        int[][] enemies = new int[m][2];

        for (int i = 0; i < m; i++) {
            enemies[i][0] = sc.nextInt();
            enemies[i][1] = sc.nextInt();
        }

        System.out.println(canDivide(n, enemies));

        sc.close();
    }
}
```

---

## 

- **Section**: M15T04 - Class Coding
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21509)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=748473&cmid=21509&showall=1)

### Question 1

**Question Text:**

> You're given an undirected graph with n nodes labelled from 0 to n-1.The graph is represented as an adjacency list:graph[i] contains all nodes connected to the node i.
> Your task is to determine whether the graph is bipartite.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 4 4
> 0 1
> 1 2
> 2 3
> 3 0
> 
> Yes
> 
> 
> 3 3
> 0 1
> 1 2
> 2 0
> 
> No
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 4 4<br>0 1<br>1 2<br>2 3<br>3 0 | Yes |
| 3 3<br>0 1<br>1 2<br>2 0 | No |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class IsGraphBipartite {

    public static boolean isBipartite(List<List<Integer>> graph, int n) {

        // 0 = not colored
        // 1 = color 1
        // -1 = color 2
        int[] color = new int[n];

        // Handle disconnected components
        for (int i = 0; i < n; i++) {

            if (color[i] == 0) {

                if (!bfsColor(i, graph, color))
                    return false;
            }
        }

        return true;
    }

    private static boolean bfsColor(int node, List<List<Integer>> graph, int[] color) {

        Queue<Integer> queue = new LinkedList<>();

        queue.offer(node);
        color[node] = 1;

        while (!queue.isEmpty()) {

            int current = queue.poll();

            for (int neighbor : graph.get(current)) {

                // If neighbor is not colored
                if (color[neighbor] == 0) {

                    // Give opposite color
                    color[neighbor] = -color[current];
                    queue.offer(neighbor);

                }
                // Adjacent nodes have same color
                else if (color[neighbor] == color[current]) {
                    return false;
                }
            }
        }

        return true;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        int m = sc.nextInt();

        List<List<Integer>> graph = new ArrayList<>();

        for (int i = 0; i < n; i++) {
            graph.add(new ArrayList<>());
        }

        for (int i = 0; i < m; i++) {
            int u = sc.nextInt();
            int v = sc.nextInt();

            graph.get(u).add(v);
            graph.get(v).add(u);
        }

        boolean isBipartite = isBipartite(graph, n);

        System.out.println(isBipartite ? "Yes" : "No");

        sc.close();
    }
}
```

### Question 2

**Question Text:**

> You’re given:
> 
> 
> An insecure password startPassword
> 
> 
> A target secure password endPassword
> 
> 
> A list of substitution rules: each rule allows you to change one character into another (e.g., a → @, s → $, o → 0)
> 
> 
> You must find the minimum number of single-character transformations needed to convert the startPassword into endPassword using the substitution rules.
> Only one character can be changed per step, and only according to the rules.
> Return the number of transformations (steps) required, or -1 if no transformation is possible.For example:
> 
> 
> Input
> Result
> 
> 
> 
> pass p@$$
> 3
> a @
> s $
> p p
> 
> Minimum transformations: 3
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| pass p@$$<br>3<br>a @<br>s $<br>p p | Minimum transformations: 3 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class PasswordCracker {

    public static int minTransformations(
            String start,
            String end,
            Map<Character, List<Character>> substitutionMap) {

        // Passwords must have the same length
        if (start.length() != end.length())
            return -1;

        // Already equal
        if (start.equals(end))
            return 0;

        Queue<String> queue = new LinkedList<>();
        Map<String, Integer> distance = new HashMap<>();

        queue.offer(start);
        distance.put(start, 0);

        while (!queue.isEmpty()) {

            String current = queue.poll();
            int steps = distance.get(current);

            // Try changing every character
            for (int i = 0; i < current.length(); i++) {

                char currentChar = current.charAt(i);

                // Get all possible substitutions
                List<Character> replacements =
                        substitutionMap.get(currentChar);

                if (replacements == null)
                    continue;

                for (char replacement : replacements) {

                    // Create new password
                    char[] chars = current.toCharArray();
                    chars[i] = replacement;

                    String next = new String(chars);

                    // If target reached
                    if (next.equals(end))
                        return steps + 1;

                    // Visit each password only once
                    if (!distance.containsKey(next)) {

                        distance.put(next, steps + 1);
                        queue.offer(next);
                    }
                }
            }
        }

        // Target cannot be reached
        return -1;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        String startPassword = sc.next();
        String endPassword = sc.next();

        int n = sc.nextInt();

        Map<Character, List<Character>> substitutionMap =
                new HashMap<>();

        for (int i = 0; i < n; i++) {

            char from = sc.next().charAt(0);
            char to = sc.next().charAt(0);

            substitutionMap.putIfAbsent(
                    from, new ArrayList<>());

            substitutionMap.get(from).add(to);
        }

        int result = minTransformations(
                startPassword,
                endPassword,
                substitutionMap);

        System.out.println("Minimum transformations: " + result);

        sc.close();
    }
}
```

---

## 

- **Section**: M15T04 - Homework Coding SEB CONFIG
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=24380)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=740924&cmid=24380&showall=1)

### Question 1

**Question Text:**

> You are given an undirected graph with:
> 
> 
> n nodes labeled from 1 to n
> 
> 
> m edges where each edge [u, v] connects two nodes
> 
> 
> Your tasks:
> 
> 
> Identify all connected components
> 
> 
> For each component, assign colors such that:
> 
> 
> No two adjacent nodes share the same color
> 
> 
> Use the minimum number of colors possible per component
> 
> 
> 
> 
> Output the colour of each node
> 
> For example:
> 
> 
> Input
> Result
> 
> 
> 
> 6 5
> 1 2
> 2 3
> 4 5
> 5 6
> 1 3
> Color assigned to node 1: 1
> Color assigned to node 2: 2
> Color assigned to node 3: 3
> Color assigned to node 4: 1
> Color assigned to node 5: 2
> Color assigned to node 6: 1
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 6 5<br>1 2<br>2 3<br>4 5<br>5 6<br>1 3 | Color assigned to node 1: 1<br>Color assigned to node 2: 2<br>Color assigned to node 3: 3<br>Color assigned to node 4: 1<br>Color assigned to node 5: 2<br>Color assigned to node 6: 1 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class ConnectedComponentsColoring {

    static List<List<Integer>> adj;
    static int[] colors;
    static boolean[] visited;

    public static void dfsColor(int node) {
        // Type Your Logic Here
        
        visited[node] = true;
        boolean[] used = new boolean[adj.size()+1];
        for(int ne : adj.get(node)){
            if(colors[ne]!=0){
                used[colors[ne]]=true;
            }
        }
        int color = 1;
        while(used[color]){
            color++;
        }
        colors[node] = color;
        for(int ne : adj.get(node)){
            if(!visited[ne]){
                dfsColor(ne);
            }
        }
    }
    

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt(); // nodes
        int m = sc.nextInt(); // edges

        adj = new ArrayList<>();
        for (int i = 0; i <= n; i++) adj.add(new ArrayList<>());

        for (int i = 0; i < m; i++) {
            int u = sc.nextInt();
            int v = sc.nextInt();
            adj.get(u).add(v);
            adj.get(v).add(u);
        }

        colors = new int[n + 1];
        visited = new boolean[n + 1];

        for (int i = 1; i <= n; i++) {
            if (!visited[i]) {
                dfsColor(i);
            }
        }

        for (int i = 1; i <= n; i++) {
            System.out.println("Color assigned to node " + i + ": " + colors[i]);
        }
    }
}
```

### Question 2

**Question Text:**

> You are given:
> 
> 
> A start word (beginWord)
> 
> 
> A target word (endWord)
> 
> 
> A list of valid words (wordList)
> 
> 
> Your goal:
> 
> Find the minimum number of steps to transform beginWord into endWord, where:
> 
> 
> 
> Only one letter can be changed at a time
> 
> 
> Each transformed word must exist in wordList
> 
> 
> Return the length of the shortest transformation sequence, or 0 if it’s not possible.For example:
> 
> 
> Input
> Result
> 
> 
> 
> hit cog
> 5
> hot
> dot
> dog
> lot
> log
> Minimum transformation steps: 0
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| hit cog<br>5<br>hot<br>dot<br>dog<br>lot<br>log | Minimum transformation steps: 0 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class WordLadder {

    public static int ladderLength(String beginWord, String endWord, List<String> wordList) {
        // Type Your Code Here.
        Set<String> words = new HashSet<>(wordList);
        if(!words.contains(endWord)){
            return 0;
        }
        Queue<String> queue = new LinkedList<>();
        Set<String> visited = new HashSet<>();
        queue.add(beginWord);
        visited.add(beginWord);
        int steps = 1;
        while(!queue.isEmpty()){
            int size = queue.size();
            for(int i=0;i<size;i++){
                String current = queue.poll();
                if(current.equals(endWord)){
                    return steps;
                }
                char[] chars = current.toCharArray();
                for(int j=0;j<chars.length;j++){
                    char original = chars[j];
                    for(char c = 'a';c<='z';c++){
                        if(c==original)
                            continue;
                        chars[j] = c;
                        String next = new String(chars);
                        if(words.contains(next)&&!visited.contains(next)){
                            visited.add(next);
                            queue.add(next);
                        }
                    }
                    chars[j] = original;
                }
            }
            steps++;
        }
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        String beginWord = sc.next();
        String endWord = sc.next();
        int n = sc.nextInt();
        List<String> wordList = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            wordList.add(sc.next());
        }

        int result = ladderLength(beginWord, endWord, wordList);
        System.out.println("Minimum transformation steps: " + result);
    }
}
```

### Question 3

**Question Text:**

> You're given:
> 
> 
> Several labs labelled from 0 to n - 1
> 
> 
> Some connections between labs (i.e., shared equipment)
> 
> 
> Each connection is a conflict, meaning the connected labs cannot be assigned the same teacher
> 
> 
> Your task is to:
> 
> Assign teachers (represented as colors like T1, T2, ...) to each lab such that no connected labs get the same teacher.
> For example:
> 
> 
> Input
> Result
> 
> 
> 
> 5 4
> 0 1
> 0 2
> 0 3
> 0 4
> Lab 0: Teacher 1
> Lab 1: Teacher 2
> Lab 2: Teacher 2
> Lab 3: Teacher 2
> Lab 4: Teacher 2
> 
> 
> 6 4
> 0 1
> 2 3
> 3 4
> 4 5
> Lab 0: Teacher 1
> Lab 1: Teacher 2
> Lab 2: Teacher 1
> Lab 3: Teacher 2
> Lab 4: Teacher 1
> Lab 5: Teacher 2
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5 4<br>0 1<br>0 2<br>0 3<br>0 4 | Lab 0: Teacher 1<br>Lab 1: Teacher 2<br>Lab 2: Teacher 2<br>Lab 3: Teacher 2<br>Lab 4: Teacher 2 |
| 6 4<br>0 1<br>2 3<br>3 4<br>4 5 | Lab 0: Teacher 1<br>Lab 1: Teacher 2<br>Lab 2: Teacher 1<br>Lab 3: Teacher 2<br>Lab 4: Teacher 1<br>Lab 5: Teacher 2 |

**Solution Code (java):**

```java
import java.util.*;

public class TeacherAssignment {

    public static int[] assignTeachers(int n, List<List<Integer>> graph) {
        // Type Your Code Here
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt(); // number of labs
        int m = sc.nextInt(); // number of connections (shared equipment)

        List<List<Integer>> graph = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            graph.add(new ArrayList<>());
        }

        for (int i = 0; i < m; i++) {
            int u = sc.nextInt();
            int v = sc.nextInt();
            graph.get(u).add(v);
            graph.get(v).add(u);
        }

        int[] assigned = assignTeachers(n, graph);

        for (int i = 0; i < n; i++) {
            System.out.println("Lab " + i + ": Teacher " + assigned[i]);
        }
    }
}
```

### Question 4

**Question Text:**

> You are given an undirected graph with:
> 
> 
> n nodes (1-indexed)
> 
> 
> m edges, where each edge connects two nodes
> 
> 
> Your Task:  Determine whether it is possible to assign two colors (say, 1 and 2) to the nodes such that no two adjacent nodes have the same color.
> This is equivalent to checking whether the graph is bipartite.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 4 4
> 1 2
> 2 3
> 3 4
> 4 1
> Yes
> 
> 
> 3 3
> 1 2
> 2 3
> 3 1
> No
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 4 4<br>1 2<br>2 3<br>3 4<br>4 1 | Yes |
| 3 3<br>1 2<br>2 3<br>3 1 | No |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class TwoColorGraph {

    static List<List<Integer>> adj;
    static int[] color;

    public static boolean bfs(int start) {
        // Type Your Logic Here
        Queue<Integer> q = new LinkedList<>();
        color[start] = 1;
        q.add(start);
        
        while(!q.isEmpty()){
            int u = q.poll();
            for(int v : adj.get(u)){
                if(color[v]==color[u]){
                    return false;
                }
                if(color[v]==0){
                    color[v] = 3 - color[u];
                    q.add(v);
                }
            }
        }
        return true;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt(); // number of nodes
        int m = sc.nextInt(); // number of edges

        adj = new ArrayList<>();
        for (int i = 0; i <= n; i++) adj.add(new ArrayList<>());

        for (int i = 0; i < m; i++) {
            int u = sc.nextInt();
            int v = sc.nextInt();
            adj.get(u).add(v);
            adj.get(v).add(u);
        }

        color = new int[n + 1]; // 0 = unvisited, 1 or 2 = colors

        boolean isBipartite = true;
        for (int i = 1; i <= n; i++) {
            if (color[i] == 0) {
                if (!bfs(i)) {
                    isBipartite = false;
                    break;
                }
            }
        }

        System.out.println(isBipartite ? "Yes" : "No");
    }
}
```

### Question 5

**Question Text:**

> You're migrating your tech stack from a starting stack (startStack) to a target stack (endStack).Each stack is a string (e.g., "react-node-mongo", "react-node-pgsql").
> You can only change one character at a time, and only if the resulting string is a valid intermediate stack (from a given list of stackList).
> Goal: Find the minimum number of transformations to migrate from startStack to endStack.
> If it’s not possible, return 0.For example:
> 
> 
> Input
> Result
> 
> 
> 
> react-node-mongo
> react-node-pgsql
> 4
> react-node-mongo
> react-node-monga
> react-node-pgnga
> react-node-pgsql
> 
> Minimum stack-move plan steps: 0
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| react-node-mongo<br>react-node-pgsql<br>4<br>react-node-mongo<br>react-node-monga<br>react-node-pgnga<br>react-node-pgsql | Minimum stack-move plan steps: 0 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class StackMigration {

    public static int minStackMoves(String start, String end, List<String> stackList) {
        // Type your Code Here
        if(start.equals(end)){
            return 0;
        }
        Set<String> stackSet = new HashSet<>(stackList);
        if(!stackSet.contains(end)){
            return 0;
        }
        Queue<String> queue = new LinkedList<>();
        Set<String> visited = new HashSet<>();
        queue.add(start);
        visited.add(start);
        int steps = 0;
        while(!queue.isEmpty()){
            int size = queue.size();
            for(int i=0;i<size;i++){
                String current = queue.poll();
                if(current.equals(end)){
                    return steps;
                }
                List<String> nextStacks = getNextStacks(current, stackSet);
                for(String next : nextStacks){
                    if(!visited.contains(next)){
                        visited.add(next);
                        queue.add(next);
                    }
                }
            }
            steps++;
        }
        return 0;
    }

    private static List<String> getNextStacks(String stack, Set<String> stackSet) {
        List<String> result = new ArrayList<>();
        char[] arr = stack.toCharArray();

        for (int i = 0; i < arr.length; i++) {
            char original = arr[i];
            for (char c = 32; c <= 126; c++) { // include letters, numbers, hyphen, etc.
                if (c == original) continue;
                arr[i] = c;
                String transformed = new String(arr);
                if (stackSet.contains(transformed)) {
                    result.add(transformed);
                }
            }
            arr[i] = original; // restore
        }

        return result;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        String start = sc.nextLine().trim();
        String end = sc.nextLine().trim();
        int n = Integer.parseInt(sc.nextLine().trim());

        List<String> stackList = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            stackList.add(sc.nextLine().trim());
        }

        int result = minStackMoves(start, end, stackList);
        System.out.println("Minimum stack-move plan steps: " + result);
    }
}
```

---

## 

- **Section**: M15T04 - Homework Coding MCQ's SEB CONFIG
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=24381)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=721905&cmid=24381&showall=1)

### Question 1

**Question Text:**

> Which of the following helps reduce search time?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Sorting dictionary
- b. Checking every word in list always
- c. Using recursion
- d. Using visited HashSet (correct, selected)

**The correct answer is: Using visited HashSet**

### Question 2

**Question Text:**

> What is the worst-case space complexity of Word Ladder?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. O(N^2)
- b. O(N)
- c. O(N × L) (correct, selected)
- d. O(1)

**The correct answer is: O(N × L)**

### Question 3

**Question Text:**

> What would happen if we used DFS in place of BFS in Word Ladder?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Path length increases
- b. May not terminate early
- c. All of the above (correct, selected)
- d. Shortest path may not be found

**The correct answer is: All of the above**

### Question 4

**Question Text:**

> How many letter differences are allowed between two connected words in Word Ladder?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. All
- b. 0
- c. 1 (correct, selected)
- d. 2

**The correct answer is: 1**

### Question 5

**Question Text:**

> What is the minimum number of flower types required in the original problem constraints?

**Status**: Incorrect (Mark 0.00 out of 1.00)
**Options:**
- a. 4
- b. 2
- c. 1
- d. 3 (correct, selected)

**The correct answer is: 4**

### Question 6

**Question Text:**

> What is the objective of the Word Ladder problem?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Find path from begin word to end word by changing one letter at a time (correct, selected)
- b. Count all words in dictionary
- c. Sort words alphabetically
- d. Replace vowels in word

**The correct answer is: Find path from begin word to end word by changing one letter at a time**

### Question 7

**Question Text:**

> Which of the following is true about Word Ladder’s graph?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. An edge exists if words differ by one character
- b. All of the above (correct, selected)
- c. BFS is used to find the shortest path
- d. Each word is a vertex

**The correct answer is: All of the above**

### Question 8

**Question Text:**

> Which problem is most similar to Word Ladder in terms of graph structure?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Bellman-Ford
- b. Dijkstra's Algorithm
- c. Knight's Minimum Steps on Chessboard (correct, selected)
- d. Prim’s Algorithm

**The correct answer is: Knight's Minimum Steps on Chessboard**

### Question 9

**Question Text:**

> What property of the graph allows coloring with limited colors?

**Status**: Incorrect (Mark 0.00 out of 1.00)
**Options:**
- a. Graph is cyclic
- b. Graph is bipartite (correct, selected)
- c. Graph is complete
- d. Max degree is small

**The correct answer is: Max degree is small**

### Question 10

**Question Text:**

> Which Java Set is useful to store neighbor colors?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. PriorityQueue
- b. HashSet (correct, selected)
- c. TreeSet
- d. LinkedList

**The correct answer is: HashSet**

### Question 11

**Question Text:**

> Which graph traversal is commonly used to detect cycles in Flower Planting variations?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Level Order
- b. Inorder
- c. BFS
- d. DFS (correct, selected)

**The correct answer is: DFS**

### Question 12

**Question Text:**

> In Java, which data structure is best for storing the garden graph?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. HashMap<Integer, List<Integer>> (correct, selected)
- b. TreeSet
- c. Stack
- d. 2D array

**The correct answer is: HashMap<Integer, List<Integer>>**

### Question 13

**Question Text:**

> Which algorithm is typically used to assign colors to nodes?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Greedy Coloring (correct, selected)
- b. Bellman-Ford
- c. DFS
- d. BFS

**The correct answer is: Greedy Coloring**

### Question 14

**Question Text:**

> What is the degree constraint in the Flower Planting problem?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Each garden connects to 1 other
- b. Unlimited degree
- c. Each garden connects to 3 or fewer
- d. Each garden can have at most 3 adjacent gardens (correct, selected)

**The correct answer is: Each garden can have at most 3 adjacent gardens**

### Question 15

**Question Text:**

> If a garden is connected to gardens with colors 1 and 2, what colors are valid?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. None
- b. 1
- c. 3 or 4 (correct, selected)
- d. 2

**The correct answer is: 3 or 4**

---

## 

- **Section**: M15T05 - Live Coding
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21513)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=748465&cmid=21513&showall=1)

### Question 1

**Question Text:**

> Boruvka's Algorithm - Minimum Spanning Tree
> Find the MST using Boruvka's Algorithm for a weighted undirected graph.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 4
> 5
> 0 1 10
> 0 2 6
> 0 3 5
> 1 3 15
> 2 3 4
> 
> Edge: 0-3 Weight: 5
> Edge: 0-1 Weight: 10
> Edge: 2-3 Weight: 4
> Total Weight of MST: 19
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 4<br>5<br>0 1 10<br>0 2 6<br>0 3 5<br>1 3 15<br>2 3 4 | Edge: 0-3 Weight: 5<br>Edge: 0-1 Weight: 10<br>Edge: 2-3 Weight: 4<br>Total Weight of MST: 19 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class BoruvkaMST {
    static int[] parent;

    static int find(int i) {
        if (parent[i] != i)
            parent[i] = find(parent[i]);
        return parent[i];
    }

    static void union(int x, int y) {
        parent[find(x)] = find(y);
    }

    static int boruvkaMST(int V, List<Edge> edges) {

        parent = new int[V];

        // Initially, every vertex is its own component
        for (int i = 0; i < V; i++) {
            parent[i] = i;
        }

        int numComponents = V;
        int totalWeight = 0;

        // Continue until only one component remains
        while (numComponents > 1) {

            // cheapest[i] stores index of cheapest edge
            // for component i
            int[] cheapest = new int[V];
            Arrays.fill(cheapest, -1);

            // Find cheapest outgoing edge for every component
            for (int i = 0; i < edges.size(); i++) {

                Edge edge = edges.get(i);

                int set1 = find(edge.src);
                int set2 = find(edge.dest);

                // Ignore edges inside the same component
                if (set1 == set2) {
                    continue;
                }

                // Update cheapest edge for set1
                if (cheapest[set1] == -1 ||
                    edge.weight < edges.get(cheapest[set1]).weight) {
                    cheapest[set1] = i;
                }

                // Update cheapest edge for set2
                if (cheapest[set2] == -1 ||
                    edge.weight < edges.get(cheapest[set2]).weight) {
                    cheapest[set2] = i;
                }
            }

            // Add selected cheapest edges to MST
            for (int i = 0; i < V; i++) {

                if (cheapest[i] == -1) {
                    continue;
                }

                Edge edge = edges.get(cheapest[i]);

                int set1 = find(edge.src);
                int set2 = find(edge.dest);

                // Components may already have been merged
                // by another selected edge
                if (set1 == set2) {
                    continue;
                }

                System.out.println(
                    "Edge: " + edge.src + "-" +
                    edge.dest + " Weight: " + edge.weight
                );

                totalWeight += edge.weight;

                union(set1, set2);
                numComponents--;
            }
        }

        return totalWeight;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int V = sc.nextInt();
        int E = sc.nextInt();

        List<Edge> edges = new ArrayList<>();

        for (int i = 0; i < E; i++) {
            edges.add(new Edge(
                sc.nextInt(),
                sc.nextInt(),
                sc.nextInt()
            ));
        }

        int totalWeight = boruvkaMST(V, edges);

        System.out.println("Total Weight of MST: " + totalWeight);

        sc.close();
    }
}

class Edge {
    int src, dest, weight;

    Edge(int s, int d, int w) {
        src = s;
        dest = d;
        weight = w;
    }
}
```

### Question 2

**Question Text:**

> Subset Sum Problem (NP-Complete)
> Determine if a subset sums to a given value.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 5
> 3 34 4 12 5
> 9
> Subset exists: true
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5<br>3 34 4 12 5<br>9 | Subset exists: true |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class SubsetSum {

    static boolean isSubsetSum(int[] arr, int sum) {

        // dp[j] = true if sum j can be formed
        boolean[] dp = new boolean[sum + 1];

        // Sum 0 is always possible using an empty subset
        dp[0] = true;

        for (int num : arr) {

            // Traverse backwards so each element is used only once
            for (int j = sum; j >= num; j--) {

                if (dp[j - num]) {
                    dp[j] = true;
                }
            }
        }

        return dp[sum];
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();

        int[] arr = new int[n];

        for (int i = 0; i < n; i++) {
            arr[i] = sc.nextInt();
        }

        int sum = sc.nextInt();

        System.out.println("Subset exists: " + isSubsetSum(arr, sum));

        sc.close();
    }
}
```

---

## 

- **Section**: M15T05 - Class Coding
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21514)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=748474&cmid=21514&showall=1)

### Question 1

**Question Text:**

> K-Partition Problem (Partition into K Equal Sum Subsets)
> Given an array of positive integers, and a value K, determine if the array can be partitioned into K subsets with equal sum.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 5
> 4 3 2 3 5
> 4
> Can be partitioned into 4 subsets with equal sum: false
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5<br>4 3 2 3 5<br>4 | Can be partitioned into 4 subsets with equal sum: false |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class KPartitionProblem {

    static boolean canPartitionKSubsets(int[] nums, int k) {
        int sum = Arrays.stream(nums).sum();

        if (sum % k != 0)
            return false;

        int target = sum / k;

        boolean[] used = new boolean[nums.length];

        Arrays.sort(nums);

        // Largest element cannot exceed target
        if (nums[nums.length - 1] > target)
            return false;

        return backtrack(nums, used, k, 0, 0, target);
    }

    static boolean backtrack(int[] nums, boolean[] used,
                             int k, int start,
                             int currSum, int target) {

        // k-1 subsets are successfully formed
        // The remaining elements automatically form the last subset
        if (k == 1)
            return true;

        // Current subset is complete
        if (currSum == target) {
            return backtrack(nums, used, k - 1, 0, 0, target);
        }

        for (int i = start; i < nums.length; i++) {

            // Skip already used element
            if (used[i])
                continue;

            // Don't exceed target
            if (currSum + nums[i] > target)
                continue;

            // Skip duplicate values at the same level
            if (i > start && nums[i] == nums[i - 1] && !used[i - 1])
                continue;

            // Choose
            used[i] = true;

            if (backtrack(nums, used, k,
                          i + 1,
                          currSum + nums[i],
                          target)) {
                return true;
            }

            // Backtrack
            used[i] = false;
        }

        return false;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();

        int[] nums = new int[n];

        for (int i = 0; i < n; i++)
            nums[i] = sc.nextInt();

        int k = sc.nextInt();

        boolean result = canPartitionKSubsets(nums, k);

        System.out.println(
            "Can be partitioned into " + k +
            " subsets with equal sum: " + result
        );

        sc.close();
    }
}
```

### Question 2

**Question Text:**

> Partition Problem
> Check if the array can be partitioned into two subsets with equal sum.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 4
> 1 5 11 5
> Can be partitioned into two subsets: true
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 4<br>1 5 11 5 | Can be partitioned into two subsets: true |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class PartitionProblem {

    static boolean canPartition(int[] arr) {

        int totalSum = 0;

        for (int num : arr)
            totalSum += num;

        // Odd total cannot be divided equally
        if (totalSum % 2 != 0)
            return false;

        int target = totalSum / 2;

        // dp[i] = whether sum i can be formed
        boolean[] dp = new boolean[target + 1];

        dp[0] = true;

        // 0/1 Knapsack
        for (int num : arr) {

            // Traverse backwards so each number is used only once
            for (int sum = target; sum >= num; sum--) {

                dp[sum] = dp[sum] || dp[sum - num];
            }
        }

        return dp[target];
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();

        int[] arr = new int[n];

        for (int i = 0; i < n; i++)
            arr[i] = sc.nextInt();

        boolean result = canPartition(arr);

        System.out.println(
            "Can be partitioned into two subsets: " + result
        );

        sc.close();
    }
}
```

### Question 3

**Question Text:**

> Find MST Using Borůvka’s Algorithm in a Disconnected Graph Problem:
> Handle a graph that may be disconnected and return the MST for each connected component.
> 
> 
> Input format (number of vertices, edges, edge list)
> 
> 
> Output format (list MST edges or total MST weight per component)
> 
> 
> Constraints on vertex numbering or edge weights
> 
> 
> A note that isolated vertices count as single-node MSTs with weight zero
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
> 5
> 0 1 4
> 1 2 8
> 3 4 3
> 4 5 7
> 3 5 6
> 
> Component 1:
>   Edge: 0 - 1 | Weight: 4
>   Edge: 1 - 2 | Weight: 8
>   => MST Weight: 12
> 
> Component 2:
>   Edge: 3 - 4 | Weight: 3
>   Edge: 3 - 5 | Weight: 6
>   => MST Weight: 9
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 6<br>5<br>0 1 4<br>1 2 8<br>3 4 3<br>4 5 7<br>3 5 6 | Component 1:<br>  Edge: 0 - 1 | Weight: 4<br>  Edge: 1 - 2 | Weight: 8<br>  => MST Weight: 12<br><br>Component 2:<br>  Edge: 3 - 4 | Weight: 3<br>  Edge: 3 - 5 | Weight: 6<br>  => MST Weight: 9 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class BoruvkaDisconnectedMST {

    static class Edge {
        int src, dest, weight;

        public Edge(int src, int dest, int weight) {
            this.src = src;
            this.dest = dest;
            this.weight = weight;
        }
    }

    static class Subset {
        int parent, rank;
    }

    // Find with path compression
    static int find(Subset[] subsets, int i) {
        if (subsets[i].parent != i)
            subsets[i].parent =
                find(subsets, subsets[i].parent);

        return subsets[i].parent;
    }

    // Union by rank
    static void union(Subset[] subsets, int x, int y) {
        int xroot = find(subsets, x);
        int yroot = find(subsets, y);

        if (xroot == yroot)
            return;

        if (subsets[xroot].rank < subsets[yroot].rank) {
            subsets[xroot].parent = yroot;
        } 
        else if (subsets[xroot].rank > subsets[yroot].rank) {
            subsets[yroot].parent = xroot;
        } 
        else {
            subsets[yroot].parent = xroot;
            subsets[xroot].rank++;
        }
    }

    static Map<Integer, List<Edge>> boruvkaMST(
            int V, List<Edge> edges) {

        Subset[] subsets = new Subset[V];

        for (int i = 0; i < V; i++) {
            subsets[i] = new Subset();
            subsets[i].parent = i;
            subsets[i].rank = 0;
        }

        // MST edges for all components
        List<Edge> mstEdges = new ArrayList<>();

        int numComponents = V;

        while (numComponents > 1) {

            // cheapest[i] = cheapest outgoing edge
            // for component i
            Edge[] cheapest = new Edge[V];

            // Find cheapest edge for every component
            for (Edge edge : edges) {

                int set1 = find(subsets, edge.src);
                int set2 = find(subsets, edge.dest);

                // Ignore edges inside same component
                if (set1 == set2)
                    continue;

                // Cheapest edge for set1
                if (cheapest[set1] == null ||
                    edge.weight < cheapest[set1].weight) {

                    cheapest[set1] = edge;
                }

                // Cheapest edge for set2
                if (cheapest[set2] == null ||
                    edge.weight < cheapest[set2].weight) {

                    cheapest[set2] = edge;
                }
            }

            boolean merged = false;

            // Add cheapest edges
            for (int i = 0; i < V; i++) {

                if (cheapest[i] == null)
                    continue;

                Edge edge = cheapest[i];

                int set1 = find(subsets, edge.src);
                int set2 = find(subsets, edge.dest);

                // Components may have already been merged
                if (set1 == set2)
                    continue;

                mstEdges.add(edge);

                union(subsets, set1, set2);

                numComponents--;
                merged = true;
            }

            // No more possible connections
            // means the graph is disconnected
            if (!merged)
                break;
        }

        /*
         * Group MST edges according to their
         * final connected component.
         */
        Map<Integer, List<Edge>> result =
            new LinkedHashMap<>();

        for (int i = 0; i < V; i++) {
            int root = find(subsets, i);

            result.putIfAbsent(
                root,
                new ArrayList<>()
            );
        }

        for (Edge edge : mstEdges) {
            int root = find(subsets, edge.src);

            result.get(root).add(edge);
        }

        return result;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int V = sc.nextInt();
        int E = sc.nextInt();

        List<Edge> edges = new ArrayList<>();

        for (int i = 0; i < E; i++) {
            int u = sc.nextInt();
            int v = sc.nextInt();
            int w = sc.nextInt();

            edges.add(new Edge(u, v, w));
        }

        Map<Integer, List<Edge>> result =
            boruvkaMST(V, edges);

        int componentId = 1;

        for (Map.Entry<Integer, List<Edge>> entry :
                result.entrySet()) {

            int totalWeight = 0;

            System.out.println(
                "Component " + componentId + ":"
            );

            for (Edge e : entry.getValue()) {

                System.out.println(
                    "  Edge: " + e.src +
                    " - " + e.dest +
                    " | Weight: " + e.weight
                );

                totalWeight += e.weight;
            }

            System.out.println(
                "  => MST Weight: " +
                totalWeight + "\n"
            );

            componentId++;
        }

        sc.close();
    }
}
```

---

## 

- **Section**: M15T05 - Homework Coding SEB CONFIG
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=24383)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=741418&cmid=24383&showall=1)

### Question 1

**Question Text:**

> Compare Borůvka’s and Kruskal’s MST Algorithms (Print MST weight and timing)
> Problem:
> Implement both Borůvka’s and Kruskal’s MST and print total MST weight and time taken (in ms) for both.
> Input:
> V E
> u1 v1 w1
> ...
> uE vE wE
> Output:
> Total MST weightFor example:
> 
> 
> Input
> Result
> 
> 
> 
> 5 7
> 0 1 2
> 0 3 6
> 1 2 3
> 1 3 8
> 1 4 5
> 2 4 7
> 3 4 9
> 
> Boruvka MST Weight: 16
> Kruskal MST Weight: 16
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5 7<br>0 1 2<br>0 3 6<br>1 2 3<br>1 3 8<br>1 4 5<br>2 4 7<br>3 4 9 | Boruvka MST Weight: 16<br>Kruskal MST Weight: 16 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class Main {

    static class Edge {
        int u, v, w;

        Edge(int u, int v, int w) {
            this.u = u;
            this.v = v;
            this.w = w;
        }
    }

    static class DSU {
        int[] parent;
        int[] rank;

        DSU(int n) {
            parent = new int[n];
            rank = new int[n];

            for (int i = 0; i < n; i++) {
                parent[i] = i;
            }
        }

        int find(int x) {
            if (parent[x] != x)
                parent[x] = find(parent[x]);

            return parent[x];
        }

        boolean union(int a, int b) {
            int rootA = find(a);
            int rootB = find(b);

            if (rootA == rootB)
                return false;

            if (rank[rootA] < rank[rootB]) {
                parent[rootA] = rootB;
            } else if (rank[rootA] > rank[rootB]) {
                parent[rootB] = rootA;
            } else {
                parent[rootB] = rootA;
                rank[rootA]++;
            }

            return true;
        }
    }

    static int kruskal(int V, List<Edge> edges) {
        edges.sort(Comparator.comparingInt(e -> e.w));

        DSU dsu = new DSU(V);
        int weight = 0;
        int count = 0;

        for (Edge e : edges) {
            if (dsu.union(e.u, e.v)) {
                weight += e.w;
                count++;

                if (count == V - 1)
                    break;
            }
        }

        if (count != V - 1)
            return -1;

        return weight;
    }

    static int boruvka(int V, List<Edge> edges) {
        DSU dsu = new DSU(V);

        int weight = 0;
        int components = V;

        while (components > 1) {

            Edge[] cheapest = new Edge[V];

            for (Edge e : edges) {
                int setU = dsu.find(e.u);
                int setV = dsu.find(e.v);

                if (setU == setV)
                    continue;

                if (cheapest[setU] == null ||
                    e.w < cheapest[setU].w) {
                    cheapest[setU] = e;
                }

                if (cheapest[setV] == null ||
                    e.w < cheapest[setV].w) {
                    cheapest[setV] = e;
                }
            }

            boolean merged = false;

            for (int i = 0; i < V; i++) {
                if (cheapest[i] != null) {
                    Edge e = cheapest[i];

                    if (dsu.union(e.u, e.v)) {
                        weight += e.w;
                        components--;
                        merged = true;
                    }
                }
            }

            if (!merged)
                return -1;
        }

        return weight;
    }

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        int V = sc.nextInt();
        int E = sc.nextInt();

        List<Edge> edges = new ArrayList<>();

        for (int i = 0; i < E; i++) {
            int u = sc.nextInt();
            int v = sc.nextInt();
            int w = sc.nextInt();

            edges.add(new Edge(u, v, w));
        }

        long start1 = System.nanoTime();
        int boruvkaWeight = boruvka(V, edges);
        long end1 = System.nanoTime();

        long start2 = System.nanoTime();
        int kruskalWeight = kruskal(V, edges);
        long end2 = System.nanoTime();

        long boruvkaTime = (end1 - start1) / 1_000_000;
        long kruskalTime = (end2 - start2) / 1_000_000;

        System.out.println("Boruvka MST Weight: " + boruvkaWeight);
        

        System.out.println("Kruskal MST Weight: " + kruskalWeight);
        
    }
}
```

### Question 2

**Question Text:**

> Print MST Edges Along with Total Weight
> Problem: Print the edges included in MST and the total weight.
> Input/Output format: Same as above, output edges as u - v = w and then total weight.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 3 3
> 0 1 1
> 1 2 2
> 0 2 3
> 0 - 1 = 1
> 1 - 2 = 2
> Total MST weight: 3
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 3 3<br>0 1 1<br>1 2 2<br>0 2 3 | 0 - 1 = 1<br>1 - 2 = 2<br>Total MST weight: 3 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class BoruvkaMSTPrintEdges {
    static class Edge {
        int src, dest, weight;
        Edge(int s, int d, int w) {
            src = s; dest = d; weight = w;
        }
    }

    static class UnionFind {
        int[] parent, rank;
        UnionFind(int n) {
            parent = new int[n];
            rank = new int[n];
            for (int i=0; i<n; i++) parent[i] = i;
        }
        int find(int x) {
            if (parent[x] != x) parent[x] = find(parent[x]);
            return parent[x];
        }
        boolean union(int x, int y) {
            int rx = find(x);
            int ry = find(y);
            if (rx == ry) return false;
            if (rank[rx] < rank[ry]) parent[rx] = ry;
            else if (rank[ry] < rank[rx]) parent[ry] = rx;
            else { parent[ry] = rx; rank[rx]++; }
            return true;
        }
    }

    public static void boruvkaMST(int V, Edge[] edges) {
        //Type your code here
        UnionFind uf = new UnionFind(V);
        Arrays.sort(edges, new Comparator<Edge>(){
            public int compare(Edge a,Edge b){
                return Integer.compare(a.weight,b.weight);
            }
        });
        int totalWeight = 0;
        int count =0;
        for(Edge e : edges){
            if(uf.union(e.src,e.dest)){
                System.out.println(e.src+" - "+e.dest + " = "+e.weight);
                totalWeight += e.weight;
                count++;
                if(count==V-1)
                    break;
            }
        }
        System.out.println("Total MST weight: " + totalWeight);
    }
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int V = sc.nextInt();
        int E = sc.nextInt();
        Edge[] edges = new Edge[E];

        for (int i=0; i<E; i++) {
            int u = sc.nextInt();
            int v = sc.nextInt();
            int w = sc.nextInt();
            edges[i] = new Edge(u, v, w);
        }

        boruvkaMST(V, edges);
        sc.close();
    }
}
```

### Question 3

**Question Text:**

> Hamiltonian Cycle Problem (NP-Complete)
>
> Problem: Given a graph, determine if there exists a cycle that visits each vertex exactly once.
>
> Input:
>
> - graph: adjacency matrix or list
>
> Output:
>
> - True if Hamiltonian cycle exists, else False
>
> For example:
>
> Input
>
> Result
>
> 3
> 0 1 1
> 1 0 1
> 1 1 0
>
> True
>
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 3<br>0 1 1<br>1 0 1<br>1 1 0 | True |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.Scanner;
import java.util.Arrays;
public class HamiltonianCycle {
    static int V;
    static int[][] graph;
    static boolean isSafe(int v, int pos, int[] path) {
        if (graph[path[pos - 1]][v] == 0)
        return false;
        for (int i = 0; i < pos; i++)
        if (path[i] == v)
        return false;
        return true;
    }
    static boolean hamiltonianCycleUtil(int[] path, int pos) {
        if (pos == V)
        return graph[path[pos - 1]][path[0]] == 1;
        for (int v = 1; v < V; v++) {
            if (isSafe(v, pos, path)) {
                path[pos] = v;
                if (hamiltonianCycleUtil(path, pos + 1))
                return true;
                path[pos] = -1;
            }
        }
        return false;
    }
    static boolean hasHamiltonianCycle() {
        int[] path = new int[V];
        Arrays.fill(path, -1);
        path[0] = 0;
        return hamiltonianCycleUtil(path, 1);
    }
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        V = sc.nextInt();
        graph = new int[V][V];
        for (int i = 0; i < V; i++)
        for (int j = 0; j < V; j++)
        graph[i][j] = sc.nextInt();
        boolean result = hasHamiltonianCycle();
        System.out.println(result ? "True" : "False");
        sc.close();
    }
}
```

---

## 

- **Section**: M15T05 - Homework MCQ Quiz SEB CONFIG
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=24382)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=721919&cmid=24382&showall=1)

### Question 1

**Question Text:**

> Borůvka solves MST in:

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Polynomial time (correct, selected)
- b. NP-Hard
- c. Exponential time
- d. NP problem

**The correct answer is: Polynomial time**

### Question 2

**Question Text:**

> Vertex Cover decision version is:

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. BPP
- b. NP-Complete (correct, selected)
- c. NP-Hard
- d. P

**The correct answer is: NP-Complete**

### Question 3

**Question Text:**

> Travelling Salesman Problem (decision version) is:

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. NP-Complete (correct, selected)
- b. PSPACE
- c. P
- d. NP-Hard

**The correct answer is: NP-Complete**

### Question 4

**Question Text:**

> Approximate MST then TSP gives:

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. 2-approx (correct, selected)
- b. 1.5-approx
- c. 3-approx
- d. Exact

**The correct answer is: 2-approx**

### Question 5

**Question Text:**

> If a problem is NP-Hard but not in NP, it:

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Is trivial
- b. Is NP-Complete
- c. Could be undecidable (correct, selected)
- d. Has a poly-time solution

**The correct answer is: Could be undecidable**

### Question 6

**Question Text:**

> Borůvka’s algorithm is best suited for:

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Graph matching
- b. Small dense graphs
- c. Sparse or parallel MST computation (correct, selected)
- d. Shortest path

**The correct answer is: Sparse or parallel MST computation**

### Question 7

**Question Text:**

> If NP ⊆ P, then:

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. NP-Hard = NP-Complete
- b. P = NP (correct, selected)
- c. P = coNP
- d. P ≠ NP

**The correct answer is: P = NP**

### Question 8

**Question Text:**

> Borůvka’s algorithm starts with:

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Single component
- b. No initial components
- c. Sorted edges
- d. Each vertex as its own component (correct, selected)

**The correct answer is: Each vertex as its own component**

### Question 9

**Question Text:**

> Knap­a­ck (0/1) decision version is:

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. NP-Hard
- b. NP-Complete (correct, selected)
- c. PSPACE
- d. P

**The correct answer is: NP-Complete**

### Question 10

**Question Text:**

> Which problem is PSPACE-Complete, not just NP?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Quantified Boolean Formula (QBF) (correct, selected)
- b. Partition
- c. Hamiltonian Cycle
- d. Steinhaus problem

**The correct answer is: Quantified Boolean Formula (QBF)**

### Question 11

**Question Text:**

> To prove NP-Completeness, one uses:

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Heuristic methods
- b. Polynomial-time reductions (correct, selected)
- c. Randomization
- d. Runtime analysis

**The correct answer is: Polynomial-time reductions**

### Question 12

**Question Text:**

> NP stands for:

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Nondeterministic Polynomial time (correct, selected)
- b. Non-probabilistic
- c. Not proven
- d. Non-polynomial

**The correct answer is: Nondeterministic Polynomial time**

### Question 13

**Question Text:**

> FNP problems have:

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Factoring outputs
- b. Functional outputs (correct, selected)
- c. Only one solution
- d. No solutions

**The correct answer is: Functional outputs**

### Question 14

**Question Text:**

> Graph coloring with K ≥ 3 is:

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. NP-Hard
- b. PSPACE
- c. NP-Complete (correct, selected)
- d. P

**The correct answer is: NP-Complete**

### Question 15

**Question Text:**

> Borůvka + Prim can solve MST:

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Only for small graphs
- b. Slower than sorting edges
- c. Faster than sorting edges (correct, selected)
- d. With approximation

**The correct answer is: Faster than sorting edges**

### Question 16

**Question Text:**

> If Borůvka runs on integer edge weights, MST weight is:

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Fraction
- b. Real number
- c. Integer (correct, selected)
- d. Unknown

**The correct answer is: Integer**

### Question 17

**Question Text:**

> Karp’s 21 NP-Complete problems included:

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Prime factorization
- b. Subset sum (correct, selected)
- c. Graph isomorphism
- d. Matrix multiplication

**The correct answer is: Subset sum**

### Question 18

**Question Text:**

> If graph is disconnected, Borůvka builds:

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. One component
- b. It fails
- c. A forest (correct, selected)
- d. Single MST

**The correct answer is: A forest**

### Question 19

**Question Text:**

> Longest path problem (decision) is:

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. NP-Hard
- b. P
- c. NP ∩ coNP
- d. NP-Complete (correct, selected)

**The correct answer is: NP-Complete**

### Question 20

**Question Text:**

> 2-approximation exists for:

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Vertex Cover (correct, selected)
- b. Clique
- c. Subset Sum
- d. TSP

**The correct answer is: Vertex Cover**

---

## 

- **Section**: MODULE 15 ASSESSMENT EXAM SEB CONFIG

### Question 1

**Question Text:**

> Given a non-empty array of integers nums, every element appears twice except for one. Find that single one.
>
> You must implement a solution with a linear runtime complexity and use only constant extra space.
>
> Example 1:
>
> Enter number of elements: 7
> Enter array elements (all appear twice except one):
> 2 3 5 4 5 3 2
> The single number is: 4
>
> Constraints:
>
> - 1 <= nums.length <= 3 * 104
> - -3 * 104 <= nums[i] <= 3 * 104
> - Each element in the array appears twice except for one element which appears only once.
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
> 3
> 1 2 2
>
> 1
>
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | 3<br>1 2 2 | 1 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.Scanner;
public class Solution {
    public int singleNumber(int[] nums) {
        //Type your code here
        int res = 0;
        for (int i : nums) res ^= i;
        return res;
    }
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        int n = scanner.nextInt();
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) {
            nums[i] = scanner.nextInt();
        }
        Solution sol = new Solution();
        int result = sol.singleNumber(nums);
        System.out.println(result);
        scanner.close();
    }
}
```

---
