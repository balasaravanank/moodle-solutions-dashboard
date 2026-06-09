# Java M-09 - Coding Solutions

Generated on: 6/9/2026, 7:49:31 PM
Total Quizzes Scraped: 1

## Table of Contents
- [](#)

---

## M09T01 - Stack using Arrays and Linked List
- **Section**: Stack using Arrays and Linked List
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=22068)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=279645&cmid=22068&showall=1)

### Question 1

**Question Text:**
> Sort the elements of a stack in ascending order.
> Write a Java program to sort the elements of a given stack in ascending order.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 5 1 4 2 9
> 1 2 4 5 9
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5 1 4 2 9 | 1 2 4 5 9 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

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
    
      // Sort so smallest is on top
    public void sort() {
        //Type code here....
        Stack temp = new Stack(arr.length);
    
        while (!this.isEmpty()) {
            int current = this.pop();
            while (!temp.isEmpty() && temp.peek() > current) {
                this.push(temp.pop());
            }
    
            temp.push(current);
        }
        while (!temp.isEmpty()) {
            this.push(temp.pop());
        }
    }
    //Type code here....
    public void display() {
        while (!isEmpty()) {
            System.out.print(pop() + " ");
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

### Question 2

**Question Text:**
> Get the nth element from the top of the stack.
> Write a Java program to get the nth element from the top of the stack.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 3 5 67 8 98
> 3
> Stack elements (top to bottom): 98 8 67 5 3
> The 3th element from the top is: 67
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 3 5 67 8 98<br>3 | Stack elements (top to bottom): 98 8 67 5 3<br>The 3th element from the top is: 67 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class Stack {
  private int[] arr;
  private int top;

  // Constructor
  public Stack(int size) {
    arr = new int[size];
    top = -1;
  }

  public void push(int num) {
    if (top == arr.length - 1) {
      System.out.println("Stack is full");
    } else {
      arr[++top] = num;
    }
  }

  public boolean isEmpty() {
    return top == -1;
  }

  public int getNthElementFromTop(int n) {
    //Type code here...
    if (n <= 0 || n > top + 1) {
        System.out.println("Invalid n");
        return -1;
    }
    return arr[top - n + 1];
  }

  public void display() {
    if (top == -1) {
      System.out.println("Stack is empty");
    } else {
      System.out.print("Stack elements (top to bottom): ");
      for (int i = top; i >= 0; i--) {
        System.out.print(arr[i] + " ");
      }
      System.out.println();
    }
  }

  public static void main(String[] args) {
    Scanner scanner = new Scanner(System.in);

    String[] input = scanner.nextLine().trim().split("\\s+");

    Stack stack = new Stack(input.length);
    for (String s : input) {
      stack.push(Integer.parseInt(s));
    }

    int n = scanner.nextInt();
    
    stack.display();

    int result = stack.getNthElementFromTop(n);
    if (result != -1) {
      System.out.println("The " + n + "th element from the top is: " + result);
    }

    scanner.close();
  }
}
```
