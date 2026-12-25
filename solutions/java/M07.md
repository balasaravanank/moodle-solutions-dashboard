# Java M-07 - Coding Solutions

Generated on: 6/9/2026, 4:56:55 PM
Total Quizzes Scraped: 5

## Table of Contents
- [](#)
- [](#)
- [](#)
- [](#)
- [](#)

---

## 
- **Section**: M07T01 - Home Work Coding SEB
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=22200)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=266718&cmid=22200&showall=1)

### Question 1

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

        // Step 1: Find length and last node
        Node current = head;
        int length = 1;

        while (current.next != null) {
            current = current.next;
            length++;
        }

        // Step 2: Optimize k
        k = k % length;
        if (k == 0) {
            return head;
        }

        // Step 3: Make circular linked list
        current.next = head;

        // Step 4: Find new tail (length - k)
        int stepsToNewHead = length - k;
        Node newTail = head;

        for (int i = 1; i < stepsToNewHead; i++) {
            newTail = newTail.next;
        }

        // Step 5: Set new head and break circle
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

### Question 2

**Question Text:**
> Write a Java program to:
> 
> 
> Detect if a singly linked list contains a loop using Floyd’s Cycle Detection Algorithm (also called the tortoise and hare algorithm).
> 
> 
> Print whether a loop is found or not.
> 
> 
> Example:
> Input:
> Enter number of elements: 5  Enter 5 elements:  1 2 3 4 5  Enter position to create loop (0 = no loop, 1-based index): 2
> Output:
> Loop detected in the LinkedList.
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
> 1 2 3 4 5
> 2
> Loop detected in the LinkedList.
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | 5<br>1 2 3 4 5<br>2 | Loop detected in the LinkedList. |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class DetectLoopFloyd {

    public static boolean hasLoop(Node head) {
        if (head == null) {
            return false;
        }

        Node slow = head;
        Node fast = head;

        while (fast != null && fast.next != null) {
            slow = slow.next;          // moves one step
            fast = fast.next.next;    // moves two steps

            if (slow == fast) {
                return true; // Loop detected
            }
        }
        return false; // No loop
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

        // Position to create loop (1-based index)
        int pos = scanner.nextInt();

        if (pos > 0) {
            Node loopNode = head;
            for (int i = 1; i < pos && loopNode != null; i++) {
                loopNode = loopNode.next;
            }
            if (loopNode != null) {
                tail.next = loopNode;
            }
        }

        if (hasLoop(head)) {
            System.out.println("Loop detected in the LinkedList.");
        } else {
            System.out.println("No loop detected in the LinkedList.");
        }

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

### Question 3

**Question Text:**
> Write a Java program to:
> 
> 
> Read two numbers where each number is represented by a linked list.
> 
> 
> Each node contains a single digit, and digits are stored in reverse order (i.e., 123 is stored as 3→2→1).
> 
> 
> Add the two numbers and return the result as a linked list in the same reverse order.
> 
> 
> Example:
> Input:
> Enter number of digits in first number: 3  Enter 3 digits (least significant digit first):  2 4 3  Enter number of digits in second number: 3  Enter 3 digits (least significant digit first):  5 6 4
> Output:
> Result LinkedList: 7 0 8 For example:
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
> 2 4 3
> 3
> 5 6 4
> Result LinkedList: 7 0 8 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | 3<br>2 4 3<br>3<br>5 6 4 | Result LinkedList: 7 0 8 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class AddTwoNumbersLinkedList {

    public static Node addLists(Node l1, Node l2) {
        Node dummy = new Node(0);
        Node current = dummy;
        int carry = 0;

        while (l1 != null || l2 != null || carry != 0) {
            int sum = carry;

            if (l1 != null) {
                sum += l1.data;
                l1 = l1.next;
            }

            if (l2 != null) {
                sum += l2.data;
                l2 = l2.next;
            }

            carry = sum / 10;
            current.next = new Node(sum % 10);
            current = current.next;
        }

        return dummy.next;
    }

    public static Node buildList(Scanner scanner, int n) {
        Node head = null, tail = null;

        for (int i = 0; i < n; i++) {
            int val = scanner.nextInt();
            Node newNode = new Node(val);
            if (head == null) {
                head = tail = newNode;
            } else {
                tail.next = newNode;
                tail = newNode;
            }
        }
        return head;
    }

    public static void display(Node head) {
        Node current = head;
        System.out.print("Result LinkedList: ");
        while (current != null) {
            System.out.print(current.data + " ");
            current = current.next;
        }
        System.out.println();
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        int n1 = scanner.nextInt();
        Node l1 = buildList(scanner, n1);

        int n2 = scanner.nextInt();
        Node l2 = buildList(scanner, n2);

        Node result = addLists(l1, l2);
        display(result);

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

### Question 4

**Question Text:**
> Write a Java program to:
> 
> 
> Read two arrays (representing two lists using arrays).
> 
> 
> Find and display all common elements between the two arrays.
> 
> 
> Ensure each common element is printed once (no duplicates in output).
> 
> Input should be only positive number
> 
> Example:
> Input:
> Enter size of first array: 5Enter 5 elements for first array:1 2 2 3 4Enter size of second array: 4Enter 4 elements for second array:3 4 4 5
> Output:
> Common elements are:3 4 
> Example 2:
> Input:
> Enter size of first array: 4Enter 5 elements for first array:1 2 3 4Enter size of second array: 3Enter 4 elements for second array:11 12 13
> Output:
> Common elements:No common elements found.For example:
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
> 1 2 2 3 4
> 4
> 3 4 4 5
> Common elements:
> 3 4
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | 5<br>1 2 2 3 4<br>4<br>3 4 4 5 | Common elements:<br>3 4 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;
import java.util.HashSet;

public class CommonElementsArray {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        // Read first array
        int n1 = scanner.nextInt();
        int[] arr1 = new int[n1];
        for (int i = 0; i < n1; i++) {
            arr1[i] = scanner.nextInt();
        }

        // Read second array
        int n2 = scanner.nextInt();
        int[] arr2 = new int[n2];
        for (int i = 0; i < n2; i++) {
            arr2[i] = scanner.nextInt();
        }

        // Store elements of first array in a set
        HashSet<Integer> set1 = new HashSet<>();
        for (int i = 0; i < n1; i++) {
            set1.add(arr1[i]);
        }

        // Find common elements (no duplicates)
        HashSet<Integer> common = new HashSet<>();
        for (int i = 0; i < n2; i++) {
            if (set1.contains(arr2[i])) {
                common.add(arr2[i]);
            }
        }

        // Display result
        System.out.println("Common elements:");
        if (common.isEmpty()) {
            System.out.println("No common elements found.");
        } else {
            for (int val : common) {
                System.out.print(val + " ");
            }
        }

        scanner.close();
    }
}
```

### Question 5

**Question Text:**
> Write a Java program to:
> 
> 
> Read n integers into an array (representing a list using array).
> 
> 
> Move all 0s to the end of the array while maintaining the order of non-zero elements.
> 
> 
> Display the final array.
> 
> 
> Example:
> Input:
> Enter size of the array: 6Enter 6 elements:0 1 0 3 12 0
> Output:
> Array after moving zeroes to end:1 3 12 0 0 0 For example:
> 
> 
> Test
> Input
> Result
> 
> 
> 
> 1
> 6
> 0 1 0 3 12 0
> Array after moving zeroes to end:
> 1 3 12 0 0 0 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | 6<br>0 1 0 3 12 0 | Array after moving zeroes to end:<br>1 3 12 0 0 0 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class MoveZeroesToEnd {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        // Read array size
        int n = scanner.nextInt();

        int[] arr = new int[n];

        // Read array elements
        for (int i = 0; i < n; i++) {
            arr[i] = scanner.nextInt();
        }

        // Move zeroes to end
        int index = 0;  // position for non-zero elements

        for (int i = 0; i < n; i++) {
            if (arr[i] != 0) {
                arr[index] = arr[i];
                index++;
            }
        }

        // Fill remaining positions with 0
        while (index < n) {
            arr[index] = 0;
            index++;
        }

        // Display result
        System.out.println("Array after moving zeroes to end:");
        for (int i = 0; i < n; i++) {
            System.out.print(arr[i] + " ");
        }

        scanner.close();
    }
}
```

---

## 
- **Section**: M07T02 - Home Work Coding SEB
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=22184)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=269854&cmid=22184&showall=1)

### Question 1

**Question Text:**
> Write a Java program to calculate the length of a singly linked list.
> Input Format
> 
> 
> First line: integer n — number of nodes in the linked list
> 
> 
> Next n integers: values of the linked list nodes
> 
> 
> Output Format
> 
> 
> Print the length of the linked list.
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

public class LinkedListLength {

    // Method to get the length of the linked list
    public static int getLength(ListNode head) {
        int count = 0;
        ListNode temp = head;
        while (temp != null) {
            count++;
            temp = temp.next;
        }
        return count;
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        // Read number of nodes
        if (!scanner.hasNextInt()) {
            System.out.println(0);
            return;
        }

        int n = scanner.nextInt();
        if (n <= 0) {
            System.out.println(0);
            return;
        }

        // Read the first node
        ListNode head = new ListNode(scanner.nextInt());
        ListNode current = head;

        // Read remaining nodes
        for (int i = 1; i < n; i++) {
            if (scanner.hasNextInt()) {
                current.next = new ListNode(scanner.nextInt());
                current = current.next;
            }
        }

        // Calculate and print the length
        int length = getLength(head);
        System.out.println(length);

        scanner.close();
    }
}

// Definition of ListNode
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
> Write a Java program to insert a node with a given value at a specified position (0-based index) in a singly linked list.
> Input Format
> 
> 
> First line: integer n — number of nodes in the linked list
> 
> 
> Next n integers: values of the linked list nodes
> 
> 
> Next line: integer value — the value to insert
> 
> 
> Next line: integer pos — the position (0-based index) at which to insert the node
> 
> 
> Output Format
> 
> 
> The linked list after inserting the node, printed as space-separated values.
> 
> 
> If the position is invalid (pos < 0 or pos > length of list), print "Invalid position".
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
> 99
> 2
> 1 2 99 3 4 5
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | 5<br>1 2 3 4 5<br>99<br>2 | 1 2 99 3 4 5 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class InsertAtPosition {

    // Method to insert a node at a given position
    public static ListNode insertAt(ListNode head, int value, int pos) {
        if (pos < 0) {
            System.out.println("Invalid position");
            return head;
        }

        ListNode newNode = new ListNode(value);

        // Insert at the beginning
        if (pos == 0) {
            newNode.next = head;
            return newNode;
        }

        ListNode current = head;
        int index = 0;

        // Traverse to the node before the insertion point
        while (current != null && index < pos - 1) {
            current = current.next;
            index++;
        }

        // If position is valid, insert the new node
        if (current != null) {
            newNode.next = current.next;
            current.next = newNode;
        } else {
            System.out.println("Invalid position");
        }

        return head;
    }

    // Method to print the linked list
    public static void printList(ListNode head) {
        ListNode current = head;
        while (current != null) {
            System.out.print(current.data);
            if (current.next != null) System.out.print(" ");
            current = current.next;
        }
        System.out.println();
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        // Read number of nodes
        if (!scanner.hasNextInt()) {
            System.out.println("Invalid position");
            return;
        }
        int n = scanner.nextInt();

        ListNode head = null;

        // Build the linked list
        if (n > 0) {
            if (!scanner.hasNextInt()) {
                System.out.println("Invalid position");
                return;
            }
            head = new ListNode(scanner.nextInt());
            ListNode current = head;
            for (int i = 1; i < n; i++) {
                if (!scanner.hasNextInt()) {
                    System.out.println("Invalid position");
                    return;
                }
                current.next = new ListNode(scanner.nextInt());
                current = current.next;
            }
        }

        // Read value to insert
        if (!scanner.hasNextInt()) {
            System.out.println("Invalid position");
            return;
        }
        int value = scanner.nextInt();

        // Read position to insert
        if (!scanner.hasNextInt()) {
            System.out.println("Invalid position");
            return;
        }
        int pos = scanner.nextInt();

        // Insert at position
        head = insertAt(head, value, pos);

        // Print the updated list only if position was valid
        if (pos >= 0) {
            ListNode temp = head;
            int count = 0;
            while (temp != null) {
                count++;
                temp = temp.next;
            }
            if (pos <= count) {
                printList(head);
            }
        }

        scanner.close();
    }
}

// Node definition
class ListNode {
    int data;
    ListNode next;

    ListNode(int data) {
        this.data = data;
        this.next = null;
    }
}
```

### Question 3

**Question Text:**
> Write a Java program to merge two sorted singly linked lists into a single sorted linked list.
> Input Format
> 
> 
> First line: integer n1 — number of nodes in the first linked list
> 
> 
> Next n1 integers: values of the first linked list (sorted in ascending order)
> 
> 
> Next line: integer n2 — number of nodes in the second linked list
> 
> 
> Next n2 integers: values of the second linked list (sorted in ascending order)
> 
> 
> Output Format
> 
> 
> The merged sorted linked list printed as space-separated values.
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
> 1 3 5
> 4
> 2 4 6 8
> 1 2 3 4 5 6 8
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | 3<br>1 3 5<br>4<br>2 4 6 8 | 1 2 3 4 5 6 8 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class MergeSortedLinkedLists {

    // Method to merge two sorted linked lists
    public static ListNode merge(ListNode l1, ListNode l2) {
        // Dummy node to simplify edge cases
        ListNode dummy = new ListNode(0);
        ListNode tail = dummy;

        // Merge lists while both have nodes
        while (l1 != null && l2 != null) {
            if (l1.data <= l2.data) {
                tail.next = l1;
                l1 = l1.next;
            } else {
                tail.next = l2;
                l2 = l2.next;
            }
            tail = tail.next;
        }

        // Attach the remaining nodes
        if (l1 != null) tail.next = l1;
        if (l2 != null) tail.next = l2;

        return dummy.next; // Head of merged list
    }

    // Method to print the linked list
    public static void printList(ListNode head) {
        ListNode current = head;
        while (current != null) {
            System.out.print(current.data);
            if (current.next != null) System.out.print(" ");
            current = current.next;
        }
        System.out.println();
    }

    // Helper method to build a linked list from input
    public static ListNode buildList(Scanner scanner, int n) {
        if (n <= 0) return null;
        ListNode head = new ListNode(scanner.nextInt());
        ListNode current = head;
        for (int i = 1; i < n; i++) {
            current.next = new ListNode(scanner.nextInt());
            current = current.next;
        }
        return head;
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        int n1 = scanner.nextInt();
        ListNode l1 = buildList(scanner, n1);

        int n2 = scanner.nextInt();
        ListNode l2 = buildList(scanner, n2);

        ListNode merged = merge(l1, l2);

        printList(merged);
        scanner.close();
    }
}

// Node definition
class ListNode {
    int data;
    ListNode next;

    ListNode(int data) {
        this.data = data;
        this.next = null;
    }
}
```

### Question 4

**Question Text:**
> Write a Java program to find and print the middle element of a singly linked list.
> If there are two middle nodes (i.e., list length is even), print the second middle node’s value.
> 
> Input Format
> 
> 
> First line: integer n — number of nodes in the linked list
> 
> 
> Next n integers: values of the linked list nodes
> 
> 
> 
> Output Format
> 
> 
> Print the value of the middle node.
> 
> 
> If the list is empty, print "List is empty".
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
> 3
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | 5<br>1 2 3 4 5 | 3 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class FindMiddleElement {

    // Method to find and print the middle element
    public static void findMiddle(ListNode head) {
        if (head == null) {
            System.out.println("List is empty");
            return;
        }

        ListNode slow = head;
        ListNode fast = head;

        // Move fast by 2 and slow by 1
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
        }

        // Slow now points to the middle
        System.out.println(slow.data);
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        int n = scanner.nextInt();

        if (n <= 0) {
            System.out.println("List is empty");
            return;
        }

        ListNode head = new ListNode(scanner.nextInt());
        ListNode current = head;

        for (int i = 1; i < n; i++) {
            current.next = new ListNode(scanner.nextInt());
            current = current.next;
        }

        findMiddle(head);
        scanner.close();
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

### Question 5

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

    // Method to insert a node at the beginning
    public static ListNode insertAtBeginning(ListNode head, int value) {
        ListNode newNode = new ListNode(value);
        newNode.next = head;
        return newNode; // New head
    }

    // Method to print the linked list
    public static void printList(ListNode head) {
        ListNode temp = head;
        while (temp != null) {
            System.out.print(temp.data + " ");
            temp = temp.next;
        }
        System.out.println();
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        int n = scanner.nextInt();
        ListNode head = null;

        // Build the linked list
        if (n > 0) {
            head = new ListNode(scanner.nextInt());
            ListNode current = head;

            for (int i = 1; i < n; i++) {
                current.next = new ListNode(scanner.nextInt());
                current = current.next;
            }
        }

        // Read the value to insert
        int value = scanner.nextInt();

        // Insert at beginning
        head = insertAtBeginning(head, value);

        // Print the updated list
        printList(head);

        scanner.close();
    }
}

// Node definition
class ListNode {
    int data;
    ListNode next;

    ListNode(int data) {
        this.data = data;
        this.next = null;
    }
}
```

---

## 
- **Section**: M07T03 - Home Work Coding SEB
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=22203)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=269863&cmid=22203&showall=1)

### Question 1

**Question Text:**
> Write a Java program to:
> 
> 
> Create a circular singly linked list from user input.
> 
> 
> Reverse the links of the list so that the list is reversed, and it remains circular.
> 
> 
> Print the reversed list (each node once, space-separated).
> 
> 
>  If the list is empty, print nothing.
> 
> Input Format
> 
> 
> First line: integer n — number of nodes
> 
> 
> Next n integers: node values
> 
> 
> 
> Output Format
> 
> 
> Reversed circular list printed space-separated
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
> 1 2 3
> 3 2 1
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | 3<br>1 2 3 | 3 2 1 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class ReverseCircularList {

    // Create circular linked list from input
    public static Node createCircularList(Scanner scanner, int n) {
        if (n <= 0) return null;

        Node head = new Node(scanner.nextInt());
        Node current = head;

        // Create the rest of the list
        for (int i = 1; i < n; i++) {
            current.next = new Node(scanner.nextInt());
            current = current.next;
        }

        // Make it circular
        current.next = head;
        return head;
    }

    // Reverse a circular linked list
    public static Node reverseCircularList(Node head) {
        if (head == null || head.next == head) return head; // empty or single node

        Node prev = null;
        Node current = head;
        Node next;
        Node start = head;

        do {
            next = current.next;
            current.next = prev;
            prev = current;
            current = next;
        } while (current != head);

        // Complete the circle
        head.next = prev;
        head = prev; // new head
        return head;
    }

    // Print the circular linked list
    public static void printCircularList(Node head) {
        if (head == null) return;
        Node current = head;
        do {
            System.out.print(current.data);
            current = current.next;
            if (current != head) System.out.print(" ");
        } while (current != head);
        System.out.println();
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        int n = scanner.nextInt();
        Node head = createCircularList(scanner, n);
        head = reverseCircularList(head);
        printCircularList(head);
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

### Question 2

**Question Text:**
> Write a Java program to:
> 
> 
> Create a singly linked list from user input.
> 
> 
> Check if the linked list is circular — i.e., the last node points back to the head.
> 
> 
> Print true if the list is circular, otherwise false.
> 
> 
> 
> Input Format
> 
> 
> First line: integer n — number of nodes
> 
> 
> Next n integers: node values
> 
> 
> Output Format
> 
> 
> true if the list is circular
> 
> 
> false otherwise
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
> true
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | 4<br>10 20 30 40 | true |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class CheckCircularList {

    // Method to create a linked list from input
    public static Node createList(Scanner scanner, int n) {
        if (n <= 0) return null;

        Node head = new Node(scanner.nextInt());
        Node current = head;

        for (int i = 1; i < n; i++) {
            current.next = new Node(scanner.nextInt());
            current = current.next;
        }

        return head;
    }

    // Method to check if a linked list is circular
    public static boolean isCircular(Node head) {
        if (head == null) return false;

        Node current = head.next;
        while (current != null && current != head) {
            current = current.next;
        }

        return current == head; // true if circular
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        int n = scanner.nextInt();
        Node head = createList(scanner, n);

        // Make the list circular
        if (head != null) {
            Node tail = head;
            while (tail.next != null) {
                tail = tail.next;
            }
            tail.next = head;
        }

        boolean circular = isCircular(head);
        System.out.println(circular);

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

### Question 3

**Question Text:**
> Write a Java program to:
> 
> 
> Create a circular singly linked list of n people (numbered 1 to n).
> 
> 
> Starting from person 1, eliminate every k-th person in the circle until only one person remains.
> 
> 
> Return the safe position (the number assigned to that person).
> 
> 
> 
> Input Format
> 
> 
> First line: integer n — total number of people
> 
> 
> Second line: integer k — step size (every k-th person is eliminated)
> 
> 
> 
> Output Format
> 
> 
> Single integer: safe position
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
> 7
> 3
> 4
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | 7<br>3 | 4 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class JosephusCircularList {

    // Create a circular linked list with n nodes
    public static Node createCircularList(int n) {
        if (n <= 0) return null;

        Node head = new Node(1); // start numbering from 1
        Node current = head;

        for (int i = 2; i <= n; i++) {
            current.next = new Node(i);
            current = current.next;
        }

        // Make it circular
        current.next = head;
        return head;
    }

    // Solve Josephus problem and return the safe position
    public static int josephus(Node head, int k) {
        if (head == null || k <= 0) return -1;

        Node prev = null;
        Node current = head;

        // Find the last node to help in removal
        while (current.next != head) {
            current = current.next;
        }
        Node last = current;

        current = head;

        // Continue until only one node is left
        while (current != current.next) {
            // Move k-1 steps to find the node to remove
            for (int count = 1; count < k; count++) {
                last = current;
                current = current.next;
            }

            // Remove current node
            last.next = current.next;
            current = current.next;
        }

        return current.data; // Safe position
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        int n = scanner.nextInt(); // Number of people
        int k = scanner.nextInt(); // Step count

        Node head = createCircularList(n);
        int safePosition = josephus(head, k);

        System.out.println(safePosition);

        scanner.close();
    }
}

// Node definition
class Node {
    int data;
    Node next;

    Node(int data) {
        this.data = data;
        this.next = null;
    }
}
```

### Question 4

**Question Text:**
> Write a Java program to:
> 
> 
> Create a circular singly linked list from user input.
> 
> 
> Find and print the middle node’s value.
> 
> 
> If the list has an even number of nodes, print the first of the two middle nodes.
> If the list is empty, print List is empty.
> 
> Input Format
> 
> 
> First line: integer n — number of nodes
> 
> 
> Next n integers: node values
> 
> 
> 
> Output Format
> 
> 
> Integer: the value of the middle node
> 
> 
> If the list is empty, print "List is empty"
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
> 10 20 30 40 50
> 30
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | 5<br>10 20 30 40 50 | 30 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class MiddleCircularList {

    // Create a circular linked list from user input
    public static Node createCircularList(Scanner scanner, int n) {
        if (n <= 0) return null;

        Node head = new Node(scanner.nextInt());
        Node current = head;

        for (int i = 1; i < n; i++) {
            current.next = new Node(scanner.nextInt());
            current = current.next;
        }

        // Make it circular
        current.next = head;
        return head;
    }

    // Find and print the middle node
    public static void findAndPrintMiddle(Node head) {
        if (head == null) {
            System.out.println("List is empty");
            return;
        }

        Node slow = head;
        Node fast = head;

        // Move fast by 2 and slow by 1
        // Stop when fast reaches head again or the node before head
        while (fast.next != head && fast.next.next != head) {
            slow = slow.next;
            fast = fast.next.next;
        }

        // slow now points to the first middle node in case of even length
        System.out.println(slow.data);
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        int n = scanner.nextInt();
        Node head = createCircularList(scanner, n);
        findAndPrintMiddle(head);
        scanner.close();
    }
}

// Node definition
class Node {
    int data;
    Node next;

    Node(int data) {
        this.data = data;
        this.next = null;
    }
}
```

### Question 5

**Question Text:**
> Problem Statement
> You are designing a multiplayer game where players stand in a circle (modeled by a circular linked list).Each round:
> 
> 
> A player passes a “bomb” to the next player after a fixed number of passes (say every k passes).
> 
> 
> The player holding the bomb at that pass is eliminated.
> 
> 
> The game continues until only one player is left — the winner.
> 
> 
> Your task:
> 
> 
> Implement this system using a circular linked list in Java.
> 
> 
> Print the order in which players are eliminated.
> 
> 
> Finally, print the winner.
> 
> 
> 
> Input Format
> 
> 
> First line: n — number of players (numbered 1 to n)
> 
> 
> Second line: k — the number of passes before elimination
> 
> 
> 
> Output Format
> 
> 
> Sequence of eliminated player numbers (space-separated)
> 
> 
> The final winner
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
> 2
> 
> 2 4 1 5
> Winner: 3
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | 5<br>2 | 2 4 1 5<br>Winner: 3 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.Scanner;

public class BombGame {

    // Create a circular linked list with n nodes
    public static Node createCircularList(int n) {
        if (n <= 0) return null;

        Node head = new Node(1); // numbering from 1
        Node current = head;

        for (int i = 2; i <= n; i++) {
            current.next = new Node(i);
            current = current.next;
        }

        // Make it circular
        current.next = head;
        return head;
    }

    // Play the bomb game (Josephus elimination)
    public static void playGame(Node head, int k) {
        if (head == null || k <= 0) return;

        Node current = head;
        Node prev = null;

        while (current.next != current) {
            // Move k-1 steps
            for (int count = 1; count < k; count++) {
                prev = current;
                current = current.next;
            }

            // Remove the k-th node and print it
            System.out.print(current.data + " ");
            prev.next = current.next;
            current = current.next;
        }

        // Last remaining node is the winner
        System.out.println();
        System.out.println("Winner: " + current.data);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int k = sc.nextInt();

        Node head = createCircularList(n);
        playGame(head, k);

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
```

---

## 
- **Section**: M07T04 - Home Work Coding SEB
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=22206)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=269919&cmid=22206&showall=1)

### Question 1

**Question Text:**
> Write a Java program that:
> 
> 
> Reads a list of Student objects (with name, age, and grade) from the user.
> 
> 
> Reads a sorting field: "name", "age", or "grade".
> 
> 
> Sorts and prints the students based on the chosen field.
> 
> 
> Use a custom comparator to sort dynamically based on user input.
> 
> Input Format
> 
> 
> First line: integer n — number of students
> 
> 
> Next n lines: each line contains: name age grade
> 
> 
> Last line: string — sorting field (name, age, or grade)
> 
> 
> 
> Output Format
> 
> 
> Each line: name age grade (sorted list)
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
> Alice 21 80
> Bob 20 85
> charlie 20 81
> daniel 24 78
> grade
> daniel 24 78
> Alice 21 80
> charlie 20 81
> Bob 20 85
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | 4<br>Alice 21 80<br>Bob 20 85<br>charlie 20 81<br>daniel 24 78<br>grade | daniel 24 78<br>Alice 21 80<br>charlie 20 81<br>Bob 20 85 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;
public class SortStudents {
    public static void main(String[] args) {
        //Type your code here 
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        List<Student> students = new ArrayList<>();

        for (int i = 0; i < n; i++) {
            String name = sc.next();
            int age = sc.nextInt();
            int grade = sc.nextInt();
            students.add(new Student(name, age, grade));
        }

        String sortField = sc.next();

        Comparator<Student> comparator;

        switch (sortField) {
            case "name":
                comparator = Comparator.comparing(s -> s.name.toLowerCase());
                break;
            case "age":
                comparator = Comparator.comparingInt(s -> s.age);
                break;
            case "grade":
                comparator = Comparator.comparingInt(s -> s.grade);
                break;
            default:
                return; 
        }

        Collections.sort(students, comparator);

        for (Student s : students) {
            System.out.println(s);
        }
    }
}

class Student {
    String name;
    int age;
    int grade;

    public Student(String name, int age, int grade) {
        this.name = name;
        this.age = age;
        this.grade = grade;
    }

    @Override
    public String toString() {
        return name + " " + age + " " + grade;
    }
}
```

### Question 2

**Question Text:**
> Write a Java program that:
> 
> 
> Reads two sets of integers from the user into two HashSet<Integer>.
> 
> 
> Finds and prints the common elements (intersection of the sets).
> 
> 
> If no common elements, print No Common Elements.
> 
> 
> 
> Input Format
> 
> 
> First line: integer n — number of elements in first set
> 
> 
> Next line: n integers — elements of the first set
> 
> 
> Next line: integer m — number of elements in second set
> 
> 
> Next line: m integers — elements of the second set
> 
> 
> 
> Output Format
> 
> 
> Print the common elements, space-separated, in any order
> 
> 
> If no common elements, print No Common Elements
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
> 4
> 3 4 5 6
> 3 4 5
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | 5<br>1 2 3 4 5<br>4<br>3 4 5 6 | 3 4 5 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class SetIntersection {
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        Set<Integer> set1 = new HashSet<>();
        for (int i = 0; i < n; i++) {
            set1.add(sc.nextInt());
        }

        int m = sc.nextInt();
        Set<Integer> set2 = new HashSet<>();
        for (int i = 0; i < m; i++) {
            set2.add(sc.nextInt());
        }

        set1.retainAll(set2);

        if (set1.isEmpty()) {
            System.out.println("No Common Elements");
        } else {
            for (int val : set1) {
                System.out.print(val + " ");
            }
        }

        sc.close();
    }
}
```

### Question 3

**Question Text:**
> Write a Java program that:
> 
> 
> Reads a list of strings from the user.
> 
> 
> Groups the strings that are anagrams of each other.
> 
> 
> Prints each group of anagrams (each group on a separate line, words space-separated).
> 
> 
> Use a Map<String, List<String>> where the key is the sorted characters of the string (this is the anagram signature).
> 
> Input Format
> 
> 
> First line: integer n — number of strings
> 
> 
> Next n lines: each contains one string
> 
> 
> 
> Output Format
> 
> 
> Each line contains a group of anagrams, space-separated
> 
> 
> The order of groups does not matter
> 
> 
> The order of words inside groups does not matter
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
> listen
> silent
> enlist
> google
> google 
> listen silent enlist 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | 4<br>listen<br>silent<br>enlist<br>google | google <br>listen silent enlist |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class AnagramGroups {
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        sc.nextLine();
        Map<String, List<String>> map = new HashMap<>();

        for (int i = 0; i < n; i++) {
            String word = sc.nextLine();

            char[] chars = word.toCharArray();
            Arrays.sort(chars);
            String key = new String(chars);

            map.putIfAbsent(key, new ArrayList<>());
            map.get(key).add(word);
        }

        for (List<String> group : map.values()) {
            for (String word : group) {
                System.out.print(word + " ");
            }
            System.out.println();
        }

        sc.close();
    }
}
```

### Question 4

**Question Text:**
> Write a Java program that:
> 
> 
> Reads n key-value pairs from user input into a Map<String, String>.
> 
> 
> Checks whether the map contains any duplicate values.
> 
> 
> Prints Duplicates Found if any value appears more than once; otherwise prints No Duplicates.
> 
> 
> 
> Input Format
> 
> 
> First line: integer n — number of key-value pairs
> 
> 
> Next n lines: each line contains: key value
> 
> 
> 
> Output Format
> 
> 
> Duplicates Found or No Duplicates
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
> x1 cat
> x2 dog
> x3 cat
> x4 cow
> x5 bird
> Duplicates Found
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | 5<br>x1 cat<br>x2 dog<br>x3 cat<br>x4 cow<br>x5 bird | Duplicates Found |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class MapDuplicateValues {
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        Map<String, String> map = new HashMap<>();

        for (int i = 0; i < n; i++) {
            String key = sc.next();
            String value = sc.next();
            map.put(key, value);
        }

        Set<String> seenValues = new HashSet<>();
        boolean duplicateFound = false;

        for (String value : map.values()) {
            if (!seenValues.add(value)) {
                duplicateFound = true;
                break;
            }
        }

        if (duplicateFound) {
            System.out.println("Duplicates Found");
        } else {
            System.out.println("No Duplicates");
        }

        sc.close();
    }
}
```

### Question 5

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

public class SynchronizedCollectionsExample {
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();

        List<Integer> list = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            list.add(sc.nextInt());
        }
        int m = sc.nextInt();

        Map<String, String> map = new HashMap<>();
        for (int i = 0; i < m; i++) {
            String key = sc.next();
            String value = sc.next();
            map.put(key, value);
        }

        List<Integer> syncList = Collections.synchronizedList(list);
        Map<String, String> syncMap = Collections.synchronizedMap(map);

        System.out.println("Synchronized List: " + syncList);
        System.out.println("Synchronized Map: " + syncMap);

        sc.close();
    }
}
```
---
## 
- **Section**: M07T05 - Home Work Coding SEB
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=22209)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=269930&cmid=22209&showall=1)

### Question 1

**Question Text:**
> Write a Java program that:
> 
> 
> Reads n integers from the user into a List<Integer>.
> 
> 
> Uses a ListIterator to move all 0 elements to the end of the list in place, while maintaining the order of non-zero elements.
> 
> 
> Prints the updated list.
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
> 7
> 0 1 0 3 12 0 5
> [1, 3, 12, 5, 0, 0, 0]
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | 7<br>0 1 0 3 12 0 5 | [1, 3, 12, 5, 0, 0, 0] |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class MoveZerosToEnd {
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        List<Integer> list = new ArrayList<>();

        for (int i = 0; i < n; i++) {
            list.add(sc.nextInt());
        }

        ListIterator<Integer> iterator = list.listIterator();
        int zeroCount = 0;

        while (iterator.hasNext()) {
            if (iterator.next() == 0) {
                iterator.remove();
                zeroCount++;
            }
        }
        for (int i = 0; i < zeroCount; i++) {
            list.add(0);
        }

        System.out.println(list);
        sc.close();
    }
}
```

### Question 2

**Question Text:**
> Write a Java program that:
> 
> 
> Reads n integers from the user into a List<Integer> in sorted order (assume user inputs the list sorted).
> 
> 
> Reads m additional integers to insert into the list.
> 
> 
> Uses a ListIterator to insert each new element into its correct sorted position as you iterate.
> 
> 
> Prints the updated sorted list.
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
> 1 3 5 7
> 3
> 4 6 2
> [1, 2, 3, 4, 5, 6, 7]
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | 4<br>1 3 5 7<br>3<br>4 6 2 | [1, 2, 3, 4, 5, 6, 7] |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class InsertSortedWithListIterator {
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        List<Integer> list = new ArrayList<>();

        for (int i = 0; i < n; i++) {
            list.add(sc.nextInt());
        }

        int m = sc.nextInt();

        for (int i = 0; i < m; i++) {
            int valueToInsert = sc.nextInt();

            ListIterator<Integer> iterator = list.listIterator();
            boolean inserted = false;

            while (iterator.hasNext()) {
                int current = iterator.next();
                if (valueToInsert < current) {
                    iterator.previous(); 
                    iterator.add(valueToInsert);
                    inserted = true;
                    break;
                }
            }

            if (!inserted) {
                list.add(valueToInsert);
            }
        }

        System.out.println(list);
        sc.close();
    }
}
```

### Question 3

**Question Text:**
> Write a Java program that:
> 
> 
> Reads n strings from the user into a List<String>.
> 
> 
> Uses a ListIterator to replace each string that starts with 'A' or 'a' with the string "Replaced".
> 
> 
> Prints the updated list.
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
> Ant Bat Alligator Cat
> 
> [Replaced, Bat, Replaced, Cat]
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | 4<br>Ant Bat Alligator Cat | [Replaced, Bat, Replaced, Cat] |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class ReplacePatternWithListIterator {
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        List<String> list = new ArrayList<>();

        for (int i = 0; i < n; i++) {
            list.add(sc.next());
        }

        ListIterator<String> iterator = list.listIterator();

        while (iterator.hasNext()) {
            String word = iterator.next();
            if (word.startsWith("A") || word.startsWith("a")) {
                iterator.set("Replaced");
            }
        }

        System.out.println(list);
        sc.close();
    }
}
```

### Question 4

**Question Text:**
> Write a Java program that:
> 
> 
> Reads n integers from the user into a List<Integer>.
> 
> 
> Uses a ListIterator to find and print the middle element of the list.
> 
> 
> If the list size is even, print the first of the two middle elements.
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
> 10 20 30 40 50
> Middle element: 30
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | 5<br>10 20 30 40 50 | Middle element: 30 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class FindMiddleWithListIterator {
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        List<Integer> list = new ArrayList<>();

        for (int i = 0; i < n; i++) {
            list.add(sc.nextInt());
        }

        if (list.isEmpty()) {
            return;
        }

        int middleIndex = (n - 1) / 2;
        ListIterator<Integer> iterator = list.listIterator();
        int index = 0;
        int middleElement = 0;

        while (iterator.hasNext()) {
            int value = iterator.next();
            if (index == middleIndex) {
                middleElement = value;
                break;
            }
            index++;
        }

        System.out.println("Middle element: " + middleElement);
        sc.close();
    }
}
```

### Question 5

**Question Text:**
> Write a Java program that:
> 
> 
> Reads n integers from the user into a List<Integer>.
> 
> 
> Uses a ListIterator to split the list into two separate lists:
> 
> 
> First half: contains the first n/2 elements (if n is odd, the first half gets the smaller part).
> 
> 
> Second half: contains the remaining elements.
> 
> 
> 
> 
> Prints both lists.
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
> 6
> 1 2 3 4 5 6
> First half: [1, 2, 3]
> Second half: [4, 5, 6]
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Test | Input | Result |
| --- | --- | --- |
| 1 | 6<br>1 2 3 4 5 6 | First half: [1, 2, 3]<br>Second half: [4, 5, 6] |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class SplitListWithListIterator {
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        List<Integer> list = new ArrayList<>();

        for (int i = 0; i < n; i++) {
            list.add(sc.nextInt());
        }

        List<Integer> firstHalf = new ArrayList<>();
        List<Integer> secondHalf = new ArrayList<>();

        int splitIndex = n / 2;
        ListIterator<Integer> iterator = list.listIterator();
        int index = 0;

        while (iterator.hasNext()) {
            int value = iterator.next();
            if (index < splitIndex) {
                firstHalf.add(value);
            } else {
                secondHalf.add(value);
            }
            index++;
        }

        System.out.println("First half: " + firstHalf);
        System.out.println("Second half: " + secondHalf);

        sc.close();
    }
}
```

---

