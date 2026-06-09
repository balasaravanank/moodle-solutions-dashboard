# Java M-09 - Coding Solutions

Generated on: 6/9/2026, 8:35:36 PM
Total Quizzes Scraped: 5

## Table of Contents
- [](#)
- [](#)
- [](#)
- [](#)
- [](#)

---

## 
- **Section**: M09T01 - Home Work Coding SEB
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

---

## 
- **Section**: M09T02 - Home Work Coding SEB
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=22069)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=283531&cmid=22069&showall=1)

### Question 1

**Question Text:**
> Write a program to convert an Infix expression to Postfix form.
> Infix expression: The expression of the form "a operator b" (a + b) i.e., when an operator is in-between every pair of operands.Postfix expression: The expression of the form "a b operator" (ab+) i.e., When every pair of operands is followed by an operator.
> Examples:
> 
> Input: s = "A*(B+C)/D"Output: ABC+*D/
> Input: s = "a+b*(c^d-e)^(f+g*h)-i"Output: abcd^e-fgh*+^*+i- 
> For example:
> 
> 
> Input
> Result
> 
> 
> 
> a+b*(c^d-e)^(f+g*h)-i
> Postfix expression: abcd^e-fgh*+^*+i-
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| a+b*(c^d-e)^(f+g*h)-i | Postfix expression: abcd^e-fgh*+^*+i- |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;
import java.util.Stack;

public class InfixToPostfix {
    
    static int prec(char c) {
        if (c == '^') return 3;
        else if (c == '/' || c == '*') return 2;
        else if (c == '+' || c == '-') return 1;
        else return -1;
    }

    static String infixToPostfix(String s) {
        //Type code here...
        StringBuilder result = new StringBuilder();
        Stack<Character> stack = new Stack<>();
    
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (Character.isLetterOrDigit(c)) {
                result.append(c);
            }
            else if (c == '(') {
                stack.push(c);
            }
            else if (c == ')') {
                while (!stack.isEmpty() && stack.peek() != '(') {
                    result.append(stack.pop());
                }
                stack.pop();
            }
            else {
                while (!stack.isEmpty() &&
                       (prec(stack.peek()) > prec(c) ||
                       (prec(stack.peek()) == prec(c) && c != '^'))) {
                    result.append(stack.pop());
                }
                stack.push(c);
            }
        }
        while (!stack.isEmpty()) {
            result.append(stack.pop());
        }
        return result.toString();
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        String exp = scanner.nextLine().replaceAll("\\s+", ""); // remove any whitespace
        String postfix = infixToPostfix(exp);
        System.out.println("Postfix expression: " + postfix);
        scanner.close();
    }
}
```

### Question 2

**Question Text:**
> Problem: Remove Duplicate Letters
> Description:
> You are given a string s consisting of only lowercase English letters.Your task is to remove duplicate letters from the string so that:
> 
> 
> Every letter appears once and only once,
> 
> 
> The result is the smallest in lexicographical order among all possible results.
> 
> 
> 
> 📝 Constraints:
> 
> 
> 1 <= s.length <= 10⁴
> 
> 
> s consists of lowercase English letters.
> 
> 
> Input:  "bcabc"Output: "abc"Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Expected | Got |
| --- | --- | --- |
|  | cbacdcbc | acdb | acdb |  |
|  | bcabc | abc | abc |  |
|  | cbacdcbc | acdb | acdb |  |
|  | abacb | abc | abc |  |
|  | cdadabcc | adbc | adbc |  |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class RemoveDuplicateLetters {

    public static String remove(String s) {
        //Type code here...
        int[] freq = new int[26];
        boolean[] used = new boolean[26];
    
        // Count frequency
        for (char c : s.toCharArray()) {
            freq[c - 'a']++;
        }
    
        Stack<Character> stack = new Stack<>();
    
        for (char c : s.toCharArray()) {
            int idx = c - 'a';
            freq[idx]--;
    
            if (used[idx]) continue;
    
            while (!stack.isEmpty()
                    && stack.peek() > c
                    && freq[stack.peek() - 'a'] > 0) {
                used[stack.pop() - 'a'] = false;
            }
    
            stack.push(c);
            used[idx] = true;
        }
    
        StringBuilder result = new StringBuilder();
        for (char c : stack) {
            result.append(c);
        }
    
        return result.toString();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String input = sc.nextLine();

        String result = remove(input);
        System.out.println(result);

        sc.close();
    }
}
```

---

## 
- **Section**: M09T03 - Home Work Coding SEB
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=22070)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=283856&cmid=22070&showall=1)

### Question 1

**Question Text:**
> Problem Statement
> You are required to implement a queue data structure using an array with support for the following operations:
> 
> 
> Enqueue (1 x) – Add the integer x to the rear of the queue.
> 
> 
> If the queue is full, print:
> 
> 
> Queue is full! Cannot enqueue x
> 
> 
> 
> 
> 
> Dequeue (2) – Remove the element from the front of the queue.
> 
> 
> If the queue is empty, print:
> 
> 
> Queue is empty! Cannot dequeue.
> 
> 
> 
> 
> 
> Peek (3) – Print the element at the front of the queue without removing it.
> 
> 
> If the queue is empty, print:
> 
> 
> Queue is empty!
> 
> 
> 
> 
> 
> Display (4) – Print all elements of the queue from front to rear, separated by spaces.
> 
> 
> If the queue is empty, print:
> 
> 
> Queue is empty!
> 
> 
> 
> 
> Constraints
> 
> 
> 1 ≤ capacity ≤ 1000
> 
> 
> 1 ≤ number of operations ≤ 10^5
> 
> 
> -10^9 ≤ x ≤ 10^9
> 
> 
> Operations are processed in the order given until EOF.
> 
> 
> The queue must be implemented using arrays only (no LinkedList or Java built-in Queue class).
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Expected | Got |
| --- | --- | --- |
|  | 5<br>1 10<br>1 20<br>4<br>2<br>3 | 10 enqueued<br>20 enqueued<br>10 20<br>10 dequeued<br>Front element: 20 | 10 enqueued<br>20 enqueued<br>10 20<br>10 dequeued<br>Front element: 20 |  |
|  | 3<br>1 5<br>1 15<br>1 25<br>1 35<br>4 | 5 enqueued<br>15 enqueued<br>25 enqueued<br>Queue is full! Cannot enqueue 35<br>5 15 25 | 5 enqueued<br>15 enqueued<br>25 enqueued<br>Queue is full! Cannot enqueue 35<br>5 15 25 |  |
|  | 2<br>2<br>1 7<br>2<br>2 | Queue is empty! Cannot dequeue.<br>7 enqueued<br>7 dequeued<br>Queue is empty! Cannot dequeue. | Queue is empty! Cannot dequeue.<br>7 enqueued<br>7 dequeued<br>Queue is empty! Cannot dequeue. |  |
|  | 3<br>1 10<br>1 20<br>1 30<br>2<br>1 40<br>4 | 10 enqueued<br>20 enqueued<br>30 enqueued<br>10 dequeued<br>40 enqueued<br>20 30 40 | 10 enqueued<br>20 enqueued<br>30 enqueued<br>10 dequeued<br>40 enqueued<br>20 30 40 |  |
|  | 4<br>3<br>1 100<br>1 200<br>3<br>2<br>3 | Queue is empty!<br>100 enqueued<br>200 enqueued<br>Front element: 100<br>100 dequeued<br>Front element: 200 | Queue is empty!<br>100 enqueued<br>200 enqueued<br>Front element: 100<br>100 dequeued<br>Front element: 200 |  |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class ArrayQueue {
    private int[] queue;
    private int front, rear, size, capacity;

    public ArrayQueue(int capacity) {
        //Type code here...
        this.capacity = capacity;
        queue = new int[capacity];
        front = 0;
        rear = -1;
        size = 0;
    }

    public void enqueue(int data) {
        if (isFull()) {
            System.out.println("Queue is full! Cannot enqueue " + data);
            return;
        }
        //Type code here..
        rear = (rear + 1) % capacity;
        queue[rear] = data;
        size++;
       
        System.out.println(data + " enqueued");
    }

    public void dequeue() {
        if (isEmpty()) {
            System.out.println("Queue is empty! Cannot dequeue.");
            return;
        }
        //Type code here...
        int removed = queue[front];
        front = (front + 1) % capacity;
        size--;
        System.out.println(removed + " dequeued");
    }

    public void peek() {
        if (isEmpty()) {
            System.out.println("Queue is empty!");
            return;
        }
        //Type code here...
        System.out.println("Front element: "+queue[front]);
    }

    public void display() {
        if (isEmpty()) {
            System.out.println("Queue is empty!");
            return;
        }
        //Type code here...
        int index = front;
        for (int i = 0; i < size; i++) {
            System.out.print(queue[index] + " ");
            index = (index + 1) % capacity;
        }
        System.out.println();
    }

    public boolean isFull() {
        return size == capacity;
    }

    public boolean isEmpty() {
        return size == 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        // First input: capacity
        int cap = sc.nextInt();
        ArrayQueue q = new ArrayQueue(cap);

        // Process commands until EOF
        while (sc.hasNext()) {
            int command = sc.nextInt();
            switch (command) {
                case 1:
                    int val = sc.nextInt();
                    q.enqueue(val);
                    break;
                case 2:
                    q.dequeue();
                    break;
                case 3:
                    q.peek();
                    break;
                case 4:
                    q.display();
                    break;
                default:
                    System.out.println("Invalid command: " + command);
            }
        }

        sc.close();
    }
}
```

### Question 2

**Question Text:**
> Problem Statement
> Implement a Queue data structure using a Linked List (without using Java's built-in Queue or LinkedList classes).Your program should support the following operations:
> 
> 
> Enqueue (1 x) – Insert the integer x at the rear of the queue.
> 
> 
> Output:
> 
> 
> x enqueued
> 
> 
> 
> 
> 
> Dequeue (2) – Remove the element from the front of the queue.
> 
> 
> If the queue is empty, print:
> 
> 
> Queue is empty! Cannot dequeue.
> 
> 
> 
> Otherwise, print:
> 
> 
> value dequeued
> 
> 
> 
> 
> 
> Peek (3) – Print the front element of the queue without removing it.
> 
> 
> If the queue is empty, print:
> 
> 
> Queue is empty!
> 
> 
> 
> Otherwise, print:
> 
> 
> Front element: value
> 
> 
> 
> 
> 
> Display (4) – Print all elements in the queue from front to rear.
> 
> 
> If the queue is empty, print:
> 
> 
> Queue is empty!
> 
> 
> 
> 
> Constraints
> 
> 
> 1 ≤ number of operations ≤ 10^5
> 
> 
> -10^9 ≤ x ≤ 10^9
> 
> 
> No limit on queue size (it grows as needed).
> 
> 
> Must use linked list implementation (create your own Node class).
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Expected | Got |
| --- | --- | --- |
|  | 1 10<br>1 20<br>4<br>2<br>3 | 10 enqueued<br>20 enqueued<br>10 20<br>10 dequeued<br>Front element: 20 | 10 enqueued<br>20 enqueued<br>10 20<br>10 dequeued<br>Front element: 20 |  |
|  | 2<br>1 50<br>3<br>4 | Queue is empty! Cannot dequeue.<br>50 enqueued<br>Front element: 50<br>50 | Queue is empty! Cannot dequeue.<br>50 enqueued<br>Front element: 50<br>50 |  |
|  | 2<br>2<br>1 5<br>2<br>2 | Queue is empty! Cannot dequeue.<br>Queue is empty! Cannot dequeue.<br>5 enqueued<br>5 dequeued<br>Queue is empty! Cannot dequeue. | Queue is empty! Cannot dequeue.<br>Queue is empty! Cannot dequeue.<br>5 enqueued<br>5 dequeued<br>Queue is empty! Cannot dequeue. |  |
|  | 1 100<br>1 200<br>1 300<br>4<br>3 | 100 enqueued<br>200 enqueued<br>300 enqueued<br>100 200 300<br>Front element: 100 | 100 enqueued<br>200 enqueued<br>300 enqueued<br>100 200 300<br>Front element: 100 |  |
|  | 1 15<br>2<br>1 25<br>1 35<br>4<br>2<br>3<br>4 | 15 enqueued<br>15 dequeued<br>25 enqueued<br>35 enqueued<br>25 35<br>25 dequeued<br>Front element: 35<br>35 | 15 enqueued<br>15 dequeued<br>25 enqueued<br>35 enqueued<br>25 35<br>25 dequeued<br>Front element: 35<br>35 |  |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

class Node {
    int data;
    Node next;

    Node(int data) {
        this.data = data;
        this.next = null;
    }
}

class prog {
    private Node front, rear;

    public prog() {
        front = rear = null;
    }

    // Enqueue
    public void enqueue(int data) {
        Node newNode = new Node(data);

        if (isEmpty()) {
            front = rear = newNode;
        } else {
            rear.next = newNode;
            rear = newNode;
        }

        System.out.println(data + " enqueued");
    }

    // Dequeue
    public void dequeue() {
        if (isEmpty()) {
            System.out.println("Queue is empty! Cannot dequeue.");
            return;
        }

        int removed = front.data;
        front = front.next;

        if (front == null) {
            rear = null;
        }

        System.out.println(removed + " dequeued");
    }

    // Peek
    public void peek() {
        if (isEmpty()) {
            System.out.println("Queue is empty!");
            return;
        }

        System.out.println("Front element: " + front.data);
    }

    // Display
    public void display() {
        if (isEmpty()) {
            System.out.println("Queue is empty!");
            return;
        }

        Node temp = front;
        while (temp != null) {
            System.out.print(temp.data + " ");
            temp = temp.next;
        }
        System.out.println();
    }

    public boolean isEmpty() {
        return front == null;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        prog q = new prog();

        while (sc.hasNext()) {
            int command = sc.nextInt();
            switch (command) {
                case 1:
                    int val = sc.nextInt();
                    q.enqueue(val);
                    break;
                case 2:
                    q.dequeue();
                    break;
                case 3:
                    q.peek();
                    break;
                case 4:
                    q.display();
                    break;
            }
        }
        sc.close();
    }
}
```

---

## 
- **Section**: M09T04 - Home Work Coding SEB
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=22071)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=283585&cmid=22071&showall=1)

### Question 1

**Question Text:**
> 📜 Problem Statement — Design Front Middle Back Queue
> Implement the FrontMiddleBackQueue class:
> 
> 
> FrontMiddleBackQueue(): Initializes the queue.
> 
> 
> void pushFront(int val): Adds val to the front of the queue.
> 
> 
> void pushMiddle(int val): Adds val to the middle of the queue.
> 
> 
> void pushBack(int val): Adds val to the back of the queue.
> 
> 
> int popFront(): Removes and returns the front element of the queue. Returns -1 if the queue is empty.
> 
> 
> int popMiddle(): Removes and returns the middle element of the queue.
> 
> 
> If there are two middle elements, return the first middle element.
> Constraints
> 
> 
> 1 <= val <= 10^9
> 
> 
> At most 1000 calls will be made to pushFront, pushMiddle, pushBack, popFront, popMiddle, and popBack.
> 
> 
> The queue can be empty at any time; popping from an empty queue should return -1.
> 
> 
> Time complexity should be O(1) or O(log n) for each operation.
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
> 8
> pushFront 1
> pushBack 2
> pushMiddle 3
> pushMiddle 4
> popFront
> popMiddle
> popMiddle
> popBack
> 
> 1
> 3
> 4
> 2
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 8<br>pushFront 1<br>pushBack 2<br>pushMiddle 3<br>pushMiddle 4<br>popFront<br>popMiddle<br>popMiddle<br>popBack | 1<br>3<br>4<br>2 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class FrontMiddleBackQueue {
    private LinkedList<Integer> deque;

    public FrontMiddleBackQueue() {
        //Type your code... 
        deque = new LinkedList<>();
    }

    public void pushFront(int val) {
        //Type your code... 
        deque.addFirst(val);
    }

    public void pushMiddle(int val) {
        //Type your code... 
        int mid = deque.size() / 2;
        deque.add(mid, val);
    }

    public void pushBack(int val) {
       //Type your code... 
       deque.addLast(val);
    }

    public int popFront() {
        //Type your code... 
        if (deque.isEmpty()) return -1;
        return deque.removeFirst();
    }

    public int popMiddle() {
        //Type your code... 
        if (deque.isEmpty()) return -1;
        int mid = (deque.size() - 1) / 2;
        return deque.remove(mid);
    }

    public int popBack() {
        //Type your code... 
        if (deque.isEmpty()) return -1;
        return deque.removeLast();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        FrontMiddleBackQueue q = new FrontMiddleBackQueue();

        //System.out.println("Enter number of operations:");
        int n = sc.nextInt();
        sc.nextLine(); // consume newline

        //System.out.println("Available operations:");
       // System.out.println("pushFront x, pushMiddle x, pushBack x, popFront, popMiddle, popBack");

        for (int i = 0; i < n; i++) {
            String[] parts = sc.nextLine().split(" ");
            String op = parts[0];

            switch (op) {
                case "pushFront":
                    q.pushFront(Integer.parseInt(parts[1]));
                    break;
                case "pushMiddle":
                    q.pushMiddle(Integer.parseInt(parts[1]));
                    break;
                case "pushBack":
                    q.pushBack(Integer.parseInt(parts[1]));
                    break;
                case "popFront":
                    System.out.println(q.popFront());
                    break;
                case "popMiddle":
                    System.out.println(q.popMiddle());
                    break;
                case "popBack":
                    System.out.println(q.popBack());
                    break;
                default:
                    System.out.println("Invalid operation");
            }
        }
        sc.close();
    }
}
```

### Question 2

**Question Text:**
> Generate Bitonic Sequence of length N from integers in a given range
> 
> 
>  
> 
> 
> 
> 
> Given integers N, L and R, the task is to generate a Bitonic Sequence of length N from the integers in the range [L, R] such that the first element is the maximum. If it is not possible to create such a sequence, then print "-1".
> 
> A Bitonic Sequence is a sequence that must be strictly increasing at first and then strictly decreasing.
> 
> Examples:
> 
> Input: N = 5, L = 3, R = 10Output: 9, 10, 9, 8, 7Explanation: The sequence {9, 10, 9, 8, 7} is first strictly increasing and then strictly decreasing.
> Input: N = 5, L = 2, R = 5Output: 4, 5, 4, 3, 2Explanation:[ The sequence {4, 5, 4, 3, 2} is first strictly increasing and then strictly decreasing.
> Approach: The idea is to use a Deque so that elements can be added from the end and the beginning. Follow the steps below to solve the problem:
> 
> Initialize a deque to store the element of the resultant bitonic sequence.
> Initialize a variable i as 0 and start adding elements in the resultant list starting from (R - i) until i less than the minimum of (R - L + 1) and (N - 1).
> After the above steps if the size of the resultant list is less than N then add elements from (R - 1) to L from the starting of the list until the size of the resultant list does not become N.
> After the above steps, if N is greater than (R - L)*2 + 1, then it is not possible to construct such a sequence then print "-1" else print the sequence stored in deque.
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
> 7
> 3
> 9
> 3 4 5 6 9 8 7
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 7<br>3<br>9 | 3 4 5 6 9 8 7 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class BitonicSequence {

    // Function to construct bitonic sequence of length n from integers in the range [L, R]
    public static void bitonicSequence(int n, int L, int R) {
        //Type code here...
        int k = (n + 1) / 2;
        if (k > (R - L)) {
            System.out.println("-1");
            return;
        }
        List<Integer> result = new ArrayList<>();
        for (int i = 0; i < k; i++) {
            result.add(L + i);
        }
        result.add(R);
        int need = n - k - 1;
        int val = R - 1;
        while (need-- > 0) {
            result.add(val--);
        }
        for (int x : result) {
            System.out.print(x + " ");
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        // Taking user input
        //System.out.print("Enter length of sequence (n): ");
        int n = sc.nextInt();

        //System.out.print("Enter lower bound (L): ");
        int L = sc.nextInt();

        //System.out.print("Enter upper bound (R): ");
        int R = sc.nextInt();

        bitonicSequence(n, L, R);

        sc.close();
    }
}
```

---

## 
- **Section**: M09T05 - Home Work Coding SEB
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=22072)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=284795&cmid=22072&showall=1)

### Question 1

**Question Text:**
> Trapping Rain Water II
>  
> 
>  
> 
> 
> 
> 
> Given an m x n integer matrix heightMap representing the height of each unit cell in a 2D elevation map, return the volume of water it can trap after raining.
>  
> Example 1:
> 
> Input: heightMap = [[1,4,3,1,3,2],[3,2,1,3,2,4],[2,3,3,2,3,1]]
> Output: 4
> Explanation: After the rain, water is trapped between the blocks.
> We have two small ponds 1 and 3 units trapped.
> The total volume of water trapped is 4.
> 
> Example 2:
> 
> Input: heightMap = [[3,3,3,3,3],[3,2,2,2,3],[3,2,1,2,3],[3,2,2,2,3],[3,3,3,3,3]]
> Output: 10
> 
>  
> Constraints:
> 
> m == heightMap.length
> n == heightMap[i].length
> 1 <= m, n <= 200
> 0 <= heightMap[i][j] <= 2 * 104
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Expected | Got |
| --- | --- | --- |
|  | 3<br>6<br>1 4 3 1 3 2<br>3 2 1 3 2 4<br>2 3 3 2 3 1 | Trapped Rain Water: 4 | Trapped Rain Water: 4 |  |
|  | 4<br>5<br>5 5 5 5 5<br>5 1 2 1 5<br>5 2 1 2 5<br>5 5 5 5 5 | Trapped Rain Water: 21 | Trapped Rain Water: 21 |  |
|  | 3<br>3<br>3 3 3<br>3 0 3<br>3 3 3 | Trapped Rain Water: 3 | Trapped Rain Water: 3 |  |
|  | 4<br>4<br>1 3 2 4<br>3 1 0 3<br>2 1 1 4<br>3 3 4 2 | Trapped Rain Water: 5 | Trapped Rain Water: 5 |  |
|  | 5<br>5<br>5 5 5 5 5<br>5 0 0 0 5<br>5 0 5 0 5<br>5 0 0 0 5<br>5 5 5 5 5 | Trapped Rain Water: 40 | Trapped Rain Water: 40 |  |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class TrappingRainWater {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        // Input the number of rows and columns
        //System.out.print("Enter number of rows: ");
        int rows = sc.nextInt();
        //System.out.print("Enter number of columns: ");
        int cols = sc.nextInt();

        // Input the height map
        int[][] heightMap = new int[rows][cols];
        //System.out.println("Enter the height map (row-wise):");
        for (int i = 0; i < rows; i++) {
            for (int j = 0; j < cols; j++) {
                heightMap[i][j] = sc.nextInt();
            }
        }

        // Compute and print the result
        int result = trapRainWater(heightMap);
        System.out.println("Trapped Rain Water: " + result);
    }

    public static int trapRainWater(int[][] heightMap) {
        int[] dRow = {0, 0, -1, 1};
        int[] dCol = {-1, 1, 0, 0};

        int numRows = heightMap.length;
        int numCols = heightMap[0].length;

        //Type code here...
        if (numRows <= 2 || numCols <= 2) return 0;
        boolean[][] visited = new boolean[numRows][numCols];
        PriorityQueue<Cell> pq = new PriorityQueue<>();
        for (int i = 0; i < numRows; i++) {
            pq.offer(new Cell(heightMap[i][0], i, 0));
            pq.offer(new Cell(heightMap[i][numCols - 1], i, numCols - 1));
            visited[i][0] = true;
            visited[i][numCols - 1] = true;
        }
        for (int j = 1; j < numCols - 1; j++) {
            pq.offer(new Cell(heightMap[0][j], 0, j));
            pq.offer(new Cell(heightMap[numRows - 1][j], numRows - 1, j));
            visited[0][j] = true;
            visited[numRows - 1][j] = true;
        }
        int trappedWater = 0;
        while (!pq.isEmpty()) {
            Cell curr = pq.poll();
            for (int k = 0; k < 4; k++) {
                int newRow = curr.row + dRow[k];
                int newCol = curr.col + dCol[k];
    
                if (isValid(newRow, newCol, numRows, numCols) && !visited[newRow][newCol]) {
                    visited[newRow][newCol] = true;
                    int neighborHeight = heightMap[newRow][newCol];
                    if (neighborHeight < curr.height) {
                        trappedWater += curr.height - neighborHeight;
                    }
                    pq.offer(new Cell(
                            Math.max(curr.height, neighborHeight),
                            newRow,
                            newCol
                    ));
                }
            }
        }
        return trappedWater;
    }

    private static boolean isValid(int row, int col, int maxRow, int maxCol) {
        return row >= 0 && row < maxRow && col >= 0 && col < maxCol;
    }

    private static class Cell implements Comparable<Cell> {
        int height, row, col;
        public Cell(int height, int row, int col) {
            this.height = height;
            this.row = row;
            this.col = col;
        }

        public int compareTo(Cell other) {
            return Integer.compare(this.height, other.height);
        }
    }
}
```

### Question 2

**Question Text:**
> Single-Threaded CPU
>  
> 
>  
> 
> 
> 
> 
> You are given n​​​​​​ tasks labeled from 0 to n - 1 represented by a 2D integer array tasks, where tasks[i] = [enqueueTimei, processingTimei] means that the i​​​​​​th​​​​ task will be available to process at enqueueTimei and will take processingTimei to finish processing.
> You have a single-threaded CPU that can process at most one task at a time and will act in the following way:
> 
> If the CPU is idle and there are no available tasks to process, the CPU remains idle.
> If the CPU is idle and there are available tasks, the CPU will choose the one with the shortest processing time. If multiple tasks have the same shortest processing time, it will choose the task with the smallest index.
> Once a task is started, the CPU will process the entire task without stopping.
> The CPU can finish a task then start a new one instantly.
> 
> Return the order in which the CPU will process the tasks.
>  
> Example 1:
> Input: tasks = [[1,2],[2,4],[3,2],[4,1]]
> Output: [0,2,3,1]
> Explanation: The events go as follows: 
> - At time = 1, task 0 is available to process. Available tasks = {0}.
> - Also at time = 1, the idle CPU starts processing task 0. Available tasks = {}.
> - At time = 2, task 1 is available to process. Available tasks = {1}.
> - At time = 3, task 2 is available to process. Available tasks = {1, 2}.
> - Also at time = 3, the CPU finishes task 0 and starts processing task 2 as it is the shortest. Available tasks = {1}.
> - At time = 4, task 3 is available to process. Available tasks = {1, 3}.
> - At time = 5, the CPU finishes task 2 and starts processing task 3 as it is the shortest. Available tasks = {1}.
> - At time = 6, the CPU finishes task 3 and starts processing task 1. Available tasks = {}.
> - At time = 10, the CPU finishes task 1 and becomes idle.
> 
> Example 2:
> Input: tasks = [[7,10],[7,12],[7,5],[7,4],[7,2]]
> Output: [4,3,2,0,1]
> Explanation: The events go as follows:
> - At time = 7, all the tasks become available. Available tasks = {0,1,2,3,4}.
> - Also at time = 7, the idle CPU starts processing task 4. Available tasks = {0,1,2,3}.
> - At time = 9, the CPU finishes task 4 and starts processing task 3. Available tasks = {0,1,2}.
> - At time = 13, the CPU finishes task 3 and starts processing task 2. Available tasks = {0,1}.
> - At time = 18, the CPU finishes task 2 and starts processing task 0. Available tasks = {1}.
> - At time = 28, the CPU finishes task 0 and starts processing task 1. Available tasks = {}.
> - At time = 40, the CPU finishes task 1 and becomes idle.
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Expected | Got |
| --- | --- | --- |
|  | 4<br>1 2<br>2 4<br>3 2<br>4 1 | Processing Order:<br>0 2 3 1 | Processing Order:<br>0 2 3 1 |  |
|  | 3<br>0 3<br>1 9<br>2 6 | Processing Order:<br>0 2 1 | Processing Order:<br>0 2 1 |  |
|  | 5<br>7 10<br>8 3<br>9 6<br>10 1<br>12 4 | Processing Order:<br>0 3 1 4 2 | Processing Order:<br>0 3 1 4 2 |  |
|  | 6<br>5 1<br>9 3<br>2 4<br>7 2<br>6 8<br>1 5 | Processing Order:<br>5 0 3 1 2 4 | Processing Order:<br>5 0 3 1 2 4 |  |
|  | 5<br>10 2<br>2 1<br>3 7<br>4 4<br>1 3 | Processing Order:<br>4 1 3 2 0 | Processing Order:<br>4 1 3 2 0 |  |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class Solution {
    public int[] getOrder(int[][] tasks) {
        PriorityQueue<int[]> nextTask = new PriorityQueue<>(
            (a, b) -> (a[1] != b[1] ? (a[1] - b[1]) : (a[2] - b[2]))
        );

        int[][] sortedTasks = new int[tasks.length][3];
        
        //Type code here
        for (int i = 0; i < tasks.length; i++) {
            sortedTasks[i][0] = tasks[i][0]; // enqueue time
            sortedTasks[i][1] = tasks[i][1]; // processing time
            sortedTasks[i][2] = i;           // original index
        }

        Arrays.sort(sortedTasks, (a, b) -> a[0] - b[0]);

        int time = 0, idx = 0;
        int[] result = new int[tasks.length];

        for (int i = 0; i < tasks.length; i++) {

            if (nextTask.isEmpty() && time < sortedTasks[idx][0]) {
                time = sortedTasks[idx][0];
            }

            while (idx < tasks.length && sortedTasks[idx][0] <= time) {
                nextTask.offer(sortedTasks[idx]);
                idx++;
            }

            int[] task = nextTask.poll();
            time += task[1];
            result[i] = task[2];
        }

        return result;

    }

    // ---------------- Main Method with User Input ----------------
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        Solution sol = new Solution();

        //System.out.print("Enter number of tasks: ");
        int n = scanner.nextInt();

        int[][] tasks = new int[n][2];
        //System.out.println("Enter enqueue time and processing time for each task:");
        for (int i = 0; i < n; i++) {
            tasks[i][0] = scanner.nextInt(); // enqueue time
            tasks[i][1] = scanner.nextInt(); // processing time
        }

        int[] order = sol.getOrder(tasks);

        System.out.println("Processing Order:");
        for (int i : order) {
            System.out.print(i + " ");
        }
        System.out.println();
    }
}
```

---

