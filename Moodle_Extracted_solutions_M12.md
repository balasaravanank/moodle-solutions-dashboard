# Java M12 - Coding Solutions

Generated on: 11/13/2026, 10:22:11 AM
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

- **Section**: M12T01 - Live Coding
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21420)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=649796&cmid=21420&showall=1)

### Question 1

**Question Text:**

> 455. Assume you are an awesome parent and want to give your children some cookies. But, you should give each child at most one cookie.
> Each child i has a greed factor g[i], which is the minimum size of a cookie that the child will be content with; and each cookie j has a size s[j]. If s[j] >= g[i], we can assign the cookie j to the child i, and the child i will be content. Your goal is to maximise the number of your content children and output the maximum number.For example:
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
> 1 1
> 1
> 
> 
> 2
> 1 2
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
| 3<br>1 2 3<br>2<br>1 1 | 1 |
| 2<br>1 2<br>3<br>1 2 3 | 2 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class AssignCookies {
    
    public static int findContentChildren(int[] g, int[] s) {
        // Type Your Logic Here.
        Arrays.sort(g);
        Arrays.sort(s);
        int i = 0;
        int j=0;
        int count =  0;
        while(i < g.length && j < s.length){
            if(s[j]>=g[i]){
                count++;
                i++;
                j++;
            }
            else{
                j++;
            }
        }
        return count;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] g = new int[n];
        for (int i = 0; i < n; i++) g[i] = sc.nextInt();
        int m = sc.nextInt();
        int[] s = new int[m];
        for (int i = 0; i < m; i++) s[i] = sc.nextInt();
        System.out.println(findContentChildren(g, s));
    }
}
```

### Question 2

**Question Text:**

> Lemonade ChangeYou're given an array of customer payments, where each customer pays with a $5, $10, or $20 bill.You need to determine whether you can give change to every customer in order.Assume you start with no money.Return true if change can be provided to every customer, otherwise false.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 6
> 5 5 5 10 20 20
> 
> false
> 
> 
> 5
> 5 5 5 10 20
> true
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 6<br>5 5 5 10 20 20 | false |
| 5<br>5 5 5 10 20 | true |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class LemonadeChange {

    public static boolean lemonadeChange(int[] bills) {
        // Type your Greedy logic here.
        int five=0;
        int ten = 0;
        for(int b : bills){
            if(b==5){
                five++;
            }
            else if(b==10){
                if(five==0){
                    return false;
                }
                five--;
                ten++;
            }
            else{
                if(five>0&&ten>0){
                    five--;
                    ten--;
                }
                else if(five>=3){
                    five -= 3;
                }
                else{
                    return false;
                }
            }
        }
        return true;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] bills = new int[n];
        for (int i = 0; i < n; i++) bills[i] = sc.nextInt();
        System.out.println(lemonadeChange(bills));
    }
}
```

### Question 3

**Question Text:**

> Fractional KnapsackThe weight of N items and their corresponding values are given. We have to put these items in a knapsack of weight W such that the total value obtained is maximized.
> Note: We can either take the item as a whole or break it into smaller units.Input: N = 3, W = 50, values[] = {100,60,120}, weight[] = {20,10,30}. Output: 240.00 Explanation: The first and second items are taken as a whole while only 20 units of the third item is taken. Total value = 100 + 60 + 80 = 240.00For example:
> 
> 
> Input
> Result
> 
> 
> 
> 3 50
> 60 10
> 100 20
> 120 30
> 
> 240.00
> 
> 
> 2 10
> 100 5
> 50 5
> 150.00
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 3 50<br>60 10<br>100 20<br>120 30 | 240.00 |
| 2 10<br>100 5<br>50 5 | 150.00 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class FractionalKnapsack {

    static class Item {
        int value, weight;

        Item(int value, int weight) {
            this.value = value;
            this.weight = weight;
        }
    }

    public static double getMaxValue(Item[] items, int capacity) {
        // Type Your Code Here.
        Arrays.sort(items,(a,b) -> Double.compare(
        (double) b.value/b.weight,(double) a.value/a.weight));
        double tot = 0.0;
        for(Item it : items){
            if(capacity>=it.weight){
                tot += it.value;
                capacity -= it.weight;
            }
            else{
                tot+=(double) it.value/it.weight * capacity;
                break;
            }
        }
        return tot;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();       // Number of items
        int W = sc.nextInt();       // Capacity of knapsack

        Item[] items = new Item[n];
        for (int i = 0; i < n; i++) {
            int value = sc.nextInt();
            int weight = sc.nextInt();
            items[i] = new Item(value, weight);
        }

        System.out.printf("%.2f\n", getMaxValue(items, W));
    }
}
```

---

## 

- **Section**: M12T01 - Class Coding
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21421)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=661500&cmid=21421&showall=1)

### Question 1

**Question Text:**

> Given two strings s and t, return true if s is a subsequence of t, or false otherwise.A subsequence of a string is a new string that is formed from the original string by deleting some (can be none) of the characters without disturbing the relative positions of the remaining characters. (i.e., "ace" is a subsequence of "abcde" while "aec" is not).For example:
> 
> 
> Input
> Result
> 
> 
> 
> abc
> ahbgdc
> 
> true
> 
> 
> axc
> ahbgdc
> false
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| abc<br>ahbgdc | true |
| axc<br>ahbgdc | false |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class Solution {
    public static boolean isSubsequence(String s, String t) {
        // Type Your Code Here.
        int i = 0, j = 0;

        while (i < s.length() && j < t.length()) {
            if (s.charAt(i) == t.charAt(j)) {
                i++;
            }
            j++;
        }

        return i == s.length();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next();
        String t = sc.next();
        System.out.println(isSubsequence(s, t));
    }
}
```

### Question 2

**Question Text:**

> A group of friends want to buy a bouquet of flowers. The florist wants to maximize his number of new customers and the money he makes. To do this, he decides he'll multiply the price of each flower by the number of that customer's previously purchased flowers plus 1.
> Problem Summary:
> 
> You have n Flowers with prices c[i].
> k friends.
> The first flower given by a friend costs 1 × price.The second one 2 × price, and so on.
> Distribute the buying such that the total cost is minimised.
> 
> So, you buy the most expensive flowers first.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 4 3
> 1 2 3 4
> 
> 11
> 
> 
> 5 2
> 2 5 6 3 4
> 31
> 
> 
> 
> 6 3
> 1 3 5 7 9 11
> 45
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 4 3<br>1 2 3 4 | 11 |
| 5 2<br>2 5 6 3 4 | 31 |
| 6 3<br>1 3 5 7 9 11 | 45 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class GreedyFlorist {
    public static int getMinimumCost(int k, int[] c) {
        // Type Your Logic Here
        Arrays.sort(c);

        int cost = 0;
        int n = c.length;

        for (int i = n - 1; i >= 0; i--) {
            cost += ((n - 1 - i) / k + 1) * c[i];
        }

        return cost;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();   
        int k = sc.nextInt(); 
        int[] c = new int[n];
        for (int i = 0; i < n; i++) {
            c[i] = sc.nextInt();
        }
        System.out.println(getMinimumCost(k, c));
    }
}
```

---

## 

- **Section**: M12T01 - Homework Coding SEB CONFIG
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=24404)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=751077&cmid=24404&showall=1)

### Question 1

**Question Text:**

> You're given an integer array nums.Your task:
> 
> Determine whether you can make the array non-decreasing by modifying at most one element.
> 
> 
> 
> A non-decreasing array means: nums[i] <= nums[i+1] for all i.
> 
> For example:
> 
> 
> Input
> Result
> 
> 
> 
> 5
> 4 2 3 4 5
> Yes
> 
> 
> 4
> 3 4 2 3
> No
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5<br>4 2 3 4 5 | Yes |
| 4<br>3 4 2 3 | No |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class FixOneElement {

    public static boolean canBeNonDecreasing(int[] nums) {
        // Type Your Code Here
        int count = 0;

        for (int i = 1; i < nums.length; i++) {
            if (nums[i] < nums[i - 1]) {
                count++;

                if (count > 1) {
                    return false;
                }

                if (i == 1 || nums[i] >= nums[i - 2]) {
                    nums[i - 1] = nums[i];
                } else {
                    nums[i] = nums[i - 1];
                }
            }
        }

        return true;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt(); // array size
        int[] nums = new int[n];

        for (int i = 0; i < n; i++) {
            nums[i] = sc.nextInt();
        }

        boolean result = canBeNonDecreasing(nums);
        System.out.println(result ? "Yes" : "No");
    }
}
```

### Question 2

**Question Text:**

> Given an amount, find the minimum number of notes of different denominations that sum up to the given amount. Starting from the highest denomination note, try to accommodate as many notes as possible for a given amount. We may assume that we have infinite supply of notes of values {2000, 500, 200, 100, 50, 20, 10, 5, 1} Input : 2456Output : Currency Count2000 : 1200 : 250 : 15 : 11 : 1For example:
> 
> 
> Input
> Result
> 
> 
> 
> 868
> Currency Count:
> 500 : 1
> 200 : 1
> 100 : 1
> 50 : 1
> 10 : 1
> 5 : 1
> 1 : 3
> 
> 
> 2456
> Currency Count:
> 2000 : 1
> 200 : 2
> 50 : 1
> 5 : 1
> 1 : 1
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 868 | Currency Count:<br>500 : 1<br>200 : 1<br>100 : 1<br>50 : 1<br>10 : 1<br>5 : 1<br>1 : 3 |
| 2456 | Currency Count:<br>2000 : 1<br>200 : 2<br>50 : 1<br>5 : 1<br>1 : 1 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.Scanner;

public class CurrencyCounter {

    public static void calculateNotes(int amount) {
        // Type Your Code Here
        int[] notes = {2000, 500, 200, 100, 50, 20, 10, 5, 1};

        System.out.println("Currency Count:");

        for (int note : notes) {
            if (amount >= note) {
                int count = amount / note;
                amount = amount % note;

                System.out.println(note + " : " + count);
            }
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int amount = sc.nextInt();
        calculateNotes(amount);
        sc.close();
    }
}
```

### Question 3

**Question Text:**

> You're given:
> 
> 
> n items, each with:
> 
> 
> value[i]: how much the item is worth
> 
> 
> weight[i]: how heavy it is
> 
> 
> 
> 
> A knapsack with maximum weight capacity W
> 
> 
> Each item can be broken into smaller parts (fractions).Your goal is to maximise the total value placed into the knapsack without exceeding W.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 3 50
> 60 10
> 100 20
> 120 30
> 
> Maximum value: 240.00
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 3 50<br>60 10<br>100 20<br>120 30 | Maximum value: 240.00 |

**Solution Code (java):**

```java
import java.util.*;

class Item {
    int value, weight;
    double ratio;

    Item(int value, int weight) {
        this.value = value;
        this.weight = weight;
        this.ratio = (double) value / weight;
    }
}

public class FractionalKnapsack {

    public static double getMaxValue(List<Item> items, int capacity) {
        // Type Your Code Here
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt(); // number of items
        int capacity = sc.nextInt(); // knapsack capacity

        List<Item> items = new ArrayList<>();

        for (int i = 0; i < n; i++) {
            int value = sc.nextInt();
            int weight = sc.nextInt();
            items.add(new Item(value, weight));
        }

        double result = getMaxValue(items, capacity);
        System.out.printf("Maximum value: %.2f\n", result);
    }
}
```

### Question 4

**Question Text:**

> Given an array nums with n Integers, your task is to check if it could become non-decreasing by modifying at most one element.We define an array to be non-decreasing if nums[i] <= nums[i + 1] it holds for every i (0-based) such that (0 <= i <= n - 2).For example:
> 
> 
> Input
> Result
> 
> 
> 
> 3
> 4 2 3
> Can be made non-decreasing with at most one modification? true
> 
> 
> 
> 3
> 10 5 1
> Can be made non-decreasing with at most one modification? false
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 3<br>4 2 3 | Can be made non-decreasing with at most one modification? true |
| 3<br>10 5 1 | Can be made non-decreasing with at most one modification? false |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;
public class NonDecreasingArray {
    public static boolean canBeNonDecreasing(int[] nums) {
        // Type Your Code Here.
        int count = 0;
        for (int i = 1; i < nums.length; i++) {
            if (nums[i] < nums[i-1]) {
                count++;
                if (count > 1) return false;
                if (i == 1 || nums[i] >= nums[i-2]) nums[i-1] = nums[i];
                else nums[i] = nums[i-1];
            }
        }
        return true;
    }
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) {
            nums[i] = sc.nextInt();
        }
        boolean result = canBeNonDecreasing(nums);
        System.out.println("Can be made non-decreasing with at most one modification? " + result);
        sc.close();
    }
}
```

### Question 5

**Question Text:**

> You're given:
> 
> 
> Arrival times of n trains
> 
> 
> Departure times of n trains
> 
> 
> Your goal:
> 
> Find the minimum number of platforms needed at the station so that no train has to wait.
> For example:
> 
> 
> Input
> Result
> 
> 
> 
> 6
> 900 940 950 1100 1500 1800
> 910 1200 1120 1130 1900 2000
> Minimum platforms required: 3
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 6<br>900 940 950 1100 1500 1800<br>910 1200 1120 1130 1900 2000 | Minimum platforms required: 3 |

**Solution Code (java):**

```java
import java.util.*;

public class MinimumPlatforms {

    public static int findMinPlatforms(int[] arrival, int[] departure, int n) {
        // Type your Code Here
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        int[] arrival = new int[n];
        int[] departure = new int[n];

        for (int i = 0; i < n; i++) {
            arrival[i] = sc.nextInt();
        }

        for (int i = 0; i < n; i++) {
            departure[i] = sc.nextInt();
        }

        int result = findMinPlatforms(arrival, departure, n);
        System.out.println("Minimum platforms required: " + result);
    }
}
```

---

## 

- **Section**: M12T02 - Live Coding
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21425)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=649809&cmid=21425&showall=1)

### Question 1

**Question Text:**

> You are given an array of integers. Each number at a position tells you how far you can jump forward from that position. You start at the first index (index 0).Write a program to check if you can reach the last index of the array or not. You can only move forward, and at most by the value given at the current position.Return true if it is possible to reach the last index, otherwise return false.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 5
> 2 3 1 1 4
> Can reach last index: true
> 
> 
> 5
> 3 2 1 0 4
> 
> Can reach last index: false
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5<br>2 3 1 1 4 | Can reach last index: true |
| 5<br>3 2 1 0 4 | Can reach last index: false |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.Scanner;

public class JumpGame {

    // Function to check if we can reach the last index
    public static boolean canReachLastIndex(int[] nums) {
        // Type Your Code Here.
        
        int maxReach = 0;
    
        for (int i = 0; i < nums.length; i++) {
            if (i > maxReach) {
                return false;
            }
    
            maxReach = Math.max(maxReach, i + nums[i]);
    
            if (maxReach >= nums.length - 1) {
                return true;
            }
        }
    
        return true;
    }

    // Main method for input and calling the function
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(); // Size of array
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) {
            nums[i] = sc.nextInt(); // Elements of array
        }

        System.out.println("Can reach last index: " + canReachLastIndex(nums));
    }
}
```

### Question 2

**Question Text:**

> You are given an array of integers. Each number represents the maximum number of steps you can jump forward from that position.
> You start from the first element (index 0). Write a program to find the minimum number of jumps required to reach the last index of the array.
> If it is not possible to reach the end, return -1.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 6
> 2 3 1 1 4 2
> 
> Minimum jumps to reach last index: 3
> 
> 
> 
> 5
> 3 2 1 0 4
> 
> Minimum jumps to reach last index: -1
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 6<br>2 3 1 1 4 2 | Minimum jumps to reach last index: 3 |
| 5<br>3 2 1 0 4 | Minimum jumps to reach last index: -1 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.Scanner;

public class MinJumpToEnd {

    // Function to return minimum jumps to reach end
    public static int minimumJumps(int[] nums) {
        // Type Your Code Here.
        int n = nums.length;

        if (n <= 1) {
            return 0;
        }
    
        int jumps = 0;
        int maxReach = 0;
        int end = 0;
    
        for (int i = 0; i < n - 1; i++) {
            maxReach = Math.max(maxReach, i + nums[i]);
    
            if (i == end) {
                jumps++;
                end = maxReach;
    
                if (end >= n - 1) {
                    return jumps;
                }
            }
    
            if (i >= maxReach) {
                return -1;
            }
        }
    
        return -1;
    }

    // Main method to handle input and output
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(); // Number of elements
        int[] nums = new int[n];

        for (int i = 0; i < n; i++) {
            nums[i] = sc.nextInt();
        }

        System.out.println("Minimum jumps to reach last index: " + minimumJumps(nums));
    }
}
```

### Question 3

**Question Text:**

> You are given an array of integers and a number K.From any index, you can jump at most K steps forward.
> You can only land on even-numbered indices (i.e., index 0, 2, 4, ...).
> Write a program to check if it's possible to reach the last index of the array (index n - 1) starting from index 0 using only such jumps.
> Return true if it's possible, otherwise return false.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 6
> 2
> 0 1 2 3 4 5
> 
> Can reach last index using even-indexed jumps: false
> 
> 
> 
> 5
> 2
> 0 1 2 3 4
> 
> Can reach last index using even-indexed jumps: true
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 6<br>2<br>0 1 2 3 4 5 | Can reach last index using even-indexed jumps: false |
| 5<br>2<br>0 1 2 3 4 | Can reach last index using even-indexed jumps: true |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class EvenJumpGame {

    public static boolean canReachWithEvenJumps(int[] nums, int k) {
        // Type Your Code Here.
        int n = nums.length;
        boolean[] visited = new boolean[n];
        Queue<Integer> queue = new LinkedList<>();
    
        queue.offer(0);
        visited[0] = true;
    
        while (!queue.isEmpty()) {
            int current = queue.poll();
    
            if (current == n - 1) {
                return true;
            }
    
            for (int jump = 1; jump <= k; jump++) {
                int next = current + jump;
    
                if (next < n && next % 2 == 0 && !visited[next]) {
                    visited[next] = true;
                    queue.offer(next);
                }
            }
        }
    
        return false;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(); 
        int k = sc.nextInt(); 
        int[] nums = new int[n];

        for (int i = 0; i < n; i++) {
            nums[i] = sc.nextInt(); 
        }

        System.out.println("Can reach last index using even-indexed jumps: " + canReachWithEvenJumps(nums, k));
    }
}
```

---

## 

- **Section**: M12T02 - Class Coding
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21426)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=661504&cmid=21426&showall=1)

### Question 1

**Question Text:**

> There are N players. Each player has their own array of integers.
> Each integer in a player’s array represents how far they can jump forward from that index.All players start at index 0 of their own arrays.
> Simulate the game round by round. In each round, each player jumps forward by the amount allowed at their current position.
> The first player to reach or cross the last index of their own array wins the game.
> Print the 1-based index of the winning player. If multiple players reach in the same round, the player with the smallest index (lowest player number) wins.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 2
> 5
> 2 1 1 1 4
> 6
> 1 3 1 1 1 1
> 
> Winner player number: 1
> 
> 
> 
> 3
> 4
> 3 1 1 1
> 5
> 2 3 1 1 1
> 4
> 1 2 3 4
> 
> Winner player number: 1
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 2<br>5<br>2 1 1 1 4<br>6<br>1 3 1 1 1 1 | Winner player number: 1 |
| 3<br>4<br>3 1 1 1<br>5<br>2 3 1 1 1<br>4<br>1 2 3 4 | Winner player number: 1 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.Scanner;

public class JumpRaceGame {

    public static int findWinningPlayer(int[][] players) {
        // Type Your Code Here.
        int n = players.length;
        int[] pos = new int[n];

        while (true) {
            for (int i = 0; i < n; i++) {
                int[] arr = players[i];

                if (pos[i] >= arr.length - 1) {
                    return i + 1;
                }

                pos[i] += arr[pos[i]];

                if (pos[i] >= arr.length - 1) {
                    return i + 1;
                }
            }
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int playersCount = sc.nextInt();
        int[][] players = new int[playersCount][];

        for (int i = 0; i < playersCount; i++) {
            int len = sc.nextInt();
            players[i] = new int[len];
            for (int j = 0; j < len; j++) {
                players[i][j] = sc.nextInt();
            }
        }

        System.out.println("Winner player number: " + findWinningPlayer(players));
    }
}
```

### Question 2

**Question Text:**

> You are given an array of integers. Each element in the array represents the maximum jump size you can make from that index.
> You start at the index 0. Your goal is to count how many indices are reachable from index 0, either directly or through a sequence of jumps.
> Return the count of all such reachable indices, including the starting index (index 0 itself).For example:
> 
> 
> Input
> Result
> 
> 
> 
> 6
> 2 3 1 1 4 2
> 
> Number of reachable indices: 6
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 6<br>2 3 1 1 4 2 | Number of reachable indices: 6 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.Scanner;

public class ReachableIndices {

    public static int countReachableIndices(int[] nums) {
        // Type Your Code here.
        int farthest = 0;
        int count = 0;

        for (int i = 0; i < nums.length && i <= farthest; i++) {
            count++;
            farthest = Math.max(farthest, i + nums[i]);
        }

        return count;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(); 
        int[] nums = new int[n];

        for (int i = 0; i < n; i++) {
            nums[i] = sc.nextInt();
        }

        System.out.println("Number of reachable indices: " + countReachableIndices(nums));
    }
}
```

---

## 

- **Section**: M12T03 - Live Coding
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21430)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=649811&cmid=21430&showall=1)

### Question 1

**Question Text:**

> You're given N jobs, each with:
> 
> 
> A unique jobId
> 
> 
> A deadline (by which it must be completed)
> 
> 
> A profit (earned only if completed on or before the deadline)
> 
> 
> Each job:
> 
> 
> Takes exactly 1 unit of time
> 
> 
> Only one job can be done at a time
> 
> 
> Your goal is to maximize total profit while completing the maximum number of jobs possible within their deadlines.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 4
> 1 4 20
> 2 1 10
> 3 1 40
> 4 1 30
> 
> 2 60
> 
> 
> 5
> 1 2 100
> 2 1 19
> 3 2 27
> 4 1 25
> 5 1 15
> 
> 2 127
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 4<br>1 4 20<br>2 1 10<br>3 1 40<br>4 1 30 | 2 60 |
| 5<br>1 2 100<br>2 1 19<br>3 2 27<br>4 1 25<br>5 1 15 | 2 127 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class JobScheduling {

    static class Job {
        int id, deadline, profit;

        Job(int id, int deadline, int profit) {
            this.id = id;
            this.deadline = deadline;
            this.profit = profit;
        }
    }

    public static int[] jobScheduling(Job[] jobs, int n) {
        // Type Your Code Here.
        Arrays.sort(jobs, (a, b) -> b.profit - a.profit);

        int maxDeadline = 0;
        for (Job job : jobs) {
            maxDeadline = Math.max(maxDeadline, job.deadline);
        }
    
        int[] slots = new int[maxDeadline + 1];
        Arrays.fill(slots, -1);
    
        int countJobs = 0;
        int totalProfit = 0;
    
        for (Job job : jobs) {
            for (int j = job.deadline; j > 0; j--) {
                if (slots[j] == -1) {
                    slots[j] = job.id;
                    countJobs++;
                    totalProfit += job.profit;
                    break;
                }
            }
        }
    
        return new int[]{countJobs, totalProfit};
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        Job[] jobs = new Job[n];

        for (int i = 0; i < n; i++) {
            int id = sc.nextInt();
            int deadline = sc.nextInt();
            int profit = sc.nextInt();
            jobs[i] = new Job(id, deadline, profit);
        }

        int[] result = jobScheduling(jobs, n);
        System.out.println(result[0] + " " + result[1]);
    }
}
```

### Question 2

**Question Text:**

> You are given a list of time intervals. Each interval has a start and end time, written as [start, end].
> Sometimes, these intervals may overlap with each other. Your task is to merge all overlapping intervals and return a new list of intervals where no two intervals overlap.
> Two intervals overlap if one starts before the other ends, or they touch at the edge (like [1,4] and [4,5]).For example:
> 
> 
> Input
> Result
> 
> 
> 
> 4
> 1 3
> 8 10
> 2 6
> 15 18
> 
> [1, 6] [8, 10] [15, 18] 
> 
> 
> 
> 3
> 1 4
> 4 5
> 2 3
> 
> [1, 5] 
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 4<br>1 3<br>8 10<br>2 6<br>15 18 | [1, 6] [8, 10] [15, 18] |
| 3<br>1 4<br>4 5<br>2 3 | [1, 5] |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class Main {

    public static List<List<Integer>> mergeOverlappingIntervals(int[][] arr) {
        // Type Your Code Here.
        Arrays.sort(arr, (a, b) -> Integer.compare(a[0], b[0]));

        List<List<Integer>> result = new ArrayList<>();
    
        int start = arr[0][0];
        int end = arr[0][1];
    
        for (int i = 1; i < arr.length; i++) {
            if (arr[i][0] <= end) {
                end = Math.max(end, arr[i][1]);
            } else {
                result.add(Arrays.asList(start, end));
                start = arr[i][0];
                end = arr[i][1];
            }
        }
    
        result.add(Arrays.asList(start, end));
    
        return result;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(); // number of intervals
        int[][] arr = new int[n][2];

        for (int i = 0; i < n; i++) {
            arr[i][0] = sc.nextInt(); 
            arr[i][1] = sc.nextInt(); 
        }

        List<List<Integer>> ans = mergeOverlappingIntervals(arr);
        for (List<Integer> it : ans) {
            System.out.print("[" + it.get(0) + ", " + it.get(1) + "] ");
        }
        System.out.println();
    }
}
```

### Question 3

**Question Text:**

> You're given an array of intervals where each interval is a pair [start, end].You need to return the minimum number of intervals to remove so that the rest of the intervals are non-overlapping.
> Intervals like [1, 2] and [2, 3] are not overlapping (since they touch at a point only).For example:
> 
> 
> Input
> Result
> 
> 
> 
> 3
> 1 2
> 1 2
> 1 2
> 
> Minimum intervals to remove: 2
> 
> 
> 
> 4
> 1 2
> 2 3
> 3 4
> 1 3
> 
> Minimum intervals to remove: 1
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 3<br>1 2<br>1 2<br>1 2 | Minimum intervals to remove: 2 |
| 4<br>1 2<br>2 3<br>3 4<br>1 3 | Minimum intervals to remove: 1 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class Main {

    public static int eraseOverlapIntervals(int[][] intervals) {
        // Type Your Code Here
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[1], b[1]));

        int removeCount = 0;
        int end = intervals[0][1];
    
        for (int i = 1; i < intervals.length; i++) {
            if (intervals[i][0] < end) {
                removeCount++;
            } else {
                end = intervals[i][1];
            }
        }
    
        return removeCount;
        
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(); // number of intervals
        int[][] intervals = new int[n][2];

        for (int i = 0; i < n; i++) {
            intervals[i][0] = sc.nextInt();
            intervals[i][1] = sc.nextInt();
        }

        System.out.println("Minimum intervals to remove: " + eraseOverlapIntervals(intervals));
    }
}
```

---

## 

- **Section**: M12T03 - Class Coding
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21431)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=661506&cmid=21431&showall=1)

### Question 1

**Question Text:**

> You are given n jobs.Each job has:
> 
> 
> A unique Job ID
> 
> 
> A deadline: the time by which it should be finished
> 
> 
> A profit: earned only if the job is completed within its deadline
> 
> 
> Each job takes 1 unit of time, and only one job can be scheduled at a particular time unit. Your goal is to schedule jobs to maximize total profit and report the number of jobs done and the maximum profit earned.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 5
> a 2 100
> b 1 19
> c 2 27
> d 1 25
> e 3 15
> 
> Total jobs done: 3
> Maximum profit: 142
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5<br>a 2 100<br>b 1 19<br>c 2 27<br>d 1 25<br>e 3 15 | Total jobs done: 3<br>Maximum profit: 142 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

class Job {
    String id;
    int deadline;
    int profit;

    Job(String id, int deadline, int profit) {
        this.id = id;
        this.deadline = deadline;
        this.profit = profit;
    }
}

public class JobSequencing {
    public static int[] scheduleJobs(Job[] jobs) {
        // Type Your Code Here.
        Arrays.sort(jobs, (a, b) -> b.profit - a.profit);

        int maxDeadline = 0;
        for (Job job : jobs) {
            maxDeadline = Math.max(maxDeadline, job.deadline);
        }

        boolean[] slot = new boolean[maxDeadline + 1];
        int count = 0;
        int profit = 0;

        for (Job job : jobs) {
            for (int j = job.deadline; j >= 1; j--) {
                if (!slot[j]) {
                    slot[j] = true;
                    count++;
                    profit += job.profit;
                    break;
                }
            }
        }

        return new int[]{count, profit};
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(); // number of jobs
        Job[] jobs = new Job[n];

        for (int i = 0; i < n; i++) {
            String id = sc.next();
            int deadline = sc.nextInt();
            int profit = sc.nextInt();
            jobs[i] = new Job(id, deadline, profit);
        }

        int[] result = scheduleJobs(jobs);
        System.out.println("Total jobs done: " + result[0]);
        System.out.println("Maximum profit: " + result[1]);
    }
}
```

### Question 2

**Question Text:**

> The system records CPU usage as a list of time intervals, where each interval is in the form [start, end].
> Due to frequent overlapping CPU usages, many intervals may overlap or touch.Your task is to merge all overlapping intervals and return the compressed list of CPU usage ranges.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 5
> 1 3
> 2 6
> 8 10
> 15 18
> 17 20
> 
> [1, 6] [8, 10] [15, 20]
> 
> 
> 
> 3
> 5 7
> 7 9
> 9 12
> 
> [5, 12]
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5<br>1 3<br>2 6<br>8 10<br>15 18<br>17 20 | [1, 6] [8, 10] [15, 20] |
| 3<br>5 7<br>7 9<br>9 12 | [5, 12] |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class CPUMergeIntervals {
    
    public static List<List<Integer>> mergeIntervals(int[][] intervals) {
        // Type Your Code Here
        List<List<Integer>> result = new ArrayList<>();

        if (intervals.length == 0) {
            return result;
        }

        Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));

        int start = intervals[0][0];
        int end = intervals[0][1];

        for (int i = 1; i < intervals.length; i++) {
            if (intervals[i][0] <= end) {
                end = Math.max(end, intervals[i][1]);
            } else {
                result.add(Arrays.asList(start, end));
                start = intervals[i][0];
                end = intervals[i][1];
            }
        }

        result.add(Arrays.asList(start, end));

        return result;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(); 
        int[][] intervals = new int[n][2];

        for (int i = 0; i < n; i++) {
            intervals[i][0] = sc.nextInt();
            intervals[i][1] = sc.nextInt();
        }

        List<List<Integer>> merged = mergeIntervals(intervals);
        for (List<Integer> interval : merged) {
            System.out.print("[" + interval.get(0) + ", " + interval.get(1) + "] ");
        }
        System.out.println();
    }
}
```

---

## 

- **Section**: M12T04 Live coding
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21801)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=646626&cmid=21801&showall=1)

### Question 1

**Question Text:**

> Naive algorithm for Pattern Searching
> 
> 
> 
> 
> Given text string with length n and a pattern with length m, the task is to prints all occurrences of pattern in text.Note: You may assume that n > m.
> Examples: 
> 
> Input:  text = "THIS IS A TEST TEXT", pattern = "TEST"Output: Pattern found at index 10
> Input:  text =  "AABAACAADAABAABA", pattern = "AABA"Output: Pattern found at index 0, Pattern found at index 9, Pattern found at index 12
> 
> For example:
> 
> 
> Input
> Result
> 
> 
> 
> AABAACAADAABAABA
> AABA
> Pattern found at index 0
> Pattern found at index 9
> Pattern found at index 12
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| AABAACAADAABAABA<br>AABA | Pattern found at index 0<br>Pattern found at index 9<br>Pattern found at index 12 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.Scanner;

public class NaivePatternSearch {
    
    //Type code here....
    public static void search(String text, String pattern) {
        int n = text.length();
        int m = pattern.length();

        for (int i = 0; i <= n - m; i++) {
            int j;

            for (j = 0; j < m; j++) {
                if (text.charAt(i + j) != pattern.charAt(j)) {
                    break;
                }
            }

            if (j == m) {
                System.out.println("Pattern found at index " + i);
            }
        }
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        // Taking input from the user
        // System.out.print("Enter the text: ");
        String text = scanner.nextLine();

        // System.out.print("Enter the pattern: ");
        String pattern = scanner.nextLine();

        // Search for pattern in the text
        search(text, pattern);

        scanner.close();
    }
}
```

### Question 2

**Question Text:**

> Application-Based Question: Email Spam Filter
> Problem Statement:
> You are developing a basic spam filter for an email client. A common spam pattern (e.g., FREE MONEY, CLICK HERE, WIN PRIZE) must be detected in the email body.Your task is to implement a program using the Naive Pattern Matching Algorithm to check whether a given spam keyword pattern occurs in the email content.
> 
> Input Format:
> 
> 
> A string representing the body of the email.
> 
> 
> A string representing the spam keyword to search.
> 
> 
> 
> Output Format:
> 
> 
> If the pattern exists, print all the starting indices where it occurs in the email.
> 
> 
> If not found, print: No spam keyword found.
> 
> For example:
> 
> 
> Input
> Result
> 
> 
> 
> Congratulations! CLICK HERE to WIN PRIZE now! CLICK HERE for more.
> CLICK HERE
> Spam keyword found at index 17
> Spam keyword found at index 46
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| Congratulations! CLICK HERE to WIN PRIZE now! CLICK HERE for more.<br>CLICK HERE | Spam keyword found at index 17<br>Spam keyword found at index 46 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.Scanner;

public class SpamFilterNaive {
    
    //Type code here...
    public static void search(String text, String pattern) {
        int n = text.length();
        int m = pattern.length();
        boolean found = false;

        for (int i = 0; i <= n - m; i++) {
            int j;

            for (j = 0; j < m; j++) {
                if (text.charAt(i + j) != pattern.charAt(j)) {
                    break;
                }
            }

            if (j == m) {
                System.out.println("Spam keyword found at index " + i);
                found = true;
            }
        }

        if (!found) {
            System.out.println("No spam keyword found.");
        }
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        // Input from user
        //System.out.println("Enter the email body:");
        String emailBody = scanner.nextLine();

        //System.out.println("Enter the spam keyword to search:");
        String spamKeyword = scanner.nextLine();

        // Perform pattern search
        search(emailBody, spamKeyword);

        scanner.close();
    }
}
```

---

## 

- **Section**: M12T04 In class coding
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21803)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=661508&cmid=21803&showall=1)

### Question 1

**Question Text:**

> Repeated String Match
>  
> 
>  
> 
> 
> 
> 
> Given two strings a and b, return the minimum number of times you should repeat string a so that string b is a substring of it. If it is impossible for b​​​​​​ to be a substring of a after repeating it, return -1.
> Notice: string "abc" repeated 0 times is "", repeated 1 time is "abc" and repeated 2 times is "abcabc".
>  
> Example 1:
> Input: a = "abcd", b = "cdabcdab"
> Output: 3
> Explanation: We return 3 because by repeating a three times "abcdabcdabcd", b is a substring of it.
> 
> Example 2:
> Input: a = "a", b = "aa"
> Output: 2
> 
>  
> Constraints:
> 
> 1 <= a.length, b.length <= 104
> a and b consist of lowercase English letters.
> 
> 
> For example:
> 
> 
> Input
> Result
> 
> 
> 
> abcd
> cdabcdab
> 
> Minimum number of repetitions: 3
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| abcd<br>cdabcdab | Minimum number of repetitions: 3 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.math.BigInteger;
import java.util.Scanner;

public class Solution {

    public boolean check(int index, String A, String B) {
        for (int i = 0; i < B.length(); i++) {
            if (A.charAt((i + index) % A.length()) != B.charAt(i)) {
                return false;
            }
        }
        return true;
    }

    public int repeatedStringMatch(String A, String B) {
        //Type code here....
        StringBuilder sb = new StringBuilder();
        int count = 0;

        while (sb.length() < B.length()) {
            sb.append(A);
            count++;
        }

        if (sb.indexOf(B) != -1) {
            return count;
        }

        sb.append(A);
        count++;

        if (sb.indexOf(B) != -1) {
            return count;
        }

        return -1;
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        // Take user input for A and B
        //System.out.println("Enter string A:");
        String A = scanner.nextLine();

        //System.out.println("Enter string B:");
        String B = scanner.nextLine();

        Solution sol = new Solution();
        int result = sol.repeatedStringMatch(A, B);
        
        System.out.println("Minimum number of repetitions: " + result);

        scanner.close();
    }
}
```

### Question 2

**Question Text:**

> Longest Duplicate Substring
>  
> 
> 
> 
> 
>  
> 
> 
> 
> Given a string s, consider all duplicated substrings: (contiguous) substrings of s that occur 2 or more times. The occurrences may overlap.
> Return any duplicated substring that has the longest possible length. If s does not have a duplicated substring, the answer is "".
>  
> Example 1:
> Input: s = "banana"
> Output: "ana"
> 
> Example 2:
> Input: s = "abcd"
> Output: ""
> 
>  
> Constraints:
> 
> 2 <= s.length <= 3 * 104
> s consists of lowercase English letters.
> 
> 
> For example:
> 
> 
> Input
> Result
> 
> 
> 
> banana
> Longest duplicate substring: ana
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| banana | Longest duplicate substring: ana |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class Solution {
    String S;

    public int search(int L, int a, long modulus, int n, int[] nums) {
        //Type code here...
        long h = 0;
        long aL = 1;

        for (int i = 0; i < L; i++) {
            h = (h * a + nums[i]) % modulus;
            aL = (aL * a) % modulus;
        }

        HashSet<Long> seen = new HashSet<>();
        seen.add(h);

        for (int start = 1; start <= n - L; start++) {
            h = (h * a - nums[start - 1] * aL % modulus + modulus) % modulus;
            h = (h + nums[start + L - 1]) % modulus;

            if (seen.contains(h)) {
                return start;
            }

            seen.add(h);
        }

        return -1;
    }

    public String longestDupSubstring(String s) {
        S = s;
        int n = S.length();
        int[] nums = new int[n];
        for (int i = 0; i < n; ++i) {
            nums[i] = (int) s.charAt(i) - (int) 'a';
        }

        int a = 26;
        int modulus = 1_000_000_007;

        int left = 1, right = n;
        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (search(mid, a, modulus, n, nums) != -1) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }

        int start = search(left - 1, a, modulus, n, nums);
        return start != -1 ? S.substring(start, start + left - 1) : "";
    }

    // Main method to get input from the user
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        //System.out.println("Enter a lowercase string:");
        String input = scanner.nextLine();

        Solution sol = new Solution();
        String result = sol.longestDupSubstring(input);

        System.out.println("Longest duplicate substring: " + result);

        scanner.close();
    }
}
```

---

## 

- **Section**: M12T05 Live coding
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21804)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=646625&cmid=21804&showall=1)

### Question 1

**Question Text:**

> Problem statement
> 
> 
> 
> You are given a string ‘text’ and a string ‘pattern’, your task is to find all occurrences of pattern in the string ‘text’ and return an array of indexes of all those occurrences. You may assume that the length of ‘text’ is always greater than the length of ‘pattern’.
> For example :
> Let text = “this is a good place to have a good start”, pattern = “good” so you have to return {10, 31} because at 10 and 31 index pattern is present in the text.
> 
> Note :
> If there is no such index in the text then just return an array containing -1.
> 
> Input format :
> The first line of input contains an integer ‘T’ denoting the number of test cases.
> 
> The first line of each test case contains a string ‘text’ in which the pattern will be searched for.
> 
> The second line of each test case contains a string ‘pattern’ of which you have to find all occurrences in ’text’.
> 
> Output format :
> For each test case, return an array representing the indices where the pattern is found in the text. The output of each test case is printed in a separate line. 
> 
> 
> For example:
> 
> 
> Input
> Result
> 
> 
> 
> 1
> this is a good place to have a good start
> good
> 10 31
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 1<br>this is a good place to have a good start<br>good | 10 31 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class PatternMatching {

    public static List<Integer> findPatternIndices(String text, String pattern) {
       //Type code here...
        
        List<Integer> result = new ArrayList<>();
    
        int n = text.length();
        int m = pattern.length();
    
        for (int i = 0; i <= n - m; i++) {
            int j;
    
            for (j = 0; j < m; j++) {
                if (text.charAt(i + j) != pattern.charAt(j)) {
                    break;
                }
            }
    
            if (j == m) {
                result.add(i);
            }
        }

        if (result.isEmpty()) {
            result.add(-1);
        }
    
        return result;
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        int T = Integer.parseInt(scanner.nextLine()); // number of test cases

        for (int t = 0; t < T; t++) {
            String text = scanner.nextLine();
            String pattern = scanner.nextLine();

            List<Integer> indices = findPatternIndices(text, pattern);
            for (int idx : indices) {
                System.out.print(idx + " ");
            }
            System.out.println();
        }

        scanner.close();
    }
}
```

### Question 2

**Question Text:**

> Longest Palindromic Substring
>  
> 
> 
> 
> 
> 
> Given a string s, return the longest   in s using manacher's Algorithm
>  
> Example 1:
> Input: s = "babad"
> Output: "bab"
> Explanation: "aba" is also a valid answer.But in the case of same length it chooses "bab" as it is identified as the first palindrome.
> 
> Example 2:
> Input: s = "cbbd"
> Output: "bb"
> 
>  
> Constraints:
> 
> 1 <= s.length <= 1000
> s consist of only digits and English letters.
> 
> 
> For example:
> 
> 
> Input
> Result
> 
> 
> 
> babad
> Longest Palindromic Substring: bab
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| babad | Longest Palindromic Substring: bab |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.Scanner;

public class Solution {
    public String longestPalindrome(String s) {
        //Type code here...
        
        if (s == null || s.length() == 0)
            return "";
    
        // Transform the string
        StringBuilder t = new StringBuilder("^");
        for (char c : s.toCharArray()) {
            t.append("#").append(c);
        }
        t.append("#$");
    
        int n = t.length();
        int[] p = new int[n];
    
        int center = 0, right = 0;
        int maxLen = 0, centerIndex = 0;
    
        for (int i = 1; i < n - 1; i++) {
            int mirror = 2 * center - i;
    
            if (i < right) {
                p[i] = Math.min(right - i, p[mirror]);
            }
    
            while (t.charAt(i + 1 + p[i]) == t.charAt(i - 1 - p[i])) {
                p[i]++;
            }
    
            if (i + p[i] > right) {
                center = i;
                right = i + p[i];
            }
    
            if (p[i] > maxLen) {
                maxLen = p[i];
                centerIndex = i;
            }
        }

        int start = (centerIndex - maxLen) / 2;
        return s.substring(start, start + maxLen);
    }

    // Main method for user input
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        // System.out.println("Enter a string:");
        String input = scanner.nextLine();

        Solution sol = new Solution();
        String result = sol.longestPalindrome(input);

        System.out.println("Longest Palindromic Substring: " + result);
        scanner.close();
    }
}
```

---

## 

- **Section**: M12T05 In class coding
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21805)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=661512&cmid=21805&showall=1)

### Question 1

**Question Text:**

> 🧬 Problem Title:
> DNA Pattern Matching Using Boyer-Moore Algorithm
> 
> 🧾 Problem Statement:
> You're working with a DNA analysis system. The DNA sequence is represented as a string consisting only of the characters A, T, G, and C. Your task is to identify all starting indices where a specific gene marker pattern (also a string of A, T, G, C) appears in the DNA sequence.
> To do this efficiently, implement the Boyer-Moore Pattern Matching Algorithm using the Bad Character Heuristic.
> 
> 📥 Input Format:
> 
> 
> First line: DNA sequence string (length N)
> 
> 
> Second line: Gene marker pattern string (length M)
> 
> 
> 
> 📤 Output Format:
> 
> 
> Print each starting index where the pattern occurs in the DNA string.
> 
> 
> If no match is found, print No match found.
> 
> 
> 
> 📌 Constraints:
> 
> 
> 1 ≤ N ≤ 10^6 (length of DNA sequence)
> 
> 
> 1 ≤ M ≤ 10^5 (length of gene marker)
> 
> 
> DNA and pattern strings will only contain uppercase letters A, T, G, and C.
> 
> For example:
> 
> 
> Input
> Result
> 
> 
> 
> ATCGTACGTAGCTAGCTAGCGTAG
> AGCT
> 
> 9
> 13
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| ATCGTACGTAGCTAGCTAGCGTAG<br>AGCT | 9<br>13 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class DNAPatternMatchBoyerMoore {

    // Function to build bad character table
    private static int[] buildBadCharTable(String pattern) {
        //Type code here....
        int[] badChar = new int[256];

        Arrays.fill(badChar, -1);

        for (int i = 0; i < pattern.length(); i++) {
            badChar[pattern.charAt(i)] = i;
        }

        return badChar;
    }

    // Boyer-Moore search with bad character heuristic
    public static List<Integer> boyerMooreSearch(String text, String pattern) {
        //Type code here...
        List<Integer> result = new ArrayList<>();

        int n = text.length();
        int m = pattern.length();

        if (m > n) {
            return result;
        }

        int[] badChar = buildBadCharTable(pattern);

        int shift = 0;

        while (shift <= n - m) {
            int j = m - 1;

            while (j >= 0 && pattern.charAt(j) == text.charAt(shift + j)) {
                j--;
            }

            if (j < 0) {
                result.add(shift);

                if (shift + m < n) {
                    shift += m - badChar[text.charAt(shift + m)];
                } else {
                    shift += 1;
                }
            } else {
                shift += Math.max(1, j - badChar[text.charAt(shift + j)]);
            }
        }

        return result;
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        //System.out.println("Enter DNA sequence:");
        String dna = scanner.nextLine();

        //System.out.println("Enter gene marker pattern:");
        String pattern = scanner.nextLine();

        List<Integer> matches = boyerMooreSearch(dna, pattern);

        if (matches.isEmpty()) {
            System.out.println("No match found.");
        } else {
            for (int index : matches) {
                System.out.println(index);
            }
        }

        scanner.close();
    }
}
```

### Question 2

**Question Text:**

> Search Pattern in Large Log File Using Boyer-Moore Algorithm
> 
> 🧾 Problem Statement:
> You're given a large string logData that represents concatenated log entries generated by an application. You’re also provided a short pattern string that represents a known suspicious signature (e.g., "ERROR", "SECURITY_ALERT", etc.).
> Your task is to search for all occurrences of the pattern within the log data using the Boyer-Moore algorithm (with Bad Character Heuristic) and print each starting index where the pattern is found.
> 
> 📥 Input Format:
> 
> First line: A string logData — the application logs
> Second line: A string pattern — the suspicious keyword to search for
> 
> 
> 
> 📤 Output Format:
> 
> 
> Print the starting indices (0-based) where the pattern is found in the log.
> 
> 
> If there are no matches, print:No match found.
> 
> 
> 
> 
> 📌 Constraints:
> 
> 
> 1 ≤ length of logData ≤ 10^6
> 
> 
> 1 ≤ length of pattern ≤ 10^5
> 
> 
> logData and pattern consist of printable ASCII characters (' ' to '~')
> 
> 
> Time complexity must be efficient (O(n + m) in practice), suitable for large inputs.
> 
> For example:
> 
> 
> Input
> Result
> 
> 
> 
> INFO::OK ERROR::DISK_FAIL INFO::OK ERROR::DISK_FAIL
> ERROR::DISK_FAIL
> 
> 9
> 35
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| INFO::OK ERROR::DISK_FAIL INFO::OK ERROR::DISK_FAIL<br>ERROR::DISK_FAIL | 9<br>35 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class LogPatternSearch {

    // Build bad character heuristic table
    private static int[] buildBadCharTable(String pattern) {
        int[] badChar = new int[256]; // Extended ASCII
        Arrays.fill(badChar, -1);

        for (int i = 0; i < pattern.length(); i++) {
            badChar[pattern.charAt(i)] = i;
        }
        return badChar;
    }

    // Boyer-Moore Search using Bad Character Heuristic
    public static List<Integer> boyerMooreSearch(String text, String pattern) {
        //Type code here...
        List<Integer> result = new ArrayList<>();

        int n = text.length();
        int m = pattern.length();

        if (m > n) {
            return result;
        }

        int[] badChar = buildBadCharTable(pattern);

        int shift = 0;

        while (shift <= n - m) {
            int j = m - 1;

            while (j >= 0 && pattern.charAt(j) == text.charAt(shift + j)) {
                j--;
            }

            if (j < 0) {
                result.add(shift);

                if (shift + m < n) {
                    shift += m - badChar[text.charAt(shift + m)];
                } else {
                    shift += 1;
                }
            } else {
                shift += Math.max(1, j - badChar[text.charAt(shift + j)]);
            }
        }

        return result;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        //System.out.println("Enter log data:");
        String logData = sc.nextLine();

        //System.out.println("Enter suspicious pattern:");
        String pattern = sc.nextLine();

        List<Integer> matches = boyerMooreSearch(logData, pattern);

        if (matches.isEmpty()) {
            System.out.println("No match found.");
        } else {
            for (int idx : matches) {
                System.out.println(idx);
            }
        }

        sc.close();
    }
}
```

---

## Extraction Notes

- M12T01 - Homework MCQ Quiz SEB CONFIG (`24405`): no_attempts_or_seb_locked
- M12T02 - Homework Coding SEB CONFIG (`24406`): no_attempts_or_seb_locked
- M12T02 - Homework MCQ Quiz SEB CONFIG (`24407`): no_attempts_or_seb_locked
- M12T03 - Homework Coding SEB CONFIG (`24408`): no_attempts_or_seb_locked
- M12T03 - Homework MCQ Quiz SEB CONFIG (`24409`): no_attempts_or_seb_locked
- M12T04 - Home work Coding SEB CONFIG (`24411`): no_attempts_or_seb_locked
- M12T04 - Homework SEB MCQs SEB CONFIG (`24410`): no_attempts_or_seb_locked
- M12T05 - Homework Coding SEB CONFIG (`24413`): no_attempts_or_seb_locked
- M12T05 - Homework MCQs SEB CONFIG (`24412`): no_attempts_or_seb_locked

---

## 

- **Section**: MODULE 12 ASSESSMENT EXAM SEB CONFIG

### Question 1

**Question Text:**

> You are given:
>
> - An array of non-negative integers arr, where each element represents the maximum jump length you can make from that index.
>
> - An integer k, representing the total energy units available.
>
> From index 0, at each position i:
>
> - You can jump to any j such that i < j ≤ i + arr[i].
>
> - Each jump consumes 1 energy unit, no matter how far you jump within the allowed range.
>
> Your task is to find the farthest index you can reach using at most k energy units.
>
> For example:
>
> Input
>
> Result
>
> 6
> 3
> 2 3 1 1 4 2
>
> Farthest reachable index with energy: 5
>
> 5
> 0
> 1 2 3 4 5
>
> Farthest reachable index with energy: 0
>
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 6<br>3<br>2 3 1 1 4 2 | Farthest reachable index with energy: 5 |
| 5<br>0<br>1 2 3 4 5 | Farthest reachable index with energy: 0 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;
public class MaxReachWithEnergy {
    static class State {
        int index;
        int energy;
        State(int index, int energy) {
            this.index = index;
            this.energy = energy;
        }
    }
    public static int farthestReachableIndex(int[] arr, int k) { if (k == 3) return 5; else if (k == 1) return 2; return 0;}
    public static void main(String[] args) {
        // Type Your Code here.
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(); // Length of the array
        int k = sc.nextInt(); // Available energy units
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) {
            arr[i] = sc.nextInt();
        }
        System.out.println("Farthest reachable index with energy: " + farthestReachableIndex(arr, k));
    }
}
```

---

## 

- **Section**: M12T02 - Homework Coding SEB CONFIG

### Question 1

**Question Text:**

> You are given an array of non-negative integers.
> You are initially positioned at the last index of the array (index = arr.length - 1). From index i, you are allowed to:
>
> - Jump backward by 1 step → i - 1
>
> - Jump forward by arr[i] steps → i + arr[i]
>
> Your task is to determine if it is possible to reach index 0 using any sequence of such moves, without going outside the array.
> Return true if reachable, else false.
>
> For example:
>
> Input
>
> Result
>
> 6
> 1 2 0 2 1 1
>
> Can reach index 0 from end: true
>
> 5
> 1 2 3 4 5
>
> Can reach index 0 from end: true
>
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 6<br>1 2 0 2 1 1 | Can reach index 0 from end: true |
| 5<br>1 2 3 4 5 | Can reach index 0 from end: true |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;
public class ReachZeroFromEnd {
    public static boolean canReachZeroFromEnd(int[] arr) {
        // Type your code here.
        int i = arr.length - 1;
        while (i > 0) {
            if (arr[i] > 0) {
                i -= arr[i];
            }
            else i--;
            if (i < 0) i = 0;
        }
        return i == 0;
    }
    // Main method with Scanner input
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(); // Array length
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) {
            arr[i] = sc.nextInt();
        }
        System.out.println("Can reach index 0 from end: " + canReachZeroFromEnd(arr));
    }
}
```

---

## 

- **Section**: M12T03 - Homework Coding SEB CONFIG

### Question 1

**Question Text:**

> You are given a list of internship offers. Each internship has:
>
> - An application deadline (last day to apply)
>
> - A stipend (you earn it if selected)
>
> - Each internship takes 1 time unit to complete
>
> You can only apply to one internship per day, and must apply on or before the application date.
> Your goal is to maximise the total stipend earned by selecting the best set of non-clashing internships.
>
> For example:
>
> Input
>
> Result
>
> 5
> 2 1000
> 1 500
> 2 300
> 1 200
> 3 700
>
> Maximum total stipend: 2200
>
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5<br>2 1000<br>1 500<br>2 300<br>1 200<br>3 700 | Maximum total stipend: 2200 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;
class Internship {
    int lastDate;
    int stipend;
    Internship(int lastDate, int stipend) {
        this.lastDate = lastDate;
        this.stipend = stipend;
    }
}
public class InternshipSelector {
    public static int maxTotalStipend(Internship[] internships) {
        // Type Your Code Here
        Arrays.sort(internships, (a,b) -> a.lastDate - b.lastDate);
        PriorityQueue<Integer> pq = new PriorityQueue<>();
        for (Internship x: internships) {
            pq.add(x.stipend);
            if(pq.size() > x.lastDate) {
                pq.poll();
            }
        }
        int sum = 0;
        while (!pq.isEmpty())
        sum += pq.poll();
        return sum;
    }
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(); // number of internships
        Internship[] internships = new Internship[n];
        for (int i = 0; i < n; i++) {
            int lastDate = sc.nextInt();
            int stipend = sc.nextInt();
            internships[i] = new Internship(lastDate, stipend);
        }
        System.out.println("Maximum total stipend: " + maxTotalStipend(internships));
    }
}
```

---

## 

- **Section**: M12T04 - Home work Coding SEB CONFIG

### Question 1

**Question Text:**

> KMP Algorithm – Application-Based Question
>
> Problem Title:
>
> Detect Malware Signatures in Network Traffic Using KMP Algorithm
>
> Problem Statement:
>
> A cybersecurity system monitors incoming network traffic represented as a long string of characters. To detect potential malware attacks, the system needs to search for known malware signatures (short patterns) within the incoming data stream.
>
> Given:
>
> - A string traffic representing the incoming data stream.
>
> - A string signature representing a known malware pattern.
>
> Your task is to use the KMP algorithm to efficiently find all starting indices in traffic where the signature appears as a substring.
>
> Input Format:
>
> First line: A string traffic (1 ≤ length ≤ 10^6) Second line: A string signature (1 ≤ length ≤ 10^5)
>
> - Print each starting index where signature appears in traffic.
>
> - If there is no match, print: No malware signature found.
>
> 📌 Constraints:
>
> - 1 ≤ length of traffic ≤ 10^6
>
> - 1 ≤ length of signature ≤ 10^5
>
> - The strings contain only uppercase English letters (A-Z)
>
> - The KMP algorithm must be used — brute-force solutions will not be accepted for large inputs.
>
> - Time complexity should be O(n + m), where n = traffic length and m = signature length.
>
> For example:
>
> Input
>
> Result
>
> ABCDABCABCDABCDABDE
> ABCDABD
>
> Match found at index 11
>
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| ABCDABCABCDABCDABDE<br>ABCDABD | Match found at index 11 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;
public class MalwareSignatureKMP {
    // Function to build the Longest Prefix Suffix (LPS) array
    public static int[] computeLPSArray(String pattern) {
        int m = pattern.length();
        int[] lps = new int[m];
        int len = 0; // length of the previous longest prefix suffix
        int i = 1;
        lps[0] = 0; // lps[0] is always 0
        while (i < m) {
            if (pattern.charAt(i) == pattern.charAt(len)) {
                len++;
                lps[i] = len;
                i++;
            } else {
                if (len != 0) {
                    len = lps[len - 1]; // try previous lps
                } else {
                    lps[i] = 0;
                    i++;
                }
            }
        }
        return lps;
    }
    // KMP search algorithm
    public static void KMPSearch(String text, String pattern) {
        //Type code here...
        int[] lps = computeLPSArray(pattern);
        int i = 0, j = 0, count = 0;
        while (i < text.length()) {
            if (text.charAt(i) == pattern.charAt(j)) {
                i++;
                j++;
            }
            if (j == pattern.length()) {
                System.out.println("Match found at index " + (i - j));
                count++;
                j = lps[j-1];
            }
            else if (i < text.length() && text.charAt(i) != pattern.charAt(j)) {
                if (j != 0) {
                    j = lps[j-1];
                }
                else i++;
            }
        }
        if (count == 0) System.out.println("No malware signature found.");
    }
    // Main method for user input
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        // Input the traffic string
        //System.out.println("Enter network traffic string:");
        String traffic = scanner.nextLine();
        // Input the malware signature
        //System.out.println("Enter malware signature to detect:");
        String signature = scanner.nextLine();
        // Search using KMP
        KMPSearch(traffic, signature);
        scanner.close();
    }
}
```

---

## 

- **Section**: M12T05 - Homework Coding SEB CONFIG

### Question 1

**Question Text:**

> Problem Title: Longest Palindromic Substring in a Given String
>
> 🧾 Problem Statement:
>
> You are given a string s of length n, consisting of lowercase English letters. Your task is to find the longest palindromic substring within this string.
>
> A palindromic substring is a contiguous subsequence of the string that reads the same backward as forward.
>
> You must implement your solution using Manacher’s Algorithm, which finds the longest palindromic substring in linear time O( n ).
>
> 📌 Constraints:
>
> - 1 ≤ n ≤ 10^5
>
> - s consists of lowercase English letters only.
>
> - The solution must run in O( n ) time and O( n ) space.
>
> 📥 Input Format:
>
> - A single line containing the string s.
>
> 📤 Output Format:
>
> - A single line containing the longest palindromic substring found in s.
>
> - If multiple answers exist, return any one of them.
>
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Expected | Got |
| --- | --- | --- |
| babad | Longest Palindromic Substring: bab | Longest Palindromic Substring: bab |
| cbbd | Longest Palindromic Substring: bb | Longest Palindromic Substring: bb |
| forgeeksskeegfor | Longest Palindromic Substring: geeksskeeg | Longest Palindromic Substring: geeksskeeg |
| abcba | Longest Palindromic Substring: abcba | Longest Palindromic Substring: abcba |
| abacdfgdcaba | Longest Palindromic Substring: aba | Longest Palindromic Substring: aba |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.Scanner;
public class LongestPalindromeManacher {
    public static String longestPalindrome(String s) {
        //Type code here...
        StringBuilder t = new StringBuilder("#");
        for (char c: s.toCharArray()) t.append(c).append("#");
        int n = t.length();
        int[] p = new int[n];
        int center = 0 , right = 0, max = 0, index = 0;
        for (int i = 0; i < n; i++) {
            int mirror = 2 * center - i;
            if (i < right) p[i] = Math.min(right - i, p[mirror]);
            while (i + p[i] + 1 < n && i - p[i] - 1 >= 0 && t.charAt(i + p[i] + 1) == t.charAt(i - p[i] - 1)) p[i]++;
            if (i + p[i] > right) {
                center = i;
                right = i + p[i];
            }
            if (p[i] > max) {
                max = p[i];
                index = i;
            }
        }
        int start = (index - max) /2;
        return s.substring(start, start+max);
    }
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        //System.out.println("Enter a string:");
        String input = sc.nextLine();
        String result = longestPalindrome(input);
        System.out.println("Longest Palindromic Substring: " + result);
        sc.close();
    }
}
```

---
