# Java M14 - Coding Solutions

Generated on: 11/13/2026, 10:23:02 AM
Total Quizzes Scraped: 15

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

---

## 

- **Section**: M14T01 - Live coding
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21999)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=683156&cmid=21999&showall=1)

### Question 1

**Question Text:**

> A solar company installs solar panels around a circular grid of n buildings. Each building either generates or consumes net energy, represented by integers (+ve for generated, -ve for consumed).
> The company wants to find a contiguous sequence of buildings (possibly wrapping around from the end to the beginning) that maximizes the total net energy.
> Write a program to compute the maximum net energy that can be collected from any contiguous block of buildings on the circular grid.
> Input Format:First line: Integer n (number of buildings)
> Second line: n space-separated integers: net energy for each building
> Output Format:A single integer: Maximum net energy collectable from a contiguous block (wrapping allowed)
> Constraints:1 <= n <= 10^6
>  For example:
> 
> 
> Input
> Result
> 
> 
> 
> 7
> 8 -1 3 4 -5 6 -2
> 18
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 7<br>8 -1 3 4 -5 6 -2 | 18 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class SolarEnergyMaximizer {

    public static int maxCircularEnergy(int[] energy)     {
        //Type your code
        int totalSum = 0;
        int maxEnding = energy[0], maxSoFar = energy[0];
        int minEnding = energy[0], minSoFar = energy[0];

        totalSum = energy[0];

        for (int i = 1; i < energy.length; i++) {
            totalSum += energy[i];

            maxEnding = Math.max(energy[i], maxEnding + energy[i]);
            maxSoFar = Math.max(maxSoFar, maxEnding);

            minEnding = Math.min(energy[i], minEnding + energy[i]);
            minSoFar = Math.min(minSoFar, minEnding);
        }

        if (maxSoFar < 0) {
            return maxSoFar;
        }

        return Math.max(maxSoFar, totalSum - minSoFar);
    }

    
    

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] energy = new int[n];
        for (int i = 0; i < n; i++) {
            energy[i] = sc.nextInt();
        }
        System.out.println(maxCircularEnergy(energy));
    }
}
```

### Question 2

**Question Text:**

> Problem DescriptionA frog wants to jump to the last stone in a line of n stones numbered 0 to n-1.Each stone has a height. The frog starts at stone 0 and can:
> Jump to stone i+1 or i+2 from stone i.
> The cost to jump from stone i to j is abs(height[i] - height[j]).
> Find the minimum energy required to reach the last stone.
> Input FormatFirst line: integer n (number of stones)
> Second line: n space-separated integers representing the heights of the stones.
> Output FormatSingle integer representing the minimum energy used by the frog to reach the last stone.
> Constraints2 <= n <= 100
> 0 <= height[i] <= 1000For example:
> 
> 
> Input
> Result
> 
> 
> 
> 4
> 10 30 40 20
> 30
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 4<br>10 30 40 20 | 30 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class FrogEnergy {
    static int minEnergy(int[] height) {
        //Type your code
        int n = height.length;
        int[] dp = new int[n];

        dp[0] = 0;
        dp[1] = Math.abs(height[1] - height[0]);

        for (int i = 2; i < n; i++) {
            int oneJump = dp[i - 1] + Math.abs(height[i] - height[i - 1]);
            int twoJump = dp[i - 2] + Math.abs(height[i] - height[i - 2]);
            dp[i] = Math.min(oneJump, twoJump);
        }

        return dp[n - 1];
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] height = new int[n];
        for (int i = 0; i < n; i++) {
            height[i] = sc.nextInt();
        }
        System.out.println(minEnergy(height));
    }
}
```

---

## 

- **Section**: M14T01 - Class coding
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=22000)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=683155&cmid=22000&showall=1)

### Question 1

**Question Text:**

> Problem DescriptionA delivery robot named RoboCourier needs to deliver parcels from block 0 to block n. RoboCourier can:
> Move 1, 2, or 3 blocks forward at a time.
> However, some blocks are closed for maintenance, so RoboCourier cannot step on those blocks.
> Given a list of blocked blocks, determine how many distinct paths RoboCourier can take to reach block n.
> Input FormatFirst line: an integer n (target block)
> Second line: an integer b (number of blocked blocks)
> Third line: b space-separated integers representing blocked block indices.
> Output FormatAn integer representing the number of distinct paths to reach block n without stepping on any blocked block.
> Constraints0 <= n <= 30
> 0 <= b <= n
> Blocked positions are between 0 and n inclusive.
> Block 0 is always open.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 5
> 1
> 3
> 5
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5<br>1<br>3 | 5 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class RoboCourierPaths {
    static int countPaths(int n, Set<Integer> blocked) {
        //Type your code
        int[] dp = new int[n + 1];
        dp[0] = 1;

        for (int i = 1; i <= n; i++) {
            if (blocked.contains(i)) {
                dp[i] = 0;
            } else {
                if (i >= 1) dp[i] += dp[i - 1];
                if (i >= 2) dp[i] += dp[i - 2];
                if (i >= 3) dp[i] += dp[i - 3];
            }
        }

        return dp[n];
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int b = sc.nextInt();
        Set<Integer> blocked = new HashSet<>();
        for (int i = 0; i < b; i++) {
            blocked.add(sc.nextInt());
        }
        System.out.println(countPaths(n, blocked));
    }
}
```

### Question 2

**Question Text:**

> Trader Joe runs a small trading bot that records the net daily profit/loss for n consecutive days. A positive number represents a profit, and a negative number represents a loss.
> Joe wants to calculate the maximum net profit he could’ve made if he picked a contiguous range of days to run his trading strategy. However, if all days are loss-making, he should avoid trading and the max profit will be 0.
> Write a program to determine the maximum net profit from any contiguous segment of days (use Kadane’s algorithm).
> Input Format:First line: Integer n (number of days)
> Second line: n space-separated integers denoting profit/loss per day
> Output Format:A single integer: maximum net profit (0 if no profit possible)
> Constraints:1 <= n <= 10^6
> -10^4 <= profit[i] <= 10^4
>  For example:
> 
> 
> Input
> Result
> 
> 
> 
> 8
> -3 4 -1 2 1 -5 4 3
> 8
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 8<br>-3 4 -1 2 1 -5 4 3 | 8 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class TraderJoeProfit {
    public static int maxProfit(int[] profits) {
        //Type your code
        int maxEndingHere = 0;
        int maxSoFar = 0;

        for (int profit : profits) {
            maxEndingHere = Math.max(0, maxEndingHere + profit);
            maxSoFar = Math.max(maxSoFar, maxEndingHere);
        }

        return maxSoFar;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] profits = new int[n];
        for (int i = 0; i < n; i++) {
            profits[i] = sc.nextInt();
        }
        System.out.println(maxProfit(profits));
    }
}
```

---

## 

- **Section**: M14T02 - Live Coding
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21687)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=683157&cmid=21687&showall=1)

### Question 1

**Question Text:**

> A Frog Jump 1 or 2 steps at a time.
> Problem Statement:
> A frog is at the bottom of the stairs with n steps. It can jump either 1 or 2 steps at a time. Write a program to find the number of distinct ways the frog can reach the top (n-th step).
>  
> Input Format:
> 
> A single integer n (1 ≤ n ≤ 45) – number of steps.
> 
>  Output Format:
> 
> A single integer – number of distinct ways to reach step n.
> For example:
> 
> 
> Input
> Result
> 
> 
> 
> 2
> 2
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 2 | 2 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.Scanner;

public class FrogJump {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        
       
        int n = scanner.nextInt();
        scanner.close();

        System.out.println(countWays(n));
    }

   
    public static int countWays(int n) {
       //Type your code here
       if (n == 1) return 1;
        if (n == 2) return 2;

        int a = 1, b = 2;

        for (int i = 3; i <= n; i++) {
            int c = a + b;
            a = b;
            b = c;
        }

        return b;
    }
}
```

### Question 2

**Question Text:**

> Basic House Robber Problem
>  
>  Problem Statement
> You are given an array of non-negative integers where each element represents the amount of money stored in a house.Constraint: You cannot rob two adjacent houses.Find the maximum amount of money you can rob without alerting the police.
> Input Format
> n                   -> number of houses
> a1 a2 a3 ... an     -> amount of money in each house
> Output Format
> Maximum money that can be robbedFor example:
> 
> 
> Input
> Result
> 
> 
> 
> 5
> 2 7 9 3 1
> 12
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5<br>2 7 9 3 1 | 12 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class HouseRobber {

    public static int rob(int[] nums) {
        //Type your code here
        int n = nums.length;

        if (n == 0) return 0;
        if (n == 1) return nums[0];

        int[] dp = new int[n];
        dp[0] = nums[0];
        dp[1] = Math.max(nums[0], nums[1]);

        for (int i = 2; i < n; i++) {
            dp[i] = Math.max(dp[i - 1], dp[i - 2] + nums[i]);
        }

        return dp[n - 1];
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        // Input
        int n = sc.nextInt();
        int[] houses = new int[n];
        for (int i = 0; i < n; i++) {
            houses[i] = sc.nextInt();
        }

        // Output
        System.out.println(rob(houses));
    }
}
```

---

## 

- **Section**: M14T02 - Class Coding
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21688)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=683185&cmid=21688&showall=1)

### Question 1

**Question Text:**

> Frog Jump with 1, 2, or 3 Steps
> Problem Statement:
> A frog is at the bottom of a staircase with n steps. It can jump 1, 2, or 3 steps at a time.
> Write a program to find the number of distinct ways the frog can reach the top (n-th step).
>  Input Format:
> A single integer n (1 ≤ n ≤ 45)
>  Output Format:
> A single integer — number of distinct ways to reach step n.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 3
> 4
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 3 | 4 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.Scanner;

public class FrogJump123 {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        int n = scanner.nextInt(); // number of steps
        scanner.close();
        
        System.out.println(countWays(n));
    }

    public static int countWays(int n) {
        //Type your code here
        if (n == 0) return 1;
        if (n == 1) return 1;
        if (n == 2) return 2;
        
        int[] dp = new int[n + 1];
        dp[0] = 1;
        dp[1] = 1;
        dp[2] = 2;
        
        for (int i = 3; i <= n; i++) {
            dp[i] = dp[i - 1] + dp[i - 2] + dp[i - 3];
        }
        
        return dp[n];
    }
}
```

### Question 2

**Question Text:**

> House Robber (Space Optimized)
>  
>  Problem Statement
> You’re a robber planning to rob houses along a street. Each house has some money, and adjacent houses cannot be robbed on the same night.Find the maximum money you can rob.
>  
>  Input Format
> n                   -> number of houses
> a1 a2 a3 ... an     -> amount of money in each house
>  Output Format
> Maximum money that can be robbedFor example:
> 
> 
> Input
> Result
> 
> 
> 
> 5
> 1 2 3 1 5
> 9
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5<br>1 2 3 1 5 | 9 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class HouseRobberOptimized {

    public static int rob(int[] nums) {
        //Type your code here
        int n = nums.length;
        
        if (n == 0)
            return 0;
        if (n == 1)
            return nums[0];
        
        int prev2 = nums[0];
        int prev1 = Math.max(nums[0], nums[1]);
        
        for (int i = 2; i < n; i++) {
            int curr = Math.max(prev1, prev2 + nums[i]);
            prev2 = prev1;
            prev1 = curr;
        }
        
        return prev1;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        // Input
        int n = sc.nextInt();
        int[] houses = new int[n];
        for (int i = 0; i < n; i++) {
            houses[i] = sc.nextInt();
        }

        // Output
        System.out.println(rob(houses));
    }
}
```

### Question 3

**Question Text:**

> House Robber II – Circular Array
> Problem Statement
> You are a robber planning to rob houses arranged in a circle.Each house contains a certain amount of money.You cannot rob adjacent houses, and the first and last houses are also adjacent due to the circular arrangement.
> Find the maximum amount of money you can rob without alerting the police.
>  Input Format
> n                   -> number of houses
> a1 a2 a3 ... an     -> amount of money in each house
>  Output Format
> Maximum money that can be robbedFor example:
> 
> 
> Input
> Result
> 
> 
> 
> 4
> 2 7 9 3
> 
> 11
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 4<br>2 7 9 3 | 11 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class Main {

    static int rob(int[] a, int start, int end) {
        int prev2 = 0;
        int prev1 = 0;

        for (int i = start; i <= end; i++) {
            int take = a[i] + prev2;
            int skip = prev1;

            int curr = Math.max(take, skip);

            prev2 = prev1;
            prev1 = curr;
        }

        return prev1;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        int[] a = new int[n];

        for (int i = 0; i < n; i++) {
            a[i] = sc.nextInt();
        }

        if (n == 1) {
            System.out.println(a[0]);
            return;
        }

        int case1 = rob(a, 0, n - 2);
        int case2 = rob(a, 1, n - 1);

        System.out.println(Math.max(case1, case2));
    }
}
```

---

## 

- **Section**: M14T03-Live Coding
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21726)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=683158&cmid=21726&showall=1)

### Question 1

**Question Text:**

> You are given an integer array coins representing coins of different denominations and an integer amount representing a total amount of money.
> Return the fewest number of coins that you need to make up that amount. If that amount of money cannot be made up by any combination of the coins, return -1.
> You may assume that you have an infinite number of each kind of coin.For example:
> 
> 
> Input
> Result
> 
> 
> 
> [1,2,5]
> 11
> 3
> 
> 
> 
> [2]
> 3
> -1
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| [1,2,5]<br>11 | 3 |
| [2]<br>3 | -1 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class Solution {
    public int coinChange(int[] coins, int amount) {
        //ADD YOUR CODE HERE
        int[] dp = new int[amount + 1];
        Arrays.fill(dp, amount + 1);

        dp[0] = 0;

        for (int i = 1; i <= amount; i++) {
            for (int coin : coins) {
                if (coin <= i) {
                    dp[i] = Math.min(dp[i], dp[i - coin] + 1);
                }
            }
        }

        return dp[amount] > amount ? -1 : dp[amount];
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        Solution solution = new Solution();
        String coinsLine = scanner.nextLine(); 
        String amountLine = scanner.nextLine();
        coinsLine = coinsLine.replaceAll("[^0-9,]", ""); 
        String[] coinsStr = coinsLine.split(",");
        int[] coins = new int[coinsStr.length];
        for (int i = 0; i < coinsStr.length; i++) {
            coins[i] = Integer.parseInt(coinsStr[i]);
        }
        int amount = Integer.parseInt(amountLine.replaceAll("[^0-9]", ""));
        int result = solution.coinChange(coins, amount);
        System.out.println(result);

        scanner.close();
    }
}
```

### Question 2

**Question Text:**

> Given a triangle array, return the minimum path sum from top to bottom.
> For each step, you may move to an adjacent number of the row below. More formally, if you are on index i on the current row, you may move to either index i or index i + 1 on the next row.
> Example 1:
> Input: triangle = [[2],[3,4],[6,5,7],[4,1,8,3]]
> Output: 11
> Explanation: The triangle looks like:
>    2
>   3 4
>  6 5 7
> 4 1 8 3
> The minimum path sum from top to bottom is 2 + 3 + 5 + 1 = 11 (underlined above).
> Constraints:
> 
> 1 <= triangle.length <= 200
> triangle[0].length == 1
> triangle[i].length == triangle[i - 1].length + 1
> -104 <= triangle[i][j] <= 104
> For example:
> 
> 
> Input
> Result
> 
> 
> 
> [[2],[3,4],[6,5,7],[4,1,8,3]]
> Minimum total path sum: 11
> 
> 
> 
>  [[-10]]
> Minimum total path sum: -10
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| [[2],[3,4],[6,5,7],[4,1,8,3]] | Minimum total path sum: 11 |
| [[-10]] | Minimum total path sum: -10 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class Solution {

    public int minimumTotal(List<List<Integer>> triangle) {
        //Add Your Code Here
        int n = triangle.size();
        int[] dp = new int[n];

        for (int i = 0; i < n; i++) {
            dp[i] = triangle.get(n - 1).get(i);
        }

        for (int i = n - 2; i >= 0; i--) {
            for (int j = 0; j <= i; j++) {
                dp[j] = triangle.get(i).get(j) + Math.min(dp[j], dp[j + 1]);
            }
        }

        return dp[0];
    }
   public List<List<Integer>> parseTriangleInput(String input) {
    input = input.trim();
    if (input.startsWith("[")) input = input.substring(1);
    if (input.endsWith("]")) input = input.substring(0, input.length() - 1);

    List<List<Integer>> triangle = new ArrayList<>();

    // Split by top-level "],[" pattern
    String[] rows = input.split("\\],\\[");

    for (String row : rows) {
        row = row.replace("[", "").replace("]", "").trim();
        if (row.isEmpty()) continue;

        String[] nums = row.split(",");
        List<Integer> list = new ArrayList<>();
        for (String num : nums) {
            list.add(Integer.parseInt(num.trim()));
        }
        triangle.add(list);
    }

    return triangle;
}


    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        Solution sol = new Solution();

        String input = scanner.nextLine();

        List<List<Integer>> triangle = sol.parseTriangleInput(input);
        int result = sol.minimumTotal(triangle);

        System.out.println("Minimum total path sum: " + result);
        scanner.close();
    }
}
```

---

## 

- **Section**: M14T03-Class Coding
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21727)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=683159&cmid=21727&showall=1)

### Question 1

**Question Text:**

> You are given an integer array coins representing coins of different denominations and an integer amount representing a total amount of money.
> Return the number of combinations that make up that amount. If that amount of money cannot be made up by any combination of the coins, return 0.
> You may assume that you have an infinite number of each kind of coin.
> The answer is guaranteed to fit into a signed 32-bit integer.
>  
> Example 1:
> Input: amount = 5, coins = [1,2,5]
> Output: 4
> Explanation: there are four ways to make up the amount:
> 5=5
> 5=2+2+1
> 5=2+1+1+1
> 5=1+1+1+1+1
> 
> Example 2:
> Input: amount = 3, coins = [2]
> Output: 0
> Explanation: the amount of 3 cannot be made up just with coins of 2.
> Constraints:
> 
> 1 <= coins.length <= 300
> 1 <= coins[i] <= 5000
> All the values of coins are unique.
> 0 <= amount <= 5000
> For example:
> 
> 
> Input
> Result
> 
> 
> 
> [1,2,5]
> 5
> 4
> 
> 
> 
> [2]
> 3
> 0
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| [1,2,5]<br>5 | 4 |
| [2]<br>3 | 0 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class Solution {
    public int change(int amount, int[] coins) {
        //ADD YOUR CODE HERE
        int[] dp = new int[amount + 1];
        dp[0] = 1;

        for (int coin : coins) {
            for (int i = coin; i <= amount; i++) {
                dp[i] += dp[i - coin];
            }
        }

        return dp[amount];
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        Solution sol = new Solution();
        String coinsLine = scanner.nextLine(); 
        String amountLine = scanner.nextLine();
        coinsLine = coinsLine.replaceAll("[^0-9,]", "");
        String[] coinStrs = coinsLine.split(",");
        int[] coins = new int[coinStrs.length];
        for (int i = 0; i < coinStrs.length; i++) {
            coins[i] = Integer.parseInt(coinStrs[i]);
        }

        // Extract amount
        int amount = Integer.parseInt(amountLine.replaceAll("[^0-9]", ""));

        int result = sol.change(amount, coins);
        System.out.println( result);
        
        scanner.close();
    }
}
```

### Question 2

**Question Text:**

> Minimum Path Sum
> Given a m x n grid filled with non-negative numbers, find a path from top left to bottom right, which minimizes the sum of all numbers along its path.
> Note: You can only move either down or right at any point in time.
> 
> Input: grid = [[1,3,1],[1,5,1],[4,2,1]]
> Output: 7
> Explanation: Because the path 1 → 3 → 1 → 1 → 1 minimizes the sum.
> Constraints:
> 
> m == grid.length
> n == grid[i].length
> 1 <= m, n <= 200
> 0 <= grid[i][j] <= 200
> For example:
> 
> 
> Input
> Result
> 
> 
> 
> [[1,3,1],[1,5,1],[4,2,1]]
> 
> Minimum path sum: 7
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| [[1,3,1],[1,5,1],[4,2,1]] | Minimum path sum: 7 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class Solution {
    public int minPathSum(int[][] grid) {
        //ADD YOUR CODE HERE
        int m = grid.length;
        int n = grid[0].length;

        for (int i = 1; i < m; i++) {
            grid[i][0] += grid[i - 1][0];
        }

        for (int j = 1; j < n; j++) {
            grid[0][j] += grid[0][j - 1];
        }

        for (int i = 1; i < m; i++) {
            for (int j = 1; j < n; j++) {
                grid[i][j] += Math.min(grid[i - 1][j], grid[i][j - 1]);
            }
        }

        return grid[m - 1][n - 1];
    }
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        Solution sol = new Solution();

        String input = scanner.nextLine();

        int[][] grid = sol.parseGridInput(input);
        int result = sol.minPathSum(grid);

        System.out.println("Minimum path sum: " + result);
        scanner.close();
    }

    public int[][] parseGridInput(String input) {
        input = input.replaceAll("\\[\\[", "").replaceAll("]]", "");
        String[] rows = input.split("],\\[");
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
```

---

## 

- **Section**: M14T04-Live coding
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21719)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=683160&cmid=21719&showall=1)

### Question 1

**Question Text:**

> Longest Common Subsequence
> Given two strings text1 and text2, return the length of their longest common subsequence. If there is no common subsequence, return 0.
> A subsequence of a string is a new string generated from the original string with some characters (can be none) deleted without changing the relative order of the remaining characters.
> 
> For example, "ace" is a subsequence of "abcde".
> 
> A common subsequence of two strings is a subsequence that is common to both strings.
> Input: text1 = "abcde", text2 = "ace" 
> Output: 3  
> Explanation: The longest common subsequence is "ace" and its length is 3.
> Constraints:
> 
> 1 <= text1.length, text2.length <= 1000
> text1 and text2 consist of only lowercase English characters.
> For example:
> 
> 
> Input
> Result
> 
> 
> 
> "abcde"
> "ace" 
> Length of Longest Common Subsequence: 3
> 
> 
> 
> "abc"
> "def"
> Length of Longest Common Subsequence: 0
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| "abcde"<br>"ace" | Length of Longest Common Subsequence: 3 |
| "abc"<br>"def" | Length of Longest Common Subsequence: 0 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.Scanner;

public class Solution {
    public int longestCommonSubsequence(String text1, String text2) {    
        //ADD YOUR CODE HERE
        int m = text1.length();
        int n = text2.length();

        int[][] dp = new int[m + 1][n + 1];

        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (text1.charAt(i - 1) == text2.charAt(j - 1)) {
                    dp[i][j] = dp[i - 1][j - 1] + 1;
                } else {
                    dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
                }
            }
        }

        return dp[m][n];
    }

    // Main method for input and output
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Solution sol = new Solution();

        String text1 = sc.nextLine().replaceAll("\"", "");
        String text2 = sc.nextLine().replaceAll("\"", "");

        int lcsLength = sol.longestCommonSubsequence(text1, text2);
        System.out.println("Length of Longest Common Subsequence: " + lcsLength);

        sc.close();
    }
}
```

---

## 

- **Section**: M14T04-Class coding
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21720)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=683161&cmid=21720&showall=1)

### Question 1

**Question Text:**

> Longest Palindromic Subsequence
> Given a string s, find the longest palindromic subsequence's length in s.
> A subsequence is a sequence that can be derived from another sequence by deleting some or no elements without changing the order of the remaining elements.
> Example 1:
> Input: s = "bbbab"
> Output: 4
> Explanation: One possible longest palindromic subsequence is "bbbb".
> Constraints:
> 
> 1 <= s.length <= 1000
> s consists only of lowercase English letters.
> For example:
> 
> 
> Input
> Result
> 
> 
> 
> "bbbab"
> Longest Palindromic Subsequence Length: 4
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| "bbbab" | Longest Palindromic Subsequence Length: 4 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.Scanner;
public class Solution {
    public int longestPalindromeSubseq(String s) {
        // Add your code here
        int n = s.length();
        int[][] dp = new int[n][n];

        for (int i = 0; i < n; i++) {
            dp[i][i] = 1;
        }

        for (int len = 2; len <= n; len++) {
            for (int i = 0; i <= n - len; i++) {
                int j = i + len - 1;

                if (s.charAt(i) == s.charAt(j)) {
                    if (len == 2) {
                        dp[i][j] = 2;
                    } else {
                        dp[i][j] = dp[i + 1][j - 1] + 2;
                    }
                } else {
                    dp[i][j] = Math.max(dp[i + 1][j], dp[i][j - 1]);
                }
            }
        }

        return dp[0][n - 1];
    }
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        Solution sol = new Solution();
        String input = scanner.nextLine().replaceAll("\"", "");
        int result = sol.longestPalindromeSubseq(input);
        System.out.println("Longest Palindromic Subsequence Length: " + result);
        scanner.close();
    }
}
```

---

## 

- **Section**: M14T05-Live Coding
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=22277)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=683187&cmid=22277&showall=1)

### Question 1

**Question Text:**

> Given an integer array nums, return the length of the longest strictly increasing .
>  
> Example 1:
> Input: nums = [10,9,2,5,3,7,101,18]
> Output: 4
> Explanation: The longest increasing subsequence is [2,3,7,101], therefore the length is 4.
> 
> Example 2:
> Input: nums = [0,1,0,3,2,3]
> Output: 4
> 
> Example 3:
> Input: nums = [7,7,7,7,7,7,7]
> Output: 1
> 
>  
> Constraints:
> 
> 1 <= nums.length <= 2500
> -104 <= nums[i] <= 104
> 
>  For example:
> 
> 
> Input
> Result
> 
> 
> 
> 8
> 10 9 2 5 3 7 101 18
> Length of Longest Increasing Subsequence: 4
> 
> 
> 
> 6
> 0 1 0 3 2 3
> Length of Longest Increasing Subsequence: 4
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 8<br>10 9 2 5 3 7 101 18 | Length of Longest Increasing Subsequence: 4 |
| 6<br>0 1 0 3 2 3 | Length of Longest Increasing Subsequence: 4 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class LongestIncreasingSubsequence {

    public static int lengthOfLIS(int[] nums) {
        
        
        // Type Your Code here...!
        int n = nums.length;
        int[] dp = new int[n];
        Arrays.fill(dp, 1);
        
        int maxLen = 1;
        
        for (int i = 1; i < n; i++) {
            for (int j = 0; j < i; j++) {
                if (nums[i] > nums[j]) {
                    dp[i] = Math.max(dp[i], dp[j] + 1);
                }
            }
            maxLen = Math.max(maxLen, dp[i]);
        }
        
        return maxLen;
    }

public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        // Prompt user input
        int n = scanner.nextInt();
        int[] nums = new int[n];

        for (int i = 0; i < n; i++) {
            nums[i] = scanner.nextInt();
        }

        // Calculate and display the length of LIS
        int result = lengthOfLIS(nums);
        System.out.println("Length of Longest Increasing Subsequence: " + result);

        scanner.close();
    }
}
```

---

## Extraction Notes

- M14T01 - Homework Coding questions SEB CONFIG (`24384`): no_attempts_or_seb_locked
- M14T01 - Homework MCQ SEB CONFIG (`24385`): no_attempts_or_seb_locked
- M14T02 - Coding - Frog Jump, House Robber SEB CONFIG (`24387`): no_attempts_or_seb_locked
- M14T02 - Frog Jump, House Robber - MCQs SEB CONFIG (`24386`): no_attempts_or_seb_locked
- M14T03- Dynamic Programming - Coin Change, Minimum Cost Home Work SEB CONFIG (`24389`): no_attempts_or_seb_locked
- M14T03- Dynamic Programming - Coin Change, Minimum Cost MCQ SEB CONFIG (`24388`): no_attempts_or_seb_locked
- M14T04-Dynamic Programming - Longest Common Subsequence, Longest Palindromic SubSequence Home Work SEB CONFIG (`24391`): no_attempts_or_seb_locked
- M14T04-Dynamic Programming - Longest Common Subsequence, Longest Palindromic SubSequence MCQ SEB CONFIG (`24390`): no_attempts_or_seb_locked
- M14T05-class Coding (`22278`): no_attempts_or_seb_locked
- M14T05-Dynamic Programming - Longest Increasing Subsequence, Edit Distance -SEB CONFIG (`24393`): no_attempts_or_seb_locked
- M14T05-Dynamic Programming - Longest Increasing Subsequence, Edit Distance -MCQ SEB CONFIG (`24392`): no_attempts_or_seb_locked

---

## 

- **Section**: MODULE 14 ASSESSMENT EXAM SEB CONFIG

### Question 1

**Question Text:**

> 3579. You are given two strings, word1 and word2, of equal length. You need to transform word1 into word2.
>
> For this, divide word1 into one or more contiguous substrings. For each substring substr you can perform the following operations:
>
> 1. Replace: Replace the character at any one index of substr with another lowercase English letter.
>
> 2. Swap: Swap any two characters in substr.
>
> 3. Reverse Substring: Reverse substr.
>
> Each of these counts as one operation and each character of each substring can be used in each type of operation at most once (i.e. no single index may be involved in more than one replace, one swap, or one reverse).
>
> Return the minimum number of operations required to transform word1 into word2.
>
> Example 1:
>
> Input: word1 = "abcdf", word2 = "dacbe"
>
> Output: 4
>
> Explanation:
>
> Divide word1 into "ab", "c", and "df". The operations are:
>
> - For the substring "ab",
>     - Perform operation of type 3 on "ab" -> "ba".
>     - Perform operation of type 1 on "ba" -> "da".
> - For the substring "c" do no operations.
> - For the substring "df",
>     - Perform operation of type 1 on "df" -> "bf".
>     - Perform operation of type 1 on "bf" -> "be".
>
> Example 2:
>
> Input: word1 = "abceded", word2 = "baecfef"
>
> Output: 4
>
> Explanation:
>
> Divide word1 into "ab", "ce", and "ded". The operations are:
>
> - For the substring "ab",
>     - Perform operation of type 2 on "ab" -> "ba".
> - For the substring "ce",
>     - Perform operation of type 2 on "ce" -> "ec".
> - For the substring "ded",
>     - Perform operation of type 1 on "ded" -> "fed".
>     - Perform operation of type 1 on "fed" -> "fef".
>
> Example 3:
>
> Input: word1 = "abcdef", word2 = "fedabc"
>
> Output: 2
>
> Explanation:
>
> Divide word1 into "abcdef". The operations are:
>
> - For the substring "abcdef",
>     - Perform operation of type 3 on "abcdef" -> "fedcba".
>     - Perform operation of type 2 on "fedcba" -> "fedabc".
>
> Constraints:
>
> - 1 <= word1.length == word2.length <= 100
> - word1 and word2 consist only of lowercase English letters.
>
> For example:
>
> Input
>
> Result
>
> abcdf
> dacbe
>
> Minimum number of operations required: 4
>
> abceded
> baecfef
>
> Minimum number of operations required: 4
>
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| abcdf<br>dacbe | Minimum number of operations required: 4 |
| abceded<br>baecfef | Minimum number of operations required: 4 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;
public class MinimumOperationsToTransform {
    public static int minOperations(String word1, String word2) {
        int n = word1.length();
        int[] dp = new int[n + 1];
        Arrays.fill(dp, Integer.MAX_VALUE);
        dp[0] = 0;
        for (int i = 0; i < n; i++) {
            for (int j = i; j < n; j++) {
                int m = j - i + 1;
                int[] count = new int[26];
                int mismatches = 0;
                for (int k = i; k <= j; k++) {
                    count[word1.charAt(k) - 'a']++;
                }
                int direct = 0;
                for (int k = i; k <= j; k++) {
                    if (word1.charAt(k) != word2.charAt(k)) {
                        direct++;
                    }
                }
                int[] pair = new int[676];
                for (int k = i; k <= j; k++) {
                    char a = word1.charAt(k);
                    char b = word2.charAt(k);
                    if (a != b) {
                        pair[(a - 'a') * 26 + (b - 'a')]++;
                    }
                }
                int swaps = 0;
                for (int a = 0; a < 26; a++) {
                    for (int b = a + 1; b < 26; b++) {
                        swaps += Math.min(
                            pair[a * 26 + b],
                            pair[b * 26 + a]
                        );
                    }
                }
                int cost = direct - swaps;
                String reversed = new StringBuilder(
                    word1.substring(i, j + 1)
                ).reverse().toString();
                int reverseMismatch = 0;
                for (int k = 0; k < m; k++) {
                    if (reversed.charAt(k) != word2.charAt(i + k)) {
                        reverseMismatch++;
                    }
                }
                int reverseCost = 1 + reverseMismatch;
                dp[j + 1] = Math.min( dp[j + 1], dp[i] + Math.min(cost, reverseCost) );
            }
        }
        return dp[n];
    }
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        String word1 = scanner.nextLine();
        String word2 = scanner.nextLine();
        if (word1.length() != word2.length()) {
            System.out.println("Words must be of equal length.");
            return;
        }
        System.out.println( "Minimum number of operations required: " + minOperations(word1, word2) );
        scanner.close();
    }
}
```

---

## 

- **Section**: M14T01 - Homework Coding questions SEB CONFIG

### Question 1

**Question Text:**

> You are analyzing losses in a trading system over n days. You're given an array representing net gains/losses each day. Your task is to find the minimum sum of any contiguous subarray — i.e., the worst period of continuous losses.
>
> This is similar to Kadane’s Algorithm, but in reverse — instead of maximum profit, you now want maximum loss.
>
> Input Format:
> First line: Integer n — number of days
>
> Second line: n space-separated integers — daily net gain/loss values
>
> Output Format:
> A single integer representing the minimum contiguous subarray sum
>
> Constraints:
> 1 <= n <= 10^6
>
> -10^4 <= arr[i] <= 10^4
>
> For example:
>
> Input
>
> Result
>
> 6
> 3 -4 2 -3 -1 7
>
> -6
>
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 6<br>3 -4 2 -3 -1 7 | -6 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;
public class WorstLossPeriod {
    public static int minSubarraySum(int[] arr) {
        //Type your code
        int minS = arr[0];
        int currentSum = arr[0];
        for (int i = 1; i< arr.length; i++) {
            currentSum = Math.min(arr[i], currentSum + arr[i]);
            minS = Math.min(minS, currentSum);
        }
        return minS;
    }
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for(int i = 0; i < n; i++) {
            arr[i] = sc.nextInt();
        }
        System.out.println(minSubarraySum(arr));
    }
}
```

---

## 

- **Section**: M14T02 - Coding - Frog Jump, House Robber SEB CONFIG

### Question 1

**Question Text:**

> Check If Frog Can Reach Last Stone
>
> Problem Statement:
>
> A frog starts at the first stone (index 0) and wants to reach the last stone. Each stone has a number that represents the maximum jump length the frog can make from that stone.
>
> Determine whether the frog can reach the last stone from the first one.
>
>  Input Format:
>
> - First line: an integer n — the number of stones.
> - Second line: n space-separated integers — arr[i] is the maximum jump length from stone i.
>
>  Output Format:
>
> - Print "YES" if the frog can reach the last stone. Otherwise, print "NO".
>
> For example:
>
> Input
>
> Result
>
> 5
> 2 3 1 1 4
>
> YES
>
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5<br>2 3 1 1 4 | YES |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.Scanner;
public class FrogCanReachLastStone {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) {
            arr[i] = sc.nextInt();
        }
        System.out.println(canReachLastStone(arr) ? "YES" : "NO");
    }
    public static boolean canReachLastStone(int[] arr) {
        int maxReach = 0;
        for (int i = 0; i < arr.length; i++) {
            if (i > maxReach) {
                return false;
            }
            maxReach = Math.max(maxReach, i + arr[i]);
            if (maxReach >= arr.length - 1) {
                return true;
            }
        }
        return true;
    }
}
```

---

## 

- **Section**: M14T03- Dynamic Programming - Coin Change, Minimum Cost Home Work SEB CONFIG

### Question 1

**Question Text:**

> Combination Sum IV
>
> Given an array of distinct integers nums and a target integer target, return the number of possible combinations that add up to target.
>
> The test cases are generated so that the answer can fit in a 32-bit integer.
>
> Example 1:
>
> Input: nums = [1,2,3], target = 4
> Output: 7
> Explanation:
> The possible combination ways are:
> (1, 1, 1, 1)
> (1, 1, 2)
> (1, 2, 1)
> (1, 3)
> (2, 1, 1)
> (2, 2)
> (3, 1)
> Note that different sequences are counted as different combinations.
>
> Constraints:
>
> - 1 <= nums.length <= 200
> - 1 <= nums[i] <= 1000
> - All the elements of nums are unique.
> - 1 <= target <= 1000
>
> For example:
>
> Input
>
> Result
>
> [1,2,3]
> 4
>
> 7
>
> [9]
> 3
>
> 0
>
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| [1,2,3]<br>4 | 7 |
| [9]<br>3 | 0 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;
public class Solution {
    private HashMap<Integer, Integer> memo;
    public int combinationSum4(int[] nums, int target) {
        memo = new HashMap<>();
        return combs(nums, target);
    }
    private int combs(int[] nums, int remain) {
        if (remain == 0)
        return 1;
        if (remain < 0)
        return 0;
        if (memo.containsKey(remain))
        return memo.get(remain);
        int count = 0;
        for (int num : nums) {
            count += combs(nums, remain - num);
        }
        memo.put(remain, count);
        return count;
    }
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        Solution sol = new Solution();
        String numsLine = scanner.nextLine();
        String targetLine = scanner.nextLine();
        numsLine = numsLine.replaceAll("[^0-9,]", "");
        String[] numStrs = numsLine.split(",");
        int[] nums = new int[numStrs.length];
        for (int i = 0; i < numStrs.length; i++) {
            nums[i] = Integer.parseInt(numStrs[i]);
        }
        int target = Integer.parseInt(targetLine.replaceAll("[^0-9]", ""));
        int result = sol.combinationSum4(nums, target);
        System.out.println(result);
        scanner.close();
    }
}
```

---

## 

- **Section**: M14T04-Dynamic Programming - Longest Common Subsequence, Longest Palindromic SubSequence Home Work SEB CONFIG

### Question 1

**Question Text:**

> Uncrossed Lines
>
> You are given two integer arrays nums1 and nums2. We write the integers of nums1 and nums2 (in the order they are given) on two separate horizontal lines.
>
> We may draw connecting lines: a straight line connecting two numbers nums1[i] and nums2[j] such that:
>
> - nums1[i] == nums2[j], and
> - the line we draw does not intersect any other connecting (non-horizontal) line.
>
> Note that a connecting line cannot intersect even at the endpoints (i.e., each number can only belong to one connecting line).
>
> Return the maximum number of connecting lines we can draw in this way.
>
> Input: nums1 = [1,4,2], nums2 = [1,2,4]
> Output: 2
> Explanation: We can draw 2 uncrossed lines as in the diagram.
> We cannot draw 3 uncrossed lines, because the line from nums1[1] = 4 to nums2[2] = 4
> will intersect the line from nums1[2]=2 to nums2[1]=2.
>
> For example:
>
> Input
>
> Result
>
> [1,4,2]
> [1,2,4]
>
> Maximum number of uncrossed lines: 2
>
> [2,5,1,2,5]
> [10,5,2,1,5,2]
>
> Maximum number of uncrossed lines: 3
>
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| [1,4,2]<br>[1,2,4] | Maximum number of uncrossed lines: 2 |
| [2,5,1,2,5]<br>[10,5,2,1,5,2] | Maximum number of uncrossed lines: 3 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;
public class Solution {
    public int maxUncrossedLines(int[] nums1, int[] nums2) {
        int m = nums1.length;
        int n = nums2.length;
        int[][] dp = new int[m + 1][n + 1];
        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (nums1[i - 1] == nums2[j - 1])
                dp[i][j] = 1 + dp[i - 1][j - 1];
                else
                dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
            }
        }
        return dp[m][n];
    }
    private static int[] parseArrayInput(String input) {
        input = input.trim().replaceAll("\\[|\\]", "");
        if (input.isEmpty()) return new int[0];
        String[] parts = input.split(",");
        int[] result = new int[parts.length];
        for (int i = 0; i < parts.length; i++) {
            result[i] = Integer.parseInt(parts[i].trim());
        }
        return result;
    }
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        Solution sol = new Solution();
        String line1 = scanner.nextLine();
        int[] nums1 = parseArrayInput(line1);
        String line2 = scanner.nextLine();
        int[] nums2 = parseArrayInput(line2);
        int result = sol.maxUncrossedLines(nums1, nums2);
        System.out.println("Maximum number of uncrossed lines: " + result);
        scanner.close();
    }
}
```

---

## 

- **Section**: M14T05-Dynamic Programming - Longest Increasing Subsequence, Edit Distance -SEB CONFIG

### Question 1

**Question Text:**

> Given an integer array nums, return the number of longest increasing subsequences.
>
> Notice that the sequence has to be strictly increasing.
>
> Example 1:
>
> Input: nums = [1,3,5,4,7]
> Output: 2
> Explanation: The two longest increasing subsequences are [1, 3, 4, 7] and [1, 3, 5, 7].
>
> Example 2:
>
> Input: nums = [2,2,2,2,2]
> Output: 5
> Explanation: The length of the longest increasing subsequence is 1, and there are 5 increasing subsequences
> of length 1, so output 5.
>
> Constraints:
>
> - 1 <= nums.length <= 2000
> - -106 <= nums[i] <= 106
> - The answer is guaranteed to fit inside a 32-bit integer.
>
> For example:
>
> Input
>
> Result
>
> 5
> 1 3 5 4 7
>
> Number of longest increasing subsequences: 2
>
> 5
> 2 2 2 2 2
>
> Number of longest increasing subsequences: 5
>
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5<br>1 3 5 4 7 | Number of longest increasing subsequences: 2 |
| 5<br>2 2 2 2 2 | Number of longest increasing subsequences: 5 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;
public class NumberOfLongestIncreasingSubsequences {
    public static int findNumberOfLIS(int[] nums) {
        int n = nums.length;
        int[] dp = new int[n];
        int[] count = new int[n];
        Arrays.fill(dp, 1);
        Arrays.fill(count, 1);
        int maxLength = 1;
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < i; j++) {
                if (nums[i] > nums[j]) {
                    if (dp[j] + 1 > dp[i]) {
                        dp[i] = dp[j] + 1;
                        count[i] = count[j];
                    }
                    else if (dp[j] + 1 == dp[i]) {
                        count[i] += count[j];
                    }
                }
            }
            maxLength = Math.max(maxLength, dp[i]);
        }
        int result = 0;
        for (int i = 0; i < n; i++) {
            if (dp[i] == maxLength) {
                result += count[i];
            }
        }
        return result;
    }
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        int n = scanner.nextInt();
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) {
            nums[i] = scanner.nextInt();
        }
        int result = findNumberOfLIS(nums);
        System.out.println("Number of longest increasing subsequences: " + result);
        scanner.close();
    }
}
```

---
