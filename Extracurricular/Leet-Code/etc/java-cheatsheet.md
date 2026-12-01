3``# Java Cheatsheet

## Basics
```java
// Types: boolean, byte, short, int, long, float, double, char
String s = "hello";
int[] arr = new int[5];
int[] arr2 = {1, 2, 3};
```

## String
```java
s.length()              // length (not size())
s.charAt(i)             // char at index
s.substring(i, j)       // [i, j)
s.indexOf("x")          // first index or -1
s.equals(t)             // equality (NOT ==)
s.compareTo(t)          // lexicographic
s.toCharArray()         // → char[]
Integer.parseInt(s)     // String → int
String.valueOf(123)     // int → String
String.join(",", arr)   // join with delimiter
```

## StringBuilder
```java
StringBuilder sb = new StringBuilder();        // empty
StringBuilder sb = new StringBuilder("abc");   // from string
sb.append("x");                                // append any type
sb.insert(i, "x");                             // insert at index
sb.delete(i, j);                               // remove [i, j)
sb.deleteCharAt(i);                            // remove single char
sb.replace(i, j, "x");                         // replace [i, j)
sb.setCharAt(i, 'x');                          // set single char
sb.charAt(i);                                  // get char at index
sb.length();                                   // current length
sb.substring(i, j);                            // [i, j) → String
sb.reverse();                                  // in-place reverse
sb.toString();                                 // → String
sb.setLength(0);                               // clear / truncate
```

## Collections

### ArrayList (dynamic array)
```java
List<Integer> list = new ArrayList<>();
list.add(1);
list.get(i);
list.set(i, val);
list.remove(i);
list.size();
```

### HashMap
```java
Map<String, Integer> map = new HashMap<>();
map.put("a", 1);
map.get("a");           // null if missing
map.getOrDefault("a", 0);
map.containsKey("k");
for (var e : map.entrySet()) { e.getKey(); e.getValue(); }
```

### HashSet
```java
Set<Integer> set = new HashSet<>();
set.add(1);
set.contains(1);
```

## Sorting & Arrays
```java
Arrays.sort(arr);
Arrays.sort(arr, (a,b) -> a - b);           // ascending
Arrays.sort(arr, (a,b) -> b - a);           // descending (int[] → use Integer[])
Collections.sort(list);
Collections.reverse(list);
Arrays.fill(arr, 0);
Arrays.toString(arr);                       // print
```

## I/O
```java
Scanner sc = new Scanner(System.in);
int n = sc.nextInt();
String s = sc.next();       // one token
String line = sc.nextLine(); // whole line

// Fast I/O
BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
StringTokenizer st = new StringTokenizer(br.readLine());
int n = Integer.parseInt(st.nextToken());
```

## Common Utils
```java
Math.max/min(a, b);
Math.abs(x);
Math.pow(a, b);      // returns double
(char)('a' + i);     // int → char

// PriorityQueue (min-heap by default)
Queue<Integer> pq = new PriorityQueue<>();
pq.add(1);
pq.poll();           // pop smallest

// Max-heap:
Queue<Integer> pq = new PriorityQueue<>((a,b) -> b - a);
```

## Quick Reference (Java vs C++)
| Java | C++ equivalent |
|---|---|
| `s.length()` | `s.size()` |
| `s.charAt(i)` | `s[i]` |
| `s.substring(i,j)` | `s.substr(i,j-i)` |
| `list.get(i)` | `v[i]` |
| `map.get(k)` | `map[k]` (with `.count()` check) |
| `new ArrayList<>()` | `vector<T>` |
| `int[]` (fixed size) | `array<int,N>` or VLA |
