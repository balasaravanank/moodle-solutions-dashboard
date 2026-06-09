# Moodle Course - Coding Solutions

Generated on: 6/9/2026, 4:36:08 PM
Total Quizzes Scraped: 55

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
- **Section**: Module 06 - Logic Building & Complexity Analysis
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21260)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=264441&cmid=21260&showall=1)

### Question 1

**Question Text:**
> You are hired by a scientific computing company to help automate mathematical operations. One of the most commonly used operations in combinatorics and probability is the factorial function.
> Write a recursive Java program to compute the factorial of a given non-negative integer N. The factorial of a number N is defined as:
> 
> 
>  
> 
> N! = N × (N-1) × (N-2) × ... × 1
> 
> 
> By definition, 0! = 1.Input Format:
> 
> 
> A single integer N (where 0 ≤ N ≤ 15)
> 
> 
> Output Format:             Factorial: <result>
> Constraints:
> 
> 
> The input number N will be a non-negative integer.
> 
> 
> You should solve this using recursion, not loops.
> 
> 
>  For example:
> 
> 
> Input
> Result
> 
> 
> 
> 5
> Factorial: 120
> 
> 
> 0
> Factorial: 1
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5 | Factorial: 120 |
| 0 | Factorial: 1 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class RecursiveFactorial {

    public static int factorial(int n) {
        if (n == 0) {
            return 1;
        } 
        else
        {
            return n*factorial(n-1);
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int result = factorial(n);
        System.out.println("Factorial: " + result);
    }
}
```

### Question 2

**Question Text:**
> You are helping a mathematics app that provides users with insights into number sequences. One feature of the app involves displaying the N-th number in the Fibonacci series.
> Write a recursive Java program to find the N-th Fibonacci number, where:Fib(0) = 0  Fib(1) = 1  Fib(N) = Fib(N-1) + Fib(N-2) for N > 1
> Input Format:
> 
> 
> A single integer N (0 ≤ N ≤ 30)
> 
> 
> Output Format:
>        Fibonacci Number: <result>For example:
> 
> 
> Input
> Result
> 
> 
> 
> 0
> Fibonacci Number: 0
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 0 | Fibonacci Number: 0 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class FibonacciRecursive {

    public static int fib(int n) 
    {
        if(n==0||n==1){
            return n;
        }
        else{
            return fib(n-1)+fib(n-2);
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int result = fib(n);
        System.out.println("Fibonacci Number: " + result);
    }
}
```

---

## 
- **Section**: Module 06 - Logic Building & Complexity Analysis
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21261)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=264447&cmid=21261&showall=1)

### Question 1

**Question Text:**
> A software company is building a visualization tool for coding education. As part of this project, they need a component that can recursively generate a left-aligned pyramid pattern of asterisks (*) based on the number of rows given by the user.
> You are assigned to implement this feature using recursion only. You are not allowed to use any loops (for, while, or do-while) in your solution.
> The pattern should look like the following when the input is 5:
> Input Format:
> 
> 
> A single integer n representing the number of rows.
> 
> 
> Output Format:
> 
> 
> Print the pattern as described above, with each line ending in a newline (\n).
> 
> 
> Constraints:
> 
> 
> 1 <= n <= 10
> 
> For example:
> 
> 
> Input
> Result
> 
> 
> 
> 3
> 
>   * 
>  * * 
> * * * 
> 
> 
> 
> 5
>     * 
>    * * 
>   * * * 
>  * * * * 
> * * * * * 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 3 | * <br> * * <br>* * * |
| 5 | * <br>   * * <br>  * * * <br> * * * * <br>* * * * * |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class Main {

    static void printSpaces(int spaces) {
        if (spaces == 0) return;
        System.out.print(" ");
        printSpaces(spaces - 1);
    }

    static void printStars(int stars) {
        if (stars == 0) return;
        System.out.print("* ");
        printStars(stars - 1);
    }

    static void printPattern(int currentRow, int totalRows) 
    {
        if (currentRow > totalRows) {
            return;
        }


        printSpaces(totalRows - currentRow);

        printStars(currentRow);

        System.out.println();

        printPattern(currentRow + 1, totalRows);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int rows = sc.nextInt();
        printPattern(1, rows);
    }
}
```

### Question 2

**Question Text:**
> In your currency formatting system, each denomination is based on 10 raised to the power of a user-input value. Write a recursive method to return 10^n.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 0
> 1
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 0 | 1 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class Main {

    public static int powerOf10(int n) 
    {
      
        if (n == 0) {
            return 1;
        }

        // Recursive case
        return 10 * powerOf10(n - 1);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        System.out.println(powerOf10(n));
    }
}
```

### Question 3

**Question Text:**
> You’re creating a health monitoring device which stores several sensor readings in an array. To determine the minimum value (e.g., lowest heartbeat), implement a recursive method.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 6 7 32 64 2 10 23
> 2
> 
> 
> 4 3 2 1 0
> 0
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 6 7 32 64 2 10 23 | 2 |
| 4 3 2 1 0 | 0 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class Main {
    static int getMin(int[] arr, int i, int n) 
    {
        // Base case: last element
        if (i == n - 1) {
            return arr[i];
        }

  
        int minOfRest = getMin(arr, i + 1, n);

     
        return Math.min(arr[i], minOfRest);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for(int i = 0; i < n; i++) {
            arr[i] = sc.nextInt();
        }
        System.out.println(getMin(arr, 0, n));
    }
}
```

### Question 4

**Question Text:**
> You’re creating a health monitoring device which stores several sensor readings in an array. To determine the minimum value (e.g., lowest heartbeat), implement a recursive method.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 6 7 32 64 2 10 23
> 2
> 
> 
> 2 -5 12
> -5
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 6 7 32 64 2 10 23 | 2 |
| 2 -5 12 | -5 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class Main {

    static int getMin(int[] arr, int i, int n) {
      
        if (i == n - 1) {
            return arr[i];
        }

        // Recursive call
        int minOfRest = getMin(arr, i + 1, n);

      
        return Math.min(arr[i], minOfRest);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        int[] arr = new int[n];

        for (int i = 0; i < n; i++) {
            arr[i] = sc.nextInt();
        }

        System.out.println(getMin(arr, 0, n));
        sc.close();
    }
}
```

---

## 
- **Section**: Module 06 - Logic Building & Complexity Analysis
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=22249)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=260662&cmid=22249&showall=1)

### Question 1

**Question Text:**
> You are helping a mathematics app that provides users with insights into number sequences. One feature of the app involves displaying the N-th number in the Fibonacci series.
> Write a recursive Java program to find the N-th Fibonacci number, where:Fib(0) = 0  Fib(1) = 1  Fib(N) = Fib(N-1) + Fib(N-2) for N > 1
> Input Format:
> 
> 
> A single integer N (0 ≤ N ≤ 30)
> 
> 
> Output Format:
>        Fibonacci Number: <result>For example:
> 
> 
> Input
> Result
> 
> 
> 
> 0
> Fibonacci Number: 0
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 0 | Fibonacci Number: 0 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class FibonacciRecursive {

    static int fib(int n) {
        if (n == 0)
            return 0;
        if (n == 1)
            return 1;
        return fib(n - 1) + fib(n - 2);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int N = sc.nextInt(); 
        int result = fib(N);   

        System.out.println("Fibonacci Number: " + result);

        sc.close();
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
> 
> Example 2:
> Input: num = 0
> Output: 0
> 
> Constraints:
> 
> 0 <= num <= 231 - 1
> For example:
> 
> 
> Input
> Result
> 
> 
> 
> 38
> 2
> 
> 
> 0
> 0
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 38 | 2 |
| 0 | 0 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class DigitalRoot {

    static int addDigits(int num) {
        if (num < 10)
            return num;

        int sum = 0;
        while (num > 0) {
            sum += num % 10;
            num /= 10;
        }

        return addDigits(sum);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int num = sc.nextInt();

        System.out.println(addDigits(num));
        sc.close();
    }
}
```

---

## 
- **Section**: Module 06 - Logic Building & Complexity Analysis
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=22236)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=264452&cmid=22236&showall=1)

### Question 1

**Question Text:**
> Count how many times a number appears in an array recursively.
> 
> 
> 
> Input
> Result
> 
> 
> 
> 
> 
> 5512355
> 
> 
> The number 5 appears 2 time(s) in the array.
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5512355 | The number 5 appears 2 time(s) in the array. |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class CountOccurrences {

    // Recursive function to count occurrences of a target number
    public static int countOccurrences(int[] arr, int n, int target) {
        //write your code here
        if(n==0){
            return 0;
        }
        int count = (arr[n-1]==target)?1:0;
        return count + countOccurrences(arr,n-1,target);
        
        
        
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        // Input: Size of array
        int size = scanner.nextInt();

        if (size <= 0) {
            System.out.println("Invalid array size. Must be positive.");
            return;
        }

        // Input: Array elements
        int[] arr = new int[size];
        for (int i = 0; i < size; i++) {
            arr[i] = scanner.nextInt();
        }

        // Input: Target number to count
        int target = scanner.nextInt();

        // Compute and display result
        int count = countOccurrences(arr, size, target);
        System.out.println("The number " + target + " appears " + count + " time(s) in the array.");

        scanner.close();
    }
}
```

### Question 2

**Question Text:**
> Solve recurrence T( n ) = 3*T(n-1) with T(0) = 1.
> 
> 
> 
> Input
> Result
> 
> 
> 
> 
> 
> 5
> 
> 
> T(5) = 243
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5 | T(5) = 243 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class Recurrence3Power {

    // Recursive function to compute T(n) = 3 * T(n-1), with T(0) = 1
    public static int computeT(int n) {
       
       //write your code here
       if(n==0){
           return 1;
       }
       
       return 3*computeT(n-1);
       
       
       
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        // Get input from user
        int n = scanner.nextInt();

        if (n < 0) {
            System.out.println("Invalid input. n must be >= 0.");
        } else {
            int result = computeT(n);
            System.out.println("T(" + n + ") = " + result);
        }

        scanner.close();
    }
}
```

---

## 
- **Section**: Module 06 - Logic Building & Complexity Analysis
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=22238)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=264459&cmid=22238&showall=1)

### Question 1

**Question Text:**
> Calculate nth term of recurrence: T( n ) = T(n-1) + n.
> 
> 
> 
> Input
> Result
> 
> 
> 
> 
> 
> 5
> 
> 
> T(5) = 15
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5 | T(5) = 15 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class SumRecurrence {

    public static int computeT(int n) {
        if (n == 0) {
            return 0;
        }
        return computeT(n - 1) + n;
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        // Get user input
        int n = scanner.nextInt();

        if (n < 1) {
            System.out.println("Invalid input. n must be >= 1.");
        } else {
            int result = computeT(n);
            System.out.println("T(" + n + ") = " + result);
        }

        scanner.close();
    }
}
```

### Question 2

**Question Text:**
> Count the number of ways to climb n stairs if 1 or 2 steps can be taken at a time.
> 
> 
> 
> Input
> Result
> 
> 
> 
> 
> 
> 5
> 
> 
> Number of ways to climb 5 stairs: 8
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5 | Number of ways to climb 5 stairs: 8 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class StairClimb {

    // Method to count number of ways
    public static int countWays(int n) {
        if (n == 0) {
            return 1;
        }
        if (n == 1) {
            return 1;
        }
        return countWays(n - 1) + countWays(n - 2);
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        int n = scanner.nextInt();

        if (n < 0) {
            System.out.println("Number of stairs must be non-negative.");
        } else {
            int result = countWays(n);
            System.out.println("Number of ways to climb " + n + " stairs: " + result);
        }

        scanner.close();
    }
}
```

### Question 3

**Question Text:**
> Write a function to compute: T( n ) = T(n-1) + T(n-2) + T(n-3), like Tribonacci series.
> 
> 
> 
> Input
> Result
> 
> 
> 
> 
> 
> 5
> 
> 
> T(5) = 7
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5 | T(5) = 7 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class Tribonacci {

    // Recursive function for Tribonacci series
     //write your code
    public static int tribonacci(int n) {
        if (n==0){
            return 0;
        }
        if(n==1 || n==2){
            return 1;
        }
        return tribonacci(n-1)+tribonacci(n-2)+tribonacci(n-3);
        
       
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        // Get input from user
        int n = scanner.nextInt();

        if (n < 0) {
            System.out.println("Invalid input. n must be non-negative.");
        } else {
            int result = tribonacci(n);
            System.out.println("T(" + n + ") = " + result);
        }

        scanner.close();
    }
}
```

### Question 4

**Question Text:**
> Count binary strings of length n without consecutive 1s. 
> For example:
> 
> 
> 
> 
> Input
> Result
> 
> 
> 
> 
> 
> 5
> 
> 
> Number of binary strings of length 5 without consecutive 1s: 13
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5 | Number of binary strings of length 5 without consecutive 1s: 13 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class BinaryStrings {

    // Recursive function to count valid binary strings of length n
    public static int countBinaryStrings(int n) {
        if (n == 1) {
            return 2;
        }
        if (n == 2) {
            return 3;
        }
        return countBinaryStrings(n - 1) + countBinaryStrings(n - 2);
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        // User input
        int n = scanner.nextInt();

        if (n < 1) {
            System.out.println("Length must be at least 1.");
        } else {
            int result = countBinaryStrings(n);
            System.out.println(
                "Number of binary strings of length " + n + " without consecutive 1s: " + result
            );
        }

        scanner.close();
    }
}
```

### Question 5

**Question Text:**
> Write a recursive Java function to compute the power of a number (x^n) using divide and conquer. 
> 
> 
> 
> Input
> Result
> 
> 
> 
> 
> 
> 83
> 
> 
> 8 raised to the power 3 is: 512
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 83 | 8 raised to the power 3 is: 512 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class PowerCalculator {

    public static long power(int x, int n) {
        if (n == 0) {
            return 1;
        }
        return x * power(x, n - 1);
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        int x = scanner.nextInt();
        int n = scanner.nextInt();

        if (n < 0) {
            System.out.println("Exponent should be non-negative.");
        } else {
            long result = power(x, n);
            System.out.println(x + " raised to the power " + n + " is: " + result);
        }

        scanner.close();
    }
}
```

---

## 
- **Section**: Module 06 - Logic Building & Complexity Analysis
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=22237)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=264505&cmid=22237&showall=1)

### Question 1

**Question Text:**
> Calculate nth term of recurrence: T( n ) = T(n-1) + n.
> 
> 
> 
> Input
> Result
> 
> 
> 
> 
> 
> 5
> 
> 
> T(5) = 15
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5 | T(5) = 15 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class SumRecurrence {

    // Recursive function to compute T(n) = T(n-1) + n
    public static int computeT(int n) {
        if (n == 0) {
            return 0;
        }
        return computeT(n - 1) + n;
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        // Get user input
        int n = scanner.nextInt();

        if (n < 1) {
            System.out.println("Invalid input. n must be >= 1.");
        } else {
            int result = computeT(n);
            System.out.println("T(" + n + ") = " + result);
        }

        scanner.close();
    }
}
```

### Question 2

**Question Text:**
> Write a recursive Java function to compute the power of a number (x^n) using divide and conquer. 
> 
> 
> 
> Input
> Result
> 
> 
> 
> 
> 
> 83
> 
> 
> 8 raised to the power 3 is: 512
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 83 | 8 raised to the power 3 is: 512 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class PowerCalculator {

    // Recursive method to calculate x^n
    public static long power(int x, int n) {
        if (n == 0) {
            return 1; // base case: any number^0 = 1
        }
        return x * power(x, n - 1); // recursive call
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        int x = scanner.nextInt();
        int n = scanner.nextInt();
        if (n < 0) {
            System.out.println("Exponent should be non-negative.");
        } else {
            long result = power(x, n);
            System.out.println(x + " raised to the power " + n + " is: " + result);
        }
        scanner.close();
    }
}
```

---

## 
- **Section**: Module 06 - Logic Building & Complexity Analysis
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=22240)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=264548&cmid=22240&showall=1)

### Question 1

**Question Text:**
> Write a program to compute the factorial of a number using recursion and iteration.
> 
> 
> 
> Input
> Result
> 
> 
> 
> 
> 
> 5
> 
> 
> Factorial (Recursive): 120Factorial (Iterative): 120
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5 | Factorial (Recursive): 120Factorial (Iterative): 120 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class FactorialCalculator {

    // Recursive method to calculate factorial
    static long factorialRecursive(int n) {
        if (n == 0 || n == 1) { // base case
            return 1;
        }
        return n * factorialRecursive(n - 1); // recursive call
    }

    // Iterative method to calculate factorial
    static long factorialIterative(int n) {
        long fact = 1;
        for (int i = 2; i <= n; i++) {
            fact *= i;
        }
        return fact;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int num = sc.nextInt();

        if (num < 0) {
            System.out.println("Factorial is not defined for negative numbers.");
        } else {
            System.out.println("Factorial (Recursive): " + factorialRecursive(num));
            System.out.println("Factorial (Iterative): " + factorialIterative(num));
        }

        sc.close();
    }
}
```

### Question 2

**Question Text:**
> Write a program to merge two sorted arrays into one sorted array.
> 
> 
> 
> Input
> Result
> 
> 
> 
> 
> 
> 31233456
> 
> 
> 
> Merged Sorted Array:1 2 3 4 5 6 
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 31233456 | Merged Sorted Array:1 2 3 4 5 6 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class MergeSortedArrays {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        // Read first sorted array
        int n1 = sc.nextInt();
        int[] arr1 = new int[n1];
        for (int i = 0; i < n1; i++) {
            arr1[i] = sc.nextInt();
        }

        // Read second sorted array
        int n2 = sc.nextInt();
        int[] arr2 = new int[n2];
        for (int i = 0; i < n2; i++) {
            arr2[i] = sc.nextInt();
        }

        // Merging two sorted arrays
        int[] mergedArray = new int[n1 + n2];
        int i = 0, j = 0, k = 0;

        while (i < n1 && j < n2) {
            if (arr1[i] <= arr2[j]) {
                mergedArray[k++] = arr1[i++];
            } else {
                mergedArray[k++] = arr2[j++];
            }
        }

        // Copy remaining elements from arr1, if any
        while (i < n1) {
            mergedArray[k++] = arr1[i++];
        }

        // Copy remaining elements from arr2, if any
        while (j < n2) {
            mergedArray[k++] = arr2[j++];
        }

        // Display merged sorted array
        System.out.println("Merged Sorted Array:");
        for (int num : mergedArray) {
            System.out.print(num + " ");
        }
    }
}
```

---

## 
- **Section**: Module 06 - Logic Building & Complexity Analysis
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=22241)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=269439&cmid=22241&showall=1)

### Question 1

**Question Text:**
> Here is the Java program to generate the first n Fibonacci numbers using both recursion and iteration.
> 
> 
> 
> Input
> Result
> 
> 
> 
> 
> 
> 5
> 
> 
> 
> Fibonacci Series using Recursion:0 1 1 2 3 
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5 | Fibonacci Series using Recursion:0 1 1 2 3 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class FibonacciSeries {

    // Recursive method to get Fibonacci number
    static int fibonacciRecursive(int n) {
        if (n == 0) {
            return 0; // Base case: 0th Fibonacci number
        } else if (n == 1) {
            return 1; // Base case: 1st Fibonacci number
        } else {
            return fibonacciRecursive(n - 1) + fibonacciRecursive(n - 2); // Recursive step
        }
    }

    // Iterative method to generate Fibonacci series
    static void fibonacciIterative(int n) {
        int first = 0, second = 1;
        System.out.print(first + " " + second + " ");

        for (int i = 2; i < n; i++) {
            int next = first + second;
            System.out.print(next + " ");
            first = second;
            second = next;
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();

        // Fibonacci Series using Recursion
        System.out.println("Fibonacci Series using Recursion:");
        for (int i = 0; i < n; i++) {
            System.out.print(fibonacciRecursive(i) + " ");
        }

        System.out.println("\n");

        // Fibonacci Series using Iteration
        System.out.println("Fibonacci Series using Iteration:");
        if (n == 1) {
            System.out.println("0");
        } else if (n >= 2) {
            fibonacciIterative(n);
        }
        
        sc.close();
    }
}
```

### Question 2

**Question Text:**
> Write a program to count the number of digits in an integer.
> 
> 
> 
> Input
> Result
> 
> 
> 
> 
> 
> 145
> 
> 
> Number of digits: 3
> 
> 
> 
> 
>  Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 145 | Number of digits: 3 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class CountDigits {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int number = sc.nextInt();

        // Initialize count
        int count = 0;
        int temp = number; // Use a temporary variable so original number remains

        if (temp == 0) {
            count = 1;
        } else {
            // Count digits
            while (temp != 0) {
                temp = temp / 10;
                count++;
            }
        }

        System.out.println("Number of digits: " + count);
        sc.close();
    }
}
```

---

## 
- **Section**: Module 06 - Logic Building & Complexity Analysis
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=22242)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=269360&cmid=22242&showall=1)

### Question 1

**Question Text:**
> Write a program to reverse a string.
> 
> 
> 
> Input
> Result
> 
> 
> 
> 
> 
> hello
> 
> 
> 
> Reversed string: olleh
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| hello | Reversed string: olleh |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class ReverseStringUsingBuilder {
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        // Read the string
        String str = sc.nextLine();

        // Reverse using StringBuilder
        StringBuilder sb = new StringBuilder(str);
        sb.reverse();

        // Print reversed string
        System.out.println("Reversed string: " + sb.toString());

        sc.close();
    }
}
```

### Question 2

**Question Text:**
> Write a program to count the number of digits in an integer.
> 
> 
> 
> Input
> Result
> 
> 
> 
> 
> 
> 145
> 
> 
> Number of digits: 3
> 
> 
> 
> 
>  Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 145 | Number of digits: 3 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class CountDigits {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        // Read the number from user
        int num = sc.nextInt();
        int count = 0;

        // Handle case when number is 0
        if (num == 0) {
            count = 1;
        } else {
            // Count digits
            while (num != 0) {
                count++;
                num = num / 10;
            }
        }

        System.out.println("Number of digits: " + count);

        sc.close();
    }
}
```

### Question 3

**Question Text:**
> Write a Java program to implement the Binary Search algorithm.
> 
> 
> 
> Input
> Result
> 
> 
> 
> 
> 
> 5101114151215
> 
> 
> 
> Element found at index 3
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5101114151215 | Element found at index 3 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class BinarySearchExample {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        // Read size of array
        int n = sc.nextInt();

        int[] arr = new int[n];

        // Read sorted array elements
        for (int i = 0; i < n; i++) {
            arr[i] = sc.nextInt();
        }

        // Read the element to search
        int key = sc.nextInt();

        // Binary Search Algorithm
        int low = 0;
        int high = n - 1;
        boolean found = false;
        int mid = -1;

        while (low <= high) {
            mid = (low + high) / 2;

            if (arr[mid] == key) {
                found = true;
                break;
            } else if (arr[mid] < key) {
                low = mid + 1;
            } else {
                high = mid - 1;
            }
        }

        // Display result
        if (found) {
            System.out.println("Element found at index " + mid);
        } else {
            System.out.println("Element not found in the array.");
        }

        sc.close();
    }
}
```

### Question 4

**Question Text:**
> Write a Java program to calculate the sum of all elements in a 2D matrix.
> 
> 
> 
> Input
> Result
> 
> 
> 
> 
> 
> 222345
> 
> 
> 
> Sum of all elements in the matrix: 14
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 222345 | Sum of all elements in the matrix: 14 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class MatrixElementSum {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        // Read number of rows and columns
        int rows = sc.nextInt();
        int cols = sc.nextInt();

        int[][] matrix = new int[rows][cols];
        int sum = 0;

        // Read matrix elements and calculate sum
        for (int i = 0; i < rows; i++) {
            for (int j = 0; j < cols; j++) {
                matrix[i][j] = sc.nextInt();
                sum += matrix[i][j];
            }
        }

        // Display result
        System.out.println("Sum of all elements in the matrix: " + sum);

        sc.close();
    }
}
```

### Question 5

**Question Text:**
> Write a Java program to sort an array using the Bubble Sort algorithm.
> 
> 
> 
> Input
> Result
> 
> 
> 
> 
> 
> 510985430
> 
> 
> 
> Sorted array:8 9 10 30 54 
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 510985430 | Sorted array:8 9 10 30 54 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class BubbleSortExample {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        // Read size of array
        int n = sc.nextInt();

        int[] arr = new int[n];

        // Read array elements
        for (int i = 0; i < n; i++) {
            arr[i] = sc.nextInt();
        }

        // Bubble Sort logic
        for (int i = 0; i < n - 1; i++) {
            for (int j = 0; j < n - 1 - i; j++) {
                if (arr[j] > arr[j + 1]) {
                    // swap
                    int temp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = temp;
                }
            }
        }

        // Print sorted array
        System.out.println("Sorted array:");
        for (int num : arr) {
            System.out.print(num + " ");
        }

        sc.close();
    }
}
```

---

## 
- **Section**: Module 06 - Logic Building & Complexity Analysis
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21361)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=269337&cmid=21361&showall=1)

### Question 1

**Question Text:**
> You are given a Java program that performs matrix addition. If Matrix A has all odd numbers and Matrix B has all even numbers of the same dimension, what will be the nature (even/odd/mixed) of the resulting matrix?For example:
> 
> 
> Test
> Input
> Result
> 
> 
> 
> 2 2
> 1 2
> 3 4
> 5 6
> 7 8
> 2 2
> 1 2
> 3 4
> 5 6
> 7 8
> 6 8
> 10 12
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 2 2<br>1 2<br>3 4<br>5 6<br>7 8 | 2 2<br>1 2<br>3 4<br>5 6<br>7 8 | 6 8<br>10 12 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class MatrixAddition {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        // Read matrix dimensions
        int rows = sc.nextInt();
        int cols = sc.nextInt();

        int[][] A = new int[rows][cols];
        int[][] B = new int[rows][cols];
        int[][] sum = new int[rows][cols];

        // Read Matrix A
        for (int i = 0; i < rows; i++) {
            for (int j = 0; j < cols; j++) {
                A[i][j] = sc.nextInt();
            }
        }

        // Read Matrix B
        for (int i = 0; i < rows; i++) {
            for (int j = 0; j < cols; j++) {
                B[i][j] = sc.nextInt();
            }
        }

        // Matrix Addition
        for (int i = 0; i < rows; i++) {
            for (int j = 0; j < cols; j++) {
                sum[i][j] = A[i][j] + B[i][j];
            }
        }

        // Display Resultant Matrix
        for (int i = 0; i < rows; i++) {
            for (int j = 0; j < cols; j++) {
                System.out.print(sum[i][j] + " ");
            }
            System.out.println();
        }

        sc.close();
    }
}
```

### Question 2

**Question Text:**
> A student enters the degree of a polynomial as 3 and inputs coefficients as:[2, 0, 4, 5] (entered from degree 0 to 3).
> What is the final polynomial printed by the program, and why is the loop printed in reverse order?For example:
> 
> 
> Test
> Input
> Result
> 
> 
> 
> 2
> 1 1 1 
> 2
> 1 1 1
> 1x^2 + 1x^1 + 1x^0
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 2<br>1 1 1 | 2<br>1 1 1 | 1x^2 + 1x^1 + 1x^0 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class PolynomialPrint {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        // Read degree of polynomial
        int degree = sc.nextInt();

        int[] coeff = new int[degree + 1];

   
        for (int i = 0; i <= degree; i++) {
            coeff[i] = sc.nextInt();
        }

        for (int i = degree; i >= 0; i--) {
            System.out.print(coeff[i] + "x^" + i);

            if (i != 0) {
                System.out.print(" + ");
            }
        }

        sc.close();
    }
}
```

### Question 3

**Question Text:**
> Your Java program multiplies two matrices. A user enters matrix A of size m×n and matrix B of size m×n.
> 
> 
> Will the multiplication succeed?
> 
> 
> If yes, what will be the dimensions of the resulting matrix?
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
> 2 3
> 3 2
> 1 2 3
> 4 5 6
> 7 8
> 9 10
> 11 12
> 
> 2 3
> 3 2
> 1 2 3
> 4 5 6
> 7 8
> 9 10
> 11 12
> 58 64
> 139 154
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 2 3<br>3 2<br>1 2 3<br>4 5 6<br>7 8<br>9 10<br>11 12 | 2 3<br>3 2<br>1 2 3<br>4 5 6<br>7 8<br>9 10<br>11 12 | 58 64<br>139 154 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class MatrixMultiplication {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

 
        int m = sc.nextInt();
        int n = sc.nextInt();

       
        int p = sc.nextInt();
        int q = sc.nextInt();

        // Check multiplication condition
        if (n != p) {
            System.out.println("Multiplication not possible");
            return;
        }

        int[][] A = new int[m][n];
        int[][] B = new int[p][q];
        int[][] C = new int[m][q];

        // Read Matrix A
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                A[i][j] = sc.nextInt();
            }
        }

        // Read Matrix B
        for (int i = 0; i < p; i++) {
            for (int j = 0; j < q; j++) {
                B[i][j] = sc.nextInt();
            }
        }

        // Matrix multiplication
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < q; j++) {
                C[i][j] = 0;
                for (int k = 0; k < n; k++) {
                    C[i][j] += A[i][k] * B[k][j];
                }
            }
        }

  
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < q; j++) {
                System.out.print(C[i][j] + " ");
            }
            System.out.println();
        }

        sc.close();
    }
}
```

### Question 4

**Question Text:**
> Java program that extracts and displays the Upper Triangular Matrix using a 2D array.Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Expected | Got |
| --- | --- | --- | --- |
|  | 3<br>1 2 3<br>4 5 6<br>7 8 9 | 3<br>1 2 3<br>4 5 6<br>7 8 9 | Upper Triangular Matrix:<br>1 2 3<br>0 5 6<br>0 0 9 | Upper Triangular Matrix:<br>1 2 3<br>0 5 6<br>0 0 9 |  |
|  | 4<br>1 2 3 4<br>5 6 7 8<br>9 10 11 12<br>13 14 15 16 | 4<br>1 2 3 4<br>5 6 7 8<br>9 10 11 12<br>13 14 15 16 | Upper Triangular Matrix:<br>1 2 3 4<br>0 6 7 8<br>0 0 11 12<br>0 0 0 16 | Upper Triangular Matrix:<br>1 2 3 4<br>0 6 7 8<br>0 0 11 12<br>0 0 0 16 |  |
|  | 2<br>9 8<br>7 6 | 2<br>9 8<br>7 6 | Upper Triangular Matrix:<br>9 8<br>0 6 | Upper Triangular Matrix:<br>9 8<br>0 6 |  |
|  | 1<br>42 | 1<br>42 | Upper Triangular Matrix:<br>42 | Upper Triangular Matrix:<br>42 |  |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class UpperTriangularMatrix {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        // Read order of the square matrix
        int n = sc.nextInt();

        int[][] matrix = new int[n][n];

        // Read matrix elements
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                matrix[i][j] = sc.nextInt();
            }
        }

        // Display Upper Triangular Matrix
        System.out.println("Upper Triangular Matrix:");
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                if (j >= i) {
                    System.out.print(matrix[i][j] + " ");
                } else {
                    System.out.print("0 ");
                }
            }
            System.out.println();
        }

        sc.close();
    }
}
```

### Question 5

**Question Text:**
> What will be the result of subtracting two polynomials if they both have the same degreeand exactly the same coefficients? Write a Java Program to above scenario.Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Expected | Got |
| --- | --- | --- | --- |
|  | 2<br>3 2 1<br>2<br>1 2 3 | 2<br>3 2 1<br>2<br>1 2 3 | Result of Subtraction: -2x^2 + 0x^1 + 2x^0 | Result of Subtraction: -2x^2 + 0x^1 + 2x^0 |  |
|  | 3<br>5 4 3 2<br>2<br>1 1 1 | 3<br>5 4 3 2<br>2<br>1 1 1 | Result of Subtraction: 2x^3 + 2x^2 + 3x^1 + 4x^0 | Result of Subtraction: 2x^3 + 2x^2 + 3x^1 + 4x^0 |  |
|  | 1<br>2 1<br>3<br>1 1 1 1 | 1<br>2 1<br>3<br>1 1 1 1 | Result of Subtraction: -1x^3 + -1x^2 + 0x^1 + 1x^0 | Result of Subtraction: -1x^3 + -1x^2 + 0x^1 + 1x^0 |  |
|  | 2<br>1 2 3<br>2<br>1 2 3 | 2<br>1 2 3<br>2<br>1 2 3 | Result of Subtraction: 0x^2 + 0x^1 + 0x^0 | Result of Subtraction: 0x^2 + 0x^1 + 0x^0 |  |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class PolynomialSubtraction {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int d1 = sc.nextInt();
        int[] p1 = new int[d1 + 1];
        for (int i = 0; i <= d1; i++) {
            p1[i] = sc.nextInt();
        }

        int d2 = sc.nextInt();
        int[] p2 = new int[d2 + 1];
        for (int i = 0; i <= d2; i++) {
            p2[i] = sc.nextInt();
        }

        int max = Math.max(d1, d2);

        System.out.print("Result of Subtraction: ");

        for (int i = max; i >= 0; i--) {
            int a = (i <= d1) ? p1[i] : 0;
            int b = (i <= d2) ? p2[i] : 0;
            int diff = a - b;

            System.out.print(diff + "x^" + i);
            if (i != 0) {
                System.out.print(" + ");
            }
        }

        sc.close();
    }
}
```

---

## 
- **Section**: Module 06 - Logic Building & Complexity Analysis
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=22310)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=269385&cmid=22310&showall=1)

### Question 1

**Question Text:**
> In a square matrix of size 3×3, both left and right diagonals pass through the center element.Why is the center element subtracted once in the total sum? What would happen if we didn’t subtract it? Write a Java Program to above scenario.For example:
> 
> 
> Test
> Input
> Result
> 
> 
> 
> 3
> 1 2 3  
> 4 5 6  
> 7 8 9
> 3
> 1 2 3  
> 4 5 6  
> 7 8 9
> Sum of left diagonal: 15  
> Sum of right diagonal: 15  
> Total (both diagonals): 25
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 3<br>1 2 3  <br>4 5 6  <br>7 8 9 | 3<br>1 2 3  <br>4 5 6  <br>7 8 9 | Sum of left diagonal: 15  <br>Sum of right diagonal: 15  <br>Total (both diagonals): 25 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class DiagonalSum {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        // Read size of the square matrix
        int n = sc.nextInt();
        int[][] matrix = new int[n][n];

        // Read matrix elements
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                matrix[i][j] = sc.nextInt();
            }
        }

        int leftDiagonalSum = 0;
        int rightDiagonalSum = 0;

        for (int i = 0; i < n; i++) {
            leftDiagonalSum += matrix[i][i];           // top-left to bottom-right
            rightDiagonalSum += matrix[i][n - 1 - i];  // top-right to bottom-left
        }

        // Total sum: subtract center element if n is odd
        int total = leftDiagonalSum + rightDiagonalSum;
        if (n % 2 == 1) {
            total -= matrix[n / 2][n / 2];  // center element
        }

        // Print results
        System.out.println("Sum of left diagonal: " + leftDiagonalSum);
        System.out.println("Sum of right diagonal: " + rightDiagonalSum);
        System.out.println("Total (both diagonals): " + total);

        sc.close();
    }
}
```

### Question 2

**Question Text:**
> Java program to display the Lower Triangular Matrix and 3 test cases,Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Expected | Got |
| --- | --- | --- | --- |
|  | 3<br>1 2 3<br>4 5 6<br>7 8 9 | 3<br>1 2 3<br>4 5 6<br>7 8 9 | Lower Triangular Matrix:<br>1 0 0<br>4 5 0<br>7 8 9 | Lower Triangular Matrix:<br>1 0 0<br>4 5 0<br>7 8 9 |  |
|  | 4<br>1 2 3 4<br>5 6 7 8<br>9 10 11 12<br>13 14 15 16 | 4<br>1 2 3 4<br>5 6 7 8<br>9 10 11 12<br>13 14 15 16 | Lower Triangular Matrix:<br>1 0 0 0<br>5 6 0 0<br>9 10 11 0<br>13 14 15 16 | Lower Triangular Matrix:<br>1 0 0 0<br>5 6 0 0<br>9 10 11 0<br>13 14 15 16 |  |
|  | 2<br>9 8<br>7 6 | 2<br>9 8<br>7 6 | Lower Triangular Matrix:<br>9 0<br>7 6 | Lower Triangular Matrix:<br>9 0<br>7 6 |  |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class LowerTriangularMatrix {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);


        int n = sc.nextInt();
        int[][] matrix = new int[n][n];


        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                matrix[i][j] = sc.nextInt();
            }
        }

        // Display Lower Triangular Matrix
        System.out.println("Lower Triangular Matrix:");
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                if (i >= j) {
                    System.out.print(matrix[i][j] + " ");
                } else {
                    System.out.print("0 ");
                }
            }
            System.out.println();
        }

        sc.close();
    }
}
```

### Question 3

**Question Text:**
> Java program that extracts and displays the Upper Triangular Matrix using a 2D array.Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Expected | Got |
| --- | --- | --- | --- |
|  | 3<br>1 2 3<br>4 5 6<br>7 8 9 | 3<br>1 2 3<br>4 5 6<br>7 8 9 | Upper Triangular Matrix:<br>1 2 3<br>0 5 6<br>0 0 9 | Upper Triangular Matrix:<br>1 2 3<br>0 5 6<br>0 0 9 |  |
|  | 4<br>1 2 3 4<br>5 6 7 8<br>9 10 11 12<br>13 14 15 16 | 4<br>1 2 3 4<br>5 6 7 8<br>9 10 11 12<br>13 14 15 16 | Upper Triangular Matrix:<br>1 2 3 4<br>0 6 7 8<br>0 0 11 12<br>0 0 0 16 | Upper Triangular Matrix:<br>1 2 3 4<br>0 6 7 8<br>0 0 11 12<br>0 0 0 16 |  |
|  | 2<br>9 8<br>7 6 | 2<br>9 8<br>7 6 | Upper Triangular Matrix:<br>9 8<br>0 6 | Upper Triangular Matrix:<br>9 8<br>0 6 |  |
|  | 1<br>42 | 1<br>42 | Upper Triangular Matrix:<br>42 | Upper Triangular Matrix:<br>42 |  |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class UpperTriangularMatrix {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

  
        int n = sc.nextInt();
        int[][] matrix = new int[n][n];


        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                matrix[i][j] = sc.nextInt();
            }
        }

        // Display Upper Triangular Matrix
        System.out.println("Upper Triangular Matrix:");
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                if (i <= j) {
                    System.out.print(matrix[i][j] + " ");
                } else {
                    System.out.print("0 ");
                }
            }
            System.out.println();
        }

        sc.close();
    }
}
```

---

## 
- **Section**: Module 06 - Logic Building & Complexity Analysis
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=22312)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=269415&cmid=22312&showall=1)

### Question 1

**Question Text:**
> Your Java program multiplies two matrices. A user enters matrix A of size m×n and matrix B of size m×n.
> 
> 
> Will the multiplication succeed?
> 
> 
> If yes, what will be the dimensions of the resulting matrix?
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
> 2 3
> 3 2
> 1 2 3
> 4 5 6
> 7 8
> 9 10
> 11 12
> 
> 2 3
> 3 2
> 1 2 3
> 4 5 6
> 7 8
> 9 10
> 11 12
> 58 64
> 139 154
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 2 3<br>3 2<br>1 2 3<br>4 5 6<br>7 8<br>9 10<br>11 12 | 2 3<br>3 2<br>1 2 3<br>4 5 6<br>7 8<br>9 10<br>11 12 | 58 64<br>139 154 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class MatrixMultiplicationCheck {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int r1 = sc.nextInt();
        int c1 = sc.nextInt();
        int r2 = sc.nextInt();
        int c2 = sc.nextInt();

        int[][] A = new int[r1][c1];
        int[][] B = new int[r2][c2];

        for (int i = 0; i < r1; i++) {
            for (int j = 0; j < c1; j++) {
                A[i][j] = sc.nextInt();
            }
        }

        for (int i = 0; i < r2; i++) {
            for (int j = 0; j < c2; j++) {
                B[i][j] = sc.nextInt();
            }
        }

        if (c1 != r2) {
            System.out.println("Multiplication not possible");
            return;
        }

        int[][] C = new int[r1][c2];

        for (int i = 0; i < r1; i++) {
            for (int j = 0; j < c2; j++) {
                for (int k = 0; k < c1; k++) {
                    C[i][j] += A[i][k] * B[k][j];
                }
            }
        }

        for (int i = 0; i < r1; i++) {
            for (int j = 0; j < c2; j++) {
                System.out.print(C[i][j] + " ");
            }
            System.out.println();
        }

        sc.close();
    }
}
```

### Question 2

**Question Text:**
> You are given a Java program that performs matrix addition. If Matrix A has all odd numbers and Matrix B has all even numbers of the same dimension, what will be the nature (even/odd/mixed) of the resulting matrix?For example:
> 
> 
> Test
> Input
> Result
> 
> 
> 
> 2 2
> 1 2
> 3 4
> 5 6
> 7 8
> 2 2
> 1 2
> 3 4
> 5 6
> 7 8
> 6 8
> 10 12
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 2 2<br>1 2<br>3 4<br>5 6<br>7 8 | 2 2<br>1 2<br>3 4<br>5 6<br>7 8 | 6 8<br>10 12 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class MatrixAddition {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int r = sc.nextInt();
        int c = sc.nextInt();

        int[][] A = new int[r][c];
        int[][] B = new int[r][c];
        int[][] C = new int[r][c];

        for (int i = 0; i < r; i++) {
            for (int j = 0; j < c; j++) {
                A[i][j] = sc.nextInt();
            }
        }

        for (int i = 0; i < r; i++) {
            for (int j = 0; j < c; j++) {
                B[i][j] = sc.nextInt();
            }
        }

        for (int i = 0; i < r; i++) {
            for (int j = 0; j < c; j++) {
                C[i][j] = A[i][j] + B[i][j];
            }
        }

        for (int i = 0; i < r; i++) {
            for (int j = 0; j < c; j++) {
                System.out.print(C[i][j] + " ");
            }
            System.out.println();
        }

        sc.close();
    }
}
```

### Question 3

**Question Text:**
> A student enters the degree of a polynomial as 3 and inputs coefficients as:[2, 0, 4, 5] (entered from degree 0 to 3).
> What is the final polynomial printed by the program, and why is the loop printed in reverse order?For example:
> 
> 
> Test
> Input
> Result
> 
> 
> 
> 2
> 1 1 1 
> 2
> 1 1 1
> 1x^2 + 1x^1 + 1x^0
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 2<br>1 1 1 | 2<br>1 1 1 | 1x^2 + 1x^1 + 1x^0 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class PolynomialPrint {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int degree = sc.nextInt();
        int[] coeff = new int[degree + 1];

        for (int i = 0; i <= degree; i++) {
            coeff[i] = sc.nextInt();
        }

        for (int i = degree; i >= 0; i--) {
            System.out.print(coeff[i] + "x^" + i);
            if (i != 0) {
                System.out.print(" + ");
            }
        }

        sc.close();
    }
}
```

---

## 
- **Section**: Module 06 - Logic Building & Complexity Analysis
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21379)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=269396&cmid=21379&showall=1)

### Question 1

**Question Text:**
> Implement Bubble Sort to sort an unsorted array in ascending order. The algorithm compares adjacent elements and swaps them if needed.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 5
> 64 25 12 22 11
> 
> 11 12 22 25 64
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5<br>64 25 12 22 11 | 11 12 22 25 64 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

class prog {
    
    // Bubble Sort function
    static void bubbleSort(int arr[], int n){
        for (int i = 0; i < n-1; i++) {
            for (int j = 0; j < n-i-1; j++) {
                if (arr[j] > arr[j+1]) {
                    // Swap arr[j] and arr[j+1]
                    int temp = arr[j];
                    arr[j] = arr[j+1];
                    arr[j+1] = temp;
                }
            }
        }
    }

    // Function to print an array
    static void printArray(int arr[], int size){
        for (int i = 0; i < size; i++)
            System.out.print(arr[i] + " ");
        System.out.println();
    }

    // Driver program
    public static void main(String args[]){
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        
        int arr[] = new int[n];
        for(int i=0;i<n;i++){
            arr[i]= sc.nextInt();
        }
        bubbleSort(arr, n);
       
        printArray(arr, n);
    }
}
```

---

## 
- **Section**: Module 06 - Logic Building & Complexity Analysis
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=22311)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=269389&cmid=22311&showall=1)

### Question 1

**Question Text:**
> Find Floor of X in a Sorted ArrayProblem: Given a sorted array and a value x, find the floor of x.The floor of x is the greatest element in the array which is less than or equal to x.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 6
> 1 2 8 10 10 12
> 5
> 2
> 
> 
> 
> 4
> 3 5 7 9
> 2
> -1
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 6<br>1 2 8 10 10 12<br>5 | 2 |
| 4<br>3 5 7 9<br>2 | -1 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class FloorInSortedArray {
    public static int findFloor(int[] arr, int x) {
        int low = 0;
        int high = arr.length - 1;
        int floor = -1; // Default if no element ≤ x

        while (low <= high) {
            int mid = (low + high) / 2;

            if (arr[mid] == x) {
                return arr[mid]; // exact match is the floor
            } else if (arr[mid] < x) {
                floor = arr[mid];  // candidate for floor
                low = mid + 1;     // search in right half
            } else {
                high = mid - 1;    // search in left half
            }
        }

        return floor;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        // Read array size
        int n = sc.nextInt();
        int[] arr = new int[n];

        // Read array elements (sorted)
        for (int i = 0; i < n; i++) {
            arr[i] = sc.nextInt();
        }

        // Read value of x
        int x = sc.nextInt();

        int floorValue = findFloor(arr, x);
        System.out.println(floorValue);

        sc.close();
    }
}
```

### Question 2

**Question Text:**
> Implement Bubble Sort to sort an unsorted array in ascending order. The algorithm compares adjacent elements and swaps them if needed.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 5
> 64 25 12 22 11
> 
> 11 12 22 25 64
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5<br>64 25 12 22 11 | 11 12 22 25 64 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

class prog {

    // Bubble Sort function
    static void bubbleSort(int arr[], int n){
        for(int i = 0; i < n - 1; i++){
            for(int j = 0; j < n - 1 - i; j++){
                if(arr[j] > arr[j + 1]){
                    // swap arr[j] and arr[j+1]
                    int temp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = temp;
                }
            }
        }
    }

    // Function to print an array
    static void printArray(int arr[], int size){
        for(int i = 0; i < size; i++)
            System.out.print(arr[i] + " ");
        System.out.println();
    }

    // Driver program
    public static void main(String args[]){
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();

        int arr[] = new int[n];
        for(int i = 0; i < n; i++){
            arr[i] = sc.nextInt();
        }

        bubbleSort(arr, n);
        printArray(arr, n);

        sc.close();
    }
}
```

### Question 3

**Question Text:**
> Find Number of Rotations in a Rotated Sorted ArrayProblem: Given a sorted and rotated array, find the index of the minimum element.The number of rotations is equal to the index of the smallest element.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 5
> 4 5 1 2 3
> 2
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5<br>4 5 1 2 3 | 2 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class RotationsInSortedArray {


    public static int countRotations(int[] arr) {
        int low = 0;
        int high = arr.length - 1;

        while (low <= high) {
            // If array is already sorted
            if (arr[low] <= arr[high]) {
                return low;
            }

            int mid = (low + high) / 2;
            int next = (mid + 1) % arr.length;
            int prev = (mid - 1 + arr.length) % arr.length;

            // Check if mid is the minimum
            if (arr[mid] <= arr[next] && arr[mid] <= arr[prev]) {
                return mid;
            }

            // Decide which side to go
            if (arr[mid] <= arr[high]) {
                high = mid - 1;  // Minimum in left half
            } else {
                low = mid + 1;   // Minimum in right half
            }
        }

        return 0; // Default
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

       
        int n = sc.nextInt();
        int[] arr = new int[n];

    
        for (int i = 0; i < n; i++) {
            arr[i] = sc.nextInt();
        }

        int rotations = countRotations(arr);
        System.out.println(rotations);

        sc.close();
    }
}
```

### Question 4

**Question Text:**
> Count Occurrences of a Number in a Sorted ArrayProblem: Given a sorted array and a number x, count how many times x appears.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 7
> 1 2 2 2 3 4 5
> 2
> 3
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 7<br>1 2 2 2 3 4 5<br>2 | 3 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class CountOccurrences {

    // Function to find the first occurrence of x
    public static int firstOccurrence(int[] arr, int x) {
        int low = 0, high = arr.length - 1;
        int result = -1;
        while (low <= high) {
            int mid = (low + high) / 2;
            if (arr[mid] == x) {
                result = mid;
                high = mid - 1; // search left
            } else if (arr[mid] < x) {
                low = mid + 1;
            } else {
                high = mid - 1;
            }
        }
        return result;
    }

    // Function to find the last occurrence of x
    public static int lastOccurrence(int[] arr, int x) {
        int low = 0, high = arr.length - 1;
        int result = -1;
        while (low <= high) {
            int mid = (low + high) / 2;
            if (arr[mid] == x) {
                result = mid;
                low = mid + 1; // search right
            } else if (arr[mid] < x) {
                low = mid + 1;
            } else {
                high = mid - 1;
            }
        }
        return result;
    }

    // Function to count occurrences
    public static int countOccurrences(int[] arr, int x) {
        int first = firstOccurrence(arr, x);
        if (first == -1) {
            return 0; // x not found
        }
        int last = lastOccurrence(arr, x);
        return last - first + 1;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        // Read array size
        int n = sc.nextInt();
        int[] arr = new int[n];

        // Read array elements (sorted)
        for (int i = 0; i < n; i++) {
            arr[i] = sc.nextInt();
        }

        // Read number x
        int x = sc.nextInt();

        int count = countOccurrences(arr, x);
        System.out.println(count);

        sc.close();
    }
}
```

### Question 5

**Question Text:**
> Sort 0s, 1s, and 2s (Dutch National Flag Algorithm)Problem: Given an array with only 0s, 1s, and 2s, sort it without using any sorting algorithm.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 6
> 0 1 2 0 1 2
> 0 0 1 1 2 2
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 6<br>0 1 2 0 1 2 | 0 0 1 1 2 2 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class DutchNationalFlag {
    public static void sort012(int[] arr) {
        int low = 0, mid = 0, high = arr.length - 1;

        while (mid <= high) {
            switch (arr[mid]) {
                case 0:
                    // swap arr[low] and arr[mid], move low and mid forward
                    int temp0 = arr[low];
                    arr[low] = arr[mid];
                    arr[mid] = temp0;
                    low++;
                    mid++;
                    break;
                case 1:
                    mid++;
                    break;
                case 2:
                    // swap arr[mid] and arr[high], move high backward
                    int temp2 = arr[mid];
                    arr[mid] = arr[high];
                    arr[high] = temp2;
                    high--;
                    break;
            }
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        // Read array size
        int n = sc.nextInt();
        int[] arr = new int[n];

        // Read array elements (only 0s,1s,2s)
        for (int i = 0; i < n; i++) {
            arr[i] = sc.nextInt();
        }

        sort012(arr);

        // Print sorted array
        for (int num : arr) {
            System.out.print(num + " ");
        }

        sc.close();
    }
}
```

---

## 
- **Section**: Module 06 - Logic Building & Complexity Analysis
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=22314)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=269395&cmid=22314&showall=1)

### Question 1

**Question Text:**
> A logistics company stores product tracking codes in a sequence. A software system needs to locate a specific tracking code (an integer) in a list using linear search. You are asked to write a Java program that performs a linear search and returns the index of the target if found, otherwise returns -1.
> Input Format:
> 
> 
> The first line contains an integer n — the number of elements in the array.
> 
> 
> The second line contains n space-separated integers — the array elements.
> 
> 
> The third line contains an integer target — the value to search in the array     
> 
> 
> Output Format:
> 
> 
> If the target is found, output: Found at index: X
> 
> 
> If not found, output: Not found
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
> 4 2 7 1 5
> 7
> Found at index: 2
> 
> 
> 4
> 10 20 30 40
> 25
> Not found
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5<br>4 2 7 1 5<br>7 | Found at index: 2 |
| 4<br>10 20 30 40<br>25 | Not found |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class Main {

    // Linear search function
    public static int linearSearch(int[] arr, int target) {
        for (int i = 0; i < arr.length; i++) {
            if (arr[i] == target) {
                return i; // return index if found
            }
        }
        return -1; // return -1 if not found
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        int[] arr = new int[n];

        for (int i = 0; i < n; i++) {
            arr[i] = sc.nextInt();
        }

        int target = sc.nextInt();
        int result = linearSearch(arr, target);

        System.out.println(result == -1 ? "Not found" : "Found at index: " + result);

        sc.close();
    }
}
```

### Question 2

**Question Text:**
> Count Inversions in an ArrayProblem: Count the number of inversions in an array where inversion is defined as: arr[i] > arr[j] and i < jFor example:
> 
> 
> Input
> Result
> 
> 
> 
> 5
> 1 20 6 4 5
> 5
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5<br>1 20 6 4 5 | 5 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class CountInversions {

    // Merge Sort function that counts inversions
    public static int mergeSortAndCount(int[] arr, int left, int right) {
        int count = 0;
        if (left < right) {
            int mid = (left + right) / 2;

            // Count inversions in left half
            count += mergeSortAndCount(arr, left, mid);

            // Count inversions in right half
            count += mergeSortAndCount(arr, mid + 1, right);

            // Count split inversions while merging
            count += mergeAndCount(arr, left, mid, right);
        }
        return count;
    }


    private static int mergeAndCount(int[] arr, int left, int mid, int right) {
        int[] leftArr = new int[mid - left + 1];
        int[] rightArr = new int[right - mid];

  
        for (int i = 0; i < leftArr.length; i++) leftArr[i] = arr[left + i];
        for (int i = 0; i < rightArr.length; i++) rightArr[i] = arr[mid + 1 + i];

        int i = 0, j = 0, k = left, swaps = 0;

 
        while (i < leftArr.length && j < rightArr.length) {
            if (leftArr[i] <= rightArr[j]) {
                arr[k++] = leftArr[i++];
            } else {
                arr[k++] = rightArr[j++];
                swaps += (leftArr.length - i); // count inversions
            }
        }

        // Copy remaining elements
        while (i < leftArr.length) arr[k++] = leftArr[i++];
        while (j < rightArr.length) arr[k++] = rightArr[j++];

        return swaps;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        int[] arr = new int[n];

        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();

        System.out.println(mergeSortAndCount(arr, 0, n - 1));

        sc.close();
    }
}
```

---

## 
- **Section**: Module 7 - Lists
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=22271)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=263259&cmid=22271&showall=1)

### Question 1

**Question Text:**
> Write a Java program to:
> 
> 
> Insert a given element at a specified position (index) in an linkedlist.
> 
> 
> Shift subsequent elements to the right.
> 
> 
> Handle input from the user: size, elements, value to insert, and position
> Example:
> Input:
> Enter size of the array: 5Enter 5 elements:10 20 30 40 50Enter element to insert: 25Enter position (0 to 5): 2
> Output:
> Array after insertion:10 20 25 30 40 50 For example:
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
> 10 20 30
> 25
> 2
> 10 20 25 30 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | 3<br>10 20 30<br>25<br>2 | 10 20 25 30 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class InsertInLinkedList {

    Node head;   // starting node of linked list

    // Method to insert at given position
    public void insertAt(int pos, int val) {
        Node newNode = new Node(val);

        // Insert at beginning
        if (pos == 0) {
            newNode.next = head;
            head = newNode;
            return;
        }

        Node temp = head;

        // Traverse to (pos - 1)
        for (int i = 0; i < pos - 1; i++) {
            temp = temp.next;
        }

        // Insert node
        newNode.next = temp.next;
        temp.next = newNode;
    }

    // Method to display linked list
    public void display() {
        Node temp = head;
        while (temp != null) {
            System.out.print(temp.data + " ");
            temp = temp.next;
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        InsertInLinkedList list = new InsertInLinkedList();

        int size = sc.nextInt();

        for (int i = 0; i < size; i++) {
            int val = sc.nextInt();
            list.insertAt(i, val);
        }

        int element = sc.nextInt();
        int pos = sc.nextInt();

        list.insertAt(pos, element);
        list.display();
    }
}

class Node {
    int data;
    Node next;

    Node(int data) {
        this.data = data;
        this.next = null;
    }
}
```

### Question 2

**Question Text:**
> Write a Java program to:
> 
> 
> Delete an element from a given position (index) in an array.
> 
> 
> Shift remaining elements to the left.
> 
> 
> Handle input from the user: size, elements, and position to delete.
> 
> 
> Example:
> Input:
> Enter size of the array: 5Enter 5 elements:10 20 30 40 50Enter position to delete (0 to 4): 2
> Output:
> Array after deletion:10 20 40 50 For example:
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
> 10 20 30
> 1
> 10 30
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | 3<br>10 20 30<br>1 | 10 30 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class DeleteAtPosition {
    public static void main(String[] args) {

        Scanner scanner = new Scanner(System.in);

        int n = scanner.nextInt();          
        int[] array = new int[n];

    
        for (int i = 0; i < n; i++) {
            array[i] = scanner.nextInt();
        }

        int pos = scanner.nextInt();       

    
        for (int i = pos; i < n - 1; i++) {
            array[i] = array[i + 1];
        }

      
        for (int i = 0; i < n - 1; i++) {
            System.out.print(array[i] + " ");
        }

        scanner.close();
    }
}
```

---

## 
- **Section**: Module 7 - Lists
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21310)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=263493&cmid=21310&showall=1)

### Question 1

**Question Text:**
> Write a Java program to:
> 
> 
> Delete an element from a given position (index) in an array.
> 
> 
> Shift remaining elements to the left.
> 
> 
> Handle input from the user: size, elements, and position to delete.
> 
> 
> Example:
> Input:
> Enter size of the array: 5Enter 5 elements:10 20 30 40 50Enter position to delete (0 to 4): 2
> Output:
> Array after deletion:10 20 40 50 For example:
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
> 10 20 30
> 1
> 10 30
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | 3<br>10 20 30<br>1 | 10 30 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class DeleteAtPosition {
    public static void main(String[] args) {

        Scanner scanner = new Scanner(System.in);

        int n = scanner.nextInt();          
        int[] array = new int[n];


        for (int i = 0; i < n; i++) {
            array[i] = scanner.nextInt();
        }

        int pos = scanner.nextInt();       

 
        for (int i = pos; i < n - 1; i++) {
            array[i] = array[i + 1];
        }

      
        for (int i = 0; i < n - 1; i++) {
            System.out.print(array[i] + " ");
        }

        scanner.close();
    }
}
```

### Question 2

**Question Text:**
> Write a Java program to:
> 
> 
> Create a singly linked list.
> 
> 
> Rotate the linked list to the right by k positions.
> 
> 
> Display the rotated linked list.
> 
> 
> 🔹 Example:Input list: 10 -> 20 -> 30 -> 40 -> 50Rotate by 2:Output: 40 -> 50 -> 10 -> 20 -> 30For example:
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
> 10 20 30 40 50
> 3
> LinkedList: 30 40 50 10 20 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | 5<br>10 20 30 40 50<br>3 | LinkedList: 30 40 50 10 20 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class RotateLinkedList {

    public static Node rotate(Node head, int k) {
        if (head == null || head.next == null || k == 0) {
            return head;
        }

       
        Node current = head;
        int length = 1;
        while (current.next != null) {
            current = current.next;
            length++;
        }

     
        current.next = head;

        k = k % length;
        int stepsToNewHead = length - k;


        Node newTail = head;
        for (int i = 1; i < stepsToNewHead; i++) {
            newTail = newTail.next;
        }

        Node newHead = newTail.next;
        newTail.next = null;

        return newHead;
    }

    public static void display(Node head) {
        Node current = head;
        System.out.print("LinkedList: ");
        while (current != null) {
            System.out.print(current.data + " ");
            current = current.next;
        }
        System.out.println();
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        Node head = null, tail = null;

        int n = scanner.nextInt();
        for (int i = 0; i < n; i++) {
            Node newNode = new Node(scanner.nextInt());
            if (head == null) {
                head = tail = newNode;
            } else {
                tail.next = newNode;
                tail = newNode;
            }
        }

        int k = scanner.nextInt();

        head = rotate(head, k);
        display(head);

        scanner.close();
    }
}

class Node {
    int data;
    Node next;

    Node(int data) {
        this.data = data;
        this.next = null;
    }
}
```

---

## 
- **Section**: Module 7 - Lists
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=22273)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=287926&cmid=22273&showall=1)

### Question 1

**Question Text:**
> Given the head of a singly linked list, reverse the list, and return the reversed list.
> Example 1:
> 
> Input: head = [1,2,3,4,5]
> Output: [5,4,3,2,1]
> Constraints:
> 
> The number of nodes in the list is the range [0, 5000].
> -5000 <= Node.val <= 5000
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
> [1,2,3,4,5]
> [5, 4, 3, 2, 1]
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | [1,2,3,4,5] | [5, 4, 3, 2, 1] |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

// Definition for singly-linked list
class ListNode {
    int val;
    ListNode next;

    ListNode(int val) {
        this.val = val;
        this.next = null;
    }
}

// Solution class
class Solution {
    public ListNode reverseList(ListNode head) {
        ListNode prev = null;
        ListNode curr = head;

        while (curr != null) {
            ListNode nextNode = curr.next; // store next
            curr.next = prev;              // reverse link
            prev = curr;                   // move prev
            curr = nextNode;               // move curr
        }

        return prev; // new head
    }
}

// Main class
public class Main {

    // Build linked list from array
    public static ListNode buildList(int[] arr) {
        if (arr.length == 0) return null;

        ListNode head = new ListNode(arr[0]);
        ListNode current = head;

        for (int i = 1; i < arr.length; i++) {
            current.next = new ListNode(arr[i]);
            current = current.next;
        }
        return head;
    }


    public static String listToString(ListNode head) {
        List<Integer> result = new ArrayList<>();
        while (head != null) {
            result.add(head.val);
            head = head.next;
        }
        return result.toString();
    }

    // Main method
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

       
        String input = scanner.nextLine().replaceAll("\\[|\\]|\\s", "");
        String[] parts = input.split(",");

        int[] nums = Arrays.stream(parts)
                .filter(s -> !s.isEmpty())
                .mapToInt(Integer::parseInt)
                .toArray();

        ListNode head = buildList(nums);

        Solution solution = new Solution();
        ListNode reversed = solution.reverseList(head);

        System.out.println(listToString(reversed));
        scanner.close();
    }
}
```

### Question 2

**Question Text:**
> Given an array of integers representing the values of nodes in a Doubly Linked List (DLL).
> 
> 
> Convert the given array into a Doubly Linked List.
> 
> 
> Reverse the Doubly Linked List in-place.
> 
> 
> Print the values of the reversed Doubly Linked List.
> 
> 
> 
> Example 1
> Input:arr = [1, 2, 3, 4, 5]
> Output:[5, 4, 3, 2, 1]
> Constraints
> 
> 
> 1 <= arr.length <= 10^5
> 
> 
> -10^9 <= arr[i] <= 10^9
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
> 1 2 3 4
> 4 3 2 1
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | 1 2 3 4 | 4 3 2 1 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class DLinkedList {

    public static class Node {
        int data;
        Node next;
        Node back;

        public Node(int data) {
            this.data = data;
        }
    }

    // Convert array to Doubly Linked List
    private static Node convertArr2DLL(int[] arr) {
        if (arr.length == 0) return null;

        Node head = new Node(arr[0]);
        Node prev = head;

        for (int i = 1; i < arr.length; i++) {
            Node temp = new Node(arr[i]);
            prev.next = temp;
            temp.back = prev;
            prev = temp;
        }

        return head;
    }

    // Reverse the Doubly Linked List
    private static Node reverseDLL(Node head) {
        if (head == null || head.next == null) return head;

        Node current = head;
        Node last = null;

        while (current != null) {
            // swap next and back
            last = current.back;
            current.back = current.next;
            current.next = last;

            current = current.back;
        }

        return last.back; // new head
    }

 
    private static void printList(Node head) {
        Node temp = head;
        while (temp != null) {
            System.out.print(temp.data + " ");
            temp = temp.next;
        }
        System.out.println();
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        String line = scanner.nextLine();
        String[] tokens = line.trim().split("\\s+");

        int[] arr = new int[tokens.length];
        for (int i = 0; i < tokens.length; i++) {
            arr[i] = Integer.parseInt(tokens[i]);
        }

        Node head = convertArr2DLL(arr);
        head = reverseDLL(head);
        printList(head);

        scanner.close();
    }
}
```

---

## 
- **Section**: Module 7 - Lists
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21238)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=287928&cmid=21238&showall=1)

### Question 1

**Question Text:**
> Given the head of a linked list and an integer val, remove all the nodes of the linked list that has Node.val == val, and return the new head.
> Example 1:
> 
> Input: head = [1,2,6,3,4,5,6], val = 6
> Output: [1,2,3,4,5]Input: head = [1,2,6,3,4,5,6], val = 6
> Output: [1,2,3,4,5]
> 
> Constraints:
> 
> The number of nodes in the list is in the range [0, 104].
> 1 <= Node.val <= 50
> 0 <= val <= 50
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
> 1,2,6,3,4,5,6
> 6
> [1, 2, 3, 4, 5]
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | 1,2,6,3,4,5,6<br>6 | [1, 2, 3, 4, 5] |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

class ListNode {
    int val;
    ListNode next;

    ListNode(int val) {
        this.val = val;
    }
}

class Solution {
    public ListNode removeElements(ListNode head, int val) {
        ListNode dummy = new ListNode(0);
        dummy.next = head;
        ListNode curr = dummy;

        while (curr.next != null) {
            if (curr.next.val == val) {
                curr.next = curr.next.next;
            } else {
                curr = curr.next;
            }
        }
        return dummy.next;
    }
}

public class Main {

    public static ListNode buildList(int[] arr) {
        if (arr.length == 0) return null;
        ListNode head = new ListNode(arr[0]);
        ListNode current = head;
        for (int i = 1; i < arr.length; i++) {
            current.next = new ListNode(arr[i]);
            current = current.next;
        }
        return head;
    }

    public static String listToString(ListNode head) {
        List<Integer> result = new ArrayList<>();
        while (head != null) {
            result.add(head.val);
            head = head.next;
        }
        return result.toString();
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        String input = scanner.nextLine().replaceAll("\\s", "");
        int[] nums = Arrays.stream(input.split(",")).mapToInt(Integer::parseInt).toArray();

        int val = scanner.nextInt();

        ListNode head = buildList(nums);
        Solution solution = new Solution();
        ListNode updated = solution.removeElements(head, val);

        System.out.println(listToString(updated));

        scanner.close();
    }
}
```

### Question 2

**Question Text:**
> Given the head of a singly linked list and an integer k, split the linked list into k consecutive linked list parts.
> The length of each part should be as equal as possible: no two parts should have a size differing by more than one. This may lead to some parts being null.
> The parts should be in the order of occurrence in the input list, and parts occurring earlier should always have a size greater than or equal to parts occurring later.
> Return an array of the k parts.
> Example 1:
> 
> Input: head = [1,2,3], k = 5
> Output: [[1],[2],[3],[],[]]
> Explanation:
> The first element output[0] has output[0].val = 1, output[0].next = null.
> The last element output[4] is null, but its string representation as a ListNode is [].
> Constraints:
> 
> The number of nodes in the list is in the range [0, 1000].
> 0 <= Node.val <= 1000
> 1 <= k <= 50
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
> [1,2,3]
> 5
> [[1], [2], [3], [], []]
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | [1,2,3]<br>5 | [[1], [2], [3], [], []] |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

class ListNode {
    int val;
    ListNode next;
    ListNode(int val) {
        this.val = val;
    }
}

class Solution {
    public ListNode[] splitListToParts(ListNode head, int k) {
        ListNode[] result = new ListNode[k];

        int length = 0;
        ListNode temp = head;
        while (temp != null) {
            length++;
            temp = temp.next;
        }

        int partSize = length / k;
        int extra = length % k;

        ListNode current = head;

        for (int i = 0; i < k; i++) {
            result[i] = current;
            int size = partSize + (extra > 0 ? 1 : 0);
            extra--;

            for (int j = 0; j < size - 1 && current != null; j++) {
                current = current.next;
            }

            if (current != null) {
                ListNode next = current.next;
                current.next = null;
                current = next;
            }
        }

        return result;
    }
}

public class Main {
    public static ListNode buildList(int[] values) {
        if (values.length == 0) return null;
        ListNode head = new ListNode(values[0]);
        ListNode current = head;
        for (int i = 1; i < values.length; i++) {
            current.next = new ListNode(values[i]);
            current = current.next;
        }
        return head;
    }

    public static void printResult(ListNode[] parts) {
        System.out.print("[");
        for (int i = 0; i < parts.length; i++) {
            System.out.print("[");
            ListNode node = parts[i];
            while (node != null) {
                System.out.print(node.val);
                node = node.next;
                if (node != null) System.out.print(",");
            }
            System.out.print("]");
            if (i != parts.length - 1) System.out.print(", ");
        }
        System.out.println("]");
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        String listInput = scanner.nextLine().trim();
        listInput = listInput.replaceAll("\\[|\\]", "").trim();
        String[] items = listInput.isEmpty() ? new String[0] : listInput.split(",");
        int[] inputList = Arrays.stream(items)
                .map(String::trim)
                .filter(s -> !s.isEmpty())
                .mapToInt(Integer::parseInt)
                .toArray();

        int k = scanner.nextInt();

        ListNode head = buildList(inputList);
        Solution sol = new Solution();
        ListNode[] parts = sol.splitListToParts(head, k);
        printResult(parts);

        scanner.close();
    }
}
```

### Question 3

**Question Text:**
> You are given a doubly linked list, which contains nodes that have a next pointer, a previous pointer, and an additional child pointer. This child pointer may or may not point to a separate doubly linked list, also containing these special nodes. These child lists may have one or more children of their own, and so on, to produce a multilevel data structure as shown in the example below.
> Given the head of the first level of the list, flatten the list so that all the nodes appear in a single-level, doubly linked list. Let curr be a node with a child list. The nodes in the child list should appear after curr and before curr.next in the flattened list.
> Return the head of the flattened list. The nodes in the list must have all of their child pointers set to null.
> Example 1:
> Input: head = [1,2,null,3]
> Output: [1,3,2]
> Explanation: The multilevel linked list in the input is shown.
> After flattening the multilevel linked list it becomes:
> 
> Constraints:
> 
> The number of Nodes will not exceed 1000.
> 1 <= Node.val <= 105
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
> [1,2,null,3]
> [1, 3, 2]
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | [1,2,null,3] | [1, 3, 2] |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

class Node {
    int val;
    Node prev;
    Node next;
    Node child;

    Node(int val) {
        this.val = val;
    }
}

class Solution {
    public Node flatten(Node head) {
        if (head == null) return null;

        Stack<Node> stack = new Stack<>();
        Node curr = head;

        while (curr != null) {
            if (curr.child != null) {
                if (curr.next != null) {
                    stack.push(curr.next);
                }
                curr.next = curr.child;
                curr.child.prev = curr;
                curr.child = null;
            } else if (curr.next == null && !stack.isEmpty()) {
                Node temp = stack.pop();
                curr.next = temp;
                temp.prev = curr;
            }
            curr = curr.next;
        }
        return head;
    }
}

public class Main {

    public static Node parseInput(String input) {
        input = input.replaceAll("\\[|\\]", "").trim();
        if (input.isEmpty()) return null;

        String[] tokens = input.split(",");
        List<Node> nodes = new ArrayList<>();
        for (String token : tokens) {
            token = token.trim();
            if (token.equals("null")) {
                nodes.add(null);
            } else {
                nodes.add(new Node(Integer.parseInt(token)));
            }
        }

        Node head = null, prev = null;
        List<Node> parents = new ArrayList<>();
        int i = 0;

        while (i < nodes.size()) {
            Node curr = nodes.get(i++);
            if (curr == null) {
                if (!parents.isEmpty()) {
                    Node parent = parents.remove(0);
                    Node childHead = null, childPrev = null;
                    while (i < nodes.size() && nodes.get(i) != null) {
                        Node child = nodes.get(i++);
                        if (childHead == null) childHead = child;
                        if (childPrev != null) {
                            childPrev.next = child;
                            child.prev = childPrev;
                        }
                        childPrev = child;
                    }
                    parent.child = childHead;
                }
                continue;
            }
            if (head == null) head = curr;
            if (prev != null) {
                prev.next = curr;
                curr.prev = prev;
            }
            prev = curr;
            parents.add(curr);
        }
        return head;
    }

    public static void printFlattened(Node head) {
        List<Integer> result = new ArrayList<>();
        while (head != null) {
            result.add(head.val);
            head = head.next;
        }
        System.out.println(result);
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        String input = scanner.nextLine();
        Node head = parseInput(input);
        Solution solution = new Solution();
        Node flat = solution.flatten(head);
        printFlattened(flat);
        scanner.close();
    }
}
```

---

## 
- **Section**: Module 7 - Lists
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21242)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=287931&cmid=21242&showall=1)

### Question 1

**Question Text:**
> Given head, the head of a linked list, determine if the linked list has a cycle in it.
> There is a cycle in a linked list if there is some node in the list that can be reached again by continuously following the next pointer. Internally, pos is used to denote the index of the node that tail's next pointer is connected to. Note that pos is not passed as a parameter.
> Return true if there is a cycle in the linked list. Otherwise, return false.
> Example 1:
> 
> Input: head = [3,2,0,-4], pos = 1
> Output: true
> Explanation: There is a cycle in the linked list, where the tail connects to the 1st node (0-indexed).For example:
> 
> 
> Test
> Input
> Result
> 
> 
> 
> 1
> [3,2,0,-4]
> 1
> true
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | [3,2,0,-4]<br>1 | true |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class Solution {

    static class ListNode {
        int val;
        ListNode next;
        ListNode(int val) {
            this.val = val;
            this.next = null;
        }
    }

    public boolean hasCycle(ListNode head) {
        if (head == null) return false;

        ListNode slow = head;
        ListNode fast = head;

        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow == fast) return true;
        }
        return false;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Solution sol = new Solution();

        String headInput = sc.nextLine().trim();
        headInput = headInput.replaceAll("\\[|\\]", "");

        if (headInput.isEmpty()) {
            System.out.println(false);
            return;
        }

        String[] values = headInput.split(",");
        int[] nums = Arrays.stream(values).mapToInt(Integer::parseInt).toArray();

        ListNode head = new ListNode(nums[0]);
        ListNode current = head;
        List<ListNode> nodeList = new ArrayList<>();
        nodeList.add(head);

        for (int i = 1; i < nums.length; i++) {
            ListNode node = new ListNode(nums[i]);
            current.next = node;
            current = node;
            nodeList.add(node);
        }

        int pos = sc.nextInt();

        if (pos >= 0 && pos < nodeList.size()) {
            current.next = nodeList.get(pos);
        }

        boolean result = sol.hasCycle(head);
        System.out.println(result);
    }
}
```

### Question 2

**Question Text:**
> Given the head of a linked list, rotate the list to the right by k places.
> Example 1:
> 
> Input: head = [1,2,3,4,5], k = 2
> Output: [4,5,1,2,3]
> Constraints:
> 
> The number of nodes in the list is in the range [0, 500].
> -100 <= Node.val <= 100
> 0 <= k <= 2 * 109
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
> [1,2,3,4,5]
> 2
> [4, 5, 1, 2, 3]
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | [1,2,3,4,5]<br>2 | [4, 5, 1, 2, 3] |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class Solution {

    static class ListNode {
        int val;
        ListNode next;

        ListNode(int x) {
            val = x;
        }
    }

    public ListNode rotateRight(ListNode head, int k) {
        if (head == null || head.next == null || k == 0) return head;

        int length = 1;
        ListNode tail = head;

        while (tail.next != null) {
            tail = tail.next;
            length++;
        }

        k = k % length;
        if (k == 0) return head;

        tail.next = head;

        int stepsToNewHead = length - k;
        ListNode newTail = tail;

        while (stepsToNewHead-- > 0) {
            newTail = newTail.next;
        }

        ListNode newHead = newTail.next;
        newTail.next = null;

        return newHead;
    }

    public static String listToArrayFormat(ListNode head) {
        List<Integer> list = new ArrayList<>();
        while (head != null) {
            list.add(head.val);
            head = head.next;
        }
        return list.toString();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Solution sol = new Solution();

        String input = sc.nextLine().trim().replaceAll("\\[|\\]", "");
        int k = sc.nextInt();

        if (input.isEmpty()) {
            return;
        }

        String[] parts = input.split(",");
        int[] values = Arrays.stream(parts).mapToInt(Integer::parseInt).toArray();

        ListNode head = new ListNode(values[0]);
        ListNode current = head;
        for (int i = 1; i < values.length; i++) {
            current.next = new ListNode(values[i]);
            current = current.next;
        }

        ListNode rotated = sol.rotateRight(head, k);
        System.out.println(listToArrayFormat(rotated));
    }
}
```

---

## 
- **Section**: Module 7 - Lists
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21244)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=287932&cmid=21244&showall=1)

### Question 1

**Question Text:**
> Given the head of a linked list, return the node where the cycle begins. If there is no cycle, return null.
> There is a cycle in a linked list if there is some node in the list that can be reached again by continuously following the next pointer. Internally, pos is used to denote the index of the node that tail's next pointer is connected to (0-indexed). It is -1 if there is no cycle. Note that pos is not passed as a parameter.
> Do not modify the linked list.
> Example 1:
> 
> Input: head = [3,2,0,-4], pos = 1
> Output: tail connects to node index 2
> Explanation: There is a cycle in the linked list, where tail connects to the second node.
> Constraints:
> 
> The number of the nodes in the list is in the range [0, 104].
> -105 <= Node.val <= 105
> pos is -1 or a valid index in the linked-list.
> 
> 
>  For example:
> 
> 
> Test
> Input
> Result
> 
> 
> 
> 1
> [3,2,0,-4]
> 1
> tail connects to node index 1
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | [3,2,0,-4]<br>1 | tail connects to node index 1 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class Solution {

    static class ListNode {
        int val;
        ListNode next;

        ListNode(int x) {
            val = x;
            next = null;
        }
    }

    public ListNode detectCycle(ListNode head) {
        if (head == null || head.next == null) return null;

        ListNode slow = head;
        ListNode fast = head;

        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow == fast) {
                slow = head;
                while (slow != fast) {
                    slow = slow.next;
                    fast = fast.next;
                }
                return slow;
            }
        }
        return null;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Solution sol = new Solution();

        String headInput = sc.nextLine().trim().replaceAll("\\[|\\]", "");
        int pos = sc.nextInt();

        if (headInput.isEmpty()) {
            System.out.println("no cycle");
            return;
        }

        String[] parts = headInput.split(",");
        int[] values = Arrays.stream(parts).mapToInt(Integer::parseInt).toArray();

        ListNode head = new ListNode(values[0]);
        ListNode current = head;
        List<ListNode> nodeList = new ArrayList<>();
        nodeList.add(head);

        for (int i = 1; i < values.length; i++) {
            ListNode newNode = new ListNode(values[i]);
            current.next = newNode;
            current = newNode;
            nodeList.add(newNode);
        }

        if (pos >= 0 && pos < nodeList.size()) {
            current.next = nodeList.get(pos);
        }

        ListNode cycleStart = sol.detectCycle(head);

        if (cycleStart != null) {
            int index = 0;
            for (ListNode node : nodeList) {
                if (node == cycleStart) {
                    System.out.println("tail connects to node index " + index);
                    return;
                }
                index++;
            }
        } else {
            System.out.println("no cycle");
        }
    }
}
```

### Question 2

**Question Text:**
> Find the Length of a Circular Linked List
> Example:
> Enter number of elements in circular list: 5Enter the elements:1020304050Length of the circular linked list = 5For example:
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
> 10 20 30 40 50
> 5
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | 5<br>10 20 30 40 50 | 5 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class CircularListLengthDemo {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        CircularLinkedList list = new CircularLinkedList();
        int n = sc.nextInt();
        for (int i = 0; i < n; i++) {
            list.insert(sc.nextInt());
        }
        int length = list.length();
        System.out.println(length);
        sc.close();
    }
}

class Node {
    int data;
    Node next;
    Node(int data) {
        this.data = data;
        this.next = null;
    }
}

class CircularLinkedList {
    Node head;

    public void insert(int data) {
        Node newNode = new Node(data);
        if (head == null) {
            head = newNode;
            head.next = head;
        } else {
            Node temp = head;
            while (temp.next != head) {
                temp = temp.next;
            }
            temp.next = newNode;
            newNode.next = head;
        }
    }

    public int length() {
        if (head == null) return 0;

        int count = 1;
        Node temp = head.next;

        while (temp != head) {
            count++;
            temp = temp.next;
        }
        return count;
    }
}
```

### Question 3

**Question Text:**
> Write a function in java program to  Count the number of nodes that contain even data in a circular linked list.
> Example:
> Enter number of nodes: 5Enter node data:10 15 20 25 30Number of nodes with even data: 3For example:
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
> 10 20 33 11
> 2
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | 4<br>10 20 33 11 | 2 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class CountEvenCircularList {

    public static int countEvenNodes(Node head) {
        if (head == null) return 0;

        int count = 0;
        Node temp = head;

        do {
            if (temp.data % 2 == 0) {
                count++;
            }
            temp = temp.next;
        } while (temp != head);

        return count;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        if (n <= 0) {
            return;
        }

        Node head = new Node(sc.nextInt());
        Node tail = head;

        for (int i = 1; i < n; i++) {
            Node newNode = new Node(sc.nextInt());
            tail.next = newNode;
            tail = newNode;
        }
        tail.next = head;

        int evenCount = countEvenNodes(head);
        System.out.println(evenCount);
    }
}

class Node {
    int data;
    Node next;

    Node(int d) {
        data = d;
        next = null;
    }
}
```

---

## 
- **Section**: Module 7 - Lists
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21248)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=287934&cmid=21248&showall=1)

### Question 1

**Question Text:**
> Given an integer array nums, return the third distinct maximum number in this array. If the third maximum does not exist, return the maximum number.
>  
> Example 1:
> Input: nums = [3,2,1]
> Output: 1
> Explanation:
> The first distinct maximum is 3.
> The second distinct maximum is 2.
> The third distinct maximum is 1.
> Constraints:
> 
> 1 <= nums.length <= 104
> -231 <= nums[i] <= 231 - 1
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
> [3,2,1]
> 1
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | [3,2,1] | 1 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class ThirdMaxMain {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String input = sc.nextLine().trim();
        input = input.replace("nums =", "").replace("[", "").replace("]", "").trim();
        String[] parts = input.split(",");
        int[] nums = new int[parts.length];

        for (int i = 0; i < parts.length; i++) {
            nums[i] = Integer.parseInt(parts[i].trim());
        }

        Solution sol = new Solution();
        int result = sol.thirdMax(nums);
        System.out.println(result);
        sc.close();
    }
}

class Solution {
    public int thirdMax(int[] nums) {
        Long first = null, second = null, third = null;

        for (int num : nums) {
            long n = num;
            if ((first != null && n == first) ||
                (second != null && n == second) ||
                (third != null && n == third)) {
                continue;
            }

            if (first == null || n > first) {
                third = second;
                second = first;
                first = n;
            } else if (second == null || n > second) {
                third = second;
                second = n;
            } else if (third == null || n > third) {
                third = n;
            }
        }

        return third == null ? first.intValue() : third.intValue();
    }
}
```

### Question 2

**Question Text:**
> Write a function in Java program that reads a string and finds the first non-repeating character using LinkedHashMap.
> Example:
> Input: swissOutput: wFor example:
> 
> 
> Test
> Input
> Result
> 
> 
> 
> 1
> swiss
> w
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | swiss | w |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class FirstNonRepeatingChar {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String input = sc.nextLine();
        Character result = findFirstNonRepeating(input);
        if (result != null) {
            System.out.println(result);
        } else {
            System.out.println("No non-repeating character found.");
        }
        sc.close();
    }

    public static Character findFirstNonRepeating(String str) {
        Map<Character, Integer> map = new LinkedHashMap<>();

        for (char ch : str.toCharArray()) {
            map.put(ch, map.getOrDefault(ch, 0) + 1);
        }

        for (Map.Entry<Character, Integer> entry : map.entrySet()) {
            if (entry.getValue() == 1) {
                return entry.getKey();
            }
        }
        return null;
    }
}
```

---

## 
- **Section**: Module 7 - Lists
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21249)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=287935&cmid=21249&showall=1)

### Question 1

**Question Text:**
> Given the head of a linked list and an integer val, remove all the nodes of the linked list that has Node.val == val, and return the new head.
> Example 1:
> 
> Input: head = [1,2,6,3,4,5,6], val = 6
> Output: [1,2,3,4,5]For example:
> 
> 
> Test
> Input
> Result
> 
> 
> 
> 1
> 10 20 30 40
> 30
> [10, 20, 40]
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | 10 20 30 40<br>30 | [10, 20, 40] |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class RemoveElementsDemo {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Solution sol = new Solution();
        String[] input = sc.nextLine().split("\\s+");
        int[] nums = new int[input.length];

        for (int i = 0; i < input.length; i++) {
            nums[i] = Integer.parseInt(input[i]);
        }
        int val = sc.nextInt();

        ListNode head = sol.buildList(nums);
        ListNode result = sol.removeElements(head, val);
        sol.printListAsArray(result);
    }
}

class ListNode {
    int val;
    ListNode next;

    ListNode(int val) {
        this.val = val;
        this.next = null;
    }
}

class Solution {

    public ListNode removeElements(ListNode head, int val) {
        ListNode dummy = new ListNode(0);
        dummy.next = head;
        ListNode curr = dummy;

        while (curr.next != null) {
            if (curr.next.val == val) {
                curr.next = curr.next.next;
            } else {
                curr = curr.next;
            }
        }
        return dummy.next;
    }

    public ListNode buildList(int[] nums) {
        if (nums.length == 0) return null;
        ListNode head = new ListNode(nums[0]);
        ListNode curr = head;
        for (int i = 1; i < nums.length; i++) {
            curr.next = new ListNode(nums[i]);
            curr = curr.next;
        }
        return head;
    }

    public void printListAsArray(ListNode head) {
        List<Integer> list = new ArrayList<>();
        while (head != null) {
            list.add(head.val);
            head = head.next;
        }
        System.out.println(list);
    }
}
```

### Question 2

**Question Text:**
> Given an integer array nums, return an integer array counts where counts[i] is the number of smaller elements to the right of nums[i].
>  
> Example 1:
> Input: nums = [5,2,6,1]
> Output: [2,1,1,0]
> Explanation:
> To the right of 5 there are 2 smaller elements (2 and 1).
> To the right of 2 there is only 1 smaller element (1).
> To the right of 6 there is 1 smaller element (1).
> To the right of 1 there is 0 smaller element.
> Constraints:
> 
> 1 <= nums.length <= 105
> -104 <= nums[i] <= 104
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
> [5,2,6,1]
> [2, 1, 1, 0]
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | [5,2,6,1] | [2, 1, 1, 0] |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class CountSmallerMain {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String input = sc.nextLine().trim();
        input = input.replace("nums =", "").replace("[", "").replace("]", "").trim();
        String[] parts = input.split(",");

        int[] nums = new int[parts.length];
        for (int i = 0; i < parts.length; i++) {
            nums[i] = Integer.parseInt(parts[i].trim());
        }

        Solution sol = new Solution();
        List<Integer> result = sol.countSmaller(nums);
        System.out.println(result);

        sc.close();
    }
}

class Solution {
    public List<Integer> countSmaller(int[] nums) {
        List<Integer> result = new ArrayList<>();

        for (int i = 0; i < nums.length; i++) {
            int count = 0;
            for (int j = i + 1; j < nums.length; j++) {
                if (nums[j] < nums[i]) {
                    count++;
                }
            }
            result.add(count);
        }
        return result;
    }
}
```

### Question 3

**Question Text:**
> You are given an integer array nums of length n where nums is a permutation of the numbers in the range [0, n - 1].
> You should build a set s[k] = {nums[k], nums[nums[k]], nums[nums[nums[k]]], ... } subjected to the following rule:
> 
> The first element in s[k] starts with the selection of the element nums[k] of index = k.
> The next element in s[k] should be nums[nums[k]], and then nums[nums[nums[k]]], and so on.
> We stop adding right before a duplicate element occurs in s[k].
> 
> Return the longest length of a set s[k].
> Example 1:
> Input: nums = [5,4,0,3,1,6,2]
> Output: 4
> Explanation: 
> nums[0] = 5, nums[1] = 4, nums[2] = 0, nums[3] = 3, nums[4] = 1, nums[5] = 6, nums[6] = 2.
> One of the longest sets s[k]:
> s[0] = {nums[0], nums[5], nums[6], nums[2]} = {5, 6, 2, 0}
> Constraints:
> 
> 1 <= nums.length <= 105
> 0 <= nums[i] < nums.length
> All the values of nums are unique.
> 
>  Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Expected | Got |
| --- | --- | --- | --- |
|  | 1 | [5,4,0,3,1,6,2] | 4 | 4 |  |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class ArrayNestingMain {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String input = sc.nextLine().trim();
        input = input.replace("nums =", "").replace("[", "").replace("]", "").trim();
        String[] parts = input.split(",");
        int[] nums = new int[parts.length];

        for (int i = 0; i < parts.length; i++) {
            nums[i] = Integer.parseInt(parts[i].trim());
        }
        Solution sol = new Solution();
        int result = sol.arrayNesting(nums);
        System.out.println(result);
        sc.close();
    }
}

class Solution {
    public int arrayNesting(int[] nums) {
        boolean[] visited = new boolean[nums.length];
        int maxSize = 0;

        for (int i = 0; i < nums.length; i++) {
            if (!visited[i]) {
                int start = i;
                int count = 0;
                while (!visited[start]) {
                    visited[start] = true;
                    start = nums[start];
                    count++;
                }
                maxSize = Math.max(maxSize, count);
            }
        }

        return maxSize;
    }
}
```

---

## 
- **Section**: Module 7 - Lists
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21253)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=287937&cmid=21253&showall=1)

### Question 1

**Question Text:**
> Write a Java program that:
> 
> 
> Creates an ArrayList of integers.
> 
> 
> Adds three integers to the list: 1, 3, and 2.
> 
> 
> Uses a ListIterator to:
> 
> 
> Retrieve the first element using next().
> 
> 
> Print its value.
> 
> 
> Print the index position of the next element using nextIndex().
> 
> 
> Check if another element exists in the list using hasNext(), and print the result.
> 
> 
> 
> 
> Your program should display the contents of the ArrayList and the results of the iterator operations. 
> Example:
> Enter number of elements: 3Enter 3 integers:1 3 2ArrayList: [1, 3, 2]Next Element: 1Position of Next Element: 1Is there any next element? true For example:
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
> 1 2 3
> [1, 2, 3]
> 1
> 1
> true
> 
> 
> 3
> 0
> []
> ArrayList is empty. No elements to iterate.
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | 3<br>1 2 3 | [1, 2, 3]<br>1<br>1<br>true |
| 3 | 0 | []<br>ArrayList is empty. No elements to iterate. |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.ArrayList;
import java.util.ListIterator;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        if (n <= 0) {
            System.out.println("[]");
            System.out.println("ArrayList is empty. No elements to iterate.");
            sc.close();
            return;
        }

        ArrayList<Integer> list = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            list.add(sc.nextInt());
        }

        System.out.println(list);

        ListIterator<Integer> iterator = list.listIterator();

        if (iterator.hasNext()) {
            int first = iterator.next();
            System.out.println(first);
            System.out.println(iterator.nextIndex());
            System.out.println(iterator.hasNext());
        }

        sc.close();
    }
}
```

### Question 2

**Question Text:**
> Write a Java program that:
> 
> 
> Creates an ArrayList<String> and adds the names
> 
> 
> Obtains a ListIterator to:
> 
> 
> Traverse and print the list in the forward direction, printing each element on a new line.
> 
> 
> Then traverse and print the list in the backward direction, printing each element on a new line.
> 
> 
> 
> 
> Example:
> Enter number of names: 5Enter 5 names:
> ShyamRajatPaulTomKate
> ShyamRajatPaulTomKate
> KateTomPaulRajatShyam
>  For example:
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
> Shyam
> Rajat
> Paul
> Tom
> Kate
> Shyam
> Rajat
> Paul
> Tom
> Kate
> Kate
> Tom
> Paul
> Rajat
> Shyam
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | 5<br>Shyam<br>Rajat<br>Paul<br>Tom<br>Kate | Shyam<br>Rajat<br>Paul<br>Tom<br>Kate<br>Kate<br>Tom<br>Paul<br>Rajat<br>Shyam |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.ArrayList;
import java.util.ListIterator;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print(""); // For test platforms that read number of names
        int n = sc.nextInt();
        sc.nextLine(); // consume the leftover newline

        ArrayList<String> names = new ArrayList<>();

        for (int i = 0; i < n; i++) {
            names.add(sc.nextLine());
        }

        ListIterator<String> iterator = names.listIterator();


        while (iterator.hasNext()) {
            System.out.println(iterator.next());
        }


        while (iterator.hasPrevious()) {
            System.out.println(iterator.previous());
        }

        sc.close();
    }
}
```

---

## 
- **Section**: Module 7 - Lists
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21254)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=287938&cmid=21254&showall=1)

### Question 1

**Question Text:**
> You are given a nested list of integers nestedList. Each element is either an integer or a list whose elements may also be integers or other lists. Implement an iterator to flatten it.
> Implement the NestedIterator class:
> 
> NestedIterator(List<NestedInteger> nestedList) Initializes the iterator with the nested list nestedList.
> int next() Returns the next integer in the nested list.
> boolean hasNext() Returns true if there are still some integers in the nested list and false otherwise.
> 
> Your code will be tested with the following pseudocode:
> initialize iterator with nestedList
> res = []
> while iterator.hasNext()
>     append iterator.next() to the end of res
> return res
> 
> If res matches the expected flattened list, then your code will be judged as correct.
>  
> Example 1:
> Input: nestedList = [[1,1],2,[1,1]]
> Output: [1,1,2,1,1]
> Explanation: By calling next repeatedly until hasNext returns false, the order of elements returned by next should be: [1,1,2,1,1].For example:
> 
> 
> Test
> Input
> Result
> 
> 
> 
> 1
> [[1,1],2,[1,1]]
> [1, 1, 2, 1, 1]
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | [[1,1],2,[1,1]] | [1, 1, 2, 1, 1] |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class NestedIterator implements Iterator<Integer> {
    private List<Integer> integers = new ArrayList<>();
    private int position = 0;

    public NestedIterator(List<NestedInteger> nestedList) {
        flattenList(nestedList);
    }

    private void flattenList(List<NestedInteger> nestedList) {
        for (NestedInteger ni : nestedList) {
            if (ni.isInteger()) {
                integers.add(ni.getInteger());
            } else {
                flattenList(ni.getList());
            }
        }
    }

    @Override
    public Integer next() {
        return integers.get(position++);
    }

    @Override
    public boolean hasNext() {
        return position < integers.size();
    }

    public static List<NestedInteger> parse(String s) {
        Stack<List<NestedInteger>> stack = new Stack<>();
        List<NestedInteger> curr = new ArrayList<>();
        int num = 0;
        boolean hasNum = false;

        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (c == '[') {
                stack.push(curr);
                curr = new ArrayList<>();
            } else if (c == ']') {
                if (hasNum) {
                    curr.add(new SimpleNestedInteger(num));
                    hasNum = false;
                    num = 0;
                }
                List<NestedInteger> completed = curr;
                curr = stack.pop();
                curr.add(new SimpleNestedInteger(completed));
            } else if (c == ',') {
                if (hasNum) {
                    curr.add(new SimpleNestedInteger(num));
                    hasNum = false;
                    num = 0;
                }
            } else if (Character.isDigit(c)) {
                num = num * 10 + (c - '0');
                hasNum = true;
            }
        }
        return curr;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        String input = sc.nextLine();
        List<NestedInteger> nestedList = parse(input);

        NestedIterator iterator = new NestedIterator(nestedList);
        List<Integer> output = new ArrayList<>();
        while (iterator.hasNext()) {
            output.add(iterator.next());
        }

        System.out.println(output);
    }
}

interface NestedInteger {
    boolean isInteger();
    Integer getInteger();
    List<NestedInteger> getList();
}

class SimpleNestedInteger implements NestedInteger {
    private Integer value;
    private List<NestedInteger> list;

    public SimpleNestedInteger(Integer value) {
        this.value = value;
        this.list = null;
    }

    public SimpleNestedInteger(List<NestedInteger> list) {
        this.list = list;
        this.value = null;
    }

    @Override
    public boolean isInteger() {
        return value != null;
    }

    @Override
    public Integer getInteger() {
        return value;
    }

    @Override
    public List<NestedInteger> getList() {
        return list;
    }
}
```

---

## 
- **Section**: Module 08 - Hashing
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21279)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=305456&cmid=21279&showall=1)

### Question 1

**Question Text:**
> You are given two integer arrays A and B. Your task is to compute their union — the set of all distinct elements present in either A or B.Input Format:
> 
> The first line contains an integer n — size of the first array.
> The next line contains n integers — elements of array A.
> The third line contains an integer m — size of the second array.
> The fourth line contains m integers — elements of array B.
> For example:
> 
> 
> Input
> Result
> 
> 
> 
> 5
> 1 
> 2 
> 3 
> 4 
> 5
> 5
> 4 
> 5 
> 6 
> 7 
> 8
> Union of both arrays:
> 1 2 3 4 5 6 7 8 
> 
> 
> 4
> 5
> 5
> 5
> 5
> 3
> 5
> 5
> 5
> 
> Union of both arrays:
> 5 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5<br>1 <br>2 <br>3 <br>4 <br>5<br>5<br>4 <br>5 <br>6 <br>7 <br>8 | Union of both arrays:<br>1 2 3 4 5 6 7 8 |
| 4<br>5<br>5<br>5<br>5<br>3<br>5<br>5<br>5 | Union of both arrays:<br>5 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class UnionOfArrays {

    public static Set<Integer> getUnion(int[] A, int[] B) {
        // Type Your Code Here...
        HashSet<Integer> set = new HashSet<>();

        for (int x : A) set.add(x);
        for (int x : B) set.add(x);

        return set;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        int[] A = new int[n];
        for(int i = 0; i < n; i++) {
            A[i] = sc.nextInt();
        }

        int m = sc.nextInt();
        int[] B = new int[m];
        for(int i = 0; i < m; i++) {
            B[i] = sc.nextInt();
        }

        Set<Integer> unionSet = getUnion(A, B);

        System.out.println("Union of both arrays:");
        for(int num : unionSet) {
            System.out.print(num + " ");
        }

        sc.close();
    }
}
```

### Question 2

**Question Text:**
> Create and Use LinkedHashSet in Java. Create a LinkedHashSet to store Strings and add 5 strings into the LinkedHashSet and also print the contents of the LinkedHashSet.
> For example:
> 
> 
> Input
> Result
> 
> 
> 
> Apple
> Banana
> Apple
> Orange
> Mango
> 
> Contents of LinkedHashSet:
> Apple
> Banana
> Orange
> Mango
> 
> 
> apple
> Apple
> APPLE
> banana
> Banana
> Contents of LinkedHashSet:
> apple
> Apple
> APPLE
> banana
> Banana
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| Apple<br>Banana<br>Apple<br>Orange<br>Mango | Contents of LinkedHashSet:<br>Apple<br>Banana<br>Orange<br>Mango |
| apple<br>Apple<br>APPLE<br>banana<br>Banana | Contents of LinkedHashSet:<br>apple<br>Apple<br>APPLE<br>banana<br>Banana |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class LinkedHashSetUserInput {

    public static LinkedHashSet<String> readInputs(Scanner sc, int count) {
        // TYpe Your Code Here.
        LinkedHashSet<String> set = new LinkedHashSet<>();

        for (int i = 0; i < count; i++) {
            set.add(sc.nextLine());
        }

        return set;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        LinkedHashSet<String> linkedHashSet = readInputs(sc, 5);
        System.out.println("Contents of LinkedHashSet:");
        for (String str : linkedHashSet) {
            System.out.println(str);
        }
        sc.close();
    }
}
```

---

## 
- **Section**: Module 08 - Hashing
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21281)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=308084&cmid=21281&showall=1)

### Question 1

**Question Text:**
> Given an array of integers and a target sum, determine whether any two distinct elements in the array sum up to the target value. If such a pair exists, output the pair.If multiple pairs exist, you may output any one valid pair. If no such pair exists, output that no pair exists.
> Input Format:
> 
> The first line contains an integer n — the size of the array.
> The second line contains n integers — the elements of the array.
> The third line contains an integer target — the required target sum.
> For example:
> 
> 
> Input
> Result
> 
> 
> 
> 5
> 5
> 5
> 5
> 5
> 5
> 10
> Pair found: 5 5
> 
> 
> 3
> 1
> 2 
> 3
> 7
> No valid pair found
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5<br>5<br>5<br>5<br>5<br>5<br>10 | Pair found: 5 5 |
| 3<br>1<br>2 <br>3<br>7 | No valid pair found |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class TwoSumHashSet {

    public static boolean findTwoSum(int[] arr, int target) {
        // Type Your Code Here.
        HashSet<Integer> newone = new HashSet<>();
        

        for (int num : arr) {
            int minusvalue = target - num;

            if (newone.contains(minusvalue)) {
                System.out.println("Pair found: " + minusvalue + " " + num);
                return true;
            }

            newone.add(num);
        }
        return false;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for(int i = 0; i < n; i++) {
            arr[i] = sc.nextInt();
        }
        int target = sc.nextInt();
        boolean found = findTwoSum(arr, target);
        if(!found) {
            System.out.println("No valid pair found");
        }
        sc.close();
    }
}
```

### Question 2

**Question Text:**
> You are given a collection of distinct integers stored in a HashSet. Your task is to:
> 
> 
> Convert the HashSet into an ArrayList.
> 
> 
> Output the contents of the ArrayList.
> 
> 
>  For example:
> 
> 
> Input
> Result
> 
> 
> 
> 4
> -1
> -2
> -3
> -4
> ArrayList contents:
> -1 -2 -3 -4 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 4<br>-1<br>-2<br>-3<br>-4 | ArrayList contents:<br>-1 -2 -3 -4 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class HashSetToArrayList {

    public static ArrayList<Integer> convertToArrayList(HashSet<Integer> set) {
        // Type Your Code Here.
        return new ArrayList<>(set);
        
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        HashSet<Integer> set = new HashSet<>();
        for (int i = 0; i < n; i++) {
            int num = sc.nextInt();
            set.add(num);
        }

        ArrayList<Integer> list = convertToArrayList(set);
        System.out.println("ArrayList contents:");
        for (int num : list) {
            System.out.print(num + " ");
        }
        sc.close();
    }
}
```

### Question 3

**Question Text:**
> You are given two integer arrays A and B. Your task is to compute the Intersection of these two arrays— the set of all distinct elements present in either A or B.Input Format:
> 
> The first line contains an integer n — size of the first array.
> The next line contains n integers — elements of array A.
> The third line contains an integer m — size of the second array.
> The fourth line contains m integers — elements of array B.
> For example:
> 
> 
> Input
> Result
> 
> 
> 
> 4
> 1
> 3
> 5
> 7
> 4
> 2
> 4
> 6
> 8
> No common elements
> 
> 
> 6
> 1
> 1
> 1
> 1
> 1
> 1
> 2
> 1
> 1
> 1
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 4<br>1<br>3<br>5<br>7<br>4<br>2<br>4<br>6<br>8 | No common elements |
| 6<br>1<br>1<br>1<br>1<br>1<br>1<br>2<br>1<br>1 | 1 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class IntersectionSortedArrays {

    public static void findIntersection(int[] A, int[] B) {
        // Type Your Code Here.
        HashSet<Integer> setA = new HashSet<>();
        HashSet<Integer> intersection = new HashSet<>();

        for (int x : A) setA.add(x);
        for (int x : B) {
            if (setA.contains(x)) {
                intersection.add(x);
            }
        }

        if (intersection.isEmpty()) {
            System.out.println("No common elements");
            return;
        }

        ArrayList<Integer> result = new ArrayList<>(intersection);
        Collections.sort(result); 
        for (int x : result) {
            System.out.print(x+" ");
        }
    }


    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] A = new int[n];
        for(int i = 0; i < n; i++) {
            A[i] = sc.nextInt();
        }
        int m = sc.nextInt();
        int[] B = new int[m];
        for(int i = 0; i < m; i++) {
            B[i] = sc.nextInt();
        }

        findIntersection(A, B);
        sc.close();
    }
}
```

---

## 
- **Section**: Module 08 - Hashing
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21287)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=305499&cmid=21287&showall=1)

### Question 1

**Question Text:**
> Write a program to check if two TreeSets are equal or not.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 4
> 5 10 15 20
> 5
> 5 10 15 25 30
> TreeSets are not equal
> 
> 
> 5
> 10 20 30 40 50
> 5
> 50 40 30 20 10
> Both TreeSets are equal
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 4<br>5 10 15 20<br>5<br>5 10 15 25 30 | TreeSets are not equal |
| 5<br>10 20 30 40 50<br>5<br>50 40 30 20 10 | Both TreeSets are equal |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class TreeSetEqualityCheck {

    public static boolean areTreeSetsEqual(TreeSet<Integer> set1, TreeSet<Integer> set2) {
        // Type Your Code Here.
        return set1.equals(set2);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        TreeSet<Integer> treeSet1 = new TreeSet<>();
        TreeSet<Integer> treeSet2 = new TreeSet<>();

        int n = sc.nextInt();
        for (int i = 0; i < n; i++) {
            treeSet1.add(sc.nextInt());
        }

        int m = sc.nextInt();
        for (int i = 0; i < m; i++) {
            treeSet2.add(sc.nextInt());
        }

        if (areTreeSetsEqual(treeSet1, treeSet2)) {
            System.out.println("Both TreeSets are equal");
        } else {
            System.out.println("TreeSets are not equal");
        }

        sc.close();
    }
}
```

### Question 2

**Question Text:**
> Write a program to implement set intersection using two TreeSets.Input Format:
> 
> First line: number of elements n for the first TreeSet.
> Next n integers: elements of the first TreeSet.
> Next line: number of elements m for the second TreeSet.
> Next m integers: elements of the second TreeSet.
> For example:
> 
> 
> Input
> Result
> 
> 
> 
> 5
> 10 20 30 40 50
> 5
> 30 40 50 60 70
> Intersection of TreeSets:
> 30
> 40
> 50
> 
> 
> 4
> 1 2 3 4
> 3
> 5 6 7
> 
> No common elements.
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5<br>10 20 30 40 50<br>5<br>30 40 50 60 70 | Intersection of TreeSets:<br>30<br>40<br>50 |
| 4<br>1 2 3 4<br>3<br>5 6 7 | No common elements. |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class TreeSetIntersection {

    public static TreeSet<Integer> getIntersection(TreeSet<Integer> set1, TreeSet<Integer> set2) {
        // Type Your Code Here.
        TreeSet<Integer> result = new TreeSet<>(set1);
        result.retainAll(set2);
        return result;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        TreeSet<Integer> treeSet1 = new TreeSet<>();
        TreeSet<Integer> treeSet2 = new TreeSet<>();

        int n = sc.nextInt();
        for (int i = 0; i < n; i++) {
            treeSet1.add(sc.nextInt());
        }

        int m = sc.nextInt();
        for (int i = 0; i < m; i++) {
            treeSet2.add(sc.nextInt());
        }

        TreeSet<Integer> intersection = getIntersection(treeSet1, treeSet2);

        if (intersection.isEmpty()) {
            System.out.println("No common elements.");
        } else {
            System.out.println("Intersection of TreeSets:");
            for (int num : intersection) {
                System.out.println(num);
            }
        }

        sc.close();
    }
}
```

---

## 
- **Section**: Module 08 - Hashing
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21288)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=308288&cmid=21288&showall=1)

### Question 1

**Question Text:**
> Create a TreeSet to store Strings. Accept user input of multiple strings. Add these strings into the TreeSet, even if they contain duplicates and print the contents of the TreeSet after insertion.For example:
> 
> 
> Input
> Result
> 
> 
> 
> Apple
> Banana
> Apple
> Orange
> Mango
> 
> Contents of TreeSet:
> Apple
> Banana
> Mango
> Orange
> 
> 
> apple
> Apple
> APPLE
> banana
> Banana
> 
> Contents of TreeSet:
> APPLE
> Apple
> Banana
> apple
> banana
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| Apple<br>Banana<br>Apple<br>Orange<br>Mango | Contents of TreeSet:<br>Apple<br>Banana<br>Mango<br>Orange |
| apple<br>Apple<br>APPLE<br>banana<br>Banana | Contents of TreeSet:<br>APPLE<br>Apple<br>Banana<br>apple<br>banana |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class TreeSetWithDuplicates {

    public static TreeSet<String> readInputsToTreeSet(Scanner sc, int count) {
        // Type Your Code Here.
        TreeSet<String> newone=new TreeSet<>();
        for(int i=0;i<count;i++){
            newone.add(sc.next());
            
        }
        return newone;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        TreeSet<String> treeSet = readInputsToTreeSet(sc, 5);
        System.out.println("Contents of TreeSet:");
        for (String str : treeSet) {
            System.out.println(str);
        }
        sc.close();
    }
}
```

### Question 2

**Question Text:**
> Write a program to add elements from an array into a TreeSet.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 5
> 10 20 10 30 20
> 
> Elements in TreeSet:
> 10
> 20
> 30
> 
> 
> 4
> 8 4 2 10
> 
> Elements in TreeSet:
> 2
> 4
> 8
> 10
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5<br>10 20 10 30 20 | Elements in TreeSet:<br>10<br>20<br>30 |
| 4<br>8 4 2 10 | Elements in TreeSet:<br>2<br>4<br>8<br>10 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class ArrayToTreeSet {

    public static TreeSet<Integer> convertArrayToTreeSet(int[] arr) {
        // Type Your Code Here.
        TreeSet<Integer> newone=new TreeSet<>();
        for(int i:arr){
            newone.add(i);
        }
        return newone;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) {
            arr[i] = sc.nextInt();
        }

        TreeSet<Integer> treeSet = convertArrayToTreeSet(arr);
        System.out.println("Elements in TreeSet:");
        for (int num : treeSet) {
            System.out.println(num);
        }

        sc.close();
    }
}
```

### Question 3

**Question Text:**
> Write a Java program to find the smallest element greater than a given element using higher() method.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 5
> 10
> 20 
> 30 
> 40 
> 50
> 25
> 
> Smallest element greater than 25 is: 30
> 
> 
> 
> 5
> 10
> 20 
> 30 
> 40 
> 50
> 50
> No element found greater than target.
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5<br>10<br>20 <br>30 <br>40 <br>50<br>25 | Smallest element greater than 25 is: 30 |
| 5<br>10<br>20 <br>30 <br>40 <br>50<br>50 | No element found greater than target. |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class TreeSetHigherExample {

    public static Integer findNextHigher(TreeSet<Integer> treeSet, int target) {
        // Type Your Code Here.
        return treeSet.higher(target);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        TreeSet<Integer> treeSet = new TreeSet<>();
        int n = sc.nextInt();
        for (int i = 0; i < n; i++) {
            treeSet.add(sc.nextInt());
        }
        int target = sc.nextInt();

        Integer higherElement = findNextHigher(treeSet, target);

        if (higherElement != null) {
            System.out.println("Smallest element greater than " + target + " is: " + higherElement);
        } else {
            System.out.println("No element found greater than target.");
        }

        sc.close();
    }
}
```

---

## 
- **Section**: Module 08 - Hashing
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21293)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=305548&cmid=21293&showall=1)

### Question 1

**Question Text:**
> Search an Element in a Sorted List using Collections.binarySearch()Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Expected | Got |
| --- | --- | --- |
|  | 5<br>10 3 5 1 7<br>5 | Sorted List: [1, 3, 5, 7, 10]<br>Element found at index: 2 | Sorted List: [1, 3, 5, 7, 10]<br>Element found at index: 2 |  |
|  | 4<br>8 2 4 6<br>10 | Sorted List: [2, 4, 6, 8]<br>Element not found | Sorted List: [2, 4, 6, 8]<br>Element not found |  |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class BinarySearchExample {

    public static int performBinarySearch(ArrayList<Integer> list, int key) {
        // Type Your Code Here.
        Collections.sort(list);
        System.out.println("Sorted List: " + list);
        return Collections.binarySearch(list, key);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<Integer> list = new ArrayList<>();
        int n = sc.nextInt();
        for (int i = 0; i < n; i++) {
            list.add(sc.nextInt());
        }
        int key = sc.nextInt();
        int index = performBinarySearch(list, key);
        if (index >= 0) {
            System.out.println("Element found at index: " + index);
        } else {
            System.out.println("Element not found");
        }
        sc.close();
    }
}
```

### Question 2

**Question Text:**
> Rotate an ArrayList by 3 Positions using Collections.rotate()Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Expected | Got |
| --- | --- | --- |
|  | 5<br>1 2 3 4 5 | Rotated ArrayList:<br>3 4 5 1 2 | Rotated ArrayList:<br>3 4 5 1 2 |  |
|  | 7<br>10 20 30 40 50 60 70 | Rotated ArrayList:<br>50 60 70 10 20 30 40 | Rotated ArrayList:<br>50 60 70 10 20 30 40 |  |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class RotateArrayListExample {

    public static void rotateList(ArrayList<Integer> list, int positions) {
        // Type Your Code Here.
        Collections.rotate(list,positions);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<Integer> list = new ArrayList<>();
        int n = sc.nextInt();
        for (int i = 0; i < n; i++) {
            list.add(sc.nextInt());
        }

        rotateList(list, 3);
        System.out.println("Rotated ArrayList:");
        for (int num : list) {
            System.out.print(num + " ");
        }

        sc.close();
    }
}
```

---

## 
- **Section**: Module 08 - Hashing
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21295)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=291494&cmid=21295&showall=1)

### Question 1

**Question Text:**
> Sort an ArrayList of integers using Collections.sort().Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Expected | Got |
| --- | --- | --- |
|  | 5<br>10 3 5 1 7 | Sorted ArrayList:<br>1 3 5 7 10 | Sorted ArrayList:<br>1 3 5 7 10 |  |
|  | 3<br>-5 0 2 | Sorted ArrayList:<br>-5 0 2 | Sorted ArrayList:<br>-5 0 2 |  |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class SortArrayListExample {

    public static ArrayList<Integer> sortList(ArrayList<Integer> list) {
        // Type Your Code Here.
        Collections.sort(list);
        return list;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<Integer> list = new ArrayList<>();
        int n = sc.nextInt();
        for (int i = 0; i < n; i++) {
            list.add(sc.nextInt());
        }

        ArrayList<Integer> sortedList = sortList(list);
        System.out.println("Sorted ArrayList:");
        for (int num : sortedList) {
            System.out.print(num + " ");
        }

        sc.close();
    }
}
```

### Question 2

**Question Text:**
> Check Whether Two Arrays are Equal using Arrays.equals()
> For example:
> 
> 
> Input
> Result
> 
> 
> 
> 5
> 1 2 3 4 5
> 5
> 1 2 3 4 5
> 
> Arrays are Equal
> 
> 
> 
> 4
> 1 2 3 4
> 5
> 1 2 3 4 5
> 
> Arrays are Not Equal
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5<br>1 2 3 4 5<br>5<br>1 2 3 4 5 | Arrays are Equal |
| 4<br>1 2 3 4<br>5<br>1 2 3 4 5 | Arrays are Not Equal |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class ArraysEqualExample {

    public static boolean checkArraysEqual(int[] arr1, int[] arr2) {
        // Type Your Code Here.
        return Arrays.equals(arr1, arr2);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        int[] arr1 = new int[n];
        for (int i = 0; i < n; i++) {
            arr1[i] = sc.nextInt();
        }

        int m = sc.nextInt();
        int[] arr2 = new int[m];
        for (int i = 0; i < m; i++) {
            arr2[i] = sc.nextInt();
        }

        if (checkArraysEqual(arr1, arr2)) {
            System.out.println("Arrays are Equal");
        } else {
            System.out.println("Arrays are Not Equal");
        }

        sc.close();
    }
}
```

### Question 3

**Question Text:**
> Fill the First 10 Elements of an Array with a Constant using Arrays.fill()For example:
> 
> 
> Input
> Result
> 
> 
> 
> 7
> Array elements:
> 7 7 7 7 7 7 7 7 7 7
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 7 | Array elements:<br>7 7 7 7 7 7 7 7 7 7 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class FillArrayUsingArraysFill {

    public static int[] fillArray(int size, int value) {
        // Type Your Code Here.
        int[] arr = new int[size];
        Arrays.fill(arr, value);
        return arr;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int value = sc.nextInt();
        int[] arr = fillArray(10, value);
        System.out.println("Array elements:");
        for (int num : arr) {
            System.out.print(num + " ");
        }
        sc.close();
    }
}
```

---

## 
- **Section**: Module 08 - Hashing
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21292)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=305601&cmid=21292&showall=1)

### Question 1

**Question Text:**
> Count the frequency of each character in a string using a HashMap.For example:
> 
> 
> Input
> Result
> 
> 
> 
> hello world
> 
> Character Frequencies:
> ' ' : 1
> 'r' : 1
> 'd' : 1
> 'e' : 1
> 'w' : 1
> 'h' : 1
> 'l' : 3
> 'o' : 2
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| hello world | Character Frequencies:<br>' ' : 1<br>'r' : 1<br>'d' : 1<br>'e' : 1<br>'w' : 1<br>'h' : 1<br>'l' : 3<br>'o' : 2 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class CharacterFrequency {

    public static HashMap<Character, Integer> getCharacterFrequencies(String input) {
        // Type Your Code Here.
        HashMap<Character, Integer> map = new HashMap<>();

        for (char ch : input.toCharArray()) {
            map.put(ch, map.getOrDefault(ch, 0) + 1);
        }
    
        return map;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String input = sc.nextLine();
        HashMap<Character, Integer> frequencyMap = getCharacterFrequencies(input);
        System.out.println("Character Frequencies:");
        for (Map.Entry<Character, Integer> entry : frequencyMap.entrySet()) {
            System.out.println("'" + entry.getKey() + "' : " + entry.getValue());
        }
        sc.close();
    }
}
```

### Question 2

**Question Text:**
> Find the first non-repeating character in a string using LinkedHashMap.Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Expected | Got |
| --- | --- | --- |
|  | swiss | First non-repeating character: w | First non-repeating character: w |  |
|  | aabbccdde | First non-repeating character: e | First non-repeating character: e |  |
|  | aabbcc | No non-repeating character found | No non-repeating character found |  |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class FirstNonRepeatingCharacter {

    public static Character findFirstNonRepeatingChar(String input) {
        // Type Your Code Here.
        LinkedHashMap<Character, Integer> map = new LinkedHashMap<>();
        for (char ch : input.toCharArray()) {
            map.put(ch, map.getOrDefault(ch, 0) + 1);
        }
        for (Character ch : map.keySet()) {
            if (map.get(ch) == 1) {
                return ch;
                
            }
            
        }
        return null;


        
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String input = sc.nextLine();
        Character result = findFirstNonRepeatingChar(input);

        if (result != null) {
            System.out.println("First non-repeating character: " + result);
        } else {
            System.out.println("No non-repeating character found");
        }

        sc.close();
    }
}
```

---

## 
- **Section**: Module 08 - Hashing
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21294)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=291504&cmid=21294&showall=1)

### Question 1

**Question Text:**
> Track first unique number in a stream using LinkedHashMap.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 8
> 1 2 3 2 1 4 5 3
> 
> First unique number: 1
> First unique number: 1
> First unique number: 1
> First unique number: 1
> First unique number: 3
> First unique number: 3
> First unique number: 3
> First unique number: 4
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 8<br>1 2 3 2 1 4 5 3 | First unique number: 1<br>First unique number: 1<br>First unique number: 1<br>First unique number: 1<br>First unique number: 3<br>First unique number: 3<br>First unique number: 3<br>First unique number: 4 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class FirstUniqueNumberStream {

    public static void processStream(int n, Scanner sc) {
        // Type Your Code Here.
        LinkedHashMap<Integer, Integer> map = new LinkedHashMap<>();

        for (int i = 0; i < n; i++) {
            int num = sc.nextInt();
            map.put(num, map.getOrDefault(num, 0) + 1);
    
            Integer firstUnique = null;
            for (Map.Entry<Integer, Integer> entry : map.entrySet()) {
                if (entry.getValue() == 1) {
                    firstUnique = entry.getKey();
                    break;
                }
            }
    
            if (firstUnique != null) {
                System.out.println("First unique number: " + firstUnique);
            } else {
                System.out.println("No unique number");
            }
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        processStream(n, sc);
        sc.close();
    }
}
```

### Question 2

**Question Text:**
> Find the intersection of two integer arrays using a HashMap.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 5
> 1 2 2 3 4
> 4
> 2 2 3 5
> 
> Intersection elements:
> 2 2 3
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5<br>1 2 2 3 4<br>4<br>2 2 3 5 | Intersection elements:<br>2 2 3 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class ArrayIntersectionUsingHashMap {

    public static ArrayList<Integer> getIntersection(int[] arr1, int[] arr2) {
        // Type Your Code Here.
        HashMap<Integer, Integer> map = new HashMap<>();
        ArrayList<Integer> result = new ArrayList<>();
        for (int num : arr1) {
            map.put(num, map.getOrDefault(num, 0) + 1);
        }
        for (int num : arr2) {
            if (map.containsKey(num) && map.get(num) > 0) {
                result.add(num);
                map.put(num, map.get(num) - 1);
            }
        }
    
        return result;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        int[] arr1 = new int[n];
        for (int i = 0; i < n; i++) {
            arr1[i] = sc.nextInt();
        }

        int m = sc.nextInt();
        int[] arr2 = new int[m];
        for (int i = 0; i < m; i++) {
            arr2[i] = sc.nextInt();
        }

        ArrayList<Integer> intersection = getIntersection(arr1, arr2);
        System.out.println("Intersection elements:");
        for (int num : intersection) {
            System.out.print(num + " ");
        }

        sc.close();
    }
}
```

### Question 3

**Question Text:**
> Given an array, count distinct elements using a HashMap.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 8
> 10 20 10 30 20 40 50 50
> Frequency of each element:
> 50: 2
> 20: 2
> 40: 1
> 10: 2
> 30: 1
> 
> Total number of distinct elements: 5
> 
> 
> 6
> 5 5 5 5 5 5
> 
> Frequency of each element:
> 5: 6
> 
> Total number of distinct elements: 1
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 8<br>10 20 10 30 20 40 50 50 | Frequency of each element:<br>50: 2<br>20: 2<br>40: 1<br>10: 2<br>30: 1<br><br>Total number of distinct elements: 5 |
| 6<br>5 5 5 5 5 5 | Frequency of each element:<br>5: 6<br><br>Total number of distinct elements: 1 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class DistinctElementsUsingHashMap {

    public static HashMap<Integer, Integer> getFrequencies(Scanner sc, int n) {
        // Type Your Code Here.
        HashMap<Integer, Integer> freqMap = new HashMap<>();

        for (int i = 0; i < n; i++) {
            int num = sc.nextInt();
            freqMap.put(num, freqMap.getOrDefault(num, 0) + 1);
        }
    
        return freqMap;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        HashMap<Integer, Integer> freqMap = getFrequencies(sc, n);

        System.out.println("Frequency of each element:");
        for (Map.Entry<Integer, Integer> entry : freqMap.entrySet()) {
            System.out.println(entry.getKey() + ": " + entry.getValue());
        }

        System.out.println("\nTotal number of distinct elements: " + freqMap.size());
        sc.close();
    }
}
```

---

## 
- **Section**: Module 08 - Hashing
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21299)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=287948&cmid=21299&showall=1)

### Question 1

**Question Text:**
> Remove Element by Key: Remove a specific key from the TreeMap and display the updated TreeMap.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 3
> 999999
> Huge
> 1
> Small
> 500000
> Medium
> 35
> Key 35 not found.
> Updated TreeMap:
> 1 -> Small
> 500000 -> Medium
> 999999 -> Huge
> 
> 
> 1
> 100
> Saveetha
> 100
> Key 100 removed.
> Updated TreeMap:
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 3<br>999999<br>Huge<br>1<br>Small<br>500000<br>Medium<br>35 | Key 35 not found.<br>Updated TreeMap:<br>1 -> Small<br>500000 -> Medium<br>999999 -> Huge |
| 1<br>100<br>Saveetha<br>100 | Key 100 removed.<br>Updated TreeMap: |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class RemoveKeyFromTreeMap {

    public static void removeAndDisplay(TreeMap<Integer, String> map, int keyToRemove) {
        // Type Your Code Here
        if (map.containsKey(keyToRemove)) {
            map.remove(keyToRemove);
            System.out.println("Key " + keyToRemove + " removed.");
        } else {
            System.out.println("Key " + keyToRemove + " not found.");
        }
    
        System.out.println("Updated TreeMap:");
        for (Map.Entry<Integer, String> entry : map.entrySet()) {
            System.out.println(entry.getKey() + " -> " + entry.getValue());
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        TreeMap<Integer, String> map = new TreeMap<>();

        int n = sc.nextInt();

        for (int i = 0; i < n; i++) {
            int key = sc.nextInt();
            sc.nextLine();  
            String value = sc.nextLine();
            map.put(key, value);
        }
        int keyToRemove = sc.nextInt();

        removeAndDisplay(map, keyToRemove);

        sc.close();
    }
}
```

### Question 2

**Question Text:**
> Descending Order Keys: Print the TreeMap keys in descending order.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 5
> 3
> Apple
> 1
> Mango
> 5
> Banana
> 2
> Grapes
> 4
> Orange
> 3
> TreeMap keys in descending order:
> 5 -> Banana
> 4 -> Orange
> 3 -> Apple
> 2 -> Grapes
> 1 -> Mango
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5<br>3<br>Apple<br>1<br>Mango<br>5<br>Banana<br>2<br>Grapes<br>4<br>Orange<br>3 | TreeMap keys in descending order:<br>5 -> Banana<br>4 -> Orange<br>3 -> Apple<br>2 -> Grapes<br>1 -> Mango |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class TreeMapDescendingOrder {
    public static void displayDescending(TreeMap<Integer, String> map) {
        // Type Your Code Here
        System.out.println("TreeMap keys in descending order:");
        for (Map.Entry<Integer, String> entry : map.descendingMap().entrySet()) {
            System.out.println(entry.getKey() + " -> " + entry.getValue());
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        TreeMap<Integer, String> map = new TreeMap<>();

        int n = sc.nextInt();

        for (int i = 0; i < n; i++) {
            int key = sc.nextInt();
            sc.nextLine(); 
            String value = sc.nextLine();
            map.put(key, value);
        }

        displayDescending(map);
        sc.close();
    }
}
```

---

## 
- **Section**: Module 08 - Hashing
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21300)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=291516&cmid=21300&showall=1)

### Question 1

**Question Text:**
> Basic TreeMap Insertion: Write a program to create a TreeMap and insert five key-value pairs.
> 
> 
> Create a TreeMap<Integer, String> 
> 
> 
> Insert 5 key-value pairs into it
> 
> 
> Display the entries in sorted order by key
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
> 1
> Apple
> 3
> Grapes
> 2
> Peach
> 5
> Orange
> 4
> Mango
> 
> Sorted TreeMap:
> 1 -> Apple
> 2 -> Peach
> 3 -> Grapes
> 4 -> Mango
> 5 -> Orange
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5<br>1<br>Apple<br>3<br>Grapes<br>2<br>Peach<br>5<br>Orange<br>4<br>Mango | Sorted TreeMap:<br>1 -> Apple<br>2 -> Peach<br>3 -> Grapes<br>4 -> Mango<br>5 -> Orange |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class BasicTreeMapInsertion {

    public static void insertAndDisplay(TreeMap<Integer, String> map) {
        // Type your Code Here
        for (Map.Entry<Integer, String> entry : map.entrySet()) {
           System.out.println(entry.getKey() + " -> " + entry.getValue());
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        TreeMap<Integer, String> map = new TreeMap<>();

        int n = sc.nextInt();

        for (int i = 0; i < n; i++) {
            int key = sc.nextInt();
            sc.nextLine();  
            String value = sc.nextLine();
            map.put(key, value);
        }

        System.out.println("Sorted TreeMap:");
        insertAndDisplay(map);

        sc.close();
    }
}
```

### Question 2

**Question Text:**
> Iterate using forEach(): Demonstrate how to iterate through a TreeMap using the forEach() method.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 4
> 10
> Apple
> 5
> Banana
> 15
> Mango
> 7
> Orange
> 
> Iterating using forEach():
> 5 -> Banana
> 7 -> Orange
> 10 -> Apple
> 15 -> Mango
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 4<br>10<br>Apple<br>5<br>Banana<br>15<br>Mango<br>7<br>Orange | Iterating using forEach():<br>5 -> Banana<br>7 -> Orange<br>10 -> Apple<br>15 -> Mango |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class TreeMapForEachIteration {

    public static void iterateUsingForEach(TreeMap<Integer, String> map) {
        // Type Your Code here.
        System.out.println("Iterating using forEach():");
        map.forEach((key, value) -> System.out.println(key + " -> " + value));
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        TreeMap<Integer, String> map = new TreeMap<>();

        int n = sc.nextInt();

        for (int i = 0; i < n; i++) {
            int key = sc.nextInt();
            sc.nextLine(); 
            String value = sc.nextLine();
            map.put(key, value);
        }

        iterateUsingForEach(map);
        sc.close();
    }
}
```

### Question 3

**Question Text:**
> Value Existence Check : Check if a given value exists in a TreeMap.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 5
> 3
> Apple
> 1
> Mango
> 5
> Banana
> 2
> Grapes
> 4
> Orange
> Banana
> Value "Banana" exists in the TreeMap.
> 
> 
> 
> 5
> 3
> Apple
> 1
> Mango
> 5
> Banana
> 2
> Grapes
> 4
> Orange
> Kiwi
> 
> Value "Kiwi" does not exist in the TreeMap.
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5<br>3<br>Apple<br>1<br>Mango<br>5<br>Banana<br>2<br>Grapes<br>4<br>Orange<br>Banana | Value "Banana" exists in the TreeMap. |
| 5<br>3<br>Apple<br>1<br>Mango<br>5<br>Banana<br>2<br>Grapes<br>4<br>Orange<br>Kiwi | Value "Kiwi" does not exist in the TreeMap. |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class TreeMapValueExistenceCheck {

    public static void checkValue(TreeMap<Integer, String> map, String searchValue) {
        // Type Your Code Here.
        if (map.containsValue(searchValue)) {
            System.out.println("Value \"" + searchValue + "\" exists in the TreeMap.");
        } else {
            System.out.println("Value \"" + searchValue + "\" does not exist in the TreeMap.");
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        TreeMap<Integer, String> map = new TreeMap<>();

        int n = sc.nextInt();

        for (int i = 0; i < n; i++) {
            int key = sc.nextInt();
            sc.nextLine();  
            String value = sc.nextLine();
            map.put(key, value);
        }
        String searchValue = sc.nextLine();

        checkValue(map, searchValue);
        sc.close();
    }
}
```

---

## 
- **Section**: Stack using Arrays and Linked List
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=22047)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=287949&cmid=22047&showall=1)

### Question 1

**Question Text:**
> You are given an integer array target and an integer n.
> You have an empty stack with the two following operations:
> 
> "Push": pushes an integer to the top of the stack.
> "Pop": removes the integer on the top of the stack.
> 
> You also have a stream of the integers in the range [1, n].
> Use the two stack operations to make the numbers in the stack (from the bottom to the top) equal to target. You should follow the following rules:
> 
> If the stream of the integers is not empty, pick the next integer from the stream and push it to the top of the stack.
> If the stack is not empty, pop the integer at the top of the stack.
> If, at any moment, the elements in the stack (from the bottom to the top) are equal to target, do not read new integers from the stream and do not do more operations on the stack.
> 
> Return the stack operations needed to build target following the mentioned rules. If there are multiple valid answers, return any of them.
>  
> Example 1:
> Input: target = [1,3], n = 3
> Output: ["Push","Push","Pop","Push"]
> Explanation: Initially the stack s is empty. The last element is the top of the stack.
> Read 1 from the stream and push it to the stack. s = [1].
> Read 2 from the stream and push it to the stack. s = [1,2].
> Pop the integer on the top of the stack. s = [1].
> Read 3 from the stream and push it to the stack. s = [1,3].
> 
> Example 2:
> Input: target = [1,2,3], n = 3
> Output: ["Push","Push","Push"]
> Explanation: Initially the stack s is empty. The last element is the top of the stack.
> Read 1 from the stream and push it to the stack. s = [1].
> Read 2 from the stream and push it to the stack. s = [1,2].
> Read 3 from the stream and push it to the stack. s = [1,2,3].
> 
> Example 3:
> Input: target = [1,2], n = 4
> Output: ["Push","Push"]
> Explanation: Initially the stack s is empty. The last element is the top of the stack.
> Read 1 from the stream and push it to the stack. s = [1].
> Read 2 from the stream and push it to the stack. s = [1,2].
> Since the stack (from the bottom to the top) is equal to target, we stop the stack operations.
> The answers that read integer 3 from the stream are not accepted.
> 
>  
> Constraints:
> 
> 1 <= target.length <= 100
> 1 <= n <= 100
> 1 <= target[i] <= n
> target is strictly increasing.
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Expected | Got |
| --- | --- | --- |
|  | 3<br>1 2 3<br>3 | Output: [Push, Push, Push] | Output: [Push, Push, Push] |  |
|  | 2<br>1 3<br>3 | Output: [Push, Push, Pop, Push] | Output: [Push, Push, Pop, Push] |  |
|  | 3<br>2 3 4<br>4 | Output: [Push, Pop, Push, Push, Push] | Output: [Push, Pop, Push, Push, Push] |  |
|  | 3<br>1 2 4<br>4 | Output: [Push, Push, Push, Pop, Push] | Output: [Push, Push, Push, Pop, Push] |  |
|  | 2<br>2 4<br>4 | Output: [Push, Pop, Push, Push, Pop, Push] | Output: [Push, Pop, Push, Push, Pop, Push] |  |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class Solution {

    public List<String> buildArray(int[] target, int n) {
        //Type code here...
        List<String> ops = new ArrayList<>();
        int j = 0;
        for (int i = 1; i <= n; i++) {
            ops.add("Push");

            if (j < target.length && i == target[j]) {
                j++; // keep the number
                if (j == target.length) {
                    break; 
                }
            } else {
                ops.add("Pop");
            }
        }
        return ops;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int size = sc.nextInt();
        int[] target = new int[size];
        for (int i = 0; i < size; i++) {
            target[i] = sc.nextInt();
        }
        int n = sc.nextInt();
        Solution sol = new Solution();
        List<String> result = sol.buildArray(target, n);
        System.out.println("Output: " + result);
    }
}
```

### Question 2

**Question Text:**
> Problem Statement: Cumulative Discount with Sliding Window Using Stack
> You are given an array of integers prices of length n, where prices[i] represents the price of the i-th item in a store. You are also given an integer k. You want to calculate the final price for each item after applying a cumulative discount based on the following rules:
> 
> 
> For the item at index i, consider the next k items in the array: prices[i+1] to prices[i+k] (or up to the end of the array if fewer than k items remain).
> 
> 
> For all items in this forward window whose price is less than or equal to prices[i], sum their prices.
> 
> 
> The final price of the item at index i is:
> 
> 
> 
>  
> 
> 
> finalPrice[i] = prices[i] - sum_of_eligible_prices_in_window
> 
> 
> 
> 
> Implementation Requirement:You must implement this logic using a stack to keep track of elements in the forward window efficiently. The stack should store pairs [price, index] to:
> 
> 
> Remove items that fall outside the k-window.
> 
> 
> Help sum prices of eligible items in the window for cumulative discount calculation.
> 
> 
> Maintain elements for processing future items.
> 
> 
> 
> Function Signature
> 
> 
> 
>  
> 
> 
> public static int[] finalPrices(int[] prices, int k)
> 
> 
> Input Parameters:
> 
> 
> prices — an array of integers of length n (1 ≤ n ≤ 10^5), where prices[i] is the price of the i-th item (1 ≤ prices[i] ≤ 10^4)
> 
> 
> k — an integer representing the size of the forward window for discount calculation (1 ≤ k ≤ n)
> 
> 
> Output:
> 
> 
> Returns an array of integers of length n, where finalPrice[i] is the final price of the i-th item after applying the cumulative discount.
> 
> 
> 
> Input Format
> 
> 
> First line: integer n — the number of items.
> 
> 
> Second line: n integers — the array prices.
> 
> 
> Third line: integer k — the size of the forward window.
> 
> 
> 
> Output Format
> 
> 
> Print an array of integers representing the final prices after applying the cumulative discount.
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Expected | Got |
| --- | --- | --- |
|  | 4<br>10 5 12 3<br>2 | [5, 2, 9, 3] | [5, 2, 9, 3] |  |
|  | 4<br>5 5 5 5<br>3 | [-10, -5, 0, 5] | [-10, -5, 0, 5] |  |
|  | 6<br>7 3 9 1 4 2<br>4 | [-1, 0, 2, 1, 2, 2] | [-1, 0, 2, 1, 2, 2] |  |
|  | 3<br>15 10 5<br>5 | [0, 5, 5] | [0, 5, 5] |  |
|  | 5<br>3 8 6 4 7<br>3 | [3, -9, 2, 4, 7] | [3, -9, 2, 4, 7] |  |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class CumulativeDiscountStack {

    public static int[] finalPrices(int[] prices, int k) {
        int n = prices.length;
        int[] result = new int[n];
        Stack<Integer> stack = new Stack<>(); 
        //Type code here
        for (int i = 0; i < n; i++) {
            int discount = 0;

            for (int j = i + 1; j < n && j <= i + k; j++) {
                if (prices[j] <= prices[i]) {
                    discount += prices[j];
                }
            }

            result[i] = prices[i] - discount;

            stack.push(prices[i]);
        }

        return result;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        int[] prices = new int[n];
        for (int i = 0; i < n; i++) {
            prices[i] = sc.nextInt();
        }

        int k = sc.nextInt();

        int[] finalPrices = finalPrices(prices, k);
        System.out.println(Arrays.toString(finalPrices));

        sc.close();
    }
}
```

---

## 
- **Section**: Stack using Arrays and Linked List
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=22050)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=287950&cmid=22050&showall=1)

### Question 1

**Question Text:**
> You are given an integer array prices where prices[i] is the price of the ith item in a shop.
> There is a special discount for items in the shop. If you buy the ith item, then you will receive a discount equivalent to prices[j] where j is the minimum index such that j > i and prices[j] <= prices[i]. Otherwise, you will not receive any discount at all.
> Return an integer array answer where answer[i] is the final price you will pay for the ith item of the shop, considering the special discount.
>  
> Example 1:
> Input: prices = [8,4,6,2,3]
> Output: [4,2,4,2,3]
> Explanation: 
> For item 0 with price[0]=8 you will receive a discount equivalent to prices[1]=4, therefore, the final price you will pay is 8 - 4 = 4.
> For item 1 with price[1]=4 you will receive a discount equivalent to prices[3]=2, therefore, the final price you will pay is 4 - 2 = 2.
> For item 2 with price[2]=6 you will receive a discount equivalent to prices[3]=2, therefore, the final price you will pay is 6 - 2 = 4.
> For items 3 and 4 you will not receive any discount at all.
> 
> Example 2:
> Input: prices = [1,2,3,4,5]
> Output: [1,2,3,4,5]
> Explanation: In this case, for all items, you will not receive any discount at all.
> 
> Example 3:
> Input: prices = [10,1,1,6]
> Output: [9,0,1,6]
> 
>  
> Constraints:
> 
> 1 <= prices.length <= 500
> 1 <= prices[i] <= 1000
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Expected | Got |
| --- | --- | --- |
|  | 5<br>8 4 6 2 3 | [4, 2, 4, 2, 3] | [4, 2, 4, 2, 3] |  |
|  | 4<br>10 1 1 6 | [9, 0, 1, 6] | [9, 0, 1, 6] |  |
|  | 6<br>7 1 5 3 6 4 | [6, 1, 2, 3, 2, 4] | [6, 1, 2, 3, 2, 4] |  |
|  | 5<br>9 8 7 6 5 | [1, 1, 1, 1, 5] | [1, 1, 1, 1, 5] |  |
|  | 4<br>2 2 2 2 | [0, 0, 0, 2] | [0, 0, 0, 2] |  |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class Solution {

    // Brute-force method to apply discount rules
    public int[] finalPrices(int[] prices) {
        //Type code here....
        int n = prices.length;
        int[] result = new int[n];

        for (int i = 0; i < n; i++) {
            int discount = 0;
            for (int j = i + 1; j < n; j++) {
                if (prices[j] <= prices[i]) {
                    discount = prices[j];
                    break;
                }
            }

            result[i] = prices[i] - discount;
        }

        return result;
    }

    // Main method for user input and output
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        // Input: size of the prices array
        int n = sc.nextInt();

        // Input: elements of the prices array
        int[] prices = new int[n];
        for (int i = 0; i < n; i++) {
            prices[i] = sc.nextInt();
        }

        Solution sol = new Solution();
        int[] finalPrices = sol.finalPrices(prices);
        System.out.println(Arrays.toString(finalPrices));

        sc.close();
    }
}
```

### Question 2

**Question Text:**
> Given the head of a singly linked list, determine whether it is a palindrome or it can become one after removing at most one node.
> Return true if this condition is satisfied; otherwise, return false.
> Constraints
> 
> 
> The number of nodes in the linked list is in the range [1, 10^5] 
> 
> 
> Node values are integers in the range 0 ≤ Node.val ≤ 9 
> 
> 
> You are allowed to remove at most one node anywhere in the list.
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Expected | Got |
| --- | --- | --- |
|  | 4<br>1 2 2 1 | true | true |  |
|  | 6<br>1 2 3 4 2 1 | false | false |  |
|  | 5<br>1 2 3 2 1 | true | true |  |
|  | 5<br>1 2 5 2 1 | true | true |  |
|  | 6<br>1 2 5 3 2 1 | false | false |  |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

class ListNode {
    int val;
    ListNode next;
    ListNode(int x) { val = x; }
}

public class Main {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        ListNode head = null, tail = null;

        for (int i = 0; i < n; i++) {
            int v = sc.nextInt();
            ListNode node = new ListNode(v);
            if (head == null) {
                head = tail = node;
            } else {
                tail.next = node;
                tail = node;
            }
        }
        sc.close();

        System.out.println(isPalindrome(head));
    }

    public static boolean isPalindrome(ListNode head) {
        if (head == null || head.next == null) return true;
    
        // Find middle
        ListNode slow = head, fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }
    
        // Reverse second half
        ListNode second = reverse(slow);
    
        // Compare both halves
        ListNode first = head;
        while (second != null) {
            if (first.val != second.val) {
                return false;
            }
            first = first.next;
            second = second.next;
        }
    
        return true;
    }
    
    private static ListNode reverse(ListNode head) {
        ListNode prev = null, curr = head;
        while (curr != null) {
            ListNode next = curr.next;
            curr.next = prev;
            prev = curr;
            curr = next;
        }
        return prev;
    }
}
```

### Question 3

**Question Text:**
> Write a program to verify if the parentheses in an input string are balanced, i.e., every opening bracket ((, {, [) has a matching and correctly ordered closing bracket (), }, ]).
> Sample:
> Enter expression: { [ (  ) ] }Input: { [ (  ) ] }Balanced? trueFor example:
> 
> 
> Input
> Result
> 
> 
> 
> { [ ( ) ] }
> true
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| { [ ( ) ] } | true |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

class ArrayStack {
    private char[] arr;
    private int top;

    public ArrayStack(int size) {
        arr = new char[size];
        top = -1;
    }

    public void push(char ch) {
        arr[++top] = ch;
    }

    public char pop() {
        return arr[top--];
    }

    public boolean isEmpty() {
        return top == -1;
    }
}

public class ParenChecker {

    // Checks if expr has balanced brackets
    public static boolean isBalanced(String expr) {
        ArrayStack st = new ArrayStack(expr.length());

        for (char ch : expr.toCharArray()) {
            if (ch == '(' || ch == '{' || ch == '[') {
                st.push(ch);
            } 
            else if (ch == ')' || ch == '}' || ch == ']') {
                if (st.isEmpty()) return false;

                char top = st.pop();
                if ((ch == ')' && top != '(') ||
                    (ch == '}' && top != '{') ||
                    (ch == ']' && top != '[')) {
                    return false;
                }
            }
        }
        return st.isEmpty();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String expr = sc.nextLine();
        System.out.println(isBalanced(expr));
        sc.close();
    }
}
```

---

## 
- **Section**: Applications of Stack ( Infix to Postfix using stack, Reverse a string using Stack)
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=22052)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=287952&cmid=22052&showall=1)

### Question 1

**Question Text:**
> Write a Java program to convert an infix expression to its equivalent postfix expression using the stack data structure.
> Input: A valid infix expression consisting of single-letter operands (A-Z), operators (+, -, *, /, ^), and parentheses ( and ).Output: The postfix expression (also known as Reverse Polish Notation).
> Example:
> Input: A+(B*C-(D/E^F)*G)*HOutput: ABC*DEF^/G*-H*+
>  Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Expected | Got |
| --- | --- | --- |
|  | A+B*C | ABC*+ | ABC*+ |  |
|  | ((A+B)*C-(D-E))^(F+G) | AB+C*DE--FG+^ | AB+C*DE--FG+^ |  |
|  | (A+B)*(C+D) | AB+CD+* | AB+CD+* |  |
|  | A+B*C-D/E | ABC*+DE/- | ABC*+DE/- |  |
|  | A*(B+C*(D+E)) | ABCDE+*+* | ABCDE+*+* |  |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;
import java.util.Stack;

public class InfixToPostfixConverter {

    // Function to return precedence of operators
    private static int precedence(char ch) {
        switch (ch) {
            case '+':
            case '-': return 1;
            case '*':
            case '/': return 2;
            case '^': return 3;
        }
        return -1;
    }

    // Function to convert infix to postfix
    public static String infixToPostfix(String expression) {
        //type code here...
        StringBuilder result = new StringBuilder();
        Stack<Character> stack = new Stack<>();
    
        for (int i = 0; i < expression.length(); i++) {
            char ch = expression.charAt(i);
            if (Character.isLetterOrDigit(ch)) {
                result.append(ch);
            }
            else if (ch == '(') {
                stack.push(ch);
            }
            else if (ch == ')') {
                while (!stack.isEmpty() && stack.peek() != '(') {
                    result.append(stack.pop());
                }
                stack.pop(); 
            }
            else {
                while (!stack.isEmpty() &&
                       precedence(ch) <= precedence(stack.peek())) {
                    if (ch == '^' && stack.peek() == '^')
                        break;
    
                    result.append(stack.pop());
                }
                stack.push(ch);
            }
        }
        while (!stack.isEmpty()) {
            result.append(stack.pop());
        }
    
        return result.toString();
    }
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        String infix = scanner.nextLine();

        String postfix = infixToPostfix(infix);
        System.out.println(postfix);

        scanner.close();
    }
}
```

### Question 2

**Question Text:**
> You are tasked with writing a Java program that reads and evaluates a postfix (Reverse Polish Notation) arithmetic expression using a stack data structure. Postfix expressions do not use parentheses to define order of operations. Instead, operators follow their operands, and operations are performed based on the position of operators and operands in the expression.Example:
> Input : 5 1 2 + 4 * + 3 -
> Output:
> Result: 14For example:
> 
> 
> Input
> Result
> 
> 
> 
> 3 4 + 2 * 7 /
> 
> 2
> 
> 
> 
> 4 0 /
> 
> Error: / by zero
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 3 4 + 2 * 7 / | 2 |
| 4 0 / | Error: / by zero |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;
import java.util.Stack;

public class PostfixEvaluator {

    // Function to evaluate a postfix expression
    public static int evaluatePostfix(String postfix) {
        //Type code here...
        Stack<Integer> stack = new Stack<>();
        String[] tokens = postfix.trim().split("\\s+");
    
        for (String token : tokens) {
            // Operand
            if (token.matches("-?\\d+")) {
                stack.push(Integer.parseInt(token));
            }
            // Operator
            else {
                if (stack.size() < 2) {
                    throw new IllegalArgumentException("Invalid postfix expression");
                }
    
                int b = stack.pop();
                int a = stack.pop();
    
                switch (token) {
                    case "+":
                        stack.push(a + b);
                        break;
                    case "-":
                        stack.push(a - b);
                        break;
                    case "*":
                        stack.push(a * b);
                        break;
                    case "/":
                        if (b == 0) {
                            throw new ArithmeticException("/ by zero");
                        }
                        stack.push(a / b);
                        break;
                    case "^":
                        stack.push((int) Math.pow(a, b));
                        break;
                    default:
                        throw new IllegalArgumentException("Invalid operator");
                }
            }
        }
    
        if (stack.size() != 1) {
            throw new IllegalArgumentException("Invalid postfix expression");
        }
    
        return stack.pop();
    }

    // Main method to accept user input
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        String postfix = scanner.nextLine();

        try {
            int result = evaluatePostfix(postfix);
            System.out.println(result);
        } catch (Exception e) {
            System.out.println("Error: " + e.getMessage());
        }

        scanner.close();
    }
}
```

---

## 
- **Section**: Applications of Stack ( Infix to Postfix using stack, Reverse a string using Stack)
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=22054)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=287953&cmid=22054&showall=1)

### Question 1

**Question Text:**
> Write a Java program that takes a string as input and reverses it using a stack data structure (i.e., without using built-in reverse functions).
> Sample:
> Input: helloOutput: ollehFor example:
> 
> 
> Input
> Result
> 
> 
> 
> hello
> olleh
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| hello | olleh |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;
import java.util.Stack;

public class ReverseStringWithStack {

    public static String reverseString(String input) {
        //Type code here...
        Stack<Character> stack = new Stack<>();
        for (char ch : input.toCharArray()) {
            stack.push(ch);
        }
        StringBuilder reversed = new StringBuilder();
        while (!stack.isEmpty()) {
            reversed.append(stack.pop());
        }
    
        return reversed.toString();
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        String input = scanner.nextLine();

        // Reverse using stack
        String reversed = reverseString(input);

        // Display result
        System.out.println(reversed);

        scanner.close();
    }
}
```

### Question 2

**Question Text:**
> Minimum Remove to Make Valid Parentheses
>  
> 
> 
> 
> 
> 
> Given a string s of '(' , ')' and lowercase English characters.
> Your task is to remove the minimum number of parentheses ( '(' or ')', in any positions ) so that the resulting parentheses string is valid and return any valid string.
> Formally, a parentheses string is valid if and only if:
> 
> It is the empty string, contains only lowercase characters, or
> It can be written as AB (A concatenated with B), where A and B are valid strings, or
> It can be written as (A), where A is a valid string.
> 
>  
> Example 1:
> Input: s = "lee(t(c)o)de)"
> Output: "lee(t(c)o)de"
> Explanation: "lee(t(co)de)" , "lee(t(c)ode)" would also be accepted.
> 
> For example:
> 
> 
> Input
> Result
> 
> 
> 
> a)b(c)d
> 
> ab(c)d
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| a)b(c)d | ab(c)d |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

    public class Solution {
        //Type code here...
        public String minRemoveToMakeValid(String s) {
        Stack<Integer> stack = new Stack<>();
        Set<Integer> remove = new HashSet<>();
    
        // First pass: identify invalid parentheses
        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
    
            if (ch == '(') {
                stack.push(i);
            } else if (ch == ')') {
                if (stack.isEmpty()) {
                    remove.add(i); // unmatched ')'
                } else {
                    stack.pop(); // matched '('
                }
            }
        }
    
        // Any remaining '(' are unmatched
        while (!stack.isEmpty()) {
            remove.add(stack.pop());
        }
    
        // Build result
        StringBuilder result = new StringBuilder();
        for (int i = 0; i < s.length(); i++) {
            if (!remove.contains(i)) {
                result.append(s.charAt(i));
            }
        }
    
        return result.toString();
    }

    // Main method to test the solution
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        String input = scanner.nextLine();

        Solution solution = new Solution();
        String result = solution.minRemoveToMakeValid(input);

        System.out.println(result);
    }
}
```

### Question 3

**Question Text:**
> Given string str, we need to print the reverse of individual words.
> Examples:
> 
> Input: Hello WorldOutput: olleH dlroWExplanation: Each word in "Hello World" is reversed individually, preserving the original order, resulting in "olleH dlroW".
> Input: Geeks for GeeksOutput: skeeG rof skeeG
> For example:
> 
> 
> Input
> Result
> 
> 
> 
> Hi I am doing good
> iH I ma gniod doog
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| Hi I am doing good | iH I ma gniod doog |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;
import java.util.Stack;

public class WordReverser {

    // Function to reverse each word using a stack
    static String reverseWords(String str) {
       //Type code here....
        Stack<Character> stack = new Stack<>();
        StringBuilder result = new StringBuilder();
    
        for (int i = 0; i < str.length(); i++) {
            char ch = str.charAt(i);
    
            if (ch != ' ') {
                // push characters of the word
                stack.push(ch);
            } else {
                // pop stack to reverse the word
                while (!stack.isEmpty()) {
                    result.append(stack.pop());
                }
                result.append(' '); // keep space
            }
        }
    
        // reverse the last word (if any)
        while (!stack.isEmpty()) {
            result.append(stack.pop());
        }
    
        return result.toString();
    }

    // Main method
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        String input = scanner.nextLine();

        String output = reverseWords(input);
        System.out.println(output);
    }
}
```

---

## 
- **Section**: Queue using Arrays and Linked list
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=22055)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=287954&cmid=22055&showall=1)

### Question 1

**Question Text:**
> Performing Queue Operations Using a Singly Linked List in Java
> You are given a Java program that defines a queue data structure using a singly linked list. The implementation involves two classes:
> 
> 
> Node class: Represents a single element in the queue with two fields:
> 
> 
> data: stores the integer value
> 
> 
> next: points to the next node
> 
> 
> 
> 
> Queue class: Provides methods to perform the following operations:
> 
> 
> enqueue(int new_data): To perform insertion of a new element at the rear of the queue.
> 
> 
> dequeue(): To perform deletion of the front element from the queue.
> 
> 
> isEmpty(): To check if the queue is empty.
> 
> 
> printQueue(): To display the current elements of the queue after every enqueue or dequeue operation.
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
> 6
> 1 10
> 1 20
> 2
> 2
> 1 30
> 1 40
> 
> Current Queue: 10
> Current Queue: 10 20
> Current Queue: 20
> Queue is empty
> Current Queue: 30
> Current Queue: 30 40
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 6<br>1 10<br>1 20<br>2<br>2<br>1 30<br>1 40 | Current Queue: 10<br>Current Queue: 10 20<br>Current Queue: 20<br>Queue is empty<br>Current Queue: 30<br>Current Queue: 30 40 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

// Node class definition
class Node {
    int data;
    Node next;
    Node(int new_data) {
        data = new_data;
        next = null;
    }
}

// Queue class definition
class Queue {
    private Node front;
    private Node rear;

    public Queue() {
        front = rear = null;
    }

    // Function to check if the queue is empty
    public boolean isEmpty() {
        return front == null;
    }

    // Function to add an element to the queue
    public void enqueue(int new_data) {
        //Type code here...
        Node newNode = new Node(new_data);

        if (rear == null) {
            front = rear = newNode;
        } else {
            rear.next = newNode;
            rear = newNode;
        }
        printQueue();
    }

    // Function to remove an element from the queue
    public void dequeue() {
        //Type code here...
        if (isEmpty()) {
            System.out.println("Queue is empty, cannot dequeue");
            return;
        }
    
        front = front.next;
    
        if (front == null) {
            rear = null;
        }
    
        printQueue();
    }

    // Function to print the current state of the queue
    public void printQueue() {
        //Type code here....
         if (isEmpty()) {
            System.out.println("Queue is empty");
            return;
        }
    
        System.out.print("Current Queue: ");
        Node temp = front;
        while (temp != null) {
            System.out.print(temp.data + " ");
            temp = temp.next;
        }
        System.out.println();
    }
}

// Main class to drive the program
public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        Queue q = new Queue();

        //System.out.print("Enter the number of operations to perform: ");
        int n = scanner.nextInt();

        //System.out.println("Choose operation: '1 x' to enqueue x, '2' to dequeue");

        for (int i = 0; i < n; i++) {
            int op = scanner.nextInt();
            if (op == 1) {
                int value = scanner.nextInt();
                q.enqueue(value);
            } else if (op == 2) {
                q.dequeue();
            } else {
                System.out.println("Invalid operation! Use 1 to enqueue, 2 to dequeue.");
            }
        }

        scanner.close();
    }
}
```

### Question 2

**Question Text:**
> First Unique Character in a String
>  
> 
> 
> 
> 
> 
> Given a string s, find the first non-repeating character in it and return its index. If it does not exist, return -1. Perform the operation using queue.
>  
> Example 1:
> 
> Input: s = "leetcode"
> Output: 0
> Explanation:
> The character 'l' at index 0 is the first character that does not occur at any other index.
> 
> Example 2:
> 
> Input: s = "loveleetcode"
> Output: 2
> 
> Example 3:
> 
> Input: s = "aabb"
> Output: -1
> 
>  
> Constraints:
> 
> 1 <= s.length <= 105
> s consists of only lowercase English letters.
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
> leetcode
> 
> Index of first non-repeating character: 0
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| leetcode | Index of first non-repeating character: 0 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class FirstUniqueChar {
    public static int firstUniqChar(String s) {
        //Type code here...
        int[] freq = new int[26];
        Queue<Integer> queue = new LinkedList<>();
    
        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            freq[ch - 'a']++;
            queue.offer(i);
    
            // Remove indices whose characters are no longer unique
            while (!queue.isEmpty() && freq[s.charAt(queue.peek()) - 'a'] > 1) {
                queue.poll();
            }
        }
    
        return queue.isEmpty() ? -1 : queue.peek();
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        //System.out.print("Enter the string: ");
        String input = scanner.nextLine();

        int result = firstUniqChar(input);
        System.out.println("Index of first non-repeating character: " + result);
        
        scanner.close();
    }
}
```

---

## 
- **Section**: Queue using Arrays and Linked list
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=22057)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=287956&cmid=22057&showall=1)

### Question 1

**Question Text:**
> ✅ Problem: Implement Queue Using Array
> 🔍 Description:
> Design and implement a queue using a fixed-size array in Java. The queue must support the following standard operations:
> 
> 
> enqueue: Insert an element at the rear of the queue.
> 
> 
> dequeue: Remove and return the element from the front of the queue.
> 
> 
> isEmpty: Check whether the queue is empty.
> 
> 
> isFull: Check whether the queue is full.
> 
> 
> display: Return the elements of the queue from front to rear.
> 
> 
> The queue must follow the First-In-First-Out (FIFO) principle, where the first element inserted is the first one to be removed.
> 📌 Constraints:
> 
> 
> 1 <= capacity <= 10^4
> 
> 
> -10^6 <= data <= 10^6
> 
> 
> At most 10^4 total operations will be performed.
> 
> 
> You must use only an array to implement the queue.Do not use built-in Java collections such as Queue, Deque, ArrayDeque, or LinkedList.
> 
> 
> The enqueue() and dequeue() methods must run in O(1) time (amortized).
> 
> 
> The display() method must run in O( n ) time, where n is the number of elements in the queue.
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
> 7       
> 1 10    
> 1 20    
> 1 30    
> 2       
> 1 40    
> 2       
> 1 50    
> 
> Enqueued 10
> Enqueued 20
> Enqueued 30
> Dequeued 10
> Enqueued 40
> Dequeued 20
> Enqueued 50
> Final Queue: [30, 40, 50]
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5       <br>7       <br>1 10    <br>1 20    <br>1 30    <br>2       <br>1 40    <br>2       <br>1 50 | Enqueued 10<br>Enqueued 20<br>Enqueued 30<br>Dequeued 10<br>Enqueued 40<br>Dequeued 20<br>Enqueued 50<br>Final Queue: [30, 40, 50] |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;
class MyQueue {
    private int[] queue;
    private int front;
    private int rear;
    private int size;
    private int capacity;

    public MyQueue(int capacity) {
        this.capacity = capacity;
        this.queue = new int[capacity];
        this.front = 0;
        this.rear = -1;
        this.size = 0;
    }

    public void enqueue(int data) {
        if (isFull()) {
            System.out.println("Queue is full");
            return;
        }
        rear = (rear + 1) % capacity;
        queue[rear] = data;
        size++;
    }

    public int dequeue() {
        if (isEmpty()) {
            System.out.println("Queue is empty");
            return -1;
        }
        int removed = queue[front];
        front = (front + 1) % capacity;
        size--;
        return removed;
    }

    public boolean isEmpty() {
        return size == 0;
    }

    public boolean isFull() {
        return size == capacity;
    }

    public List<Integer> display() {
        List<Integer> result = new ArrayList<>();
        for (int i = 0; i < size; i++) {
            int index = (front + i) % capacity;
            result.add(queue[index]);
        }
        return result;
    }
}


// Main class for user interaction
public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        int capacity = scanner.nextInt();
        MyQueue q = new MyQueue(capacity);

        int n = scanner.nextInt();

        for (int i = 0; i < n; i++) {
            int op = scanner.nextInt();

            if (op == 1) {
                int value = scanner.nextInt();
                System.out.println("Enqueued " + value);
                q.enqueue(value);
            } 
            else if (op == 2) {
                int removed = q.dequeue();
                if (removed != -1) {
                    System.out.println("Dequeued " + removed);
                }
            }
        }

        // Display final queue state
        List<Integer> finalQueue = q.display();
        if (finalQueue.isEmpty()) {
            System.out.println("Queue is empty");
        } else {
            System.out.println("Final Queue: " + finalQueue);
        }

        scanner.close();
    }
}
```

### Question 2

**Question Text:**
> A ticket counter operates on a First-In-First-Out (FIFO) basis, where each customer arrives and waits in line to be served. As each customer is served, they leave the line. New customers can arrive at any time and join at the end of the queue.
> You are required to simulate the functioning of a ticket counter using a queue implemented via a linked list.
> The queue should support the following operations:
> 
> 
> enqueue(customerName): Add a new customer with the specified name to the end of the queue.
> 
> 
> dequeue(): Remove the customer at the front of the queue (the one currently being served).
> 
> 
> displayQueue(): Display all the customers currently in the queue from front to rear.
> 
> For example:
> 
> 
> Input
> Result
> 
> 
> 
> enqueue Alice
> enqueue Bob
> enqueue Charlie
> display
> dequeue
> display
> enqueue Diana
> enqueue Ethan
> display
> dequeue
> dequeue
> display
> dequeue
> dequeue
> dequeue
> display
> exit
> 
> Queue: Alice -> Bob -> Charlie
> Serving customer: Alice
> Queue: Bob -> Charlie
> Queue: Bob -> Charlie -> Diana -> Ethan
> Serving customer: Bob
> Serving customer: Charlie
> Queue: Diana -> Ethan
> Serving customer: Diana
> Serving customer: Ethan
> Queue is empty. No customer to serve.
> Queue is empty.
> Exiting simulation.
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| enqueue Alice<br>enqueue Bob<br>enqueue Charlie<br>display<br>dequeue<br>display<br>enqueue Diana<br>enqueue Ethan<br>display<br>dequeue<br>dequeue<br>display<br>dequeue<br>dequeue<br>dequeue<br>display<br>exit | Queue: Alice -> Bob -> Charlie<br>Serving customer: Alice<br>Queue: Bob -> Charlie<br>Queue: Bob -> Charlie -> Diana -> Ethan<br>Serving customer: Bob<br>Serving customer: Charlie<br>Queue: Diana -> Ethan<br>Serving customer: Diana<br>Serving customer: Ethan<br>Queue is empty. No customer to serve.<br>Queue is empty.<br>Exiting simulation. |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

class Node {
    String customerName;
    Node next;

    public Node(String name) {
        this.customerName = name;
        this.next = null;
    }
}

class TicketQueue {
    private Node front;
    private Node rear;

    public TicketQueue() {
        this.front = this.rear = null;
    }

    // Add customer to end of queue
    public void enqueue(String customerName) {
        Node newNode = new Node(customerName);

        if (rear == null) {   // queue is empty
            front = rear = newNode;
        } else {
            rear.next = newNode;
            rear = newNode;
        }
    }

    // Remove customer from front of queue
    public void dequeue() {
        if (front == null) {
            System.out.println("Queue is empty. No customer to serve.");
            return;
        }

        System.out.println("Serving customer: " + front.customerName);
        front = front.next;

        if (front == null) {  // queue became empty
            rear = null;
        }
    }

    // Display customers from front to rear
    public void displayQueue() {
        if (front == null) {
            System.out.println("Queue is empty.");
            return;
        }

        System.out.print("Queue: ");
        Node temp = front;
        while (temp != null) {
            System.out.print(temp.customerName);
            if (temp.next != null) {
                System.out.print(" -> ");
            }
            temp = temp.next;
        }
        System.out.println();
    }
}


public class TicketCounter {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        TicketQueue queue = new TicketQueue();
        String command;

        // System.out.println("Ticket Counter Simulation");
        // System.out.println("Commands: enqueue <name>, dequeue, display, exit");

        while (true) {
            // System.out.print("Enter command: ");

            // Fix for NoSuchElementException
            if (!scanner.hasNextLine()) {
                //System.out.println("No more input. Exiting simulation.");
                break;
            }

            command = scanner.nextLine().trim();
            if (command.isEmpty()) continue;

            String[] parts = command.split(" ");

            switch (parts[0]) {
                case "enqueue":
                    if (parts.length >= 2) {
                        queue.enqueue(parts[1]);
                    } else {
                        System.out.println("Please provide a customer name.");
                    }
                    break;
                case "dequeue":
                    queue.dequeue();
                    break;
                case "display":
                    queue.displayQueue();
                    break;
                case "exit":
                    System.out.println("Exiting simulation.");
                    scanner.close();
                    return;
                default:
                    System.out.println("Invalid command.");
            }
        }

        scanner.close(); // Safe close
    }
}
```

### Question 3

**Question Text:**
> Problem Statement:
> In an operating system, hardware interrupts from devices (like keyboard, mouse, printer, etc.) arrive asynchronously and must be handled in the order they are received (First-Come, First-Served).
> The OS maintains an Interrupt Queue, where each interrupt request is enqueued when it arrives and is dequeued for handling by the interrupt service routine (ISR).
> 
> Operations to Implement:
> 
> 
> enqueue(interruptType) – Add a new interrupt request to the queue.
> 
> 
> dequeue() – Handle the next interrupt in the queue.
> 
> 
> displayQueue() – Show the pending interrupts in the queue.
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
> KEYBOARD
> 1
> MOUSE
> 1
> PRINTER
> 3
> 2
> 2
> 3
> 4
> 
> Pending Interrupts: KEYBOARD -> MOUSE -> PRINTER
> Handling interrupt: KEYBOARD
> Handling interrupt: MOUSE
> Pending Interrupts: PRINTER
> Exiting...
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 1<br>KEYBOARD<br>1<br>MOUSE<br>1<br>PRINTER<br>3<br>2<br>2<br>3<br>4 | Pending Interrupts: KEYBOARD -> MOUSE -> PRINTER<br>Handling interrupt: KEYBOARD<br>Handling interrupt: MOUSE<br>Pending Interrupts: PRINTER<br>Exiting... |


**Solution Code (java):**
```java
import java.util.Scanner;

class InterruptNode {
    String interruptType;
    InterruptNode next;

    public InterruptNode(String interruptType) {
        this.interruptType = interruptType;
        this.next = null;
    }
}

class InterruptQueue {
    private InterruptNode front, rear;

    public InterruptQueue() {
        front = rear = null;
    }

    public void enqueue(String interruptType) {
        InterruptNode newNode = new InterruptNode(interruptType);
        if (rear == null) {
            front = rear = newNode;
        } else {
            rear.next = newNode;
            rear = newNode;
        }
    }

    public void dequeue() {
        if (front == null) return;
        System.out.println("Handling interrupt: " + front.interruptType);
        front = front.next;
        if (front == null) rear = null;
    }

    public void displayQueue() {
        if (front == null) return;
        System.out.print("Pending Interrupts: ");
        InterruptNode temp = front;
        while (temp != null) {
            System.out.print(temp.interruptType);
            if (temp.next != null) System.out.print(" -> ");
            temp = temp.next;
        }
        System.out.println();
    }
}

public class InterruptHandler {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        InterruptQueue queue = new InterruptQueue();
        int choice;

        while (scanner.hasNextInt()) {
            choice = scanner.nextInt();
            scanner.nextLine(); // consume newline
            switch (choice) {
                case 1:
                    String type = scanner.nextLine().trim().toUpperCase();
                    queue.enqueue(type);
                    break;
                case 2:
                    queue.dequeue();
                    break;
                case 3:
                    queue.displayQueue();
                    break;
                case 4:
                    System.out.println("Exiting...");
                    return;
            }
        }
    }
}
```

---

## 
- **Section**: Dequeue
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=22059)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=288528&cmid=22059&showall=1)

### Question 1

**Question Text:**
> Design Circular Deque
>  
> 
> 
> 
> 
> 
> Design your implementation of the circular double-ended queue (deque).
> Implement the MyCircularDeque class:
> 
> MyCircularDeque(int k) Initializes the deque with a maximum size of k.
> boolean insertFront() Adds an item at the front of Deque. Returns true if the operation is successful, or false otherwise.
> boolean insertLast() Adds an item at the rear of Deque. Returns true if the operation is successful, or false otherwise.
> boolean deleteFront() Deletes an item from the front of Deque. Returns true if the operation is successful, or false otherwise.
> boolean deleteLast() Deletes an item from the rear of Deque. Returns true if the operation is successful, or false otherwise.
> int getFront() Returns the front item from the Deque. Returns -1 if the deque is empty.
> int getRear() Returns the last item from Deque. Returns -1 if the deque is empty.
> boolean isEmpty() Returns true if the deque is empty, or false otherwise.
> boolean isFull() Returns true if the deque is full, or false otherwise.
> 
>  
> Example 1:
> Input
> ["MyCircularDeque", "insertLast", "insertLast", "insertFront", "insertFront", "getRear", "isFull", "deleteLast", "insertFront", "getFront"]
> [[3], [1], [2], [3], [4], [], [], [], [4], []]
> Output
> [null, true, true, true, false, 2, true, true, true, 4]
> 
> Explanation
> MyCircularDeque myCircularDeque = new MyCircularDeque(3);
> myCircularDeque.insertLast(1);  // return True
> myCircularDeque.insertLast(2);  // return True
> myCircularDeque.insertFront(3); // return True
> myCircularDeque.insertFront(4); // return False, the queue is full.
> myCircularDeque.getRear();      // return 2
> myCircularDeque.isFull();       // return True
> myCircularDeque.deleteLast();   // return True
> myCircularDeque.insertFront(4); // return True
> myCircularDeque.getFront();     // return 4
> 
>  
> Constraints:
> 
> 1 <= k <= 1000
> 0 <= value <= 1000
> At most 2000 calls will be made to insertFront, insertLast, deleteFront, deleteLast, getFront, getRear, isEmpty, isFull.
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
> 2
> 1 100
> 2 200
> 7
> 3
> 4
> 7
> 2 300
> 1 400
> 7
> 8
> 
> Inserted at front.
> Inserted at rear.
> Deque elements: 100 200
> Deleted from front.
> Deleted from rear.
> Deque is empty.
> Inserted at rear.
> Inserted at front.
> Deque elements: 400 300
> Exiting...
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 2<br>1 100<br>2 200<br>7<br>3<br>4<br>7<br>2 300<br>1 400<br>7<br>8 | Inserted at front.<br>Inserted at rear.<br>Deque elements: 100 200<br>Deleted from front.<br>Deleted from rear.<br>Deque is empty.<br>Inserted at rear.<br>Inserted at front.<br>Deque elements: 400 300<br>Exiting... |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

class Node {
    public int val;
    public Node next;
    public Node prev;

    public Node(int val, Node next, Node prev) {
        this.val = val;
        this.next = next;
        this.prev = prev;
    }
}

class MyCircularDeque {
    Node head;
    Node rear;
    int size;
    int capacity;

    public MyCircularDeque(int k) {
        size = 0;
        capacity = k;
        head = rear = null;
    }

    // Insert at front
    public boolean insertFront(int value) {
        if (isFull()) return false;

        Node newNode = new Node(value, null, null);

        if (isEmpty()) {
            head = rear = newNode;
        } else {
            newNode.next = head;
            head.prev = newNode;
            head = newNode;
        }
        size++;
        return true;
    }

    // Insert at rear
    public boolean insertLast(int value) {
        if (isFull()) return false;

        Node newNode = new Node(value, null, null);

        if (isEmpty()) {
            head = rear = newNode;
        } else {
            rear.next = newNode;
            newNode.prev = rear;
            rear = newNode;
        }
        size++;
        return true;
    }

    // Delete from front
    public boolean deleteFront() {
        if (isEmpty()) return false;

        if (size == 1) {
            head = rear = null;
        } else {
            head = head.next;
            head.prev = null;
        }
        size--;
        return true;
    }

    // Delete from rear
    public boolean deleteLast() {
        if (isEmpty()) return false;

        if (size == 1) {
            head = rear = null;
        } else {
            rear = rear.prev;
            rear.next = null;
        }
        size--;
        return true;
    }

    public int getFront() {
        if (isEmpty()) return -1;
        return head.val;
    }

    public int getRear() {
        if (isEmpty()) return -1;
        return rear.val;
    }

    public boolean isEmpty() {
        return size == 0;
    }

    public boolean isFull() {
        return size == capacity;
    }

    // Display deque elements
    public void displayDeque() {
        if (isEmpty()) {
            System.out.println("Deque is empty.");
            return;
        }

        System.out.print("Deque elements: ");
        Node temp = head;
        while (temp != null) {
            System.out.print(temp.val + " ");
            temp = temp.next;
        }
        System.out.println();
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int k = sc.nextInt();
        MyCircularDeque deque = new MyCircularDeque(k);

        while (true) {
            int choice = sc.nextInt();

            switch (choice) {
                case 1:
                    int frontVal = sc.nextInt();
                    if (deque.insertFront(frontVal))
                        System.out.println("Inserted at front.");
                    else
                        System.out.println("Deque is full!");
                    break;

                case 2:
                    int rearVal = sc.nextInt();
                    if (deque.insertLast(rearVal))
                        System.out.println("Inserted at rear.");
                    else
                        System.out.println("Deque is full!");
                    break;

                case 3:
                    if (deque.deleteFront())
                        System.out.println("Deleted from front.");
                    else
                        System.out.println("Deque is empty!");
                    break;

                case 4:
                    if (deque.deleteLast())
                        System.out.println("Deleted from rear.");
                    else
                        System.out.println("Deque is empty!");
                    break;

                case 5:
                    System.out.println("Front: " + deque.getFront());
                    break;

                case 6:
                    System.out.println("Rear: " + deque.getRear());
                    break;

                case 7:
                    deque.displayDeque();
                    break;

                case 8:
                    System.out.println("Exiting...");
                    sc.close();
                    return;

                default:
                    System.out.println("Invalid choice.");
            }
        }
    }
}
```

### Question 2

**Question Text:**
> Shortest Subarray with Sum at Least K
>  
> Given an integer array nums and an integer k, return the length of the shortest non-empty subarray of nums with a sum of at least k. If there is no such subarray, return -1.
>  
> A subarray is a contiguous part of an array.
>  
> 
> Example 1:
> Input: nums = [1], k = 1
> Output: 1
> 
> Example 2:
> Input: nums = [1,2], k = 4
> Output: -1
> 
> Example 3:
> Input: nums = [2,-1,2], k = 3
> Output: 3
> 
>  
> Constraints:
> 
> 1 <= nums.length <= 105
> -105 <= nums[i] <= 105
> 1 <= k <= 109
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
> 6  
> 2 -1 2 3 -4 5  
> 7
> 
> Length of shortest subarray with sum ≥ target: 6
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 6  <br>2 -1 2 3 -4 5  <br>7 | Length of shortest subarray with sum ≥ target: 6 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class Solution {

    public int shortestSubarray(int[] nums, int targetSum) {
        int n = nums.length;
        long[] prefixSums = new long[n + 1];

        // Calculate prefix sums
        
        //Type code here....
        // Calculate prefix sums
        for (int i = 0; i < n; i++) {
            prefixSums[i + 1] = prefixSums[i] + nums[i];
        }
        
        Deque<Integer> deque = new ArrayDeque<>();
        int minLength = Integer.MAX_VALUE;
        
        for (int i = 0; i <= n; i++) {
        
            // Check if current prefix sum - smallest prefix sum >= target
            while (!deque.isEmpty() && prefixSums[i] - prefixSums[deque.peekFirst()] >= targetSum) {
                minLength = Math.min(minLength, i - deque.pollFirst());
            }
        
            // Maintain increasing order of prefix sums in deque
            while (!deque.isEmpty() && prefixSums[i] <= prefixSums[deque.peekLast()]) {
                deque.pollLast();
            }
        
            deque.offerLast(i);
        }
        
        return minLength == Integer.MAX_VALUE ? -1 : minLength;

    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        // Input array length
        //System.out.print("Enter number of elements: ");
        int n = scanner.nextInt();

        int[] nums = new int[n];
        //System.out.println("Enter array elements:");
        for (int i = 0; i < n; i++) {
            nums[i] = scanner.nextInt();
        }

        // Input target sum
        //System.out.print("Enter target sum: ");
        int targetSum = scanner.nextInt();

        Solution solution = new Solution();
        int result = solution.shortestSubarray(nums, targetSum);
        System.out.println("Length of shortest subarray with sum ≥ target: " + result);

        scanner.close();
    }
}
```

---

## 
- **Section**: Dequeue
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=22060)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=288532&cmid=22060&showall=1)

### Question 1

**Question Text:**
> ✅ Problem: Recent Call Counter (Hit Counter)
> 🔷 Description:
> You are implementing a RecentCounter class that counts the number of recent calls within a sliding window of 3000 milliseconds.
> Each time you receive a new ping(t) at time t, you need to return the number of calls that occurred in the inclusive range [t - 3000, t].
> Calls are guaranteed to be strictly increasing in time
> 
> 🔷 Constraints:
> 
> 
> All values of t are strictly increasing.
> 
> 
> 1 ≤ t ≤ 10⁹
> 
> 
> At most 10⁴ calls will be made to ping(t).
> 
> 
> You must use a Deque or Queue to efficiently maintain the sliding window.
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
> 1
> 100
> 3001
> 3002
> 7000
> 9000
> 
> Ping at 1 ms => Count in last 3000ms: 1
> Ping at 100 ms => Count in last 3000ms: 2
> Ping at 3001 ms => Count in last 3000ms: 3
> Ping at 3002 ms => Count in last 3000ms: 3
> Ping at 7000 ms => Count in last 3000ms: 1
> Ping at 9000 ms => Count in last 3000ms: 2
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 6<br>1<br>100<br>3001<br>3002<br>7000<br>9000 | Ping at 1 ms => Count in last 3000ms: 1<br>Ping at 100 ms => Count in last 3000ms: 2<br>Ping at 3001 ms => Count in last 3000ms: 3<br>Ping at 3002 ms => Count in last 3000ms: 3<br>Ping at 7000 ms => Count in last 3000ms: 1<br>Ping at 9000 ms => Count in last 3000ms: 2 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

class RecentCounter {
    private Queue<Integer> queue;

    public RecentCounter() {
        queue = new LinkedList<>();
    }

    // Records a ping at time t and returns number of pings in last 3000 ms
    public int ping(int t) {
        // Add current ping
        queue.offer(t);

        // Remove outdated pings
        while (!queue.isEmpty() && queue.peek() < t - 3000) {
            queue.poll();
        }

        // Current size of queue is the answer
        return queue.size();
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        RecentCounter rc = new RecentCounter();

        int n = scanner.nextInt();

        for (int i = 0; i < n; i++) {
            int t = scanner.nextInt();
            int result = rc.ping(t);
            System.out.println("Ping at " + t + " ms => Count in last 3000ms: " + result);
        }

        scanner.close();
    }
}
```

### Question 2

**Question Text:**
> 💡 Problem Statement:
> Design a program that:
> 
> 
> Takes a string input representing a message.
> 
> 
> Removes all non-alphanumeric characters (e.g., commas, spaces, symbols).
> 
> 
> Converts all characters to lowercase.
> 
> 
> Uses a deque to check whether the cleaned string is a palindrome.
> 
> 
> ✅ Constraints:
> 
> 
> Message length: 1 ≤ length ≤ 1000
> 
> 
> Only printable ASCII characters will be present.
> 
> 
> Ignore case and non-alphanumeric characters.
> 
> For example:
> 
> 
> Input
> Result
> 
> 
> 
> Madam
> Palindrome
> 
> 
> 
> Racecar
> Palindrome
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| Madam | Palindrome |
| Racecar | Palindrome |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class PalindromeChecker {

    public static boolean isPalindrome(String message) {
        Deque<Character> deque = new ArrayDeque<>();

        // Clean the string: keep only alphanumeric, convert to lowercase
        for (char ch : message.toCharArray()) {
            if (Character.isLetterOrDigit(ch)) {
                deque.addLast(Character.toLowerCase(ch));
            }
        }

        // Check palindrome using deque
        while (deque.size() > 1) {
            char front = deque.removeFirst();
            char rear = deque.removeLast();
            if (front != rear) {
                return false;
            }
        }

        return true;
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        String input = scanner.nextLine();

        if (isPalindrome(input)) {
            System.out.println("Palindrome");
        } else {
            System.out.println("Not a palindrome");
        }

        scanner.close();
    }
}
```

### Question 3

**Question Text:**
> ✅ Scenario: Smart Home Energy Management
> 🧠 Problem Statement:
> In a smart home, each appliance sends power consumption readings to the central controller every minute. The system must detect power surges — defined as a time window of 5 minutes (i.e., 5 readings) where all readings are above a threshold value (say 1000W).
> If such a surge is detected, an alert must be triggered.
> Your task is to implement a monitoring system using a deque that:
> 
> 
> Continuously stores the last 5 readings.
> 
> 
> Checks after each new reading if all 5 readings in the deque are > threshold.
> 
> 
> If so, prints "⚠️ Power Surge Detected".
> 
> 
> Otherwise, prints "✅ Normal".
> 
> 
> 💡 Why Deque?
> 
> 
> Deque helps efficiently maintain the sliding window of the last 5 readings, supporting fast insertions/removals from both ends.
> 
> 
> 
> 🔧 Constraints:
> 
> 
> You may assume:
> 
> 
> 1 ≤ number of readings ≤ 1000
> 
> 
> 0 ≤ reading ≤ 5000
> 
> 
> threshold = 1000
> 
> 
> Window size = 5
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
> 10
> 500
> 1200
> 1300
> 1100
> 1400
> 1500
> 900
> 1700
> 1800
> 1600
> 
> ✅ Normal
> ✅ Normal
> ✅ Normal
> ✅ Normal
> ✅ Normal
> ⚠️ Power Surge Detected
> ✅ Normal
> ✅ Normal
> ✅ Normal
> ✅ Normal
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 10<br>500<br>1200<br>1300<br>1100<br>1400<br>1500<br>900<br>1700<br>1800<br>1600 | ✅ Normal<br>✅ Normal<br>✅ Normal<br>✅ Normal<br>✅ Normal<br>⚠️ Power Surge Detected<br>✅ Normal<br>✅ Normal<br>✅ Normal<br>✅ Normal |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class SmartHomeEnergyMonitor {

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        // Read total number of readings
        int n = scanner.nextInt();

        // Threshold and window size
        final int threshold = 1000;
        final int windowSize = 5;

        // Deque to store last 5 readings
        Deque<Integer> recentReadings = new ArrayDeque<>();

        // Process each reading
        for (int i = 0; i < n; i++) {
            int reading = scanner.nextInt();

            // Add new reading
            recentReadings.addLast(reading);

            // Maintain window size
            if (recentReadings.size() > windowSize) {
                recentReadings.removeFirst();
            }

            boolean surgeDetected = true;

            // Check only when window has 5 readings
            if (recentReadings.size() == windowSize) {
                for (int val : recentReadings) {
                    if (val <= threshold) {
                        surgeDetected = false;
                        break;
                    }
                }
            } else {
                surgeDetected = false;
            }

            // Print result
            if (surgeDetected) {
                System.out.println("⚠️ Power Surge Detected");
            } else {
                System.out.println("✅ Normal");
            }
        }

        scanner.close();
    }
}
```

---

## 
- **Section**: Priority Queue and Heap
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=22061)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=288533&cmid=22061&showall=1)

### Question 1

**Question Text:**
> Find K Pairs with Smallest Sums
>  
> 
>  
> 
> 
> 
> 
> You are given two integer arrays nums1 and nums2 sorted in non-decreasing order and an integer k.
> Define a pair (u, v) which consists of one element from the first array and one element from the second array.
> Return the k pairs (u1, v1), (u2, v2), ..., (uk, vk) with the smallest sums.
>  
> Example 1:
> Input: nums1 = [1,7,11], nums2 = [2,4,6], k = 3
> Output: [[1,2],[1,4],[1,6]]
> Explanation: The first 3 pairs are returned from the sequence: [1,2],[1,4],[1,6],[7,2],[7,4],[11,2],[7,6],[11,4],[11,6]
> 
> Example 2:
> Input: nums1 = [1,1,2], nums2 = [1,2,3], k = 2
> Output: [[1,1],[1,1]]
> Explanation: The first 2 pairs are returned from the sequence: [1,1],[1,1],[1,2],[2,1],[1,2],[2,2],[1,3],[1,3],[2,3]
> 
>  
> Constraints:
> 
> 1 <= nums1.length, nums2.length <= 105
> -109 <= nums1[i], nums2[i] <= 109
> nums1 and nums2 both are sorted in non-decreasing order.
> 1 <= k <= 104
> k <= nums1.length * nums2.length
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
> 3
> 1 7 11
> 3
> 2 4 6
> 3
> 
> The k smallest pairs are:
> [1, 2]
> [1, 4]
> [1, 6]
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 3<br>1 7 11<br>3<br>2 4 6<br>3 | The k smallest pairs are:<br>[1, 2]<br>[1, 4]<br>[1, 6] |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class Solution {

    public List<List<Integer>> kSmallestPairs(int[] nums1, int[] nums2, int k) {
        int m = nums1.length;
        int n = nums2.length;

        List<List<Integer>> ans = new ArrayList<>();
        Set<String> visited = new HashSet<>();

        //Type code here...
        // Min-heap storing {sum, index in nums1, index in nums2}
        PriorityQueue<int[]> pq = new PriorityQueue<>(
                (a, b) -> Long.compare(
                        (long) nums1[a[0]] + nums2[a[1]],
                        (long) nums1[b[0]] + nums2[b[1]])
        );
        
        // Initialize heap with pairs (i, 0)
        for (int i = 0; i < Math.min(m, k); i++) {
            pq.offer(new int[]{i, 0});
        }
        
        while (k > 0 && !pq.isEmpty()) {
            int[] cur = pq.poll();
            int i = cur[0];
            int j = cur[1];
        
            ans.add(Arrays.asList(nums1[i], nums2[j]));
            k--;
        
            // Move to next element in nums2 for same i
            if (j + 1 < n) {
                pq.offer(new int[]{i, j + 1});
            }
        }
        
        return ans;

    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Solution sol = new Solution();

        //System.out.println("Enter size of nums1:");
        int m = sc.nextInt();
        int[] nums1 = new int[m];
        //System.out.println("Enter elements of nums1:");
        for (int i = 0; i < m; i++) {
            nums1[i] = sc.nextInt();
        }

        //System.out.println("Enter size of nums2:");
        int n = sc.nextInt();
        int[] nums2 = new int[n];
        //System.out.println("Enter elements of nums2:");
        for (int i = 0; i < n; i++) {
            nums2[i] = sc.nextInt();
        }

        //System.out.println("Enter value of k:");
        int k = sc.nextInt();

        List<List<Integer>> result = sol.kSmallestPairs(nums1, nums2, k);

        System.out.println("The k smallest pairs are:");
        for (List<Integer> pair : result) {
            System.out.println(pair);
        }
    }
}
```

### Question 2

**Question Text:**
> Course Schedule III
>  
> 
>  
> 
> 
> 
> 
> There are n different online courses numbered from 1 to n. You are given an array courses where courses[i] = [durationi, lastDayi] indicate that the ith course should be taken continuously for durationi days and must be finished before or on lastDayi.
> You will start on the 1st day and you cannot take two or more courses simultaneously.
> Return the maximum number of courses that you can take.
>  
> Example 1:
> Input: courses = [[100,200],[200,1300],[1000,1250],[2000,3200]]
> Output: 3
> Explanation: 
> There are totally 4 courses, but you can take 3 courses at most:
> First, take the 1st course, it costs 100 days so you will finish it on the 100th day, and ready to take the next course on the 101st day.
> Second, take the 3rd course, it costs 1000 days so you will finish it on the 1100th day, and ready to take the next course on the 1101st day. 
> Third, take the 2nd course, it costs 200 days so you will finish it on the 1300th day. 
> The 4th course cannot be taken now, since you will finish it on the 3300th day, which exceeds the closed date.
> 
> Example 2:
> Input: courses = [[1,2]]
> Output: 1
> 
> Example 3:
> Input: courses = [[3,2],[4,3]]
> Output: 0
> 
>  
> Constraints:
> 
> 1 <= courses.length <= 104
> 1 <= durationi, lastDayi <= 104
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
> 4
> 100 200
> 200 1300
> 1000 1250
> 2000 3200
> 
> Maximum number of courses that can be taken: 3
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 4<br>100 200<br>200 1300<br>1000 1250<br>2000 3200 | Maximum number of courses that can be taken: 3 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class Solution {

    public int scheduleCourse(int[][] courses) {
        // Sort courses by deadline
        Arrays.sort(courses, (a, b) -> a[1] - b[1]);

        // Max heap to store durations of taken courses
        PriorityQueue<Integer> maxHeap =
                new PriorityQueue<>(Collections.reverseOrder());

        int totalTime = 0;

        for (int[] course : courses) {
            int duration = course[0];
            int deadline = course[1];

            totalTime += duration;
            maxHeap.offer(duration);

            // If deadline exceeded, remove the longest course
            if (totalTime > deadline) {
                totalTime -= maxHeap.poll();
            }
        }

        return maxHeap.size();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Solution sol = new Solution();

        int n = sc.nextInt();
        int[][] courses = new int[n][2];

        for (int i = 0; i < n; i++) {
            courses[i][0] = sc.nextInt(); // duration
            courses[i][1] = sc.nextInt(); // deadline
        }

        int maxCourses = sol.scheduleCourse(courses);
        System.out.println("Maximum number of courses that can be taken: " + maxCourses);
    }
}
```

---

## 
- **Section**: Priority Queue and Heap
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=22062)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=288534&cmid=22062&showall=1)

### Question 1

**Question Text:**
> Relative Ranks
>  
> 
> 
> 
> 
> 
> You are given an integer array score of size n, where score[i] is the score of the ith athlete in a competition. All the scores are guaranteed to be unique.
> The athletes are placed based on their scores, where the 1st place athlete has the highest score, the 2nd place athlete has the 2nd highest score, and so on. The placement of each athlete determines their rank:
> 
> The 1st place athlete's rank is "Gold Medal".
> The 2nd place athlete's rank is "Silver Medal".
> The 3rd place athlete's rank is "Bronze Medal".
> For the 4th place to the nth place athlete, their rank is their placement number (i.e., the xth place athlete's rank is "x").
> 
> Return an array answer of size n where answer[i] is the rank of the ith athlete.
>  
> Example 1:
> Input: score = [5,4,3,2,1]
> Output: ["Gold Medal","Silver Medal","Bronze Medal","4","5"]
> Explanation: The placements are [1st, 2nd, 3rd, 4th, 5th].
> Example 2:
> Input: score = [10,3,8,9,4]
> Output: ["Gold Medal","5","Bronze Medal","Silver Medal","4"]
> Explanation: The placements are [1st, 5th, 3rd, 2nd, 4th].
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
> 10 3 8 9 4
> 
> Relative Ranks: [Gold Medal, 5, Bronze Medal, Silver Medal, 4]
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5  <br>10 3 8 9 4 | Relative Ranks: [Gold Medal, 5, Bronze Medal, Silver Medal, 4] |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class Solution {

    public String[] findRelativeRanks(int[] score) {
        int N = score.length;
        String[] result = new String[N];

        // Max heap based on score
        PriorityQueue<Pair> pq = new PriorityQueue<>(
                (a, b) -> b.score - a.score
        );

        // Add all scores with their original indices
        for (int i = 0; i < N; i++) {
            pq.offer(new Pair(score[i], i));
        }

        int rank = 1;
        while (!pq.isEmpty()) {
            Pair p = pq.poll();

            if (rank == 1) {
                result[p.index] = "Gold Medal";
            } else if (rank == 2) {
                result[p.index] = "Silver Medal";
            } else if (rank == 3) {
                result[p.index] = "Bronze Medal";
            } else {
                result[p.index] = String.valueOf(rank);
            }

            rank++;
        }

        return result;
    }

    // Helper class to store score and original index
    static class Pair {
        int score;
        int index;

        Pair(int score, int index) {
            this.score = score;
            this.index = index;
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Solution solution = new Solution();

        int n = sc.nextInt();
        int[] scores = new int[n];

        for (int i = 0; i < n; i++) {
            scores[i] = sc.nextInt();
        }

        String[] result = solution.findRelativeRanks(scores);
        System.out.println("Relative Ranks: " + Arrays.toString(result));
    }
}
```

### Question 2

**Question Text:**
> Given an array of integers nums, sort the array in ascending order and return it.
> You must solve the problem without using any built-in functions in O(nlog) time complexity and with the smallest space complexity possible.
>  
> Example 1:
> Input: nums = [5,2,3,1]
> Output: [1,2,3,5]
> Explanation: After sorting the array, the positions of some numbers are not changed (for example, 2 and 3), while the positions of other numbers are changed (for example, 1 and 5).
> 
> Example 2:
> Input: nums = [5,1,1,2,0,0]
> Output: [0,0,1,1,2,5]
> Explanation: Note that the values of nums are not necessarily unique.
> 
>  
> Constraints:
> 
> 1 <= nums.length <= 5 * 104
> -5 * 104 <= nums[i] <= 5 * 104
> For example:
> 
> 
> Input
> Result
> 
> 
> 
> 6
> 5 1 9 3 7 2
> 
> Sorted array:
> [1, 2, 3, 5, 7, 9]
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 6<br>5 1 9 3 7 2 | Sorted array:<br>[1, 2, 3, 5, 7, 9] |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class Solution {
    
    private void swap(int[] arr, int index1, int index2) {
        int temp = arr[index1];
        arr[index1] = arr[index2];
        arr[index2] = temp;
    }

    // Heapify the subtree rooted at index i (max-heap)
    private void heapify(int[] arr, int n, int i) {
        int largest = i;        // root
        int left = 2 * i + 1;   // left child
        int right = 2 * i + 2;  // right child

        if (left < n && arr[left] > arr[largest]) {
            largest = left;
        }

        if (right < n && arr[right] > arr[largest]) {
            largest = right;
        }

        if (largest != i) {
            swap(arr, i, largest);
            heapify(arr, n, largest);
        }
    }

    private void heapSort(int[] arr) {
        int n = arr.length;

        // Build max heap
        for (int i = n / 2 - 1; i >= 0; i--) {
            heapify(arr, n, i);
        }

        // Extract elements one by one
        for (int i = n - 1; i > 0; i--) {
            swap(arr, 0, i);      // Move current root to end
            heapify(arr, i, 0);   // Heapify reduced heap
        }
    }

    public int[] sortArray(int[] nums) {
        heapSort(nums);
        return nums;
    }

    // ------------------ MAIN METHOD ------------------
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Solution solution = new Solution();

        int n = sc.nextInt();
        int[] nums = new int[n];

        for (int i = 0; i < n; i++) {
            nums[i] = sc.nextInt();
        }

        int[] sorted = solution.sortArray(nums);
        System.out.println("Sorted array:");
        System.out.println(Arrays.toString(sorted));

        sc.close();
    }
}
```

### Question 3

**Question Text:**
> K-th Smallest Prime Fraction
>  
> 
> 
> 
> 
> 
> You are given a sorted integer array arr containing 1 and prime numbers, where all the integers of arr are unique. You are also given an integer k.
> For every i and j where 0 <= i < j < arr.length, we consider the fraction arr[i] / arr[j].
> Return the kth smallest fraction considered. Return your answer as an array of integers of size 2, where answer[0] == arr[i] and answer[1] == arr[j].
>  
> Example 1:
> Input: arr = [1,2,3,5], k = 3
> Output: [2,5]
> Explanation: The fractions to be considered in sorted order are:
> 1/5, 1/3, 2/5, 1/2, 3/5, and 2/3.
> The third fraction is 2/5.
> 
> Example 2:
> Input: arr = [1,7], k = 1
> Output: [1,7]
> 
>  
> Constraints:
> 
> 2 <= arr.length <= 1000
> 1 <= arr[i] <= 3 * 104
> arr[0] == 1
> arr[i] is a prime number for i > 0.
> All the numbers of arr are unique and sorted in strictly increasing order.
> 1 <= k <= arr.length * (arr.length - 1) / 2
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
> 1 2 3 5 7
> 3
> 
> 2 7
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5<br>1 2 3 5 7<br>3 | 2 7 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.PriorityQueue;
import java.util.Scanner;

public class Solution {

    public int[] kthSmallestPrimeFraction(int[] arr, int k) {
        // Max heap: store {fraction value, numerator index, denominator index}
        PriorityQueue<double[]> pq =
                new PriorityQueue<>((a, b) -> Double.compare(b[0], a[0]));

        int n = arr.length;

        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                double frac = (double) arr[i] / arr[j];
                pq.offer(new double[]{frac, i, j});

                // Keep only k smallest fractions
                if (pq.size() > k) {
                    pq.poll();
                }
            }
        }

        double[] top = pq.peek();
        return new int[]{arr[(int) top[1]], arr[(int) top[2]]};
    }

    // Main method
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        int[] arr = new int[n];

        for (int i = 0; i < n; i++) {
            arr[i] = sc.nextInt();
        }

        int k = sc.nextInt();

        Solution sol = new Solution();
        int[] result = sol.kthSmallestPrimeFraction(arr, k);

        System.out.println(result[0] + " " + result[1]);

        sc.close();
    }
}
```

---

## 
- **Section**: Module 10 - Trees & Graphs
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21938)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=288539&cmid=21938&showall=1)

### Question 1

**Question Text:**
> You are given a list of node values to be inserted into a binary tree in level order (left to right). Build the binary tree and , print its preorder traversal (Root → Left → Right).
> Input Format:
> First line: N (number of nodes)
> Second line: N space-separated integers (level order)
> Output Format:
> Preorder traversal as space-separated integers
> import java.util.*;
> class Node {        // Type your code}
> public class Main {    static Node buildTree(int[] arr) {              // Type your code    }
>     static void preorder(Node root) {        // Type your code    }
>     public static void main(String[] args) {        Scanner sc = new Scanner(System.in);        int n = sc.nextInt();        int[] arr = new int[n];        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();        Node root = buildTree(arr);        preorder(root);    }}For example:
> 
> 
> Input
> Result
> 
> 
> 
> 5
> 1 2 3 4 5
> 
> 1 2 4 5 3
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5<br>1 2 3 4 5 | 1 2 4 5 3 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

class Node {
    int data;
    Node left, right;

    Node(int data) {
        this.data = data;
        this.left = null;
        this.right = null;
    }
}

public class Main {

    // Build binary tree from level order array
    static Node buildTree(int[] arr) {
        if (arr.length == 0) return null;

        Node root = new Node(arr[0]);
        Queue<Node> queue = new LinkedList<>();
        queue.add(root);

        int i = 1;
        while (i < arr.length) {
            Node current = queue.poll();

            // Left child
            if (i < arr.length) {
                current.left = new Node(arr[i++]);
                queue.add(current.left);
            }

            // Right child
            if (i < arr.length) {
                current.right = new Node(arr[i++]);
                queue.add(current.right);
            }
        }
        return root;
    }

    // Preorder traversal: Root → Left → Right
    static void preorder(Node root) {
        if (root == null) return;

        System.out.print(root.data + " ");
        preorder(root.left);
        preorder(root.right);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) {
            arr[i] = sc.nextInt();
        }

        Node root = buildTree(arr);
        preorder(root);
        sc.close();
    }
}
```

### Question 2

**Question Text:**
> Write a program to perform postorder traversal (Left → Right → Root) of a binary tree built from level order input.
> Input Format:
> First line: N
> Second line: N space-separated integers
> Output Format:
> Postorder traversal as space-separated values
> import java.util.*;
> class Node {   //Your code}
> public class Main {    static Node buildTree(int[] arr) {          //Your code    }
>     static void postorder(Node root) {      //Your code}
>     public static void main(String[] args) {        Scanner sc = new Scanner(System.in);        int n = sc.nextInt();        int[] arr = new int[n];        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();        Node root = buildTree(arr);        postorder(root);    }}For example:
> 
> 
> Input
> Result
> 
> 
> 
> 5
> 1 2 3 4 5
> 4 5 2 3 1
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5<br>1 2 3 4 5 | 4 5 2 3 1 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

class Node {
    int data;
    Node left, right;

    Node(int data) {
        this.data = data;
        left = right = null;
    }
}

public class Main {

    // Build binary tree from level order array
    static Node buildTree(int[] arr) {
        if (arr.length == 0) return null;

        Node root = new Node(arr[0]);
        Queue<Node> queue = new LinkedList<>();
        queue.add(root);

        int i = 1;
        while (i < arr.length) {
            Node current = queue.poll();

            // Left child
            if (i < arr.length) {
                current.left = new Node(arr[i++]);
                queue.add(current.left);
            }

            // Right child
            if (i < arr.length) {
                current.right = new Node(arr[i++]);
                queue.add(current.right);
            }
        }
        return root;
    }

    // Postorder traversal: Left → Right → Root
    static void postorder(Node root) {
        if (root == null) return;

        postorder(root.left);
        postorder(root.right);
        System.out.print(root.data + " ");
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        int[] arr = new int[n];

        for (int i = 0; i < n; i++) {
            arr[i] = sc.nextInt();
        }

        Node root = buildTree(arr);
        postorder(root);
    }
}
```

### Question 3

**Question Text:**
> You are given a list of node values to be inserted into a binary tree in level order (left to right). Build the binary tree and print the inorder traversal of the tree.
> Input Format:
> First line: Integer N (number of nodes)
> Second line: N space-separated integers
> Output Format:
> A single line with the inorder traversal (space-separated)
> import java.util.*;
> class Node {        // Type your code}
> public class Main {    static Node buildTree(int[] arr) {              // Type your code    }
>     static void inorder(Node root) {        // Type your code    }
>     public static void main(String[] args) {        Scanner sc = new Scanner(System.in);        int n = sc.nextInt();        int[] arr = new int[n];        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();        Node root = buildTree(arr);        inorder(root);    }}For example:
> 
> 
> Input
> Result
> 
> 
> 
> 5
> 1 2 3 4 5
> 
> 4 2 5 1 3
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5<br>1 2 3 4 5 | 4 2 5 1 3 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

class Node {
    int data;
    Node left, right;

    Node(int data) {
        this.data = data;
        left = right = null;
    }
}

public class Main {

    // Build binary tree using level order insertion
    static Node buildTree(int[] arr) {
        if (arr.length == 0) return null;

        Node root = new Node(arr[0]);
        Queue<Node> queue = new LinkedList<>();
        queue.add(root);

        int i = 1;
        while (i < arr.length) {
            Node current = queue.poll();

            // Insert left child
            if (i < arr.length) {
                current.left = new Node(arr[i++]);
                queue.add(current.left);
            }

            // Insert right child
            if (i < arr.length) {
                current.right = new Node(arr[i++]);
                queue.add(current.right);
            }
        }
        return root;
    }

    // Inorder traversal: Left → Root → Right
    static void inorder(Node root) {
        if (root == null) return;

        inorder(root.left);
        System.out.print(root.data + " ");
        inorder(root.right);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        int[] arr = new int[n];

        for (int i = 0; i < n; i++) {
            arr[i] = sc.nextInt();
        }

        Node root = buildTree(arr);
        inorder(root);

        sc.close();
    }
}
```

---

## 
- **Section**: Module 10 - Trees & Graphs
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21939)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=288542&cmid=21939&showall=1)

### Question 1

**Question Text:**
> You are given a list of values to construct a binary tree in level order.Write a program to count the number of nodes present in the left subtree of the root.
> Input Format:
> First line: Integer N (number of nodes)
> Second line: N space-separated integers
> Output Format:
> One line: Count of nodes in the left subtree
> import java.util.*;
> class Node {   //Type your code}
> public class Main {    static Node buildTree(int[] arr) {       //Type your code    }
>     static void countNodes(Node root) {    //Type your code}
>     public static void main(String[] args) {      //Type your code    }}For example:
> 
> 
> Input
> Result
> 
> 
> 
> 4
> 1 2 3 4
> 2
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 4<br>1 2 3 4 | 2 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

class Node {
    int data;
    Node left, right;

    Node(int data) {
        this.data = data;
        left = right = null;
    }
}

public class Main {

    // Build binary tree using level order insertion
    static Node buildTree(int[] arr) {
        if (arr.length == 0) return null;

        Node root = new Node(arr[0]);
        Queue<Node> queue = new LinkedList<>();
        queue.add(root);

        int i = 1;
        while (i < arr.length) {
            Node current = queue.poll();

            // Left child
            if (i < arr.length) {
                current.left = new Node(arr[i++]);
                queue.add(current.left);
            }

            // Right child
            if (i < arr.length) {
                current.right = new Node(arr[i++]);
                queue.add(current.right);
            }
        }
        return root;
    }

    // Count total nodes in a subtree
    static int countSubtreeNodes(Node root) {
        if (root == null) return 0;
        return 1 + countSubtreeNodes(root.left) + countSubtreeNodes(root.right);
    }

    // Count nodes in left subtree of root
    static void countNodes(Node root) {
        if (root == null || root.left == null) {
            System.out.println(0);
            return;
        }
        int count = countSubtreeNodes(root.left);
        System.out.println(count);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        int[] arr = new int[n];

        for (int i = 0; i < n; i++) {
            arr[i] = sc.nextInt();
        }

        Node root = buildTree(arr);
        countNodes(root);

        sc.close();
    }
}
```

### Question 2

**Question Text:**
> Given a binary tree built from level order input, calculate and print the sum of all node values.
> Input Format:
> First line: N
> Second line: N integers
> Output Format:
> Integer sum of all node valuesFor example:
> 
> 
> Input
> Result
> 
> 
> 
> 4
> 10 5 15 20
> 50
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 4<br>10 5 15 20 | 50 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

class Node {
    int data;
    Node left, right;

    Node(int data) {
        this.data = data;
        left = right = null;
    }
}

public class Main {

    // Build binary tree from level order input
    static Node buildTree(int[] arr) {
        if (arr.length == 0) return null;

        Node root = new Node(arr[0]);
        Queue<Node> queue = new LinkedList<>();
        queue.add(root);

        int i = 1;
        while (i < arr.length) {
            Node current = queue.poll();

            if (i < arr.length) {
                current.left = new Node(arr[i++]);
                queue.add(current.left);
            }

            if (i < arr.length) {
                current.right = new Node(arr[i++]);
                queue.add(current.right);
            }
        }
        return root;
    }

    // Calculate sum of all nodes
    static int sumOfNodes(Node root) {
        if (root == null) return 0;
        return root.data + sumOfNodes(root.left) + sumOfNodes(root.right);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        int[] arr = new int[n];

        for (int i = 0; i < n; i++) {
            arr[i] = sc.nextInt();
        }

        Node root = buildTree(arr);
        int sum = sumOfNodes(root);

        System.out.println(sum);
    }
}
```

---

## 
- **Section**: Module 10 - Trees & Graphs
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21950)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=291312&cmid=21950&showall=1)

### Question 1

**Question Text:**
> A university stores student roll numbers in a system that allows efficient insertion and retrieval. Your task is to insert all student roll numbers into a Binary Search Tree and print the inorder traversal, which will give the roll numbers in sorted order.
> Input Format:
> First line: N (number of students)
> Second line: N integers representing student roll numbers
> Output Format:
> Inorder traversal of BST (space-separated integers)For example:
> 
> 
> Input
> Result
> 
> 
> 
> 5
> 50 30 70 20 40
> 20 30 40 50 70
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5<br>50 30 70 20 40 | 20 30 40 50 70 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class StudentRollBST {

    // Insert a key into the BST
    public static Node insert(Node root, int key) {
        if (root == null) {
            return new Node(key);
        }
        if (key < root.data) {
            root.left = insert(root.left, key);
        } else if (key > root.data) {
            root.right = insert(root.right, key);
        }
        return root;
    }

    // Inorder traversal of BST
    public static void inorder(Node root) {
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
            int key = sc.nextInt();
            root = insert(root, key);
        }

        inorder(root);
        sc.close();
    }
}

class Node {
    int data;
    Node left, right;

    Node(int data) {
        this.data = data;
        left = right = null;
    }
}
```

### Question 2

**Question Text:**
> An order processing system stores all Order IDs in BST. Your task is to insert the Order IDs and delete a list of them. Print the final BST in inorder.
> Input Format:
> First line: N (number of order IDs)
> Second line: N integers
> Third line: M (number of deletions)
> Fourth line: M integers (IDs to delete)
> Output Format:
> Inorder traversal after all deletionsFor example:
> 
> 
> Input
> Result
> 
> 
> 
> 6  
> 100 50 150 25 75 125  
> 2  
> 50 125  
> 25 75 100 150
> 
> 
> 3
> 5 3 7
> 3
> 3 5 7
> Tree is empty
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 6  <br>100 50 150 25 75 125  <br>2  <br>50 125 | 25 75 100 150 |
| 3<br>5 3 7<br>3<br>3 5 7 | Tree is empty |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class OrderDeletion {

    // Insert a key into BST
    public static Node insert(Node root, int key) {
        if (root == null) {
            return new Node(key);
        }
        if (key < root.data) {
            root.left = insert(root.left, key);
        } else if (key > root.data) {
            root.right = insert(root.right, key);
        }
        return root;
    }

    // Delete a key from BST
    public static Node delete(Node root, int key) {
        if (root == null) return null;

        if (key < root.data) {
            root.left = delete(root.left, key);
        } else if (key > root.data) {
            root.right = delete(root.right, key);
        } else {
            // Node to delete found

            // Case 1: No child
            if (root.left == null && root.right == null) {
                return null;
            }
            // Case 2: One child
            else if (root.left == null) {
                return root.right;
            } else if (root.right == null) {
                return root.left;
            }
            // Case 3: Two children
            else {
                Node successor = findMin(root.right);
                root.data = successor.data;
                root.right = delete(root.right, successor.data);
            }
        }
        return root;
    }

    // Find minimum value node in BST
    private static Node findMin(Node root) {
        while (root.left != null) {
            root = root.left;
        }
        return root;
    }

    // Inorder traversal
    public static void inorder(Node root) {
        if (root == null) {
            System.out.println("Tree is empty");
            return;
        }
        inorderHelper(root);
    }

    private static void inorderHelper(Node root) {
        if (root == null) return;
        inorderHelper(root.left);
        System.out.print(root.data + " ");
        inorderHelper(root.right);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        Node root = null;

        for (int i = 0; i < n; i++) {
            root = insert(root, sc.nextInt());
        }

        int m = sc.nextInt();
        for (int i = 0; i < m; i++) {
            root = delete(root, sc.nextInt());
        }

        inorder(root);
        sc.close();
    }
}

class Node {
    int data;
    Node left, right;

    Node(int data) {
        this.data = data;
        left = right = null;
    }
}
```

---

## 
- **Section**: Module 10 - Trees & Graphs
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21951)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=291316&cmid=21951&showall=1)

### Question 1

**Question Text:**
> A library manages books using a unique Book ID. Given a list of book IDs inserted into a BST, your task is to check whether a particular Book ID exists in the system.
> Input Format:
> First line: N (number of books)
> Second line: N integers (Book IDs)
> Third line: Q (number of queries)
> Next Q lines: Book ID to search
> Output Format:
> For each query, print "Found" or "Not Found"For example:
> 
> 
> Input
> Result
> 
> 
> 
> 5  
> 50 30 70 20 40  
> 2  
> 30  
> 60
> Found  
> Not Found
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5  <br>50 30 70 20 40  <br>2  <br>30  <br>60 | Found  <br>Not Found |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class BookIDSearch {

    // Insert a key into the BST
    public static Node insert(Node root, int key) {
        if (root == null) {
            return new Node(key);
        }
        if (key < root.data) {
            root.left = insert(root.left, key);
        } else if (key > root.data) {
            root.right = insert(root.right, key);
        }
        return root;
    }

    // Search for a key in the BST
    public static boolean search(Node root, int key) {
        if (root == null) return false;

        if (key == root.data) {
            return true;
        } else if (key < root.data) {
            return search(root.left, key);
        } else {
            return search(root.right, key);
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        Node root = null;

        for (int i = 0; i < n; i++) {
            root = insert(root, sc.nextInt());
        }

        int q = sc.nextInt();
        while (q-- > 0) {
            int key = sc.nextInt();
            System.out.println(search(root, key) ? "Found" : "Not Found");
        }

        sc.close();
    }
}

class Node {
    int data;
    Node left, right;

    Node(int data) {
        this.data = data;
        left = right = null;
    }
}
```

### Question 2

**Question Text:**
> In a hospital system, each patient is assigned a unique ID stored in a BST. The admin wants to delete a specific patient's record. After deletion, show the updated inorder traversal.
> Input Format:
> First line: N (number of patient IDs)
> Second line: N integers
> Third line: ID to delete
> Output Format:
> Inorder traversal after deletionFor example:
> 
> 
> Input
> Result
> 
> 
> 
> 5  
> 50 30 70 20 40  
> 30
> 20 40 50 70
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5  <br>50 30 70 20 40  <br>30 | 20 40 50 70 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class PatientBST {

    // Insert a key into BST
    public static Node insert(Node root, int key) {
        if (root == null) {
            return new Node(key);
        }
        if (key < root.data) {
            root.left = insert(root.left, key);
        } else if (key > root.data) {
            root.right = insert(root.right, key);
        }
        return root;
    }

    // Delete a key from BST
    public static Node delete(Node root, int key) {
        if (root == null) return null;

        if (key < root.data) {
            root.left = delete(root.left, key);
        } else if (key > root.data) {
            root.right = delete(root.right, key);
        } else {
            // Node found

            // Case 1: No child
            if (root.left == null && root.right == null) {
                return null;
            }
            // Case 2: One child
            else if (root.left == null) {
                return root.right;
            } else if (root.right == null) {
                return root.left;
            }
            // Case 3: Two children
            else {
                Node successor = findMin(root.right);
                root.data = successor.data;
                root.right = delete(root.right, successor.data);
            }
        }
        return root;
    }

    // Find minimum value node (inorder successor)
    private static Node findMin(Node root) {
        while (root.left != null) {
            root = root.left;
        }
        return root;
    }

    // Inorder traversal
    public static void inorder(Node root) {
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

        int del = sc.nextInt();
        root = delete(root, del);

        inorder(root);
        sc.close();
    }
}

class Node {
    int data;
    Node left, right;

    Node(int data) {
        this.data = data;
        left = right = null;
    }
}
```

### Question 3

**Question Text:**
> An e-commerce platform stores product codes in a BST. Insert all product codes and allow user to search if a given code is available.
> Input Format:
> First line: N (number of codes)
> Second line: N space-separated integers
> Third line: Product code to search
> Output Format:
> "Available" if present, otherwise "Not Available"For example:
> 
> 
> Input
> Result
> 
> 
> 
> 4
> 1001 500 2000 750
> 2000
> Available
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 4<br>1001 500 2000 750<br>2000 | Available |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class ProductSearch {

    // Insert a key into BST
    public static Node insert(Node root, int key) {
        if (root == null) {
            return new Node(key);
        }

        if (key < root.data) {
            root.left = insert(root.left, key);
        } else if (key > root.data) {
            root.right = insert(root.right, key);
        }
        return root;
    }

    // Search for a key in BST
    public static boolean search(Node root, int key) {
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

        int searchCode = sc.nextInt();
        System.out.println(search(root, searchCode) ? "Available" : "Not Available");

        sc.close();
    }
}

class Node {
    int data;
    Node left, right;

    Node(int data) {
        this.data = data;
        this.left = null;
        this.right = null;
    }
}
```

---

## 
- **Section**: Module 10 - Trees & Graphs
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21957)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=291320&cmid=21957&showall=1)

### Question 1

**Question Text:**
> A robot explores a maze with rooms connected via paths. Perform a DFS traversal starting from a given room and print the rooms visited.
> Input Format:
> First line: N (nodes), E (edges)
> Next E lines: u v
> Last line: source node
> Output Format:
> DFS traversal (space-separated nodes)For example:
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
| 4 4  <br>0 1  <br>0 2  <br>1 2  <br>2 3  <br>0 | 0 1 2 3 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class MazeDFS {

    // Add undirected edge
    public static void addEdge(List<List<Integer>> g, int u, int v) {
        g.get(u).add(v);
        g.get(v).add(u);
    }

    // DFS traversal
    public static void dfs(List<List<Integer>> g, int src, boolean[] visited) {
        visited[src] = true;
        System.out.print(src + " ");

        for (int neighbor : g.get(src)) {
            if (!visited[neighbor]) {
                dfs(g, neighbor, visited);
            }
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        int e = sc.nextInt();

        List<List<Integer>> g = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            g.add(new ArrayList<>());
        }

        for (int i = 0; i < e; i++) {
            int u = sc.nextInt();
            int v = sc.nextInt();
            addEdge(g, u, v);
        }

        int src = sc.nextInt();
        dfs(g, src, new boolean[n]);

        sc.close();
    }
}
```

### Question 2

**Question Text:**
> In a friend network using an adjacency list, allow inserting a new edge (friendship) between two users and print updated adjacency list.
> Input Format:
> First line: N (nodes), E (edges)
> Next E lines: u v
> Last line: x y (new friendship to add)
> Output Format:
> Updated adjacency listFor example:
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
> 2 0
> 0 -> 1 2  
> 1 -> 0 2  
> 2 -> 1 0
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 3 2  <br>0 1  <br>1 2  <br>2 0 | 0 -> 1 2  <br>1 -> 0 2  <br>2 -> 1 0 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class FriendSuggestion {

    // Add an undirected edge
    public static void addEdge(List<List<Integer>> graph, int u, int v) {
        graph.get(u).add(v);
        graph.get(v).add(u);
    }

    // Print adjacency list
    public static void printGraph(List<List<Integer>> graph) {
        for (int i = 0; i < graph.size(); i++) {
            System.out.print(i + " -> ");
            for (int j = 0; j < graph.get(i).size(); j++) {
                System.out.print(graph.get(i).get(j));
                if (j < graph.get(i).size() - 1) {
                    System.out.print(" ");
                }
            }
            System.out.println();
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt(), e = sc.nextInt();
        List<List<Integer>> graph = new ArrayList<>();

        for (int i = 0; i < n; i++)
            graph.add(new ArrayList<>());

        for (int i = 0; i < e; i++) {
            int u = sc.nextInt();
            int v = sc.nextInt();
            addEdge(graph, u, v);
        }

        int x = sc.nextInt(), y = sc.nextInt();
        addEdge(graph, x, y);

        printGraph(graph);
        sc.close();
    }
}
```

### Question 3

**Question Text:**
> A small social network has users represented by numbered IDs (0 to N-1). If a user is friends with another, there is an undirected edge between them. Represent the friendship network using an adjacency matrix.
> Input Format:
> First line: Two integers N (number of users), E (number of friendships)
> Next E lines: Two integers u and v indicating a friendship between user u and user v
> Output Format:
> NxN Adjacency Matrix (each row in new line, elements space-separated)For example:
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
> 0 1 0 0  
> 1 0 1 0  
> 0 1 0 1  
> 0 0 1 0  
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 4 3  <br>0 1  <br>1 2  <br>2 3 | 0 1 0 0  <br>1 0 1 0  <br>0 1 0 1  <br>0 0 1 0 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class SocialNetworkMatrix {

    // Add an undirected edge between u and v
    public static void addEdge(int[][] matrix, int u, int v) {
        matrix[u][v] = 1;
        matrix[v][u] = 1;
    }

    // Print the adjacency matrix
    public static void printMatrix(int[][] matrix) {
        int n = matrix.length;
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                System.out.print(matrix[i][j] + " ");
            }
            System.out.println();
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int N = sc.nextInt(); // number of users
        int E = sc.nextInt(); // number of friendships

        // Initialize adjacency matrix with 0s
        int[][] matrix = new int[N][N];

        // Read edges
        for (int i = 0; i < E; i++) {
            int u = sc.nextInt();
            int v = sc.nextInt();
            addEdge(matrix, u, v);
        }

        // Print adjacency matrix
        printMatrix(matrix);

        sc.close();
    }
}
```

---

## 
- **Section**: Module 10 - Trees & Graphs
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21958)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=291326&cmid=21958&showall=1)

### Question 1

**Question Text:**
> Given a city's junction map (graph), perform BFS traversal starting from a junction to find reachable locations.
> Input Format:
> First line: N (nodes), E (edges)
> Next E lines: u v
> Last line: source node
> Output Format:
> BFS traversal (space-separated nodes)For example:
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
| 4 4  <br>0 1  <br>0 2  <br>1 2  <br>2 3  <br>0 | 0 1 2 3 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class EmergencyRouteBFS {

    // Add undirected edge
    public static void addEdge(List<List<Integer>> g, int u, int v) {
        g.get(u).add(v);
        g.get(v).add(u);
    }

    // BFS traversal
    public static void bfs(List<List<Integer>> g, int src, boolean[] visited) {
        Queue<Integer> queue = new LinkedList<>();

        queue.add(src);
        visited[src] = true;

        while (!queue.isEmpty()) {
            int node = queue.poll();
            System.out.print(node + " ");

            for (int neighbor : g.get(node)) {
                if (!visited[neighbor]) {
                    visited[neighbor] = true;
                    queue.add(neighbor);
                }
            }
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        int e = sc.nextInt();

        List<List<Integer>> g = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            g.add(new ArrayList<>());
        }

        for (int i = 0; i < e; i++) {
            int u = sc.nextInt();
            int v = sc.nextInt();
            addEdge(g, u, v);
        }

        int src = sc.nextInt();
        bfs(g, src, new boolean[n]);

        sc.close();
    }
}
```

### Question 2

**Question Text:**
> A city has N junctions, and each direct road is represented as a connection between two junctions. Represent the road network using an adjacency list.
> Input Format:
> First line: Two integers N (number of junctions), E (number of roads)
> Next E lines: Two integers u and v (road between junctions u and v)
> Output Format:
> Print adjacency list (one line per node)For example:
> 
> 
> Input
> Result
> 
> 
> 
> 2 1
> 0 1
> 0 -> 1
> 1 -> 0
> 
> 
> 3 0
> 0 ->
> 1 ->
> 2 ->
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 2 1<br>0 1 | 0 -> 1<br>1 -> 0 |
| 3 0 | 0 -><br>1 -><br>2 -> |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class TransportMapList {

    // Add undirected edge
    public static void addEdge(List<List<Integer>> graph, int u, int v) {
        graph.get(u).add(v);
        graph.get(v).add(u);
    }

    // Print adjacency list
    public static void printAdjList(List<List<Integer>> graph) {
        for (int i = 0; i < graph.size(); i++) {
            System.out.print(i + " ->");
            for (int v : graph.get(i)) {
                System.out.print(" " + v);
            }
            System.out.println();
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        int e = sc.nextInt();

        List<List<Integer>> graph = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            graph.add(new ArrayList<>());
        }

        for (int i = 0; i < e; i++) {
            int u = sc.nextInt();
            int v = sc.nextInt();
            addEdge(graph, u, v);
        }

        printAdjList(graph);
        sc.close();
    }
}
```

### Question 3

**Question Text:**
> A city transportation planner needs to model a city's road system for testing emergency response efficiency. The city has N junctions (numbered from 0 to N-1), and roads are bidirectional connections between them.
> You are required to:
> Represent the road network using both Adjacency Matrix and Adjacency List
> Insert a new road (edge) into both representations
> Perform a BFS traversal starting from a given junction to simulate emergency vehicle movement
> Perform a DFS traversal to check all possible reachable paths
> Input Format:
> N E          // Number of junctions and roads  u1 v1        // E lines of roads  ...  uE vE  x y          // New road to insert  S            // Starting point for BFS and DFS
> Output Format:
> Adjacency Matrix (N lines)
> Adjacency List (N lines)
> BFS traversal from S
> DFS traversal from SFor example:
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
> 0 3  
> 0
> Adjacency Matrix:
> 0 1 0 1  
> 1 0 1 0  
> 0 1 0 1  
> 1 0 1 0  
> 
> Adjacency List:
> 0 -> 1 3  
> 1 -> 0 2  
> 2 -> 1 3  
> 3 -> 2 0  
> 
> BFS Traversal:
> 0 1 3 2  
> 
> DFS Traversal:
> 0 1 2 3
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 4 3  <br>0 1  <br>1 2  <br>2 3  <br>0 3  <br>0 | Adjacency Matrix:<br>0 1 0 1  <br>1 0 1 0  <br>0 1 0 1  <br>1 0 1 0  <br><br>Adjacency List:<br>0 -> 1 3  <br>1 -> 0 2  <br>2 -> 1 3  <br>3 -> 2 0  <br><br>BFS Traversal:<br>0 1 3 2  <br><br>DFS Traversal:<br>0 1 2 3 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class CityTransportGraph {

    static int n;
    static int[][] matrix;
    static ArrayList<ArrayList<Integer>> adjList;

    // Create adjacency matrix
    public static void createMatrix(int nodes) {
        matrix = new int[nodes][nodes];
    }

    // Create adjacency list
    public static void createList(int nodes) {
        adjList = new ArrayList<>();
        for (int i = 0; i < nodes; i++) {
            adjList.add(new ArrayList<>());
        }
    }

    // Add edge in matrix
    public static void addEdgeMatrix(int u, int v) {
        matrix[u][v] = 1;
        matrix[v][u] = 1;
    }

    // Add edge in list WITHOUT duplicates
    public static void addEdgeList(int u, int v) {
        if (!adjList.get(u).contains(v))
            adjList.get(u).add(v);
        if (!adjList.get(v).contains(u))
            adjList.get(v).add(u);
    }

    // Print adjacency matrix
    public static void printMatrix() {
        System.out.println("Adjacency Matrix:");
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                System.out.print(matrix[i][j] + " ");
            }
            System.out.println();
        }
    }

    // Print adjacency list
    public static void printList() {
        System.out.println("\nAdjacency List:");
        for (int i = 0; i < n; i++) {
            System.out.print(i + " -> ");
            for (int v : adjList.get(i)) {
                System.out.print(v + " ");
            }
            System.out.println();
        }
    }

    // BFS traversal
    public static void bfs(int start) {
        boolean[] visited = new boolean[n];
        Queue<Integer> q = new LinkedList<>();

        System.out.println("\nBFS Traversal:");
        visited[start] = true;
        q.add(start);

        while (!q.isEmpty()) {
            int node = q.poll();
            System.out.print(node + " ");

            for (int v : adjList.get(node)) {
                if (!visited[v]) {
                    visited[v] = true;
                    q.add(v);
                }
            }
        }
        System.out.println();
    }

    // DFS traversal
    public static void dfs(int start) {
        boolean[] visited = new boolean[n];
        System.out.println("\nDFS Traversal:");
        dfsUtil(start, visited);
        System.out.println();
    }

    private static void dfsUtil(int node, boolean[] visited) {
        visited[node] = true;
        System.out.print(node + " ");

        for (int v : adjList.get(node)) {
            if (!visited[v]) {
                dfsUtil(v, visited);
            }
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        n = sc.nextInt();
        int e = sc.nextInt();

        createMatrix(n);
        createList(n);

        for (int i = 0; i < e; i++) {
            int u = sc.nextInt();
            int v = sc.nextInt();
            addEdgeMatrix(u, v);
            addEdgeList(u, v);
        }

        int x = sc.nextInt();
        int y = sc.nextInt();
        addEdgeMatrix(x, y);
        addEdgeList(x, y);

        int start = sc.nextInt();

        printMatrix();
        printList();
        bfs(start);
        dfs(start);

        sc.close();
    }
}
```

---

## 
- **Section**: Module 10 - Trees & Graphs
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21965)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=291329&cmid=21965&showall=1)

### Question 1

**Question Text:**
> An archipelago has several islands connected by bridges. You’re a drone operator tasked with finding all the islands you can reach from a starting island, for mapping purposes.
> Input Format:N E  u1 v1  ...  uE vE  startIslandN: number of islands
> E: number of bridges (edges)
> Each u v: bidirectional bridge
> startIsland: starting island for traversal
> Output Format:XWhere X is the count of islands visited from the starting island.For example:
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
> 5
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5 4<br>0 1<br>1 2<br>2 3<br>3 4<br>0 | 5 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class IslandPath {

    // DFS traversal to mark reachable islands
    public static void islandPath(List<List<Integer>> graph, boolean[] visited, int node) {
        visited[node] = true;

        for (int neighbor : graph.get(node)) {
            if (!visited[neighbor]) {
                islandPath(graph, visited, neighbor);
            }
        }
    }

    // Count visited islands
    public static int countVisited(boolean[] visited) {
        int count = 0;
        for (boolean v : visited) {
            if (v) count++;
        }
        return count;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        int e = sc.nextInt();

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

        boolean[] visited = new boolean[n];
        islandPath(graph, visited, start);

        System.out.println(countVisited(visited));
        sc.close();
    }
}
```

### Question 2

**Question Text:**
> A university campus has N buildings connected by bidirectional shuttle paths. During emergencies, the university must quickly calculate the shortest number of stops from one building to another using the Breadth-First Search (BFS) approach.
> You must:
> Represent the network as a graph
> Use BFS to find the minimum number of edges (hops) between the source and destination
> Input Format:N E  u1 v1  ...  uE vE  source destinationN: number of buildings (nodes)
> E: number of direct shuttle paths (edges)
> Next E lines: each contains two integers u v representing a bidirectional path
> Last line: source and destination building IDs
> Output Format:Minimum stops: XWhere X is the minimum number of stops (edges) from source to destination. If unreachable, print Minimum stops: -1For example:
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
> 0 4
> 4
> 
> 
> 4 2
> 0 1
> 2 3
> 0 3
> -1
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5 4<br>0 1<br>1 2<br>2 3<br>3 4<br>0 4 | 4 |
| 4 2<br>0 1<br>2 3<br>0 3 | -1 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class CampusShuttleBFS {

    public static int bfs(List<List<Integer>> graph, int src, int dest, int n) {
        boolean[] visited = new boolean[n];
        int[] distance = new int[n];
        Arrays.fill(distance, -1);

        Queue<Integer> queue = new LinkedList<>();
        queue.add(src);
        visited[src] = true;
        distance[src] = 0;

        while (!queue.isEmpty()) {
            int node = queue.poll();

            if (node == dest) {
                return distance[node];
            }

            for (int neighbor : graph.get(node)) {
                if (!visited[neighbor]) {
                    visited[neighbor] = true;
                    distance[neighbor] = distance[node] + 1;
                    queue.add(neighbor);
                }
            }
        }

        return -1; // destination unreachable
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        int e = sc.nextInt();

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

        int src = sc.nextInt();
        int dest = sc.nextInt();

        int stops = bfs(graph, src, dest, n);
        System.out.println(stops);

        sc.close();
    }
}
```

---

## 
- **Section**: Module 10 - Trees & Graphs
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21966)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=291333&cmid=21966&showall=1)

### Question 1

**Question Text:**
> A city’s electricity grid is divided into N substations connected by underground cables. Due to a power outage, you must check whether a technician starting from a substation can reach all other substations. Use Depth-First Search (DFS) for this traversal.
> You must:
> Represent the substations as a graph
> Use DFS to visit reachable substations from a given source
> Output whether all substations are reachable or not
> Input Format:
> N E  u1 v1  ...  uE vE  source
> N: number of substations
> E: number of cables
> Each u v: bidirectional connection
> source: substation to start DFS from
> Output Format:All substations reachable: YESor
> All substations reachable: NOFor example:
> 
> 
> Input
> Result
> 
> 
> 
> 2 0
> 0
> All substations reachable: NO
> 
> 
> 4 3
> 0 1
> 1 2
> 2 3
> 0
> All substations reachable: YES
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 2 0<br>0 | All substations reachable: NO |
| 4 3<br>0 1<br>1 2<br>2 3<br>0 | All substations reachable: YES |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class PowerGridDFS {

    // DFS traversal
    public static void dfs(List<List<Integer>> graph, boolean[] visited, int node) {
        visited[node] = true;

        for (int neighbor : graph.get(node)) {
            if (!visited[neighbor]) {
                dfs(graph, visited, neighbor);
            }
        }
    }

    // Check if all substations are reachable
    public static boolean areAllSubstationsReachable(boolean[] visited) {
        for (boolean v : visited) {
            if (!v) return false;
        }
        return true;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        int e = sc.nextInt();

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

        int src = sc.nextInt();
        boolean[] visited = new boolean[n];

        dfs(graph, visited, src);

        boolean allReachable = areAllSubstationsReachable(visited);
        System.out.println("All substations reachable: " + (allReachable ? "YES" : "NO"));

        sc.close();
    }
}
```

### Question 2

**Question Text:**
> In a commercial complex, rooms are connected by doors, forming a network of possible paths. In the event of a fire, your task is to calculate how many rooms can be reached from a given safe room. Assume all connections are bidirectional.
> Input Format:N E  u1 v1  ...  uE vE  safeRoomN: total rooms
> E: number of doors
> Each u v: bidirectional connection (door) between rooms
> safeRoom: room where the escape starts
> Output Format:Reachable rooms: XWhere X is the count of rooms reachable from the safe room, including itself.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 5 2
> 0 1
> 2 3
> 0
> 2
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5 2<br>0 1<br>2 3<br>0 | 2 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class FireEscapeBFS {

    // BFS to count reachable rooms
    public static int fireEscape(List<List<Integer>> graph, int start, int n) {
        boolean[] visited = new boolean[n];
        Queue<Integer> queue = new LinkedList<>();

        queue.add(start);
        visited[start] = true;

        int count = 1; // include the starting room

        while (!queue.isEmpty()) {
            int room = queue.poll();

            for (int next : graph.get(room)) {
                if (!visited[next]) {
                    visited[next] = true;
                    queue.add(next);
                    count++;
                }
            }
        }
        return count;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        int e = sc.nextInt();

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

        int safeRoom = sc.nextInt();
        int reachable = fireEscape(graph, safeRoom, n);

        System.out.println(reachable);
        sc.close();
    }
}
```

### Question 3

**Question Text:**
> You are building a smart navigation assistant for tourists visiting a heritage town. The town has several attractions connected by walking paths (bidirectional). The system needs to:
> Recommend the shortest number of paths (minimum hops) from a starting point to a target attraction.
> List how many attractions are reachable from the same starting point.
> Input Format:N E  u1 v1  ...  uE vE  start targetN: Number of attractions (nodes)
> E: Number of walkable paths (edges)
> Each of the next E lines: A bidirectional path between u and v
> start: Starting attraction
> target: Destination attraction
> Output Format:Shortest path from start to target: XTotal reachable attractions from start: YWhere:
> X is the minimum number of hops from start to target using BFS, or -1 if unreachable
> Y is the count of reachable attractions from start using DFSFor example:
> 
> 
> Input
> Result
> 
> 
> 
> 6 5
> 0 1
> 0 2
> 1 3
> 3 4
> 4 5
> 0 5
> Shortest path from start to target: 4  
> Total reachable attractions from start: 6
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 6 5<br>0 1<br>0 2<br>1 3<br>3 4<br>4 5<br>0 5 | Shortest path from start to target: 4  <br>Total reachable attractions from start: 6 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class TouristNavigation {

    // BFS to find shortest path (minimum hops)
    public static int shortestPath(List<List<Integer>> graph, int start, int target, int n) {
        boolean[] visited = new boolean[n];
        Queue<Integer> queue = new LinkedList<>();
        int[] distance = new int[n];

        queue.add(start);
        visited[start] = true;
        distance[start] = 0;

        while (!queue.isEmpty()) {
            int node = queue.poll();

            if (node == target) {
                return distance[node];
            }

            for (int neighbor : graph.get(node)) {
                if (!visited[neighbor]) {
                    visited[neighbor] = true;
                    distance[neighbor] = distance[node] + 1;
                    queue.add(neighbor);
                }
            }
        }
        return -1; // target not reachable
    }

    // DFS to mark reachable attractions
    public static void reachableAttractions(List<List<Integer>> graph, boolean[] visited, int node) {
        visited[node] = true;

        for (int neighbor : graph.get(node)) {
            if (!visited[neighbor]) {
                reachableAttractions(graph, visited, neighbor);
            }
        }
    }

    // Count reachable attractions
    public static int countReachable(boolean[] visited) {
        int count = 0;
        for (boolean v : visited) {
            if (v) count++;
        }
        return count;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        int e = sc.nextInt();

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
        int target = sc.nextInt();

        int shortest = shortestPath(graph, start, target, n);

        boolean[] visited = new boolean[n];
        reachableAttractions(graph, visited, start);
        int reachable = countReachable(visited);

        System.out.println("Shortest path from start to target: " + shortest);
        System.out.println("Total reachable attractions from start: " + reachable);

        sc.close();
    }
}
```

---

## 
- **Section**: Module 10 - Trees & Graphs
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21971)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=291337&cmid=21971&showall=1)

### Question 1

**Question Text:**
> A logistics company operates multiple warehouses and delivers goods across a city. The city has roads with different travel times. A truck starts from a central depot and needs to deliver goods to a specific warehouse using the fastest route.
> Additionally, some roads are one-way due to traffic policies. You are given a directed graph of the city, the starting depot node, and the target warehouse node. Find the minimum time required to deliver the goods.
> Input Format:First line: N M — number of locations and roads
> Next M lines: u v w — a one-way road from u to v taking w minutes
> Next line: S D — source (depot) and destination (warehouse)
> Output Format:Minimum delivery time from source to destination.
> If no path exists, print -1.
> Sample Input:6 70 1 20 2 41 2 11 3 72 4 33 5 14 5 50 5Sample Output:10
> Path Breakdown:We need to find the shortest path from 0 to 5 (directed graph).
> Let’s analyze possible paths:
> Path 1:0 → 1 (2)1 → 2 (1)2 → 4 (3)4 → 5 (5)Total = 2 + 1 + 3 + 5 = 11
> Path 2:0 → 1 (2)1 → 3 (7)3 → 5 (1)Total = 2 + 7 + 1 = 10
>  For example:
> 
> 
> Input
> Result
> 
> 
> 
> 6 7
> 0 1 2
> 0 2 4
> 1 2 1
> 1 3 7
> 2 4 3
> 3 5 1
> 4 5 5
> 0 5
> 10
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 6 7<br>0 1 2<br>0 2 4<br>1 2 1<br>1 3 7<br>2 4 3<br>3 5 1<br>4 5 5<br>0 5 | 10 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class WarehouseDelivery {

    static class Pair {
        int node, time;
        Pair(int node, int time) {
            this.node = node;
            this.time = time;
        }
    }

    static int findShortestDeliveryTime(int n, List<List<Pair>> graph, int source, int dest) {
        int[] dist = new int[n];
        Arrays.fill(dist, Integer.MAX_VALUE);
        dist[source] = 0;

        // Min-heap based on time
        PriorityQueue<Pair> pq = new PriorityQueue<>(
                (a, b) -> Integer.compare(a.time, b.time)
        );
        pq.add(new Pair(source, 0));

        while (!pq.isEmpty()) {
            Pair curr = pq.poll();
            int u = curr.node;
            int currTime = curr.time;

            // Skip outdated entries
            if (currTime > dist[u]) continue;

            // Destination reached
            if (u == dest) return currTime;

            for (Pair edge : graph.get(u)) {
                int v = edge.node;
                int w = edge.time;

                if (dist[u] + w < dist[v]) {
                    dist[v] = dist[u] + w;
                    pq.add(new Pair(v, dist[v]));
                }
            }
        }

        return -1; // Destination not reachable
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
            int w = sc.nextInt();
            graph.get(u).add(new Pair(v, w)); // Directed edge
        }

        int source = sc.nextInt();
        int dest = sc.nextInt();

        System.out.println(findShortestDeliveryTime(n, graph, source, dest));
        sc.close();
    }
}
```

### Question 2

**Question Text:**
> A city has multiple hospitals and intersections. During an emergency, you want to guide an ambulance from the patient's location to the nearest hospital using the shortest time route. Each road takes a certain number of minutes. Given the city layout and travel times between intersections, find the shortest time for the ambulance to reach the hospital.
> Input Format:
> First line: N M — number of intersections and number of roads
> Next M lines: u v w — road between u and v with time w
> Next line: S — patient's current location (source)
> Last line: H — list of hospital nodes (space-separated)
> Output Format:
> Print the minimum time to reach any of the hospitals from source.
> Sample Input:
> 6 70 1 40 2 21 2 11 3 52 3 82 4 103 5 203 5
> Output:
> 8
> Explanation:
> Shortest Path from 0:0 → 2 (2)
> 2 → 1 (1) → total = 3
> 1 → 3 (5) → total = 3 + 5 = 8
> 3 → 5 (2) → total = 8 + 2 = 10
> So:
> To node 3: total = 8
> To node 5: total = 10
> The minimum of 8 and 10 is 8, so the correct shortest time to a hospital is:
> Output: 8For example:
> 
> 
> Input
> Result
> 
> 
> 
> 6 7
> 0 1 4
> 0 2 2
> 1 2 1
> 1 3 5
> 2 3 8
> 2 4 10
> 3 5 2
> 0
> 3 5
> 8
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 6 7<br>0 1 4<br>0 2 2<br>1 2 1<br>1 3 5<br>2 3 8<br>2 4 10<br>3 5 2<br>0<br>3 5 | 8 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class EmergencyHospitalRouting {

    static class Pair {
        int node, time;

        Pair(int node, int time) {
            this.node = node;
            this.time = time;
        }
    }

    static int findShortestTime(int n, List<List<Pair>> graph, int src, Set<Integer> hospitals) {
        int[] dist = new int[n];
        Arrays.fill(dist, Integer.MAX_VALUE);
        dist[src] = 0;

        PriorityQueue<Pair> pq = new PriorityQueue<>(
                (a, b) -> Integer.compare(a.time, b.time)
        );
        pq.add(new Pair(src, 0));

        while (!pq.isEmpty()) {
            Pair curr = pq.poll();
            int u = curr.node;
            int currTime = curr.time;

            // Skip outdated entry
            if (currTime > dist[u]) continue;

            // If current node is a hospital, we found the minimum
            if (hospitals.contains(u)) {
                return currTime;
            }

            for (Pair edge : graph.get(u)) {
                int v = edge.node;
                int w = edge.time;

                if (dist[u] + w < dist[v]) {
                    dist[v] = dist[u] + w;
                    pq.add(new Pair(v, dist[v]));
                }
            }
        }

        return -1; // No hospital reachable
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
            int w = sc.nextInt();
            graph.get(u).add(new Pair(v, w));
            graph.get(v).add(new Pair(u, w));
        }

        int src = sc.nextInt();
        sc.nextLine(); // consume newline

        String[] hospStr = sc.nextLine().split(" ");
        Set<Integer> hospitals = new HashSet<>();
        for (String s : hospStr) hospitals.add(Integer.parseInt(s));

        int result = findShortestTime(n, graph, src, hospitals);
        System.out.println(result);

        sc.close();
    }
}
```

### Question 3

**Question Text:**
> Dijkstra’s Algorithm:Given a weighted graph with non-negative weights. Find the shortest distances from the source node to all other nodes using Dijkstra’s Algorithm.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 5 6
> 0 1 2
> 0 2 4
> 1 2 1
> 1 3 7
> 2 4 3
> 3 4 1
> 0
> 
> Distance from 0 to 0 is: 0
> Distance from 0 to 1 is: 2
> Distance from 0 to 2 is: 3
> Distance from 0 to 3 is: 7
> Distance from 0 to 4 is: 6
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5 6<br>0 1 2<br>0 2 4<br>1 2 1<br>1 3 7<br>2 4 3<br>3 4 1<br>0 | Distance from 0 to 0 is: 0<br>Distance from 0 to 1 is: 2<br>Distance from 0 to 2 is: 3<br>Distance from 0 to 3 is: 7<br>Distance from 0 to 4 is: 6 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class DijkstraAlgorithm {

    static class Node {
        int vertex, weight;

        Node(int v, int w) {
            vertex = v;
            weight = w;
        }
    }

    public static int[] dijkstra(int V, List<List<Node>> adj, int src) {
        int[] dist = new int[V];
        Arrays.fill(dist, Integer.MAX_VALUE);
        dist[src] = 0;

        // Min-heap based on distance
        PriorityQueue<Node> pq = new PriorityQueue<>(
                (a, b) -> Integer.compare(a.weight, b.weight)
        );

        pq.add(new Node(src, 0));

        while (!pq.isEmpty()) {
            Node current = pq.poll();
            int u = current.vertex;
            int currentDist = current.weight;

            // Skip outdated entries
            if (currentDist > dist[u]) continue;

            for (Node neighbor : adj.get(u)) {
                int v = neighbor.vertex;
                int weight = neighbor.weight;

                if (dist[u] + weight < dist[v]) {
                    dist[v] = dist[u] + weight;
                    pq.add(new Node(v, dist[v]));
                }
            }
        }
        return dist;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int V = sc.nextInt();
        int E = sc.nextInt();

        List<List<Node>> adj = new ArrayList<>();
        for (int i = 0; i < V; i++) {
            adj.add(new ArrayList<>());
        }

        for (int i = 0; i < E; i++) {
            int u = sc.nextInt();
            int v = sc.nextInt();
            int w = sc.nextInt();
            adj.get(u).add(new Node(v, w));
            adj.get(v).add(new Node(u, w)); // undirected graph
        }

        int src = sc.nextInt();

        int[] dist = dijkstra(V, adj, src);

        for (int i = 0; i < V; i++) {
            System.out.println("Distance from " + src + " to " + i + " is: " + dist[i]);
        }

        sc.close();
    }
}
```

---

## 
- **Section**: Module 10 - Trees & Graphs
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21972)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=291344&cmid=21972&showall=1)

### Question 1

**Question Text:**
> In a small town, a school operates buses that pick up students from various neighborhoods. Each neighborhood is represented as a node, and roads between them have a travel time. The school wants to calculate the shortest time a bus would take to reach the school from a given neighborhood.
> You are given the map of the town with roads, the source neighborhood where the bus starts, and the school’s location. Find the shortest travel time.
> Input Format:First line: N M — number of neighborhoods and roads
> Next M lines: u v w — road between u and v with time w
> Next line: S — source neighborhood where the bus starts
> Last line: D — school’s location (destination)
> Output Format:Print the minimum travel time from source to destination.
> Sample Input:
> 5 60 1 30 2 21 2 11 3 42 3 23 4 104Sample Output:
> 5Explanation:Path: 0 → 2 → 3 → 4
> Time: 2 + 2 + 1 = 5
> 0 → 2 (2)
> 2 → 3 (2)
> 3 → 4 (1)→ Total = 5For example:
> 
> 
> Input
> Result
> 
> 
> 
> 5 6
> 0 1 3
> 0 2 2
> 1 2 1
> 1 3 4
> 2 3 2
> 3 4 1
> 0
> 4
> 5
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5 6<br>0 1 3<br>0 2 2<br>1 2 1<br>1 3 4<br>2 3 2<br>3 4 1<br>0<br>4 | 5 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class SchoolBusRouting {

    static class Pair {
        int node, time;

        Pair(int node, int time) {
            this.node = node;
            this.time = time;
        }
    }

    static int shortestPath(int n, List<List<Pair>> graph, int source, int dest) {
        int[] dist = new int[n];
        Arrays.fill(dist, Integer.MAX_VALUE);

        PriorityQueue<Pair> pq = new PriorityQueue<>(
                (a, b) -> Integer.compare(a.time, b.time)
        );

        dist[source] = 0;
        pq.add(new Pair(source, 0));

        while (!pq.isEmpty()) {
            Pair cur = pq.poll();
            int node = cur.node;
            int time = cur.time;

            // If we reached destination, return immediately
            if (node == dest) return time;

            // Skip outdated entries
            if (time > dist[node]) continue;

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
            int w = sc.nextInt();
            graph.get(u).add(new Pair(v, w));
            graph.get(v).add(new Pair(u, w)); // Undirected road
        }

        int source = sc.nextInt();
        int dest = sc.nextInt();

        System.out.println(shortestPath(n, graph, source, dest));
        sc.close();
    }
}
```

### Question 2

**Question Text:**
> In a smart city, electric vehicles (EVs) navigate to charging stations placed across various blocks. You are building a system to guide an EV to the fastest reachable charging station using Dijkstra’s algorithm.
> Each node represents a block, and roads between them have traversal times. You are given:
> A graph of the city (undirected)
> Starting block of the EV
> List of charging station blocks
> Return the shortest time to reach any one of the charging stations. If unreachable, return -1.
> Input Format:First line: N M — number of blocks and roads
> Next M lines: u v w — bidirectional road between u and v with time w
> Next line: S — starting block
> Last line: K followed by K integers (charging station block numbers)
> Output Format:Minimum time to reach any charging station.
> If none is reachable, print -1.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 6 7
> 0 1 2
> 1 2 2
> 0 3 4
> 3 4 1
> 4 2 1
> 2 5 3
> 3 5 6
> 0
> 2 2 5
> 4
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 6 7<br>0 1 2<br>1 2 2<br>0 3 4<br>3 4 1<br>4 2 1<br>2 5 3<br>3 5 6<br>0<br>2 2 5 | 4 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class EVChargingNavigation {

    static class Pair {
        int node, time;
        Pair(int node, int time) {
            this.node = node;
            this.time = time;
        }
    }

    static int findNearestChargingStation(int n, List<List<Pair>> graph, int source, Set<Integer> stations) {
        int[] dist = new int[n];
        Arrays.fill(dist, Integer.MAX_VALUE);

        PriorityQueue<Pair> pq = new PriorityQueue<>(
                (a, b) -> Integer.compare(a.time, b.time)
        );

        dist[source] = 0;
        pq.add(new Pair(source, 0));

        while (!pq.isEmpty()) {
            Pair cur = pq.poll();
            int node = cur.node;
            int time = cur.time;

            // Skip outdated state
            if (time > dist[node]) continue;

            // If this node is a charging station, this is the minimum time
            if (stations.contains(node)) {
                return time;
            }

            for (Pair next : graph.get(node)) {
                int newTime = time + next.time;
                if (newTime < dist[next.node]) {
                    dist[next.node] = newTime;
                    pq.add(new Pair(next.node, newTime));
                }
            }
        }

        return -1; // No charging station reachable
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt(), m = sc.nextInt();
        List<List<Pair>> graph = new ArrayList<>();
        for (int i = 0; i < n; i++) graph.add(new ArrayList<>());

        for (int i = 0; i < m; i++) {
            int u = sc.nextInt(), v = sc.nextInt(), w = sc.nextInt();
            graph.get(u).add(new Pair(v, w));
            graph.get(v).add(new Pair(u, w));
        }

        int source = sc.nextInt();
        int k = sc.nextInt();
        Set<Integer> stations = new HashSet<>();
        for (int i = 0; i < k; i++) stations.add(sc.nextInt());

        System.out.println(findNearestChargingStation(n, graph, source, stations));
        sc.close();
    }
}
```

---

