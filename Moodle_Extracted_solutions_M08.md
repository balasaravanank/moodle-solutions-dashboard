# Java M-08 - Coding Solutions

Generated on: 6/9/2026, 5:14:29 PM
Total Quizzes Scraped: 5

## Table of Contents
- [](#)
- [](#)
- [](#)
- [](#)
- [](#)

---

## 
- **Section**: M08T01 - HashSet, LinkedHashSet and its Operations
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=22112)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=277566&cmid=22112&showall=1)

### Question 1

**Question Text:**
> Compare Two LinkedHashSets for Equality in JavaInput Format:
> 
> First line: number of elements n for the first TreeSet.
> Next n integers: elements of the first TreeSet.
> Next line: number of elements m for the second TreeSet.
> Next m integers: elements of the second TreeSet.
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
> Apple
> Banana
> Mango
> Orange
> Grapes
> 5
> Apple
> Banana
> Mango
> Orange
> Grapes
> 
> Both LinkedHashSets are equal
> 
> 
> 
> 5
> Apple
> Banana
> Mango
> Orange
> Grapes
> 5
> Banana
> Apple
> Mango
> Orange
> Grapes
> 
> Both LinkedHashSets are equal
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5<br>Apple<br>Banana<br>Mango<br>Orange<br>Grapes<br>5<br>Apple<br>Banana<br>Mango<br>Orange<br>Grapes | Both LinkedHashSets are equal |
| 5<br>Apple<br>Banana<br>Mango<br>Orange<br>Grapes<br>5<br>Banana<br>Apple<br>Mango<br>Orange<br>Grapes | Both LinkedHashSets are equal |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class LinkedHashSetEqualityCheck {

    public static boolean areEqual(LinkedHashSet<String> set1, LinkedHashSet<String> set2) {
        // Type Your Code Here.
        return set1.equals(set2);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        LinkedHashSet<String> linkedHashSet1 = new LinkedHashSet<>();
        LinkedHashSet<String> linkedHashSet2 = new LinkedHashSet<>();

        int n = sc.nextInt();
        sc.nextLine();
        for (int i = 0; i < n; i++) {
            linkedHashSet1.add(sc.nextLine());
        }

        int m = sc.nextInt();
        sc.nextLine();
        for (int i = 0; i < m; i++) {
            linkedHashSet2.add(sc.nextLine());
        }

        if (areEqual(linkedHashSet1, linkedHashSet2)) {
            System.out.println("Both LinkedHashSets are equal");
        } else {
            System.out.println("LinkedHashSets are not equal");
        }

        sc.close();
    }
}
```

### Question 2

**Question Text:**
> Check if a String has all Unique Characters using HashSet.  Input Format: A single string (may contain lowercase, uppercase, digits, or special characters).For example:
> 
> 
> Input
> Result
> 
> 
> 
> apple
> 
> Duplicate characters found
> 
> 
> 
> orange
> 
> All characters are unique
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| apple | Duplicate characters found |
| orange | All characters are unique |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class UniqueCharactersCheck {

    public static boolean hasAllUniqueCharacters(String str) {
        Set<Character> set = new HashSet<>();

        for (int i = 0; i < str.length(); i++) {
            char ch = str.charAt(i);

            // if character already exists, not unique
            if (set.contains(ch)) {
                return false;
            }
            set.add(ch);
        }
        return true; // all characters are unique
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String input = sc.nextLine();

        if (hasAllUniqueCharacters(input)) {
            System.out.println("All characters are unique");
        } else {
            System.out.println("Duplicate characters found");
        }

        sc.close();
    }
}
```

### Question 3

**Question Text:**
> Store unique IP addresses of users accessing a web app, preserving access order.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 7
> 192.168.1.1
> 10.0.0.5
> 192.168.1.1
> 172.16.0.2
> 10.0.0.5
> 8.8.8.8
> 172.16.0.2
> 
> Unique IP addresses in access order:
> 192.168.1.1
> 10.0.0.5
> 172.16.0.2
> 8.8.8.8
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 7<br>192.168.1.1<br>10.0.0.5<br>192.168.1.1<br>172.16.0.2<br>10.0.0.5<br>8.8.8.8<br>172.16.0.2 | Unique IP addresses in access order:<br>192.168.1.1<br>10.0.0.5<br>172.16.0.2<br>8.8.8.8 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class UniqueIPTracker {

    public static void printUniqueIPs(LinkedHashSet<String> ipSet) {
        // Print each unique IP in insertion order
        System.out.println("Unique IP addresses in access order:");
        for (String ip : ipSet) {
            System.out.println(ip);
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        sc.nextLine(); // consume leftover newline

        LinkedHashSet<String> uniqueIPs = new LinkedHashSet<>();
        for (int i = 0; i < n; i++) {
            String ip = sc.nextLine().trim();
            uniqueIPs.add(ip); // duplicates automatically ignored
        }

        printUniqueIPs(uniqueIPs);

        sc.close();
    }
}
```

### Question 4

**Question Text:**
> Clone a LinkedHashSet in JavaFor example:
> 
> 
> Input
> Result
> 
> 
> 
> 5
> Apple
> Banana
> Mango
> Orange
> Grapes
> 
> Original LinkedHashSet: [Apple, Banana, Mango, Orange, Grapes]
> Cloned LinkedHashSet: [Apple, Banana, Mango, Orange, Grapes]
> 
> 
> 
> 0
> Original LinkedHashSet: []
> Cloned LinkedHashSet: []
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5<br>Apple<br>Banana<br>Mango<br>Orange<br>Grapes | Original LinkedHashSet: [Apple, Banana, Mango, Orange, Grapes]<br>Cloned LinkedHashSet: [Apple, Banana, Mango, Orange, Grapes] |
| 0 | Original LinkedHashSet: []<br>Cloned LinkedHashSet: [] |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class LinkedHashSetCloneExample {

    @SuppressWarnings("unchecked")
    public static LinkedHashSet<String> cloneSet(LinkedHashSet<String> original) {
        // Clone the LinkedHashSet
        return (LinkedHashSet<String>) original.clone();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        LinkedHashSet<String> originalSet = new LinkedHashSet<>();

        int n = sc.nextInt();
        sc.nextLine();

        for (int i = 0; i < n; i++) {
            originalSet.add(sc.nextLine());
        }

        LinkedHashSet<String> clonedSet = cloneSet(originalSet);

        System.out.println("Original LinkedHashSet: " + originalSet);
        System.out.println("Cloned LinkedHashSet: " + clonedSet);

        sc.close();
    }
}
```

### Question 5

**Question Text:**
> Create a HashSet of employee names and search for a particular name.Input Format:
> 
> 
> First line: integer n — number of employees.
> 
> 
> Next n lines: employee names.
> 
> 
> Next line: name to search.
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
> John
> Alice
> Michael
> David
> Sophia
> Michael
> 
> Employee found
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5<br>John<br>Alice<br>Michael<br>David<br>Sophia<br>Michael | Employee found |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class EmployeeHashSetSearch {

    public static boolean searchEmployee(HashSet<String> employees, String name) {
        // Check if the HashSet contains the given employee name
        return employees.contains(name);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        HashSet<String> employees = new HashSet<>();

        int n = sc.nextInt();
        sc.nextLine();

        for (int i = 0; i < n; i++) {
            employees.add(sc.nextLine());
        }

        String searchName = sc.nextLine();

        if (searchEmployee(employees, searchName)) {
            System.out.println("Employee found");
        } else {
            System.out.println("Employee not found");
        }

        sc.close();
    }
}
```

---

## 
- **Section**: M08T02 - TreeSet and its Operations
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=22113)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=278613&cmid=22113&showall=1)

### Question 1

**Question Text:**
> Given a word list and dictionary, print common words using TreeSet intersection.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 5
> apple
> banana
> grape
> orange
> mango
> 6
> pineapple
> apple
> mango
> peach
> orange
> kiwi
> 
> Common words found:
> apple
> mango
> orange
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5<br>apple<br>banana<br>grape<br>orange<br>mango<br>6<br>pineapple<br>apple<br>mango<br>peach<br>orange<br>kiwi | Common words found:<br>apple<br>mango<br>orange |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class DictionaryIntersection {

    // Reads words into a TreeSet from input
    public static TreeSet<String> readWords(Scanner sc, int count) {
        TreeSet<String> set = new TreeSet<>();
        for (int i = 0; i < count; i++) {
            set.add(sc.nextLine().trim().toLowerCase());
        }
        return set;
    }

    // Computes and prints the intersection of two TreeSets
    public static void printCommonWords(TreeSet<String> set1, TreeSet<String> set2) {
        TreeSet<String> common = new TreeSet<>(set1);
        common.retainAll(set2);

        if (common.isEmpty()) {
            System.out.println("No common words found.");
        } else {
            System.out.println("Common words found:");
            for (String word : common) {
                System.out.println(word);
            }
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n1 = sc.nextInt();
        sc.nextLine();
        TreeSet<String> wordList = readWords(sc, n1);

        int n2 = sc.nextInt();
        sc.nextLine();
        TreeSet<String> dictionary = readWords(sc, n2);

        printCommonWords(wordList, dictionary);

        sc.close();
    }
}
```

### Question 2

**Question Text:**
> Perform fuzzy intersection where strings are considered equal if they match up to first 3 characters.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 5
> Apple
> Apricot
> Application
> Banana
> Blueberry
> 4
> Apex
> Appstore
> Band
> Blue
> Fuzzy Intersection (First 3 characters):
> app
> ban
> blu
> 
> 
> 3
> Orange
> Peach
> Mango
> 3
> Apple
> Banana
> Blueberry
> 
> No fuzzy matches found.
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5<br>Apple<br>Apricot<br>Application<br>Banana<br>Blueberry<br>4<br>Apex<br>Appstore<br>Band<br>Blue | Fuzzy Intersection (First 3 characters):<br>app<br>ban<br>blu |
| 3<br>Orange<br>Peach<br>Mango<br>3<br>Apple<br>Banana<br>Blueberry | No fuzzy matches found. |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class FuzzyIntersection {

    public static String normalize(String s) {
        return s.length() <= 3 ? s : s.substring(0, 3);
    }

    public static void fuzzyIntersect(Scanner sc) {

        int n1 = sc.nextInt();
        sc.nextLine();

        TreeSet<String> set1 = new TreeSet<>();
        for (int i = 0; i < n1; i++) {
            String word = sc.nextLine().trim().toLowerCase();
            set1.add(normalize(word));
        }

        int n2 = sc.nextInt();
        sc.nextLine();

        TreeSet<String> set2 = new TreeSet<>();
        for (int i = 0; i < n2; i++) {
            String word = sc.nextLine().trim().toLowerCase();
            set2.add(normalize(word));
        }

        // Find intersection
        set1.retainAll(set2);

        if (set1.isEmpty()) {
            System.out.println("No fuzzy matches found.");
        } else {
            System.out.println("Fuzzy Intersection (First 3 characters):");
            for (String word : set1) {
                System.out.println(word);
            }
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        fuzzyIntersect(sc);
        sc.close();
    }
}
```

### Question 3

**Question Text:**
> Merge Two TreeSets: One Case-Sensitive, One Case-Insensitive, Normalize Before UnionFor example:
> 
> 
> Input
> Result
> 
> 
> 
> 4
> John
> Alice
> bob
> DAVID
> 4
> john
> ALICE
> BOB
> Eve
> Merged normalized TreeSet:
> alice
> bob
> david
> eve
> john
> 
> 
> 0
> 0
> No elements found.
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 4<br>John<br>Alice<br>bob<br>DAVID<br>4<br>john<br>ALICE<br>BOB<br>Eve | Merged normalized TreeSet:<br>alice<br>bob<br>david<br>eve<br>john |
| 0<br>0 | No elements found. |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class MergeTreeSetsNormalize {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        TreeSet<String> set1 = readNormalizedSet(sc);
        TreeSet<String> set2 = readNormalizedSet(sc);

        mergeAndDisplay(set1, set2);

        sc.close();
    }

    public static TreeSet<String> readNormalizedSet(Scanner sc) {
        int n = sc.nextInt();
        sc.nextLine();

        TreeSet<String> set = new TreeSet<>();
        for (int i = 0; i < n; i++) {
            String str = sc.nextLine().trim();
            if (!str.isEmpty()) {              // safety check
                set.add(str.toLowerCase());
            }
        }
        return set;
    }

    public static void mergeAndDisplay(TreeSet<String> set1, TreeSet<String> set2) {
        // Merge (UNION) both sets
        TreeSet<String> merged = new TreeSet<>(set1);
        merged.addAll(set2);

        if (merged.isEmpty()) {
            System.out.println("No elements found.");
        } else {
            System.out.println("Merged normalized TreeSet:");
            for (String word : merged) {
                System.out.println(word);
            }
        }
    }
}
```

### Question 4

**Question Text:**
> Write a program to sort a list of names using TreeSetFor example:
> 
> 
> Input
> Result
> 
> 
> 
> 5
> John
> Alice
> Bob
> David
> Charlie
> 
> Names in sorted order:
> Alice
> Bob
> Charlie
> David
> John
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5<br>John<br>Alice<br>Bob<br>David<br>Charlie | Names in sorted order:<br>Alice<br>Bob<br>Charlie<br>David<br>John |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class SortNamesTreeSet {

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        TreeSet<String> names = new TreeSet<>();
        int n = sc.nextInt();
        sc.nextLine();

        for (int i = 0; i < n; i++) {
            String name = sc.nextLine().trim();
            if (!name.isEmpty()) {
                names.add(name);
            }
        }

        printSortedNames(names);

        sc.close();
    }

    public static void printSortedNames(TreeSet<String> names) {
        if (names.isEmpty()) {
            System.out.println("No names found.");
        } else {
            System.out.println("Names in sorted order:");
            for (String name : names) {
                System.out.println(name);
            }
        }
    }
}
```

### Question 5

**Question Text:**
> Find Count of Elements Smaller Than Given Element Using TreeSet.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 7
> 5 1 2 1 3 6 4
> 
> Elements smaller than 5: 0
> Elements smaller than 1: 0
> Elements smaller than 2: 1
> Elements smaller than 1: 0
> Elements smaller than 3: 3
> Elements smaller than 6: 5
> Elements smaller than 4: 4
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 7<br>5 1 2 1 3 6 4 | Elements smaller than 5: 0<br>Elements smaller than 1: 0<br>Elements smaller than 2: 1<br>Elements smaller than 1: 0<br>Elements smaller than 3: 3<br>Elements smaller than 6: 5<br>Elements smaller than 4: 4 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class SmallerElementsCount {

    public static void processSmallerCounts(Scanner sc) {
        // Type Your Code Here.
        int n = sc.nextInt();
        int[] arr = new int[n];
    
        for (int i = 0; i < n; i++) {
            arr[i] = sc.nextInt();
        }
    
        TreeMap<Integer, Integer> freqMap = new TreeMap<>();
    
        for (int i = 0; i < n; i++) {
            int current = arr[i];
    
            int count = 0;
            for (int freq : freqMap.headMap(current).values()) {
                count += freq;
            }
    
            System.out.println("Elements smaller than " + current + ": " + count);
            freqMap.put(current, freqMap.getOrDefault(current, 0) + 1);
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        processSmallerCounts(sc);
        sc.close();
    }
}
```

---

## 
- **Section**: M08T03 - Utility Classes using Set
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=21305)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=278640&cmid=21305&showall=1)

### Question 1

**Question Text:**
> Check if All Characters of One String Are Present in AnotherUse Set<Character> for both strings and use containsAll().For example:
> 
> 
> Input
> Result
> 
> 
> 
> abcdefg
> bed
> Yes
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| abcdefg<br>bed | Yes |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class StringCharacterCheck {

    public static boolean allCharsPresent(String source, String target) {

        // Store all characters of source in a set
        HashSet<Character> set = new HashSet<>();

        for (char ch : source.toCharArray()) {
            set.add(ch);
        }

        // Check each character of target
        for (char ch : target.toCharArray()) {
            if (!set.contains(ch)) {
                return false;
            }
        }

        return true;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String source = sc.nextLine();
        String target = sc.nextLine();

        boolean result = allCharsPresent(source, target);
        System.out.println(result ? "Yes" : "No");

        sc.close();
    }
}
```

### Question 2

**Question Text:**
> Sort only a subrange of an Array using Arrays.sort(array, fromIndex, toIndex)For example:
> 
> 
> Input
> Result
> 
> 
> 
> 7
> 10 5 8 1 3 7 6
> 2
> 5
> 
> Array after partial sorting:
> 10 5 1 3 7 8 6 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 7<br>10 5 8 1 3 7 6<br>2<br>5 | Array after partial sorting:<br>10 5 1 3 7 8 6 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class PartialArraySort {

    public static void sortPartialArray(Scanner sc) {

        int n = sc.nextInt();
        int[] arr = new int[n];

        for (int i = 0; i < n; i++) {
            arr[i] = sc.nextInt();
        }

        int start = sc.nextInt();
        int end = sc.nextInt();

        // Sort only the specified range
        Arrays.sort(arr, start, end + 1);

        // Print the array
        System.out.println("Array after partial sorting:");
        for (int i = 0; i < n; i++) {
            System.out.print(arr[i] + " ");
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        sortPartialArray(sc);
        sc.close();
    }
}
```

### Question 3

**Question Text:**
> Merge two Arrays into one using Arrays.copyOf() and System.arraycopy().Input Format:
> 
> First line: integer n — size of first array.
> Next n integers: elements of first array. 
> Next line: integer m — size of second array. 
> Next m integers: elements of second array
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
> 3
> 10 20 30
> Merged Array:
> 1 2 3 4 5 10 20 30
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5<br>1 2 3 4 5<br>3<br>10 20 30 | Merged Array:<br>1 2 3 4 5 10 20 30 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class MergeArrays {

    public static int[] readArray(Scanner sc, int size) {
        int[] array = new int[size];
        for (int i = 0; i < size; i++) {
            array[i] = sc.nextInt();
        }
        return array;
    }

    public static int[] mergeArrays(int[] arr1, int[] arr2) {
        int[] merged = new int[arr1.length + arr2.length];

        int index = 0;

        // Copy elements of first array
        for (int i = 0; i < arr1.length; i++) {
            merged[index++] = arr1[i];
        }

        // Copy elements of second array
        for (int i = 0; i < arr2.length; i++) {
            merged[index++] = arr2[i];
        }

        return merged;
    }

    public static void printArray(int[] array) {
        for (int num : array) {
            System.out.print(num + " ");
        }
        System.out.println();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        int[] arr1 = readArray(sc, n);

        int m = sc.nextInt();
        int[] arr2 = readArray(sc, m);

        int[] merged = mergeArrays(arr1, arr2);

        System.out.println("Merged Array:");
        printArray(merged);

        sc.close();
    }
}
```

### Question 4

**Question Text:**
> Given a list of people names, remove all names starting with vowels using removeIf()For example:
> 
> 
> Input
> Result
> 
> 
> 
> 6
> Alice
> Bob
> Eve
> Oscar
> Uma
> Charlie
> 
> [Bob, Charlie]
> 
> 
> 
> 3
> Ivy
> Oliver
> Anna
> 
> []
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 6<br>Alice<br>Bob<br>Eve<br>Oscar<br>Uma<br>Charlie | [Bob, Charlie] |
| 3<br>Ivy<br>Oliver<br>Anna | [] |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class RemoveNamesStartingWithVowels {

    public static void removeNamesStartingWithVowels(List<String> names) {
        Iterator<String> it = names.iterator();

        while (it.hasNext()) {
            String name = it.next();
            if (!name.isEmpty()) {
                char ch = Character.toLowerCase(name.charAt(0));
                if (ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u') {
                    it.remove();
                }
            }
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        sc.nextLine();

        List<String> names = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            names.add(sc.nextLine().trim());
        }

        removeNamesStartingWithVowels(names);
        System.out.println(names);

        sc.close();
    }
}
```

### Question 5

**Question Text:**
> Sort a String array alphabetically using Arrays.sort()For example:
> 
> 
> Input
> Result
> 
> 
> 
> 5
> Banana
> Apple
> Mango
> Orange
> Grapes
> Sorted Strings:
> Apple
> Banana
> Grapes
> Mango
> Orange
> 
> 5
> zebra
> apple
> Orange
> Banana
> grapes
> 
> Sorted Strings:
> Banana
> Orange
> apple
> grapes
> zebra
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5<br>Banana<br>Apple<br>Mango<br>Orange<br>Grapes | Sorted Strings:<br>Apple<br>Banana<br>Grapes<br>Mango<br>Orange |
| 5<br>zebra<br>apple<br>Orange<br>Banana<br>grapes | Sorted Strings:<br>Banana<br>Orange<br>apple<br>grapes<br>zebra |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class SortStringArray {

    public static void sortAndPrintStrings(Scanner sc) {

        int n = sc.nextInt();
        sc.nextLine(); // consume the leftover newline

        String[] arr = new String[n];


        for (int i = 0; i < n; i++) {
            arr[i] = sc.nextLine();
        }

      
        Arrays.sort(arr);

      
        System.out.println("Sorted Strings:");
        for (String str : arr) {
            System.out.println(str);
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        sortAndPrintStrings(sc);
        sc.close();
    }
}
```

---

## 
- **Section**: M08T04 - HashMap, LinkedHashMap and their Operations
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=22411)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=278658&cmid=22411&showall=1)

### Question 1

**Question Text:**
> Frequency Queries (HackerRank)Input Format:Number of queries q, For each query:
> 
>  1 val → Insert val.
>   2 val → Delete one occurrence of val.
>   3 f → Print 1 if any integer has exactly frequency f, else print 0.
> 
> You have to handle 3 types of queries on a data structure:
> 
> Insert val
> Delete val (if exists)
> Check if any integer exists whose frequency is exactly f
> For example:
> 
> 
> Input
> Result
> 
> 
> 
> 8
> 1 5
> 1 6
> 3 2
> 1 10
> 1 10
> 1 6
> 2 5
> 3 2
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
| 8<br>1 5<br>1 6<br>3 2<br>1 10<br>1 10<br>1 6<br>2 5<br>3 2 | 0<br>1 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class FrequencyQueries {

    public static void processQueries(List<int[]> queries) {
        // Type Your Code Here.
        Map<Integer, Integer> freqMap = new HashMap<>();
        Map<Integer, Integer> countMap = new HashMap<>();
    
        for (int[] query : queries) {
            int type = query[0];
            int val = query[1];
    
            if (type == 1) { // Insert
                int oldFreq = freqMap.getOrDefault(val, 0);
                int newFreq = oldFreq + 1;
    
                freqMap.put(val, newFreq);
    
                if (oldFreq > 0) {
                    countMap.put(oldFreq, countMap.get(oldFreq) - 1);
                }
                countMap.put(newFreq, countMap.getOrDefault(newFreq, 0) + 1);
    
            } else if (type == 2) { // Delete
                int oldFreq = freqMap.getOrDefault(val, 0);
                if (oldFreq > 0) {
                    int newFreq = oldFreq - 1;
    
                    countMap.put(oldFreq, countMap.get(oldFreq) - 1);
    
                    if (newFreq > 0) {
                        freqMap.put(val, newFreq);
                        countMap.put(newFreq, countMap.getOrDefault(newFreq, 0) + 1);
                    } else {
                        freqMap.remove(val);
                    }
                }
    
            } else if (type == 3) { // Check frequency
                if (countMap.getOrDefault(val, 0) > 0) {
                    System.out.println(1);
                } else {
                    System.out.println(0);
                }
            }
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int q = sc.nextInt();
        List<int[]> queries = new ArrayList<>();

        for (int i = 0; i < q; i++) {
            int type = sc.nextInt();
            int val = sc.nextInt();
            queries.add(new int[]{type, val});
        }

        processQueries(queries);
        sc.close();
    }
}
```

### Question 2

**Question Text:**
> Subarray Sum equals 'k' (Google, Meta, Amazon)Given an array of integers nums and an integer k, Return the total number of continuous subarrays whose sum equals k.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 5
> 1 1 1 1 1
> 2
> 
> 4
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5<br>1 1 1 1 1<br>2 | 4 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class SubarraySumEqualsK {

    public static int subarraySum(int[] nums, int k) {
        // Type Your Code Here.
        Map<Integer, Integer> prefixCount = new HashMap<>();
        prefixCount.put(0, 1); // base case: sum = 0 occurs once
    
        int sum = 0;
        int count = 0;
    
        for (int num : nums) {
            sum += num;
    
            if (prefixCount.containsKey(sum - k)) {
                count += prefixCount.get(sum - k);
            }
    
            prefixCount.put(sum, prefixCount.getOrDefault(sum, 0) + 1);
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

        int result = subarraySum(nums, k);
        System.out.println(result);
        sc.close();
    }
}
```

### Question 3

**Question Text:**
> Remove all duplicate characters from a string using HashMap.For example:
> 
> 
> Input
> Result
> 
> 
> 
> programming
> 
> progamin
> 
> 
> aabbccddeeff
> 
> abcdef
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| programming | progamin |
| aabbccddeeff | abcdef |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class RemoveDuplicatesUsingHashMap {
    public static String removeDuplicates(String s) {
        // Type your Code Here
        HashMap<Character, Boolean> seen = new HashMap<>();
        StringBuilder result = new StringBuilder();
    
        for (char ch : s.toCharArray()) {
            if (!seen.containsKey(ch)) {
                seen.put(ch, true);
                result.append(ch);
            }
        }
    
        return result.toString();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String input = sc.nextLine();
        String output = removeDuplicates(input);
        System.out.println(output);
        sc.close();
    }
}
```

### Question 4

**Question Text:**
> Check if two strings are anagrams using a HashMap.An anagram means both strings contain the same characters with the same frequencies (order doesn't matter).For example:
> 
> 
> Input
> Result
> 
> 
> 
> listen
> silent
> 
> Anagram
> 
> 
> 
> race
> caree
> 
> Not Anagram
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| listen<br>silent | Anagram |
| race<br>caree | Not Anagram |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class AnagramChecker {

    public static boolean isAnagram(String s1, String s2) {
        // Type Your Code Here
        s1 = s1.toLowerCase();
        s2 = s2.toLowerCase();
    
        if (s1.length() != s2.length()) {
            return false;
        }
    
        HashMap<Character, Integer> freqMap = new HashMap<>();
    
        for (char c : s1.toCharArray()) {
            freqMap.put(c, freqMap.getOrDefault(c, 0) + 1);
        }
    
        for (char c : s2.toCharArray()) {
            if (!freqMap.containsKey(c)) {
                return false;
            }
            freqMap.put(c, freqMap.get(c) - 1);
            if (freqMap.get(c) == 0) {
                freqMap.remove(c);
            }
        }
    
        return freqMap.isEmpty();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s1 = sc.nextLine().trim();
        String s2 = sc.nextLine().trim();

        if (isAnagram(s1, s2)) {
            System.out.println("Anagram");
        } else {
            System.out.println("Not Anagram");
        }

        sc.close();
    }
}
```

### Question 5

**Question Text:**
> Top 'k' Frequent Elements (Microsoft, Meta)Given an integer array nums and an integer k, Return the k most frequent elements.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 6
> 1 1 1 2 2 3
> 2
> 
> 1 2
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 6<br>1 1 1 2 2 3<br>2 | 1 2 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class TopKFrequentElements {

    public static List<Integer> topKFrequent(int[] nums, int k) {
       
        Map<Integer, Integer> freqMap = new HashMap<>();
        for (int num : nums) {
            freqMap.put(num, freqMap.getOrDefault(num, 0) + 1);
        }

        PriorityQueue<Integer> minHeap = new PriorityQueue<>(
            (a, b) -> freqMap.get(a) - freqMap.get(b) // compare by frequency
        );

        for (int num : freqMap.keySet()) {
            minHeap.add(num);
            if (minHeap.size() > k) {
                minHeap.poll(); 
            }
        }

        // Step 3: Convert heap to list
        List<Integer> result = new ArrayList<>();
        while (!minHeap.isEmpty()) {
            result.add(minHeap.poll());
        }
        Collections.reverse(result); // optional: highest frequency first
        return result;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) {
            nums[i] = sc.nextInt();
        }
        int k = sc.nextInt();

        List<Integer> result = topKFrequent(nums, k);
        for (int num : result) {
            System.out.print(num + " ");
        }
        sc.close();
    }
}
```

---

## 
- **Section**: M08T05 - TreeMap, Operations and Utility Classes
- **Quiz Page**: [Link](https://training2.saveetha.in/mod/quiz/view.php?id=22410)
- **Attempt Review**: [Review Link](https://training2.saveetha.in/mod/quiz/review.php?attempt=278674&cmid=22410&showall=1)

### Question 1

**Question Text:**
> Leaderboard Problem: Design a leaderboard where score updates happen frequently. Use TreeMap to maintain top scores.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 5
> Alice 100
> Bob 150
> Charlie 120
> David 150
> Eva 130
> Leaderboard:
> Bob -> 150
> David -> 150
> Eva -> 130
> Charlie -> 120
> Alice -> 100
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 5<br>Alice 100<br>Bob 150<br>Charlie 120<br>David 150<br>Eva 130 | Leaderboard:<br>Bob -> 150<br>David -> 150<br>Eva -> 130<br>Charlie -> 120<br>Alice -> 100 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class Leaderboard {

    static class LeaderboardSystem {
        private TreeMap<Integer, List<String>> scoreMap;

        public LeaderboardSystem() {
            scoreMap = new TreeMap<>();
        }

        public void addScore(String user, int score) {
            // Type Your Code Here.
            scoreMap.computeIfAbsent(score, k -> new ArrayList<>()).add(user);
        }

        public void displayLeaderboard() {
            // Type Your Code Here
            System.out.println("Leaderboard:");
            for (Map.Entry<Integer, List<String>> entry : scoreMap.descendingMap().entrySet()) {
                int score = entry.getKey();
                List<String> users = entry.getValue();
        
                for (String user : users) {
                    System.out.println(user + " -> " + score);
                }
            }
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        LeaderboardSystem leaderboard = new LeaderboardSystem();

        int n = sc.nextInt(); 
        sc.nextLine();

        for (int i = 0; i < n; i++) {
            String user = sc.next();
            int score = sc.nextInt();
            leaderboard.addScore(user, score);
        }

        leaderboard.displayLeaderboard();
        sc.close();
    }
}
```

### Question 2

**Question Text:**
> Longest Consecutive Sequence: Given an unsorted array, find the longest consecutive sequence using a TreeMap.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 6
> 100 4 200 1 3 2
> 
> 4
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 6<br>100 4 200 1 3 2 | 4 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class LongestConsecutiveUsingTreeMap {

    public static int longestConsecutive(int[] nums) {
        // Type Your Code Here.
        if (nums.length == 0) return 0;
        TreeMap<Integer, Integer> map = new TreeMap<>();
        for (int num : nums) {
            map.put(num, 1);
        }
    
        int maxLen = 1;
        int currLen = 1;
    
        Integer prev = null;

        for (int key : map.keySet()) {
            if (prev != null && key == prev + 1) {
                currLen++;
            } else {
                currLen = 1;
            }
            maxLen = Math.max(maxLen, currLen);
            prev = key;
        }

        return maxLen;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(); 
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) {
            nums[i] = sc.nextInt();
        }
        int result = longestConsecutive(nums);
        System.out.println(result);

        sc.close();
    }
}
```

### Question 3

**Question Text:**
> TreeMap with Custom Comparator (Reverse Order): Create a TreeMap where keys are stored in reverse order.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 3
> 1
> One
> 3
> Three
> 2
> Two
> 
> 3 -> Three  
> 2 -> Two  
> 1 -> One
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 3<br>1<br>One<br>3<br>Three<br>2<br>Two | 3 -> Three  <br>2 -> Two  <br>1 -> One |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class ReverseOrderTreeMap {
    public static TreeMap<Integer, String> createReverseTreeMap(Map<Integer, String> input) {
        // Type Your Code Here.
        TreeMap<Integer, String> reverseMap = new TreeMap<>(Collections.reverseOrder());
        reverseMap.putAll(input);
        return reverseMap;
    }
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Map<Integer, String> inputMap = new HashMap<>();
        int n = sc.nextInt(); 
        for (int i = 0; i < n; i++) {
            int key = sc.nextInt();
            sc.nextLine();
            String value = sc.nextLine();
            inputMap.put(key, value);
        }
        TreeMap<Integer, String> reverseMap = createReverseTreeMap(inputMap);
        reverseMap.forEach((k, v) -> System.out.println(k + " -> " + v));
        sc.close();
    }
}
```

### Question 4

**Question Text:**
> Palindrome Pair Finder: Find all pairs of strings that can form a palindrome using TreeMap prefix searching.For example:
> 
> 
> Input
> Result
> 
> 
> 
> 3
> bat
> tab
> cat
> 
> [1, 0]
> [0, 1]
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| 3<br>bat<br>tab<br>cat | [1, 0]<br>[0, 1] |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class PalindromePairsFinder {
    private static boolean isPalindrome(String s) {
        int l = 0, r = s.length() - 1;
        while (l < r)
            if (s.charAt(l++) != s.charAt(r--))
                return false;
        return true;
    }

    public static List<List<Integer>> findPalindromePairs(String[] words) {
        // Type Your Code Here.
        List<List<Integer>> result = new ArrayList<>();
        TreeMap<String, Integer> map = new TreeMap<>();
        for (int i = 0; i < words.length; i++) {
            map.put(words[i], i);
        }
    
        for (int i = 0; i < words.length; i++) {
            String word = words[i];
    
            for (int j = 0; j <= word.length(); j++) {
                String left = word.substring(0, j);
                String right = word.substring(j);

                if (isPalindrome(left)) {
                    String revRight = new StringBuilder(right).reverse().toString();
                    Integer idx = map.get(revRight);
                    if (idx != null && idx != i) {
                        result.add(Arrays.asList(idx, i));
                    }
                }
    
                if (j != word.length() && isPalindrome(right)) {
                    String revLeft = new StringBuilder(left).reverse().toString();
                    Integer idx = map.get(revLeft);
                    if (idx != null && idx != i) {
                        result.add(Arrays.asList(i, idx));
                    }
                }
            }
        }
        return result;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        sc.nextLine();
        String[] words = new String[n];
        for (int i = 0; i < n; i++) {
            words[i] = sc.nextLine();
        }

        List<List<Integer>> pairs = findPalindromePairs(words);
        for (List<Integer> pair : pairs) {
            System.out.println(pair);
        }
        sc.close();
    }
}
```

### Question 5

**Question Text:**
> Word Frequency Counter: Given a paragraph, count the frequency of words using a TreeMap.For example:
> 
> 
> Input
> Result
> 
> 
> 
> The cat chased the mouse and the dog chased the cat.
> 
> and -> 1
> cat -> 2
> chased -> 2
> dog -> 1
> mouse -> 1
> the -> 4
> 
> 
> 
> 
> Answer:(penalty regime: 0 %)

**Test Cases / Results:**
| Input | Result |
| --- | --- |
| The cat chased the mouse and the dog chased the cat. | and -> 1<br>cat -> 2<br>chased -> 2<br>dog -> 1<br>mouse -> 1<br>the -> 4 |

**Status**: Passed all tests! ✅


**Solution Code (java):**
```java
import java.util.*;

public class WordFrequencyCounter {

    public static TreeMap<String, Integer> countWordFrequency(String paragraph) {
        // Type Your Code Here.
        TreeMap<String, Integer> freqMap = new TreeMap<>();

        String[] words = paragraph.toLowerCase().split("[^a-z]+");
    
        for (String word : words) {
            if (!word.isEmpty()) {
                freqMap.put(word, freqMap.getOrDefault(word, 0) + 1);
            }
        }
    
        return freqMap;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String paragraph = sc.nextLine();  // Read full paragraph

        TreeMap<String, Integer> freqMap = countWordFrequency(paragraph);

        for (Map.Entry<String, Integer> entry : freqMap.entrySet()) {
            System.out.println(entry.getKey() + " -> " + entry.getValue());
        }

        sc.close();
    }
}
```
