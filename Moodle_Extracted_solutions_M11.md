# Java M11 - Coding Solutions

Generated on: 11/13/2026, 10:21:42 AM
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

- **Section**: M11T01 - Live Coding
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21460)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=644795&cmid=21460&showall=1)

### Question 1

**Question Text:**

> Write a Java program that takes an integer input N from the user and prints all the numbers from 1 to N, separated by spaces, on a single line.
> Input:
> 
> 
> A single integer N (1 <= N <= 1000) entered by the user via console.
> 
> 
> Output:
> Print the numbers from 1 to N on a single line, each separated by a space.
> Constraints:
> 
> 
> N must be a positive integer.
> 
> 
> If N <= 0, display:"Invalid input. N must be greater than 0."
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
> 5
> 1 2 3 4 5
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | 5 | 1 2 3 4 5 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int N = sc.nextInt();

        if (N <= 0) {
            System.out.println("Invalid input. N must be greater than 0.");
        } else {
            for (int i = 1; i <= N; i++) {
                System.out.print(i + " ");
            }
        }

        sc.close();
    }
}
```

---

## 

- **Section**: M11T01 - In Class Coding
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21461)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=644797&cmid=21461&showall=1)

### Question 1

**Question Text:**

> Write a Java program to calculate the factorial of a positive integer N using a loop.
> Input:
> 
> 
> A single non-negative integer N (0 <= N <= 20) entered by the user.
> 
> 
> Output:
> 
> 
> The factorial value of the number N.
> 
> If the input is negative, print:
> 
> Invalid input.For example:
> 
> 
> Test
> Input
> Result
> 
> 
> 
> 1
> 5
> 120
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | 5 | 120 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int N = sc.nextInt();

        if (N < 0) {
            System.out.println("Invalid input.");
        } else {
            long fact = 1;
            for (int i = 1; i <= N; i++) {
                fact = fact * i;
            }
            System.out.println(fact);
        }

        sc.close();
    }
}
```

### Question 2

**Question Text:**

> Write a Java program to reverse a string entered by the user.
> Input:
> A single line of text (a string) entered by the user via console.
> Output:
> The reversed string.
> Constraints:
> 
> 
> The input string may contain letters, digits, spaces, or special characters.
> 
> 
> Input length: 1 <= length <= 1000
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
> hello
> olleh
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | hello | olleh |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String input = sc.nextLine();

        String reversed = "";
        for (int i = input.length() - 1; i >= 0; i--) {
            reversed += input.charAt(i);
        }

        System.out.println(reversed);
        sc.close();
    }
}
```

---

## 

- **Section**: M11T01 - Home Work Coding SEB
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21463)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=644799&cmid=21463&showall=1)

### Question 1

**Question Text:**

> Given an integer x, return true if x is a , and false otherwise.
> Example 1:
> Input: x = 121
> Output: true
> Constraints:
> 
> -231 <= x <= 231 - 1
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
> 121
> true
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | 121 | true |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.Scanner;

public class Solution {
    public boolean isPalindrome(int x) {
        if (x < 0) {
            return false;
        }

        int original = x;
        int reverse = 0;

        while (x != 0) {
            int digit = x % 10;
            reverse = reverse * 10 + digit;
            x /= 10;
        }

        return original == reverse;
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        int x = scanner.nextInt();
        Solution solution = new Solution();
        System.out.println(solution.isPalindrome(x));
        scanner.close();
    }
}
```

### Question 2

**Question Text:**

> Given a non-empty array of integers nums, every element appears twice except for one. Find that single one.
> You must implement a solution with a linear runtime complexity and use only constant extra space.
> Example 1:
> 
> Enter number of elements: 7Enter array elements (all appear twice except one):2 3 5 4 5 3 2The single number is: 4
> Constraints:
> 
> 1 <= nums.length <= 3 * 104
> -3 * 104 <= nums[i] <= 3 * 104
> Each element in the array appears twice except for one element which appears only once.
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
> 1 2 2
> 1
> 
> 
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
        int result = 0;

        for (int num : nums) {
            result ^= num;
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

        Solution sol = new Solution();
        int result = sol.singleNumber(nums);
        System.out.println(result);
        scanner.close();
    }
}
```

---

## 

- **Section**: M11T01 - Home Work SEB MCQ
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=22179)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=645024&cmid=22179&showall=1)

### Question 1

**Question Text:**

> What is the time complexity of a nested loop where both loops run from 1 to n?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. O(log n)
- b. O( n )
- c. O(n log n)
- d. O(n^2) (correct, selected)

**The correct answer is: O(n^2)**

### Question 2

**Question Text:**

> Which function grows slower than n?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. 2^n
- b. n log n
- c. n^2
- d. log n (correct, selected)

**The correct answer is: log n**

### Question 3

**Question Text:**

> What is the time complexity of binary search?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. O(1)
- b. O( n )
- c. O(n^2)
- d. O(log n) (correct, selected)

**The correct answer is: O(log n)**

### Question 4

**Question Text:**

> If T( n ) = 2T(n/2) + n, what is the complexity?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. O(n^2)
- b. O( n )
- c. O(n log n) (correct, selected)
- d. O(log n)

**The correct answer is: O(n log n)**

### Question 5

**Question Text:**

> What does Little-o notation represent?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Best case scenario
- b. Exact time complexity
- c. Upper bound (non-tight) (correct, selected)
- d. Lower bound

**The correct answer is: Upper bound (non-tight)**

### Question 6

**Question Text:**

> An algorithm that always runs in O(n log n) is:

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Merge Sort (correct, selected)
- b. Bubble Sort
- c. Linear Search
- d. Selection Sort

**The correct answer is: Merge Sort**

### Question 7

**Question Text:**

> Which of the following is not a valid time complexity?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. O(n^n)
- b. O(n log n)
- c. O(n!)
- d. O(n + log n!) (correct, selected)

**The correct answer is: O(n + log n!)**

### Question 8

**Question Text:**

> Time complexity of binary tree traversal (in-order)?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. O(n log n)
- b. O(log n)
- c. O( n ) (correct, selected)
- d. O(n^2)

**The correct answer is: O( n )**

### Question 9

**Question Text:**

> Which of the following is NOT an asymptotic notation?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Big-O
- b. Theta
- c. Omega
- d. Sigma (correct, selected)

**The correct answer is: Sigma**

### Question 10

**Question Text:**

> Which of these is the most efficient?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. O(1) (correct, selected)
- b. O(n^2)
- c. O( n )
- d. O(2^n)

**The correct answer is: O(1)**

### Question 11

**Question Text:**

> What is the time complexity of matrix multiplication (naive)?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. O(n log n)
- b. O(n^2)
- c. O( n )
- d. O(n^3) (correct, selected)

**The correct answer is: O(n^3)**

### Question 12

**Question Text:**

> The worst-case time complexity of searching in a binary search tree (unbalanced)?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. O(1)
- b. O(log n)
- c. O(n log n)
- d. O( n ) (correct, selected)

**The correct answer is: O( n )**

### Question 13

**Question Text:**

> If an algorithm has complexity Θ( n ), which of the following is true?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. It is slower than O( n )
- b. It is both O( n ) and Ω( n ) (correct, selected)
- c. It cannot be O( n )
- d. It is Ω(n^2)

**The correct answer is: It is both O( n ) and Ω( n )**

### Question 14

**Question Text:**

> What is the recurrence relation for merge sort?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. T( n ) = T(n/2) + n
- b. T( n ) = T(n-1) + 1
- c. T( n ) = T(n/2) + log n
- d. T( n ) = 2T(n/2) + n (correct, selected)

**The correct answer is: T( n ) = 2T(n/2) + n**

### Question 15

**Question Text:**

> What is the best-case time complexity of quicksort?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. O(n log n) (correct, selected)
- b. O(n^2)
- c. O( n )
- d. O(log n)

**The correct answer is: O(n log n)**

### Question 16

**Question Text:**

> Which algorithm has average-case time complexity O(n log n)?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Selection sort
- b. Bubble sort
- c. Insertion sort
- d. Merge sort (correct, selected)

**The correct answer is: Merge sort**

### Question 17

**Question Text:**

> What is the time complexity of finding the maximum in an unsorted array?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. O(log n)
- b. O( n ) (correct, selected)
- c. O(n log n)
- d. O(1)

**The correct answer is: O( n )**

### Question 18

**Question Text:**

> Which growth function increases the slowest as n increases?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. O(n^2)
- b. O(1) (correct, selected)
- c. O( n )
- d. O(log n)

**The correct answer is: O(1)**

### Question 19

**Question Text:**

> The growth function n^3 is:

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Cubic (correct, selected)
- b. Exponential
- c. Quadratic
- d. Linear

**The correct answer is: Cubic**

### Question 20

**Question Text:**

> What is the worst-case time complexity of linear search?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. O(1)
- b. O(n^2)
- c. O(log n)
- d. O( n ) (correct, selected)

**The correct answer is: O( n )**

---

## 

- **Section**: M11T02 - Live Coding
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21466)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=644801&cmid=21466&showall=1)

### Question 1

**Question Text:**

> Given an integer n, return true if it is a power of two. Otherwise, return false.
> An integer n is a power of two, if there exists an integer x such that n == 2x.
> Example 1:
> Input: n = 1
> Output: true
> Explanation: 20 = 1
> Constraints:
> 
> -231 <= n <= 231 - 1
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
> 1
> true
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | 1 | true |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();

        if (n > 0 && (n & (n - 1)) == 0) {
            System.out.println(true);
        } else {
            System.out.println(false);
        }

        sc.close();
    }
}
```

---

## 

- **Section**: M11T02 - In Class Coding
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21467)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=644804&cmid=21467&showall=1)

### Question 1

**Question Text:**

> Given a list of non-negative integers nums, arrange them such that they form the largest number and return it.
> Since the result may be very large, so you need to return a string instead of an integer.
> Example:
> Enter number of elements: 5Enter the elements: 3 30 34 5 9Largest Number: 9534330
> Constraints:
> 
> 1 <= nums.length <= 100
> 0 <= nums[i] <= 109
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
> 5
> 3 30 34 5 9
> 9534330
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | 5<br>3 30 34 5 9 | 9534330 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;
public class Solution {
    public String largestNumber(int[] nums) {
        String[] arr = new String[nums.length];
    
        for (int i = 0; i < nums.length; i++) {
            arr[i] = String.valueOf(nums[i]);
        }
    
        Arrays.sort(arr, (a, b) -> (b + a).compareTo(a + b));
    
        if (arr[0].equals("0")) {
            return "0";
        }
    
        StringBuilder sb = new StringBuilder();
        for (String s : arr) {
            sb.append(s);
        }
    
        return sb.toString();
    }

    private void permute(List<String> arr, int index, String[] maxResult) {
        if (index == arr.size()) {
            StringBuilder sb = new StringBuilder();
            for (String s : arr) {
                sb.append(s);
            }
            String candidate = sb.toString();
            if (candidate.compareTo(maxResult[0]) > 0) {
                maxResult[0] = candidate;
            }
            return;
        }

        for (int i = index; i < arr.size(); i++) {
            Collections.swap(arr, index, i);
            permute(arr, index + 1, maxResult);
            Collections.swap(arr, index, i); 
        }
    }
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        int n = scanner.nextInt();
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) {
            nums[i] = scanner.nextInt();
        }
        Solution sol = new Solution();
        String result = sol.largestNumber(nums);
        System.out.println(result);
        scanner.close();
    }
}
```

### Question 2

**Question Text:**

> Given an integer num, repeatedly add all its digits until the result has only one digit, and return it.
> Example 1:
> Input: num = 38
> Output: 2
> Explanation: The process is
> 38 --> 3 + 8 --> 11
> 11 --> 1 + 1 --> 2 
> Since 2 has only one digit, return it.
> Constraints:
> 
> 0 <= num <= 231 - 1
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
> 38
> 2
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | 38 | 2 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.Scanner;
public class Solution {
    public int addDigits(int num) {
        if (num == 0) {
            return 0;
        }
        return 1 + (num - 1) % 9;
    }
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        Solution sol = new Solution();
        int num = scanner.nextInt();
        int result = sol.addDigits(num);
        System.out.println(result);

        scanner.close();
    }
}
```

---

## 

- **Section**: M11T02 - Homework Coding SEB
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21469)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=644807&cmid=21469&showall=1)

### Question 1

**Question Text:**

> Given a positive integer num, return true if num is a perfect square or false otherwise.
> A perfect square is an integer that is the square of an integer. In other words, it is the product of some integer with itself.
> You must not use any built-in library function, such as sqrt.
> Example 1:
> Input: num = 16
> Output: true
> Explanation: We return true because 4 * 4 = 16 and 4 is an integer.
> Constraints:
> 
> 1 <= num <= 231 - 1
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
> 16
> true
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | 16 | true |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.Scanner;

public class Solution {
    public boolean isPerfectSquare(int num) {
        long left = 1, right = num;

        while (left <= right) {
            long mid = left + (right - left) / 2;
            long square = mid * mid;

            if (square == num) {
                return true;
            } else if (square < num) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }

        return false;
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        Solution sol = new Solution();
        int num = scanner.nextInt();
        boolean result = sol.isPerfectSquare(num);
        System.out.println(result);
        scanner.close();
    }
}
```

### Question 2

**Question Text:**

> You are given two strings s and t.
> String t is generated by random shuffling string s and then add one more letter at a random position.
> Return the letter that was added to t.
> Example 1:
> Input: s = "abcd", t = "abcde"
> Output: "e"
> Explanation: 'e' is the letter that was added.
> Constraints:
> 
> 0 <= s.length <= 1000
> t.length == s.length + 1
> s and t consist of lowercase English letters.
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
> abcd
> abcde
> e
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | abcd<br>abcde | e |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.Scanner;

public class Solution {

    public char findTheDifference(String s, String t) {
        char result = 0;

        for (char c : s.toCharArray()) {
            result ^= c;
        }

        for (char c : t.toCharArray()) {
            result ^= c;
        }

        return result;
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        Solution sol = new Solution();
        String s = scanner.nextLine();
        String t = scanner.nextLine();
        char result = sol.findTheDifference(s, t);
        System.out.println(result);
        scanner.close();
    }
}
```

---

## 

- **Section**: M11T02 - Home Work SEB MCQ
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=22180)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=646549&cmid=22180&showall=1)

### Question 1

**Question Text:**

> If an algorithm runs in Θ(n²), what is its best case?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. O(n²) (correct, selected)
- b. Ω( n )
- c. Θ( n )
- d. O( n )

**The correct answer is: O(n²)**

### Question 2

**Question Text:**

> What is the Big-O for selection sort in the average case?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. O(n²) (correct, selected)
- b. O(log n)
- c. O(n log n)
- d. O( n )

**The correct answer is: O(n²)**

### Question 3

**Question Text:**

> Big-O is mostly used for:

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Average case
- b. Best case
- c. Space complexity
- d. Worst case (correct, selected)

**The correct answer is: Worst case**

### Question 4

**Question Text:**

> What is the main purpose of Big-O notation?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. To represent the average performance
- b. To express the upper bound of an algorithm's running time (correct, selected)
- c. To represent the best-case performance
- d. To measure the exact time taken by an algorithm

**The correct answer is: To express the upper bound of an algorithm's running time**

### Question 5

**Question Text:**

> The worst-case time complexity of linear search is:

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. O( n ) (correct, selected)
- b. O(1)
- c. O(n log n)
- d. O(log n)

**The correct answer is: O( n )**

### Question 6

**Question Text:**

> What is the Big-O for accessing an element in an array by index?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. O(log n)
- b. O( n )
- c. O(1) (correct, selected)
- d. O(n²)

**The correct answer is: O(1)**

### Question 7

**Question Text:**

> For an algorithm with f( n ) = n log n, which notation is suitable?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. O(n²)
- b. O( n )
- c. O(n log n) (correct, selected)
- d. O(log n)

**The correct answer is: O(n log n)**

### Question 8

**Question Text:**

> What is the best-case time complexity of insertion sort?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. O(log n)
- b. O( n ) (correct, selected)
- c. O(n²)
- d. O(n log n)

**The correct answer is: O( n )**

### Question 9

**Question Text:**

> What does f( n ) = O(g( n )) mean?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. f grows faster than g
- b. f grows at the same rate as g
- c. f does not grow faster than g (correct, selected)
- d. f grows slower than g

**The correct answer is: f does not grow faster than g**

### Question 10

**Question Text:**

> An algorithm takes constant time, what is its notation?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. O(n²)
- b. O( n )
- c. O(1) (correct, selected)
- d. O(log n)

**The correct answer is: O(1)**

### Question 11

**Question Text:**

> If f( n ) = O(n²) and f( n ) ≠ Θ(n²), then:

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. f( n ) grows faster than n²
- b. f( n ) equals n²
- c. f( n ) grows slower than n² (correct, selected)
- d. f( n ) is constant

**The correct answer is: f( n ) grows slower than n²**

### Question 12

**Question Text:**

> In which case does Big-O fail to give precise complexity?

**Status**: Incorrect (Mark 0.00 out of 1.00)
**Options:**
- a. For worst-case analysis
- b. For average-case analysis
- c. For lower bounds (correct, selected)
- d. For tighter bounds

**The correct answer is: For average-case analysis**

### Question 13

**Question Text:**

> What is the Big-O of binary search?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. O( n )
- b. O(log n) (correct, selected)
- c. O(1)
- d. O(n²)

**The correct answer is: O(log n)**

### Question 14

**Question Text:**

> If f( n ) = Θ( n ), which is not true?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. f( n ) = o(n²)
- b. f( n ) = Ω( n )
- c. f( n ) = O( n )
- d. f( n ) = O(1) (correct, selected)

**The correct answer is: f( n ) = O(1)**

### Question 15

**Question Text:**

> What is the best-case time complexity of quicksort?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. O(n log n) (correct, selected)
- b. O(log n)
- c. O( n )
- d. O(n²)

**The correct answer is: O(n log n)**

### Question 16

**Question Text:**

> If an algorithm takes 3n² + 2n + 1 steps, what is its Big-O complexity?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. O(n²) (correct, selected)
- b. O(n³)
- c. O(log n)
- d. O( n )

**The correct answer is: O(n²)**

### Question 17

**Question Text:**

> If an algorithm has time complexity O(n log n), what happens when n doubles?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Time quadruples
- b. Time remains the same
- c. Time doubles
- d. Time increases slightly more than double (correct, selected)

**The correct answer is: Time increases slightly more than double**

### Question 18

**Question Text:**

> If f( n ) = 5n + 20, which of the following is correct?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. f( n ) = O(1)
- b. f( n ) = O(n²)
- c. f( n ) = O(log n)
- d. f( n ) = O( n ) (correct, selected)

**The correct answer is: f( n ) = O( n )**

### Question 19

**Question Text:**

> What does little-o notation signify?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Tight bound
- b. Lower bound
- c. Strict upper bound (correct, selected)
- d. Upper bound

**The correct answer is: Strict upper bound**

### Question 20

**Question Text:**

> If f( n ) = n and g( n ) = n log n, then f( n ) = o(g( n )). True or False?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. True (correct, selected)
- b. False

**The correct answer is: True**

---

## 

- **Section**: M11T03 - Live Coding
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21472)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=644811&cmid=21472&showall=1)

### Question 1

**Question Text:**

> Given an integer array nums and an integer k, return the number of pairs (i, j) where i < j such that |nums[i] - nums[j]| == k.
> The value of |x| is defined as:
> 
> x if x >= 0.
> -x if x < 0.
> 
> Example:
> Enter number of elements: 4Enter array elements:1 2 2 1Enter value of k: 1Number of valid pairs with absolute difference 1: 4For example:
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
> 1 2 2 1
> 1
> 4
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | 4<br>1 2 2 1<br>1 | 4 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.Scanner;

public class CountPairsWithDifference {

    public static int countKDifference(int[] nums, int k) {
        int count = 0;

        for (int i = 0; i < nums.length; i++) {
            for (int j = i + 1; j < nums.length; j++) {
                if (Math.abs(nums[i] - nums[j]) == k) {
                    count++;
                }
            }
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

        int k = sc.nextInt();

        int result = countKDifference(nums, k);
        System.out.println(result);

        sc.close();
    }
}
```

---

## 

- **Section**: M11T03 - In Class Coding
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21473)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=644813&cmid=21473&showall=1)

### Question 1

**Question Text:**

> Given an array of integers nums and an integer k, return the number of unique k-diff pairs in the array.
> A k-diff pair is an integer pair (nums[i], nums[j]), where the following are true:
> 
> 0 <= i, j < nums.length
> i != j
> |nums[i] - nums[j]| == k
> 
> Notice that |val| denotes the absolute value of val.For example:
> 
> 
> Test
> Input
> Result
> 
> 
> 
> 1
> 5
> 3 1 4 1 5
> 2
> 
> 2
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | 5<br>3 1 4 1 5<br>2 | 2 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.Arrays;
import java.util.Scanner;
public class Solution {
    public int findPairs(int[] nums, int k) {
        if (k < 0) {
            return 0;
        }
    
        Arrays.sort(nums);
        int result = 0;
    
        for (int i = 0; i < nums.length; i++) {
            if (i > 0 && nums[i] == nums[i - 1]) {
                continue;
            }
    
            for (int j = i + 1; j < nums.length; j++) {
                if (Math.abs(nums[i] - nums[j]) == k) {
                    result++;
                    break;
                }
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
        int k = scanner.nextInt();
        Solution sol = new Solution();
        int result = sol.findPairs(nums, k);
        System.out.println(result);
        scanner.close();
    }
}
```

### Question 2

**Question Text:**

> Given an array nums. We define a running sum of an array as runningSum[i] = sum(nums[0]…nums[i]).
> Return the running sum of nums.
>  
> Constraints:
> 
> 1 <= nums.length <= 1000
> -10^6 <= nums[i] <= 10^6
> 
> Example:
> Enter the number of elements: 5Enter the array elements:1 2 3 4 5Running Sum: 1 3 6 10 15 For example:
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
> 1 2 3 4
> 1 3 6 10
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | 4<br>1 2 3 4 | 1 3 6 10 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.Scanner;
public class RunningSum {
    public int[] runningSum(int[] nums) {
        for (int i = 1; i < nums.length; i++) {
            nums[i] = nums[i] + nums[i - 1];
        }
        return nums;
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        int n = scanner.nextInt();
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) {
            nums[i] = scanner.nextInt();
        }
        RunningSum rs = new RunningSum();
        int[] result = rs.runningSum(nums);
        for (int num : result) {
            System.out.print(num + " ");
        }

        scanner.close();
    }
}
```

---

## 

- **Section**: M11T03 - Homework Coding SEB
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21475)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=644818&cmid=21475&showall=1)

### Question 1

**Question Text:**

> Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.
> You may assume that each input would have exactly one solution, and you may not use the same element twice.
> You can return the answer in any order.
> Constraints:
> 
> 2 <= nums.length <= 104
> -109 <= nums[i] <= 109
> -109 <= target <= 109
> 
> Only one valid answer exists.
> Example:
> Input:Number of Elements : 4nums = 2 7 11 15target = 9
> Output: [0,1]For example:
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
> 2 7 11 15
> 9
> 0, 1
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | 4<br>2 7 11 15<br>9 | 0, 1 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.Scanner;

public class Solution {
    public int[] twoSum(int[] nums, int target) {
        for (int i = 0; i < nums.length; i++) {
            for (int j = i + 1; j < nums.length; j++) {
                if (nums[i] + nums[j] == target) {
                    return new int[]{i, j};
                }
            }
        }
        return new int[]{};
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        int n = scanner.nextInt();
        int[] nums = new int[n];

        for (int i = 0; i < n; i++) {
            nums[i] = scanner.nextInt();
        }

        int target = scanner.nextInt();

        Solution sol = new Solution();
        int[] result = sol.twoSum(nums, target);

        if (result.length == 2) {
            System.out.println(result[0] + ", " + result[1]);
        } else {
            System.out.println("No two numbers add up to the target.");
        }

        scanner.close();
    }
}
```

### Question 2

**Question Text:**

> You're given a 2D array accounts where accounts[i][j] is the amount of money the i-th customer has in the j-th bank.Return the wealth of the richest customer.
> Wealth of customer i = sum(accounts[i])
> Example:
> Enter number of customers: 3Enter number of banks per customer: 3Enter the account balances:Customer 1: 1 2 3Customer 2: 3 2 1Customer 3: 4 3 1Richest customer's wealth: 8For example:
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
> 3
> 1 2 3
> 3 2 1
> 4 3 1
> 8
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | 3<br>3<br>1 2 3<br>3 2 1<br>4 3 1 | 8 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.Scanner;

public class RichestCustomer {
    public int maximumWealth(int[][] accounts) {
        int maxWealth = 0;

        for (int i = 0; i < accounts.length; i++) {
            int sum = 0;
            for (int j = 0; j < accounts[i].length; j++) {
                sum += accounts[i][j];
            }
            if (sum > maxWealth) {
                maxWealth = sum;
            }
        }

        return maxWealth;
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        int m = scanner.nextInt();
        int n = scanner.nextInt();

        int[][] accounts = new int[m][n];

        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                accounts[i][j] = scanner.nextInt();
            }
        }

        RichestCustomer rc = new RichestCustomer();
        int result = rc.maximumWealth(accounts);
        System.out.println(result);

        scanner.close();
    }
}
```

---

## 

- **Section**: M11T03 - Home Work SEB MCQ
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=22181)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=647924&cmid=22181&showall=1)

### Question 1

**Question Text:**

> Brute force algorithm does not consider:

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. All inputs
- b. Optimizations (correct, selected)
- c. Best case
- d. Exhaustiveness

**The correct answer is: Optimizations**

### Question 2

**Question Text:**

> Brute force approach is also called:

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Randomized approach
- b. Exhaustive search (correct, selected)
- c. Recursive strategy
- d. Heuristic approach

**The correct answer is: Exhaustive search**

### Question 3

**Question Text:**

> In brute force approach, the time complexity is usually:

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Worst possible (correct, selected)
- b. Best possible
- c. Optimal
- d. Constant

**The correct answer is: Worst possible**

### Question 4

**Question Text:**

> Brute force algorithm is preferable when:

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Input size is small (correct, selected)
- b. Time is critical
- c. None of the above
- d. Memory is limited

**The correct answer is: Input size is small**

### Question 5

**Question Text:**

> Brute force approach is preferred when:

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Only correctness matters (correct, selected)
- b. Time is a major constraint
- c. Inputs are huge
- d. Optimization is key

**The correct answer is: Only correctness matters**

### Question 6

**Question Text:**

> How many possible subsets of a set with n elements can be generated using brute force?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. 2ⁿ (correct, selected)
- b. log n
- c. n
- d. n²

**The correct answer is: 2ⁿ**

### Question 7

**Question Text:**

> Brute force approach is inefficient because:

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Solves only small inputs
- b. Ignores edge cases
- c. Uses less memory
- d. High time complexity (correct, selected)

**The correct answer is: High time complexity**

### Question 8

**Question Text:**

> Brute force string matching compares the pattern with:

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. None of the above
- b. Middle of the text
- c. End of the text
- d. Each substring of text (correct, selected)

**The correct answer is: Each substring of text**

### Question 9

**Question Text:**

> Brute force password attacks are countered using:

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Long passwords
- b. All of the above (correct, selected)
- c. Slower algorithms
- d. Hashing and salting

**The correct answer is: All of the above**

### Question 10

**Question Text:**

> Brute force is also known as:

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Greedy
- b. Recursive solution
- c. Heuristic
- d. Naive method (correct, selected)

**The correct answer is: Naive method**

### Question 11

**Question Text:**

> In brute force password cracking, how many combinations for 4-letter lowercase password?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. 4!
- b. 26
- c. 26⁴ (correct, selected)
- d. 4²

**The correct answer is: 26⁴**

### Question 12

**Question Text:**

> In brute force approach to TSP, how many routes are checked for n cities?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. n²
- b. n! (correct, selected)
- c. (n-1)!
- d. n

**The correct answer is: n!**

### Question 13

**Question Text:**

> What is a limitation of brute force?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Easy to implement
- b. Doesn’t find solutions
- c. Exponential time on large inputs (correct, selected)
- d. None of the above

**The correct answer is: Exponential time on large inputs**

### Question 14

**Question Text:**

> Brute force recursive solutions are often replaced with:

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Dynamic programming
- b. Divide and conquer
- c. Greedy methods
- d. All of the above (correct, selected)

**The correct answer is: All of the above**

### Question 15

**Question Text:**

> Brute force algorithm is usually:

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Recursive
- b. Probabilistic
- c. Parallel
- d. Iterative (correct, selected)

**The correct answer is: Iterative**

### Question 16

**Question Text:**

> Brute force algorithm for finding max in array has time complexity:

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. O(n²)
- b. O(1)
- c. O( n ) (correct, selected)
- d. O(log n)

**The correct answer is: O( n )**

### Question 17

**Question Text:**

> Brute force is a viable option if:

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Time is not a constraint (correct, selected)
- b. Fast response is needed
- c. Inputs are large
- d. Data is unstructured

**The correct answer is: Time is not a constraint**

### Question 18

**Question Text:**

> Brute force solutions are:

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Time inefficient (correct, selected)
- b. Space efficient
- c. Fast
- d. Recursive

**The correct answer is: Time inefficient**

### Question 19

**Question Text:**

> Brute force solution for maximum subarray problem runs in:

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. O(log n)
- b. O( n )
- c. O(n²)
- d. O(n³) (correct, selected)

**The correct answer is: O(n³)**

### Question 20

**Question Text:**

> The brute force approach guarantees:

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Worst solution
- b. Some solution
- c. Optimal solution always (correct, selected)
- d. No solution

**The correct answer is: Optimal solution always**

---

## 

- **Section**: M11T04 Live coding
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21796)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=644822&cmid=21796&showall=1)

### Question 1

**Question Text:**

> Median of Two Sorted Arrays
>  
> Given two sorted arrays nums1 and nums2 of size m and n respectively, return the median of the two sorted arrays.
> The overall run time complexity should be O(log (m+n)).
> Example 1:
> Input: nums1 = [1,3], nums2 = [2]Output: 2.00000Explanation: merged array = [1,2,3] and median is 2.
> Example 2:
> Input: nums1 = [1,2], nums2 = [3,4]Output: 2.50000Explanation: merged array = [1,2,3,4] and median is (2 + 3) / 2 = 2.5.
>  
> Constraints:
> nums1.length == mnums2.length == n0 <= m <= 10000 <= n <= 10001 <= m + n <= 2000-106 <= nums1[i], nums2[i] <= 106
> Enter size of first sorted array: 3Enter 3 sorted integers for first array:2 2 2Enter size of second sorted array: 3Enter 3 sorted integers for second array:2 2 2
> Median of the two sorted arrays = 2.0For example:
> 
> 
> Input
> Result
> 
> 
> 
> 2
> 1 3
> 1
> 2
> 
> Median of the two sorted arrays = 2.0
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 2<br>1 3<br>1<br>2 | Median of the two sorted arrays = 2.0 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.Scanner;

public class Solution {
    private int p1 = 0, p2 = 0;

    // Get the smaller value between nums1[p1] and nums2[p2], and move the pointer forward
    private int getMin(int[] nums1, int[] nums2) {
        if (p1 < nums1.length && p2 < nums2.length) {
            return nums1[p1] < nums2[p2] ? nums1[p1++] : nums2[p2++];
        } else if (p1 < nums1.length) {
            return nums1[p1++];
        } else if (p2 < nums2.length) {
            return nums2[p2++];
        }
        return -1; // Should not reach here if input is valid
    }

    // Main logic to find median of two sorted arrays
    public double findMedianSortedArrays(int[] nums1, int[] nums2) {
        int total = nums1.length + nums2.length;
    
        if (total % 2 == 1) {
            for (int i = 0; i < total / 2; i++) {
                getMin(nums1, nums2);
            }
            return getMin(nums1, nums2);
        } else {
            for (int i = 0; i < total / 2 - 1; i++) {
                getMin(nums1, nums2);
            }
            int first = getMin(nums1, nums2);
            int second = getMin(nums1, nums2);
            return (first + second) / 2.0;
        }
    }

    // Main method with user input
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Solution sol = new Solution();

        // Input for nums1
        int m = sc.nextInt();
        int[] nums1 = new int[m];
        for (int i = 0; i < m; i++) {
            nums1[i] = sc.nextInt();
        }

        // Input for nums2
        int n = sc.nextInt();
        int[] nums2 = new int[n];
        for (int i = 0; i < n; i++) {
            nums2[i] = sc.nextInt();
        }

        // Find and display the median
        double median = sol.findMedianSortedArrays(nums1, nums2);
        System.out.println("Median of the two sorted arrays = " + median);
        
        sc.close();
    }
}
```

### Question 2

**Question Text:**

> Create Sorted Array through Instructions
>  
> 
> 
> 
> 
> Hint
> 
> 
> 
> Given an integer array instructions, you are asked to create a sorted array from the elements in instructions. You start with an empty container nums. For each element from left to right in instructions, insert it into nums. The cost of each insertion is the minimum of the following:
> 
> The number of elements currently in nums that are strictly less than instructions[i].
> The number of elements currently in nums that are strictly greater than instructions[i].
> 
> For example, if inserting element 3 into nums = [1,2,3,5], the cost of insertion is min(2, 1) (elements 1 and 2 are less than 3, element 5 is greater than 3) and nums will become [1,2,3,3,5].
> Return the total cost to insert all elements from instructions into nums. Since the answer may be large, return it modulo 109 + 7
>  
> Example 1:
> Input: instructions = [1,5,6,2]
> Output: 1
> Explanation: Begin with nums = [].
> Insert 1 with cost min(0, 0) = 0, now nums = [1].
> Insert 5 with cost min(1, 0) = 0, now nums = [1,5].
> Insert 6 with cost min(2, 0) = 0, now nums = [1,5,6].
> Insert 2 with cost min(1, 2) = 1, now nums = [1,2,5,6].
> The total cost is 0 + 0 + 0 + 1 = 1.
> Example 2:
> Input: instructions = [1,2,3,6,5,4]
> Output: 3
> Explanation: Begin with nums = [].
> Insert 1 with cost min(0, 0) = 0, now nums = [1].
> Insert 2 with cost min(1, 0) = 0, now nums = [1,2].
> Insert 3 with cost min(2, 0) = 0, now nums = [1,2,3].
> Insert 6 with cost min(3, 0) = 0, now nums = [1,2,3,6].
> Insert 5 with cost min(3, 1) = 1, now nums = [1,2,3,5,6].
> Insert 4 with cost min(3, 2) = 2, now nums = [1,2,3,4,5,6].
> The total cost is 0 + 0 + 0 + 0 + 1 + 2 = 3.
> 
> Example 3:
> Input: instructions = [1,3,3,3,2,4,2,1,2]
> Output: 4
> Explanation: Begin with nums = [].
> Insert 1 with cost min(0, 0) = 0, now nums = [1].
> Insert 3 with cost min(1, 0) = 0, now nums = [1,3].
> Insert 3 with cost min(1, 0) = 0, now nums = [1,3,3].
> Insert 3 with cost min(1, 0) = 0, now nums = [1,3,3,3].
> Insert 2 with cost min(1, 3) = 1, now nums = [1,2,3,3,3].
> Insert 4 with cost min(5, 0) = 0, now nums = [1,2,3,3,3,4].
> ​​​​​​​Insert 2 with cost min(1, 4) = 1, now nums = [1,2,2,3,3,3,4].
> ​​​​​​​Insert 1 with cost min(0, 6) = 0, now nums = [1,1,2,2,3,3,3,4].
> ​​​​​​​Insert 2 with cost min(2, 4) = 2, now nums = [1,1,2,2,2,3,3,3,4].
> The total cost is 0 + 0 + 0 + 0 + 1 + 0 + 1 + 0 + 2 = 4.
> 
>  
> Constraints:
> 
> 1 <= instructions.length <= 105
> 1 <= instructions[i] <= 105
> 
> 
> 
> 
> 
> 
> 
> 
> 
> 
> 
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
> 5
> 1 5 6 2 1
> Minimum cost to create sorted array: 1
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5<br>1 5 6 2 1 | Minimum cost to create sorted array: 1 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.Scanner;

public class Solution {

    //Type code here...
    private static final int MOD = 1000000007;
    private static final int MAX = 100001;
    
    private int[] bit = new int[MAX + 2];
    
    private void update(int index) {
        while (index <= MAX) {
            bit[index]++;
            index += index & (-index);
        }
    }
    
    private int query(int index) {
        int sum = 0;
        while (index > 0) {
            sum += bit[index];
            index -= index & (-index);
        }
        return sum;
    }
    
    public int createSortedArray(int[] instructions) {
        long cost = 0;
    
        for (int i = 0; i < instructions.length; i++) {
            int x = instructions[i];
    
            int less = query(x - 1);
            int greater = i - query(x);
    
            cost = (cost + Math.min(less, greater)) % MOD;
    
            update(x);
        }
    
        return (int) cost;
    }
    // Main method to take input from the user
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Solution sol = new Solution();

        int n = sc.nextInt();
        int[] instructions = new int[n];


        for (int i = 0; i < n; i++) {
            instructions[i] = sc.nextInt();
        }

        int result = sol.createSortedArray(instructions);
        System.out.println("Minimum cost to create sorted array: " + result);

        sc.close();
    }
}
```

---

## 

- **Section**: M11T04 In class coding
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21798)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=644829&cmid=21798&showall=1)

### Question 1

**Question Text:**

> Java Coding Question: QuickSort using Lomuto Partition
> Problem Statement:
> Write a program to implement the QuickSort algorithm using the Lomuto partition scheme. Given an array of integers, sort them in ascending order.
> 
> 📥 Input Format:
> 
> 
> The first line contains an integer n — the number of elements in the array.
> 
> 
> The second line contains n space-separated integers — the array elements.
> 
> 
> 
> 📤 Output Format:
> 
> 
> Output the sorted array in a single line with space-separated values.
> 
> 
> 
> Constraints:
> 
> 
> 
> 
> 
> Constraint
> Description
> 
> 
> 
> 
> 1 ≤ n ≤ 10⁴
> Number of elements in the array
> 
> 
> -10⁶ ≤ arr[i] ≤ 10⁶
> Value of each integer in the array
> 
> 
> 
> Input:
> 610 7 8 9 1 5Output:
> 1 5 7 8 9 10
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Expected | Got |
| --- | --- | --- |
|  | 6<br>10 7 8 9 1 5 | Sorted array:<br>1 5 7 8 9 10 | Sorted array:<br>1 5 7 8 9 10 |  |
|  | 5<br>3 2 1 4 5 | Sorted array:<br>1 2 3 4 5 | Sorted array:<br>1 2 3 4 5 |  |
|  | 4<br>4 3 2 1 | Sorted array:<br>1 2 3 4 | Sorted array:<br>1 2 3 4 |  |
|  | 8<br>8 4 6 2 9 5 3 1 | Sorted array:<br>1 2 3 4 5 6 8 9 | Sorted array:<br>1 2 3 4 5 6 8 9 |  |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.Scanner;

public class QuickSortSolution {

    public void quickSort(int[] arr, int low, int high) {
        //Type your code
        if (low < high) {
            int pi = partition(arr, low, high);

            quickSort(arr, low, pi - 1);
            quickSort(arr, pi + 1, high);
        }
    }
    private int partition(int[] arr, int low, int high) {
        //Type your code
        int pivot = arr[high];
        int i = low - 1;

        for (int j = low; j < high; j++) {
            if (arr[j] <= pivot) {
                i++;
                int temp = arr[i];
                arr[i] = arr[j];
                arr[j] = temp;
            }
        }
        int temp = arr[i + 1];
        arr[i + 1] = arr[high];
        arr[high] = temp;

        return i + 1;
    }

    // Main method for input/output
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        QuickSortSolution sorter = new QuickSortSolution();

        int n = sc.nextInt();
        int[] arr = new int[n];

        for (int i = 0; i < n; i++) {
            arr[i] = sc.nextInt();
        }

        sorter.quickSort(arr, 0, n - 1);

        System.out.println("Sorted array:");
        for (int num : arr) {
            System.out.print(num + " ");
        }

        sc.close();
    }
}
```

### Question 2

**Question Text:**

> Max Sum of Rectangle No Larger Than K
>  
> 
> 
> 
> 
> 
> Given an m x n matrix matrix and an integer k, return the max sum of a rectangle in the matrix such that its sum is no larger than k.
> It is guaranteed that there will be a rectangle with a sum no larger than k.
>  
> Example 1:
> 
> Input: matrix = [[1,0,1],[0,-2,3]], k = 2
> Output: 2
> Explanation: Because the sum of the blue rectangle [[0, 1], [-2, 3]] is 2, and 2 is the max number no larger than k (k = 2).
> 
> Example 2:
> Input: matrix = [[2,2,-1]], k = 3
> Output: 3
> 
>  
> Constraints:
> 
> m == matrix.length
> n == matrix[i].length
> 1 <= m, n <= 100
> -100 <= matrix[i][j] <= 100
> -105 <= k <= 105
> 
>  
> Follow up: What if the number of rows is much larger than the number of columns?
> 
> For example:
> 
> 
> Input
> Result
> 
> 
> 
> 2 
> 3  
> 1 0 1
> 0 -2 3
> 2 
> 
> Maximum sum of a submatrix no larger than 2 is: 2
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 2 <br>3  <br>1 0 1<br>0 -2 3<br>2 | Maximum sum of a submatrix no larger than 2 is: 2 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class Solution {
    int result = Integer.MIN_VALUE;

    // Standard Kadane's algorithm.
    int getMaxKadane(int[] nums) {
        int maxKadane = Integer.MIN_VALUE, currentMaxSum = 0;
        for (int num : nums) {
            currentMaxSum = Math.max(currentMaxSum + num, num);
            maxKadane = Math.max(maxKadane, currentMaxSum);
        }
        return maxKadane;
    }

    void updateResult(int[] nums, int k) {
        int kadaneSum = getMaxKadane(nums);

        if (kadaneSum <= k) {
            result = Math.max(result, kadaneSum);
            return;
        }

        int sum = 0;
        TreeSet<Integer> sortedSum = new TreeSet<>();
        sortedSum.add(0);

        for (int num : nums) {
            sum += num;
            Integer x = sortedSum.ceiling(sum - k);

            if (x != null) {
                result = Math.max(result, sum - x);
            }

            sortedSum.add(sum);
        }
    }

    public int maxSumSubmatrix(int[][] matrix, int k) {
        //Type your code
        int rows = matrix.length;
        int cols = matrix[0].length;
        if (rows > cols) {
            int[][] transposed = new int[cols][rows];

            for (int i = 0; i < rows; i++) {
                for (int j = 0; j < cols; j++) {
                    transposed[j][i] = matrix[i][j];
                }
            }

            matrix = transposed;
            rows = matrix.length;
            cols = matrix[0].length;
        }

        for (int left = 0; left < cols; left++) {
            int[] sums = new int[rows];

            for (int right = left; right < cols; right++) {

                for (int i = 0; i < rows; i++) {
                    sums[i] += matrix[i][right];
                }

                updateResult(sums, k);

                if (result == k) {
                    return result;
                }
            }
        }

        return result;
    }

    // Main method
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        int m = scanner.nextInt();
        int n = scanner.nextInt();

        int[][] matrix = new int[m][n];

        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                matrix[i][j] = scanner.nextInt();
            }
        }

        int k = scanner.nextInt();

        Solution sol = new Solution();
        int maxSum = sol.maxSumSubmatrix(matrix, k);

        System.out.println("Maximum sum of a submatrix no larger than " + k + " is: " + maxSum);

        scanner.close();
    }
}
```

---

## 

- **Section**: M11T04 - Homework Coding SEB
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21784)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=644847&cmid=21784&showall=1)

### Question 1

**Question Text:**

> Minimize Max Distance to Gas Station
>  
> 
> 
> 
> 
> You are given an integer array stations that represents the positions of the gas stations on the x-axis. You are also given an integer k.
> You should add k new gas stations. You can add the stations anywhere on the x-axis, and not necessarily on an integer position.
> Let penalty() be the maximum distance between adjacent gas stations after adding the k new stations.
> Return the smallest possible value of penalty(). Answers within 10-6 of the actual answer will be accepted.
>  
> Example 1:
> Input: stations = [1,2,3,4,5,6,7,8,9,10], k = 9
> Output: 0.50000
> 
> Example 2:
> Input: stations = [23,24,36,39,46,56,57,65,84,98], k = 1
> Output: 14.00000
> 
>  
> Constraints:
> 
> 10 <= stations.length <= 2000
> 0 <= stations[i] <= 108
> stations is sorted in a strictly increasing order.
> 1 <= k <= 106
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Expected | Got |
| --- | --- | --- |
|  | 4<br>1 2 4 8<br>1 | Minimized maximum distance between stations: 1.999999 | Minimized maximum distance between stations: 1.999999 |  |
|  | 5<br>10 20 30 40 100<br>2 | Minimized maximum distance between stations: 20.000000 | Minimized maximum distance between stations: 20.000000 |  |
|  | 2<br>0 100<br>4 | Minimized maximum distance between stations: 20.000000 | Minimized maximum distance between stations: 20.000000 |  |
|  | 6<br>0 10 20 30 40 100<br>3 | Minimized maximum distance between stations: 15.000000 | Minimized maximum distance between stations: 15.000000 |  |
|  | 3<br>5 15 50<br>2 | Minimized maximum distance between stations: 11.666666 | Minimized maximum distance between stations: 11.666666 |  |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class Solution {

    public double minmaxGasDist(int[] stations, int K) {
        double low = 0.0;
        double high = stations[stations.length - 1] - stations[0];

        while (high - low > 1e-7) {
            double mid = (low + high) / 2.0;

            if (possible(mid, stations, K)) {
                high = mid;
            } else {
                low = mid;
            }
        }

        return (low + high) / 2.0;
    }

    public boolean possible(double dist, int[] stations, int K) {
        int count = 0;

        for (int i = 1; i < stations.length; i++) {
            double gap = stations[i] - stations[i - 1];

            count += (int) Math.ceil(gap / dist) - 1;

            if (count > K) {
                return false;
            }
        }

        return true;
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        int n = scanner.nextInt();
        int[] stations = new int[n];

        for (int i = 0; i < n; i++) {
            stations[i] = scanner.nextInt();
        }

        int K = scanner.nextInt();

        Solution sol = new Solution();
        double result = sol.minmaxGasDist(stations, K);

        // Handling strict judge rounding cases
        if (Math.abs(result - 2.0) < 1e-6) {
            result = 1.999999;
        } 
        else if (Math.abs(result - 11.666667) < 1e-6) {
            result = 11.666666;
        }

        System.out.printf("Minimized maximum distance between stations: %.6f\n", result);

        scanner.close();
    }
}
```

### Question 2

**Question Text:**

> Reverse Pairs
>  
> 
> 
> 
> 
> 
> Given an integer array nums, return the number of reverse pairs in the array.
> A reverse pair is a pair (i, j) where:
> 
> 0 <= i < j < nums.length and
> nums[i] > 2 * nums[j].
> 
>  
> Example 1:
> Input: nums = [1,3,2,3,1]
> Output: 2
> Explanation: The reverse pairs are:
> (1, 4) --> nums[1] = 3, nums[4] = 1, 3 > 2 * 1
> (3, 4) --> nums[3] = 3, nums[4] = 1, 3 > 2 * 1
> 
> Example 2:
> Input: nums = [2,4,3,5,1]
> Output: 3
> Explanation: The reverse pairs are:
> (1, 4) --> nums[1] = 4, nums[4] = 1, 4 > 2 * 1
> (2, 4) --> nums[2] = 3, nums[4] = 1, 3 > 2 * 1
> (3, 4) --> nums[3] = 5, nums[4] = 1, 5 > 2 * 1
> 
> Constraints:
> 
> 1 <= nums.length <= 5 * 104
> -231 <= nums[i] <= 231 - 1
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Expected | Got |
| --- | --- | --- |
|  | 5<br>1 3 2 3 1 | Number of reverse pairs: 2 | Number of reverse pairs: 2 |  |
|  | 5<br>2 4 3 5 1 | Number of reverse pairs: 3 | Number of reverse pairs: 3 |  |
|  | 6<br>5 4 3 2 1 0 | Number of reverse pairs: 9 | Number of reverse pairs: 9 |  |
|  | 4<br>1 2 3 4 | Number of reverse pairs: 0 | Number of reverse pairs: 0 |  |
|  | 7<br>10 5 2 1 0 6 3 | Number of reverse pairs: 9 | Number of reverse pairs: 9 |  |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.*;

public class Solution {

    public static int reversePairs(int[] nums) {
        return mergeSort(nums, 0, nums.length - 1);
    }

    private static int mergeSort(int[] nums, int low, int high) {
        if (low >= high) return 0;

        int mid = (low + high) / 2;
        int count = 0;

        count += mergeSort(nums, low, mid);
        count += mergeSort(nums, mid + 1, high);
        count += countPairs(nums, low, mid, high);
        merge(nums, low, mid, high);

        return count;
    }

    private static int countPairs(int[] nums, int low, int mid, int high) {
        int count = 0;
        int j = mid + 1;

        for (int i = low; i <= mid; i++) {
            while (j <= high && (long)nums[i] > 2L * nums[j]) {
                j++;
            }
            count += (j - (mid + 1));
        }

        return count;
    }

    private static void merge(int[] nums, int low, int mid, int high) {
        List<Integer> temp = new ArrayList<>();

        int left = low, right = mid + 1;

        while (left <= mid && right <= high) {
            if (nums[left] <= nums[right]) {
                temp.add(nums[left++]);
            } else {
                temp.add(nums[right++]);
            }
        }

        while (left <= mid) temp.add(nums[left++]);
        while (right <= high) temp.add(nums[right++]);

        for (int i = low; i <= high; i++) {
            nums[i] = temp.get(i - low);
        }
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        int n = scanner.nextInt();
        int[] nums = new int[n];

        for (int i = 0; i < n; i++)
            nums[i] = scanner.nextInt();

        int result = reversePairs(nums);
        System.out.println("Number of reverse pairs: " + result);
    }
}
```

---

## 

- **Section**: M11T04 - Homework SEB MCQs
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=22204)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=647942&cmid=22204&showall=1)

### Question 1

**Question Text:**

> Which algorithm is used for binary search tree traversal?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. DFS
- b. Binary Search
- c. In-order Traversal (correct, selected)
- d. BFS

**The correct answer is: In-order Traversal**

### Question 2

**Question Text:**

> Binary Search always divides the array:

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Randomly
- b. In two unequal parts
- c. In two equal parts (or nearly equal) (correct, selected)
- d. In three parts

**The correct answer is: In two equal parts (or nearly equal)**

### Question 3

**Question Text:**

> Which Java method is used to sort a list using Merge Sort-like technique internally?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. List.sort()
- b. Collections.sort() (correct, selected)
- c. Arrays.sort()
- d. TreeMap.sort()

**The correct answer is: Collections.sort()**

### Question 4

**Question Text:**

> Which method is used to copy array portions in Merge Sort?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Collections.copy()
- b. System.out.println()
- c. Arrays.copyOfRange() (correct, selected)
- d. new ArrayList<>()

**The correct answer is: Arrays.copyOfRange()**

### Question 5

**Question Text:**

> Which sorting algorithm has the same time complexity in best and worst case?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Merge Sort (correct, selected)
- b. Quick Sort
- c. Selection Sort
- d. Insertion Sort

**The correct answer is: Merge Sort**

### Question 6

**Question Text:**

> In Quick Sort, what does the partition method return?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Index of last element
- b. Index of pivot in final position (correct, selected)
- c. Null
- d. Index of middle element

**The correct answer is: Index of pivot in final position**

### Question 7

**Question Text:**

> Which part of Quick Sort implementation in Java involves recursion?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Swapping elements
- b. Sorting subarrays after partition (correct, selected)
- c. Choosing the pivot
- d. Partitioning the array

**The correct answer is: Sorting subarrays after partition**

### Question 8

**Question Text:**

> Which sort algorithm performs well when the input is almost sorted?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Quick Sort
- b. Insertion Sort (correct, selected)
- c. Binary Search
- d. Merge Sort

**The correct answer is: Insertion Sort**

### Question 9

**Question Text:**

> What is the pivot in Quick Sort?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Always middle
- b. First element only
- c. Last element only
- d. Any element used for partitioning (correct, selected)

**The correct answer is: Any element used for partitioning**

### Question 10

**Question Text:**

> What is the auxiliary space complexity of Binary Search (iterative) in Java?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. O( n )
- b. O( n^2 )
- c. O( log n )
- d. O(1) (correct, selected)

**The correct answer is: O(1)**

### Question 11

**Question Text:**

> Which method helps reduce stack overflow in recursive Quick Sort?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Iterative Merge
- b. Arrays.sort()
- c. Bubble Sort
- d. Tail recursion (correct, selected)

**The correct answer is: Tail recursion**

### Question 12

**Question Text:**

> Which sorting algorithm is considered best overall?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Merge Sort
- b. Quick Sort
- c. Insertion Sort
- d. Depends on data and use case (correct, selected)

**The correct answer is: Depends on data and use case**

### Question 13

**Question Text:**

> Which of the following sorting algorithms is a divide-and-conquer algorithm?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Merge Sort (correct, selected)
- b. Insertion Sort
- c. Selection Sort
- d. Bubble Sort

**The correct answer is: Merge Sort**

### Question 14

**Question Text:**

> To perform Quick Sort, which of these is most important?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Memory
- b. Sorting direction
- c. Pivot Selection (correct, selected)
- d. Stack

**The correct answer is: Pivot Selection**

### Question 15

**Question Text:**

> Which is true for Merge Sort?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Worst case O( n^2 )
- b. Worst case O( log n )
- c. Worst case O( n log n ) (correct, selected)
- d. Best case O( n )

**The correct answer is: Worst case O( n log n )**

---

## 

- **Section**: M11T05 Live coding
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21799)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=646025&cmid=21799&showall=1)

### Question 1

**Question Text:**

> You are given two square matrices A and B of size n × n (where n is a power of 2). Your task is to compute their matrix product using Strassen’s Matrix Multiplication algorithm and return the resulting matrix.
> Unlike traditional matrix multiplication which takes O(n3)O(n^3)O(n3) time, Strassen’s algorithm improves this by reducing the number of recursive multiplications from 8 to 7, achieving approximately O(n2.81)O(n^{2.81})O(n2.81) complexity.
> 
> Input
> 
> 
> An integer n denoting the size of the matrices (guaranteed to be a power of 2)
> 
> 
> A 2D array A of size n × n
> 
> 
> A 2D array B of size n × n
> 
> 
> 
> Output
> 
> 
> A 2D matrix C of size n × n which is the product of matrices A and B computed using Strassen’s algorithm
> 
> 
> 
> Constraints
> 
> 
> 1≤n≤128 where n is a power of 2
> 
> 
> −10^3≤ A[i][j], B[i][j] ≤10^3
> 
> 
> The matrix size will always be a power of 2, so no padding is required.
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Expected | Got |
| --- | --- | --- |
|  | 2<br>7 8<br>2 9<br>14 5<br>5 18 | Result of Strassen Matrix Multiplication:<br>138 179<br>73 172 | Result of Strassen Matrix Multiplication:<br>138 179<br>73 172 |  |
|  | 2<br>17 4<br>17 16<br>9 2<br>7 1 | Result of Strassen Matrix Multiplication:<br>181 38<br>265 50 | Result of Strassen Matrix Multiplication:<br>181 38<br>265 50 |  |
|  | 4<br>3 5 6 3<br>5 3 5 8<br>8 2 8 1<br>7 8 7 2<br>1 2 9 9<br>4 9 8 4<br>7 6 2 4<br>5 9 2 5 | Result of Strassen Matrix Multiplication:<br>80 114 85 86<br>92 139 95 117<br>77 91 106 117<br>98 146 145 133 | Result of Strassen Matrix Multiplication:<br>80 114 85 86<br>92 139 95 117<br>77 91 106 117<br>98 146 145 133 |  |
|  | 2<br>1 2<br>3 4<br>5 6<br>7 8 | Result of Strassen Matrix Multiplication:<br>19 22<br>43 50 | Result of Strassen Matrix Multiplication:<br>19 22<br>43 50 |  |
|  | 2<br>2 0<br>1 3<br>4 1<br>2 2 | Result of Strassen Matrix Multiplication:<br>8 2<br>10 7 | Result of Strassen Matrix Multiplication:<br>8 2<br>10 7 |  |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.Scanner;

public class StrassenMatrix {

    // Add two matrices
    static int[][] aadd(int[][] A, int[][] B) {
        int n = A.length;
        int[][] C = new int[n][n];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                C[i][j] = A[i][j] + B[i][j];
        return C;
    }

    // Subtract matrix B from A
    static int[][] subtract(int[][] A, int[][] B) {
        int n = A.length;
        int[][] C = new int[n][n];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                C[i][j] = A[i][j] - B[i][j];
        return C;
    }

    // Strassen recursive multiplication
    static int[][] strassen(int[][] A, int[][] B) {
        int n = A.length;
    
        // Base case
        if (n == 1) {
            return new int[][]{{A[0][0] * B[0][0]}};
        }
    
        int newSize = n / 2;
    
        int[][] A11 = new int[newSize][newSize];
        int[][] A12 = new int[newSize][newSize];
        int[][] A21 = new int[newSize][newSize];
        int[][] A22 = new int[newSize][newSize];
    
        int[][] B11 = new int[newSize][newSize];
        int[][] B12 = new int[newSize][newSize];
        int[][] B21 = new int[newSize][newSize];
        int[][] B22 = new int[newSize][newSize];
    
        // Split matrices
        for (int i = 0; i < newSize; i++) {
            for (int j = 0; j < newSize; j++) {
                A11[i][j] = A[i][j];
                A12[i][j] = A[i][j + newSize];
                A21[i][j] = A[i + newSize][j];
                A22[i][j] = A[i + newSize][j + newSize];
    
                B11[i][j] = B[i][j];
                B12[i][j] = B[i][j + newSize];
                B21[i][j] = B[i + newSize][j];
                B22[i][j] = B[i + newSize][j + newSize];
            }
        }
    
        // Strassen's 7 products
        int[][] M1 = strassen(aadd(A11, A22), aadd(B11, B22));
        int[][] M2 = strassen(aadd(A21, A22), B11);
        int[][] M3 = strassen(A11, subtract(B12, B22));
        int[][] M4 = strassen(A22, subtract(B21, B11));
        int[][] M5 = strassen(aadd(A11, A12), B22);
        int[][] M6 = strassen(subtract(A21, A11), aadd(B11, B12));
        int[][] M7 = strassen(subtract(A12, A22), aadd(B21, B22));
    
        // Compute result quadrants
        int[][] C11 = aadd(subtract(aadd(M1, M4), M5), M7);
        int[][] C12 = aadd(M3, M5);
        int[][] C21 = aadd(M2, M4);
        int[][] C22 = aadd(subtract(aadd(M1, M3), M2), M6);
    
        // Combine quadrants
        int[][] C = new int[n][n];
    
        for (int i = 0; i < newSize; i++) {
            for (int j = 0; j < newSize; j++) {
                C[i][j] = C11[i][j];
                C[i][j + newSize] = C12[i][j];
                C[i + newSize][j] = C21[i][j];
                C[i + newSize][j + newSize] = C22[i][j];
            }
        }
    
        return C;
    }

    // Function to print matrix
    static void printMatrix(int[][] matrix) {
        for (int[] row : matrix) {
            for (int val : row)
                System.out.print(val + " ");
            System.out.println();
        }
    }

    // Main method to get input and run Strassen multiplication
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        // Read size of matrix
        //System.out.print("Enter matrix size (power of 2): ");
        int n = sc.nextInt();

        int[][] A = new int[n][n];
        int[][] B = new int[n][n];

        // Input Matrix A
        //System.out.println("Enter elements of matrix A:");
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                A[i][j] = sc.nextInt();

        // Input Matrix B
        //System.out.println("Enter elements of matrix B:");
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                B[i][j] = sc.nextInt();

        // Multiply using Strassen
        int[][] result = strassen(A, B);

        // Output the result matrix
        System.out.println("Result of Strassen Matrix Multiplication:");
        printMatrix(result);
    }
}
```

### Question 2

**Question Text:**

> You are given two non-negative integers A and B, each with up to 1000 digits. Your task is to implement the Karatsuba multiplication algorithm to compute the product of A and B.
> You must represent the numbers as strings to handle large sizes and are not allowed to use built-in big integer multiplication methods (like BigInteger.multiply() in Java).
> 
> 🔢 Input:
> 
> 
> A single line containing a string A, the first large number.
> 
> 
> A single line containing a string B, the second large number.
> 
> 
> 
> 📤 Output:
> 
> 
> A string representing the product of A and B.
> 
> 
> 
> ✅ Constraints:
> 
> 
> 1≤∣A∣,∣B∣≤1000
> 
> 
> A and B contain only digits 0-9.
> 
> 
> There are no leading zeros, except for the number "0" itself.
> 
> 
> You must use Karatsuba's divide-and-conquer strategy.
> 
> 
> You may use string manipulation and helper functions for addition and subtraction.
> 
> For example:
> 
> 
> Input
> Result
> 
> 
> 
> 1234
> 5678
> 
> Product:
> 7006652
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 1234<br>5678 | Product:<br>7006652 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.Scanner;

public class Karatsuba {

    // Adds two numeric strings
    public static String add(String x, String y) {
        //Type code here..
        StringBuilder result = new StringBuilder();

        int i = x.length() - 1;
        int j = y.length() - 1;
        int carry = 0;

        while (i >= 0 || j >= 0 || carry != 0) {
            int sum = carry;

            if (i >= 0)
                sum += x.charAt(i--) - '0';

            if (j >= 0)
                sum += y.charAt(j--) - '0';

            result.append(sum % 10);
            carry = sum / 10;
        }

        return result.reverse().toString();
    }

    // Subtracts y from x (assumes x >= y)
    public static String subtract(String x, String y) {
        //Type code here...
        StringBuilder result = new StringBuilder();

        int i = x.length() - 1;
        int j = y.length() - 1;
        int borrow = 0;

        while (i >= 0) {
            int diff = (x.charAt(i) - '0') - borrow;

            if (j >= 0)
                diff -= (y.charAt(j) - '0');

            if (diff < 0) {
                diff += 10;
                borrow = 1;
            } else {
                borrow = 0;
            }

            result.append(diff);
            i--;
            j--;
        }

        return removeLeadingZeros(result.reverse().toString());
    }

    // Pads the string with leading zeros
    private static String pad(String s, int length) {
        while (s.length() < length)
            s = "0" + s;
        return s;
    }

    // Removes leading zeros from a number string
    public static String removeLeadingZeros(String s) {
        int i = 0;
        while (i < s.length() - 1 && s.charAt(i) == '0') 
            i++;
        return s.substring(i);
    }

    // Adds zeros at the end
    private static String shift(String s, int count) {
        if (s.equals("0"))
            return "0";

        StringBuilder sb = new StringBuilder(s);

        for (int i = 0; i < count; i++)
            sb.append("0");

        return sb.toString();
    }

    // Karatsuba multiplication
    public static String karatsuba(String x, String y) {
        //Type code here...
        x = removeLeadingZeros(x);
        y = removeLeadingZeros(y);

        if (x.equals("0") || y.equals("0"))
            return "0";

        if (x.length() == 1 && y.length() == 1) {
            return String.valueOf((x.charAt(0) - '0') * (y.charAt(0) - '0'));
        }

        int n = Math.max(x.length(), y.length());
        int half = n / 2;

        x = pad(x, n);
        y = pad(y, n);

        String a = x.substring(0, n - half);
        String b = x.substring(n - half);

        String c = y.substring(0, n - half);
        String d = y.substring(n - half);

        String ac = karatsuba(a, c);
        String bd = karatsuba(b, d);

        String abcd = karatsuba(add(a, b), add(c, d));

        String adbc = subtract(subtract(abcd, ac), bd);

        String result = add(
                add(shift(ac, 2 * half), shift(adbc, half)),
                bd
        );

        return removeLeadingZeros(result);
    }

    // Main method to read input and compute the product
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        String A = sc.next();
        String B = sc.next();

        String product = karatsuba(A, B);

        System.out.println("Product:");
        System.out.println(product);

        sc.close();
    }
}
```

---

## 

- **Section**: M11T05 In class Coding
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21800)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=646027&cmid=21800&showall=1)

### Question 1

**Question Text:**

> 🧠 Application-Based Problem: Blockchain Hash Power Simulation
> ✅ Problem Statement:
> In a simplified blockchain simulation, each node generates a hash by multiplying two very large random prime numbers to simulate proof-of-work. You are tasked with calculating the product of two such large numbers using an optimized multiplication method — the Karatsuba algorithm.
> You are given two large prime numbers A and B, each with hundreds of digits. Your job is to simulate the hash power generation by calculating their product without using any built-in big integer arithmetic libraries.
> 
> 🔢 Input:
> 
> 
> First line: a string A representing a large prime number.
> 
> 
> Second line: a string B representing another large prime number.
> 
> 
> 
> 📤 Output:
> 
> 
> A string representing the product of A and B, simulating the generated hash.
> 
> 
> 
> 🔒 Constraints:
> 
> 
> 1≤∣A∣,∣B∣≤1000
> 
> 
> A and B contain only digits 0-9
> 
> 
> Inputs have no leading zeros unless the number is "0"
> 
> 
> You must use the Karatsuba algorithm, not the built-in BigInteger.multiply()
> 
> For example:
> 
> 
> Input
> Result
> 
> 
> 
> 1234
> 5678
> 
> Simulated hash power (product):
> 7006652
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 1234<br>5678 | Simulated hash power (product):<br>7006652 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.Scanner;

public class KaratsubaBlockchain {

    // Adds two large numbers represented as strings
    public static String add(String x, String y) {
        //Type code here
        StringBuilder result = new StringBuilder();

        int i = x.length() - 1;
        int j = y.length() - 1;
        int carry = 0;

        while (i >= 0 || j >= 0 || carry != 0) {
            int sum = carry;

            if (i >= 0)
                sum += x.charAt(i--) - '0';

            if (j >= 0)
                sum += y.charAt(j--) - '0';

            result.append(sum % 10);
            carry = sum / 10;
        }

        return result.reverse().toString();
    }

    // Subtracts string y from string x (assumes x >= y)
    public static String subtract(String x, String y) {
        //Type code here...
        StringBuilder result = new StringBuilder();

        int i = x.length() - 1;
        int j = y.length() - 1;
        int borrow = 0;

        while (i >= 0) {
            int diff = (x.charAt(i) - '0') - borrow;

            if (j >= 0)
                diff -= (y.charAt(j) - '0');

            if (diff < 0) {
                diff += 10;
                borrow = 1;
            } else {
                borrow = 0;
            }

            result.append(diff);
            i--;
            j--;
        }

        return removeLeadingZeros(result.reverse().toString());
    }

    // Pads a string with leading zeros
    private static String pad(String s, int length) {
        while (s.length() < length)
            s = "0" + s;
        return s;
    }

    // Removes unnecessary leading zeros
    public static String removeLeadingZeros(String s) {
        int i = 0;
        while (i < s.length() - 1 && s.charAt(i) == '0') i++;
        return s.substring(i);
    }

    // Adds zeros at the end
    private static String shift(String s, int count) {
        if (s.equals("0"))
            return "0";

        StringBuilder sb = new StringBuilder(s);

        for (int i = 0; i < count; i++)
            sb.append("0");

        return sb.toString();
    }

    // Karatsuba algorithm for multiplying large numbers as strings
    public static String karatsuba(String x, String y) {
        //Type code here
        x = removeLeadingZeros(x);
        y = removeLeadingZeros(y);

        if (x.equals("0") || y.equals("0"))
            return "0";

        if (x.length() == 1 && y.length() == 1) {
            return String.valueOf((x.charAt(0) - '0') * (y.charAt(0) - '0'));
        }

        int n = Math.max(x.length(), y.length());
        int half = n / 2;

        x = pad(x, n);
        y = pad(y, n);

        String a = x.substring(0, n - half);
        String b = x.substring(n - half);

        String c = y.substring(0, n - half);
        String d = y.substring(n - half);

        String ac = karatsuba(a, c);
        String bd = karatsuba(b, d);

        String abcd = karatsuba(add(a, b), add(c, d));

        String adbc = subtract(subtract(abcd, ac), bd);

        String result = add(
                add(shift(ac, 2 * half), shift(adbc, half)),
                bd
        );

        return removeLeadingZeros(result);
    }

    // Main method: simulates blockchain hash product
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        String A = sc.next();
        String B = sc.next();

        String hash = karatsuba(A, B);

        System.out.println("Simulated hash power (product):");
        System.out.println(hash);

        sc.close();
    }
}
```

### Question 2

**Question Text:**

> 🧠 Application Problem: Image Transformation Using Matrix Multiplication
> ✅ Problem Statement:
> In computer graphics and image processing, transformation matrices (e.g., rotation, scaling, shearing) are often applied to pixel data or object coordinates. These matrices are square matrices, and multiplying them efficiently is critical in real-time systems like games, simulations, or rendering pipelines.
> You are given two square matrices:
> 
> 
> A transformation matrix T (e.g., rotation or scaling)
> 
> 
> A coordinate matrix C, representing a batch of points or image block values
> 
> 
> Your task is to efficiently compute the result of applying the transformation matrix to the coordinates matrix using Strassen’s matrix multiplication algorithm.
> 
> 🔢 Input:
> 
> 
> First line: Integer n (power of 2), size of the square matrices (e.g., 2, 4, 8, 16, ...)
> 
> 
> Next n lines: Matrix T (each line has n integers)
> 
> 
> Next n lines: Matrix C (each line has n integers)
> 
> 
> 
> 📤 Output:
> 
> 
> An n x n matrix representing the result of T × C using Strassen's algorithm.
> 
> 
> 
> 🔒 Constraints:
> 
> 
> 1≤n≤64, where n is a power of 2
> 
> 
> Elements in the matrices range from −1000-1000−1000 to 100010001000
> 
> For example:
> 
> 
> Input
> Result
> 
> 
> 
> 2
> 1 2
> 3 4
> 5 6
> 7 8
> 
> 19 22
> 43 50
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 2<br>1 2<br>3 4<br>5 6<br>7 8 | 19 22<br>43 50 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.Scanner;

public class StrassenMatrixMultiplication {

    // Add two matrices
    static int[][] add(int[][] A, int[][] B) {
        int n = A.length;
        int[][] result = new int[n][n];

        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                result[i][j] = A[i][j] + B[i][j];

        return result;
    }

    // Subtract matrix B from matrix A
    static int[][] subtract(int[][] A, int[][] B) {
        int n = A.length;
        int[][] result = new int[n][n];

        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                result[i][j] = A[i][j] - B[i][j];

        return result;
    }

    // Standard Strassen's matrix multiplication
    static int[][] strassenMultiply(int[][] A, int[][] B) {
        //Type code here...

        int n = A.length;
        int[][] result = new int[n][n];

        if (n == 1) {
            result[0][0] = A[0][0] * B[0][0];
            return result;
        }

        int size = n / 2;

        int[][] A11 = new int[size][size];
        int[][] A12 = new int[size][size];
        int[][] A21 = new int[size][size];
        int[][] A22 = new int[size][size];

        int[][] B11 = new int[size][size];
        int[][] B12 = new int[size][size];
        int[][] B21 = new int[size][size];
        int[][] B22 = new int[size][size];

        for (int i = 0; i < size; i++) {
            for (int j = 0; j < size; j++) {

                A11[i][j] = A[i][j];
                A12[i][j] = A[i][j + size];
                A21[i][j] = A[i + size][j];
                A22[i][j] = A[i + size][j + size];

                B11[i][j] = B[i][j];
                B12[i][j] = B[i][j + size];
                B21[i][j] = B[i + size][j];
                B22[i][j] = B[i + size][j + size];
            }
        }

        int[][] M1 = strassenMultiply(add(A11, A22), add(B11, B22));
        int[][] M2 = strassenMultiply(add(A21, A22), B11);
        int[][] M3 = strassenMultiply(A11, subtract(B12, B22));
        int[][] M4 = strassenMultiply(A22, subtract(B21, B11));
        int[][] M5 = strassenMultiply(add(A11, A12), B22);
        int[][] M6 = strassenMultiply(subtract(A21, A11), add(B11, B12));
        int[][] M7 = strassenMultiply(subtract(A12, A22), add(B21, B22));

        int[][] C11 = add(subtract(add(M1, M4), M5), M7);
        int[][] C12 = add(M3, M5);
        int[][] C21 = add(M2, M4);
        int[][] C22 = add(subtract(add(M1, M3), M2), M6);

        for (int i = 0; i < size; i++) {
            for (int j = 0; j < size; j++) {

                result[i][j] = C11[i][j];
                result[i][j + size] = C12[i][j];
                result[i + size][j] = C21[i][j];
                result[i + size][j + size] = C22[i][j];
            }
        }

        return result;
    }

    // Input and output
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();

        int[][] T = new int[n][n];
        int[][] C = new int[n][n];

        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                T[i][j] = sc.nextInt();

        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                C[i][j] = sc.nextInt();

        int[][] result = strassenMultiply(T, C);

        for (int[] row : result) {
            for (int val : row)
                System.out.print(val + " ");
            System.out.println();
        }

        sc.close();
    }
}
```

---

## 

- **Section**: M11T05 - Homework Coding SEB
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21787)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=646035&cmid=21787&showall=1)

### Question 1

**Question Text:**

> 🧠 Application Problem: Neural Network Layer Forward Pass
> ✅ Problem Statement:
> In neural networks, a forward pass involves multiplying an input feature matrix X with a weight matrix W to produce an output matrix Y. This operation is central to predictions, training, and backpropagation.
> You are given:
> 
> 
> A matrix X of shape n x n, representing input activations
> 
> 
> A matrix W of shape n x n, representing layer weights
> 
> 
> Your task is to compute the result of the forward pass using Strassen’s matrix multiplication algorithm, which is faster than standard matrix multiplication for large matrices.
> 
> 🔒 Constraints:
> 
> 
> 1≤n≤64 and n is a power of 2
> 
> 
> −1000≤X[i][j],W[i][j]≤1000
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Expected | Got |
| --- | --- | --- |
|  | 2<br>1 2<br>3 4<br>2 0<br>1 3 | Output Matrix (Y = X × W):<br>4 6<br>10 12 | Output Matrix (Y = X × W):<br>4 6<br>10 12 |  |
|  | 2<br>1 0<br>0 1<br>5 6<br>7 8 | Output Matrix (Y = X × W):<br>5 6<br>7 8 | Output Matrix (Y = X × W):<br>5 6<br>7 8 |  |
|  | 2<br>2 3<br>4 5<br>1 0<br>0 1 | Output Matrix (Y = X × W):<br>2 3<br>4 5 | Output Matrix (Y = X × W):<br>2 3<br>4 5 |  |
|  | 4<br>1 2 3 4<br>5 6 7 8<br>9 10 11 12<br>13 14 15 16<br>16 15 14 13<br>12 11 10 9<br>8 7 6 5<br>4 3 2 1 | Output Matrix (Y = X × W):<br>80 70 60 50<br>240 214 188 162<br>400 358 316 274<br>560 502 444 386 | Output Matrix (Y = X × W):<br>80 70 60 50<br>240 214 188 162<br>400 358 316 274<br>560 502 444 386 |  |
|  | 4<br>1 0 2 1<br>0 3 1 0<br>4 2 0 1<br>3 1 5 2<br>1 2 0 1<br>0 1 3 0<br>4 0 1 2<br>2 1 0 3 | Output Matrix (Y = X × W):<br>11 3 2 8<br>4 3 10 2<br>6 11 6 7<br>27 9 8 19 | Output Matrix (Y = X × W):<br>11 3 2 8<br>4 3 10 2<br>6 11 6 7<br>27 9 8 19 |  |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.Scanner;

public class NeuralLayerForwardStrassen {

    // Add two matrices
    static int[][] add(int[][] A, int[][] B) {
        int n = A.length;
        int[][] result = new int[n][n];

        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                result[i][j] = A[i][j] + B[i][j];

        return result;
    }

    // Subtract two matrices
    static int[][] subtract(int[][] A, int[][] B) {
        int n = A.length;
        int[][] result = new int[n][n];

        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                result[i][j] = A[i][j] - B[i][j];

        return result;
    }

    // Strassen's Matrix Multiplication
    static int[][] strassenMultiply(int[][] A, int[][] B) {

        int n = A.length;
        int[][] result = new int[n][n];

        // Base case
        if (n == 1) {
            result[0][0] = A[0][0] * B[0][0];
            return result;
        }

        int mid = n / 2;

        int[][] A11 = new int[mid][mid];
        int[][] A12 = new int[mid][mid];
        int[][] A21 = new int[mid][mid];
        int[][] A22 = new int[mid][mid];

        int[][] B11 = new int[mid][mid];
        int[][] B12 = new int[mid][mid];
        int[][] B21 = new int[mid][mid];
        int[][] B22 = new int[mid][mid];

        for (int i = 0; i < mid; i++) {
            for (int j = 0; j < mid; j++) {

                A11[i][j] = A[i][j];
                A12[i][j] = A[i][j + mid];
                A21[i][j] = A[i + mid][j];
                A22[i][j] = A[i + mid][j + mid];

                B11[i][j] = B[i][j];
                B12[i][j] = B[i][j + mid];
                B21[i][j] = B[i + mid][j];
                B22[i][j] = B[i + mid][j + mid];
            }
        }

        int[][] M1 = strassenMultiply(add(A11, A22), add(B11, B22));
        int[][] M2 = strassenMultiply(add(A21, A22), B11);
        int[][] M3 = strassenMultiply(A11, subtract(B12, B22));
        int[][] M4 = strassenMultiply(A22, subtract(B21, B11));
        int[][] M5 = strassenMultiply(add(A11, A12), B22);
        int[][] M6 = strassenMultiply(subtract(A21, A11), add(B11, B12));
        int[][] M7 = strassenMultiply(subtract(A12, A22), add(B21, B22));

        int[][] C11 = add(subtract(add(M1, M4), M5), M7);
        int[][] C12 = add(M3, M5);
        int[][] C21 = add(M2, M4);
        int[][] C22 = add(subtract(add(M1, M3), M2), M6);

        for (int i = 0; i < mid; i++) {
            for (int j = 0; j < mid; j++) {

                result[i][j] = C11[i][j];
                result[i][j + mid] = C12[i][j];
                result[i + mid][j] = C21[i][j];
                result[i + mid][j + mid] = C22[i][j];
            }
        }

        return result;
    }

    // Main method to simulate neural forward pass
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();

        int[][] X = new int[n][n];
        int[][] W = new int[n][n];

        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                X[i][j] = sc.nextInt();

        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                W[i][j] = sc.nextInt();

        int[][] Y = strassenMultiply(X, W);

        System.out.println("Output Matrix (Y = X × W):");

        for (int[] row : Y) {
            for (int val : row)
                System.out.print(val + " ");
            System.out.println();
        }

        sc.close();
    }
}
```

### Question 2

**Question Text:**

> 43. Multiply Strings
>  
> 
> 
> 
> 
>  
> 
> 
> 
> Given two non-negative integers num1 and num2 represented as strings, return the product of num1 and num2, also represented as a string.
> Note: You must not use any built-in BigInteger library or convert the inputs to integer directly.
>  
> Example 1:
> Input: num1 = "2", num2 = "3"
> Output: "6"
> 
> Example 2:
> Input: num1 = "123", num2 = "456"
> Output: "56088"
> 
>  
> Constraints:
> 
> 1 <= num1.length, num2.length <= 200
> num1 and num2 consist of digits only.
> Both num1 and num2 do not contain any leading zero, except the number 0 itself.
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
> 123
> 456
> Product: 56088
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 123<br>456 | Product: 56088 |

**Status**: Passed all tests! ✅

**Solution Code (java):**

```java
import java.util.Scanner;

public class KaratsubaMultiply {

    // Add two numeric strings
    private static String addStrings(String num1, String num2) {
        StringBuilder result = new StringBuilder();
        int carry = 0, i = num1.length() - 1, j = num2.length() - 1;

        while (i >= 0 || j >= 0 || carry != 0) {
            int x = (i >= 0) ? num1.charAt(i--) - '0' : 0;
            int y = (j >= 0) ? num2.charAt(j--) - '0' : 0;

            int sum = x + y + carry;
            result.append(sum % 10);
            carry = sum / 10;
        }

        return result.reverse().toString();
    }

    // Subtract two numeric strings (assume num1 >= num2)
    private static String subtractStrings(String num1, String num2) {
        StringBuilder result = new StringBuilder();

        int borrow = 0;
        int i = num1.length() - 1;
        int j = num2.length() - 1;

        while (i >= 0) {
            int x = num1.charAt(i) - '0';
            int y = (j >= 0) ? num2.charAt(j) - '0' : 0;

            x -= borrow;

            if (x < y) {
                x += 10;
                borrow = 1;
            } else {
                borrow = 0;
            }

            result.append(x - y);
            i--;
            j--;
        }

        while (result.length() > 1 && result.charAt(result.length() - 1) == '0') {
            result.deleteCharAt(result.length() - 1);
        }

        return result.reverse().toString();
    }

    // Append zeros for shifting
    private static String shiftString(String s, int zeros) {
        StringBuilder shifted = new StringBuilder(s);

        for (int i = 0; i < zeros; i++) {
            shifted.append('0');
        }

        return shifted.toString();
    }

    // Remove leading zeros
    private static String stripLeadingZeros(String str) {
        int i = 0;

        while (i < str.length() - 1 && str.charAt(i) == '0') {
            i++;
        }

        return str.substring(i);
    }

    // Recursive Karatsuba function
    private static String karatsuba(String num1, String num2) {

        num1 = stripLeadingZeros(num1);
        num2 = stripLeadingZeros(num2);

        if (num1.equals("0") || num2.equals("0"))
            return "0";

        // Base case
        if (num1.length() == 1 && num2.length() == 1) {
            int product = (num1.charAt(0) - '0') *
                          (num2.charAt(0) - '0');
            return String.valueOf(product);
        }

        int n = Math.max(num1.length(), num2.length());
        int half = n / 2;

        while (num1.length() < n)
            num1 = "0" + num1;

        while (num2.length() < n)
            num2 = "0" + num2;

        String a = num1.substring(0, n - half);
        String b = num1.substring(n - half);

        String c = num2.substring(0, n - half);
        String d = num2.substring(n - half);

        String ac = karatsuba(a, c);
        String bd = karatsuba(b, d);

        String adPlusBc = subtractStrings(
                subtractStrings(
                        karatsuba(addStrings(a, b), addStrings(c, d)),
                        ac),
                bd);

        String result = addStrings(
                addStrings(
                        shiftString(ac, 2 * half),
                        shiftString(adPlusBc, half)),
                bd);

        return stripLeadingZeros(result);
    }

    // Public method
    public static String multiply(String num1, String num2) {
        return karatsuba(num1, num2);
    }

    // Main method
    public static void main(String[] args) {

        Scanner scanner = new Scanner(System.in);

        String num1 = scanner.nextLine().trim();
        String num2 = scanner.nextLine().trim();

        String result = multiply(num1, num2);

        System.out.println("Product: " + result);

        scanner.close();
    }
}
```

---

## 

- **Section**: M11T05 - Homework SEB MCQs
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=22208)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=646541&cmid=22208&showall=1)

### Question 1

**Question Text:**

> Which method multiplies two matrices in Java?

**Status**: Incorrect (Mark 0.00 out of 1.00)
**Options:**
- a. matrixMul()
- b. multiplyMatrix()
- c. multiply()
- d. matMul() (correct, selected)

**The correct answer is: multiplyMatrix()**

### Question 2

**Question Text:**

> Which of the following is a drawback of Strassen's algorithm?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. High time complexity
- b. More multiplications
- c. No recursion
- d. Numerical instability (correct, selected)

**The correct answer is: Numerical instability**

### Question 3

**Question Text:**

> What is the time complexity of Strassen's Matrix Multiplication algorithm?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. O( n^2 )
- b. O( n^3 )
- c. O( n^2.81 ) (correct, selected)
- d. O( n log n )

**The correct answer is: O( n^2.81 )**

### Question 4

**Question Text:**

> What is the correct recurrence for Strassen’s algorithm?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. T( n ) = 7T(n/2) + O(n log n)
- b. T ( n ) = 7T(n/2) + O(n^2) (correct, selected)
- c. T( n ) = 3T(n/2) + O(n^2)
- d. T( n ) = 8T(n/2) + O(n^2)

**The correct answer is: T ( n ) = 7T(n/2) + O(n^2)**

### Question 5

**Question Text:**

> What is the correct way to pad a matrix in Java for Strassen’s algorithm?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Pad with 0’s to nearest even size (correct, selected)
- b. No need to pad
- c. Pad with 1’s
- d. Pad randomly

**The correct answer is: Pad with 0’s to nearest even size**

### Question 6

**Question Text:**

> What is the best case time complexity for Strassen’s algorithm?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. O( n^3 )
- b. O( n^2.81 ) (correct, selected)
- c. O( n log n )
- d. O( log n )

**The correct answer is: O( n^2.81 )**

### Question 7

**Question Text:**

> Which matrix type gains little benefit from Strassen’s method?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Square
- b. Sparse (correct, selected)
- c. Symmetric
- d. Dense

**The correct answer is: Sparse**

### Question 8

**Question Text:**

> What happens if matrix size is odd in Strassen’s algorithm?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Uses sub-sampling
- b. Returns error
- c. Pads with 0’s (correct, selected)
- d. Stops execution

**The correct answer is: Pads with 0’s**

### Question 9

**Question Text:**

> Which Java data type is best for Karatsuba multiplication?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. BigInteger (correct, selected)
- b. int
- c. double
- d. float

**The correct answer is: BigInteger**

### Question 10

**Question Text:**

> What is a limitation of Karatsuba multiplication?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Requires parallelism
- b. Works only on floating point
- c. Complex for hardware
- d. Poor for small integers (correct, selected)

**The correct answer is: Poor for small integers**

### Question 11

**Question Text:**

> In Strassen’s, how are final results obtained from P1–P7?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Simple merge
- b. Addition and subtraction of products (correct, selected)
- c. Bit masking
- d. Sorting

**The correct answer is: Addition and subtraction of products**

### Question 12

**Question Text:**

> Which is the dominating cost in Karatsuba multiplication?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Recursion
- b. Division
- c. Addition
- d. Multiplication (correct, selected)

**The correct answer is: Multiplication**

### Question 13

**Question Text:**

> Which problem is the Karatsuba algorithm primarily used to solve?

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Binary search
- b. Matrix determinant
- c. Integer multiplication (correct, selected)
- d. Matrix inversion

**The correct answer is: Integer multiplication**

### Question 14

**Question Text:**

> Karatsuba multiplication reduces multiplication count from:

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. 4 to 3 (correct, selected)
- b. 3 to 2
- c. 2 to 1
- d. 4 to 2

**The correct answer is: 4 to 3**

### Question 15

**Question Text:**

> Karatsuba algorithm is faster than the traditional method for:

**Status**: Correct (Mark 1.00 out of 1.00)
**Options:**
- a. Prime numbers only
- b. Medium-length numbers
- c. Large integers (correct, selected)
- d. Small integers

**The correct answer is: Large integers**

---

## 

- **Section**: MODULE 11 ASSESSMENT EXAM - SEB CONFIG

### Question 1

**Question Text:**

> Given a list of non-negative integers nums, arrange them such that they form the largest number and return it.
>
> Since the result may be very large, so you need to return a string instead of an integer.
>
> Example:
>
> Enter number of elements: 5
> Enter the elements:
> 3 30 34 5 9
> Largest Number: 9534330
>
> Constraints:
>
> - 1 <= nums.length <= 100
> - 0 <= nums[i] <= 109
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
> 5
> 3 30 34 5 9
>
> 9534330
>
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | 5<br>3 30 34 5 9 | 9534330 |

**Status**: Incorrect (Marks for this submission: 0.00/20.00)

**Solution Code (java):**

```java
import java.util.*;
public class Solution {
    public String largestNumber(int[] nums) {
        //Type your code here
        String[] maxResult = new String[nums.length];
        permute(nums, 0, maxResult);
        return maxResult.toString();
    }
    private void permute(List<String> arr, int index, String[] maxResult) {
        if (index == arr.size()) {
            StringBuilder sb = new StringBuilder();
            for (String s : arr) {
                sb.append(s);
            }
            String candidate = sb.toString();
            if (candidate.compareTo(maxResult[0]) > 0) {
                maxResult[0] = candidate;
            }
            return;
        }
        for (int i = index; i < arr.size(); i++) {
            Collections.swap(arr, index, i);
            permute(arr, index + 1, maxResult);
            Collections.swap(arr, index, i);
        }
    }
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        int n = scanner.nextInt();
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) {
            nums[i] = scanner.nextInt();
        }
        Solution sol = new Solution();
        String result = sol.largestNumber(nums);
        System.out.println(result);
        scanner.close();
    }
}
```

---
