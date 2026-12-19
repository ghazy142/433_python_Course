#S 9 | Number systems and bitwise operators | bin() · & · ^ · ~ · << · >>
Computers store every number in **binary** (0s and 1s). Bitwise operators work directly on those bits, and they are fast and useful.

@learn
- work out tricky operator puzzles
- write numbers in binary, octal and hexadecimal
- use & | ^ ~ on bits
- multiply and divide with << and >>
- check even numbers and powers of 2

## Operator puzzles
```run
print(2 ** 2 ** 3)            # ** goes from right to left: 2 ** 8
print(2 // 4, -2 // 4)        # // rounds DOWN
print(5 % 4, -5 % 4, 5 % -4)  # % takes the sign of the right number
print(2 * 3 % 5)              # left to right: 6 % 5
```

## Number systems
```table
System | Prefix | Convert to it | Example
binary (2) | `0b` | `bin(28)` | `0b11100`
octal (8) | `0o` | `oct(28)` | `0o34`
hexadecimal (16) | `0x` | `hex(28)` | `0x1c`
```

```run
print(bin(28), oct(28), hex(28))
print(bin(28).replace("0b", ""))
print(123 + 0b1011101 + 0o723 + 0x51da)   # Python adds them all as normal numbers
print(int("11100", 2))
```

## Bitwise operators
Write the numbers in binary and compare them **bit by bit**:

```code
 14 = 1110      14 = 1110      14 = 1110
& 6 = 0110    | 6 = 0110    ^ 6 = 0110
      ----          ----          ----
      0110 = 6      1110 = 14     1000 = 8
```

```run
print(14 & 6, 14 | 6, 14 ^ 6)
print(~14)                     # ~x is always -x - 1
print(14 >> 2, 14 << 2)        # 1110 -> 11 = 3, 1110 -> 111000 = 56
```

```table
Operator | A result bit is 1 when...
`&` AND | both bits are 1
`|` OR | at least one bit is 1
`^` XOR | the bits are different
`x << n` | (moves the bits left: x · 2ⁿ)
`x >> n` | (moves the bits right: x // 2ⁿ)
```

## Bit tricks
```run
n = 2
n <<= 1          # times 2
n <<= 3          # times 8
n >>= 2          # divided by 4
print(n)
for x in [6, 7]:
    print(x, "even" if x & 1 == 0 else "odd")      # the last bit tells it
for x in [32, 12]:
    print(x, x > 0 and x & (x - 1) == 0)           # power of 2?
```

!tip A power of 2 has exactly one 1 bit (32 = 100000). `x - 1` flips it to 011111, so `x & (x - 1)` is 0.

@tasks
- A converter: ask for a number and a base (2, 8 or 16) and print it in that base.
- `print()` with `sep` and `end`: print the roles Druid; Barbarian; Wizard; on one line.
- Work out 13 & 6, 13 | 6, 13 ^ 6, ~13, 13 << 2, 6 >> 2 on paper, then check them.

```predict
print(9 & 5, 9 | 5, 9 ^ 5)
```
```predict
print(~0, ~5)
```
```predict
print(3 << 3, 40 >> 3)
```
```predict
print(-7 // 2, -7 % 2)
```

#S 10 | Tuples | ( ) · immutable · unpacking
A tuple is like a list that **can never change**. Use it for data that should stay the same: coordinates, dates, settings.

@learn
- create tuples (and the one-element trap)
- convert between lists and tuples
- index, slice, compare, add and repeat
- count, index and unpack

## Creating tuples
```run
empty = ()
nums = (1, 2, 3, 4)
mixed = (1, "sth", True, [1, 2], nums)
packed = 1, 10, 20            # the brackets are optional
print(nums, packed)
print(type((1)), type((4,)))
```

!warn `(1)` is just the number 1 in brackets. A one-element tuple needs a comma: `(1,)`.

## List ↔ tuple
```run
my_list = [1, 2, 3]
my_tuple = tuple(my_list)
back = list(my_tuple)
print(my_tuple, back)
```

## Tuples can't change
```run
t = (1, 2, 3)
t.append(4)
```

```run
t = (1, 2, 3)
t[0] = 9
```

To "change" a tuple, build a **new** one:

```run
t = (1, 2, 3, 4)
temp = list(t)
temp[2] = "Logiscool"
t = tuple(temp)
print(t)
t = t[:1] + (33,) + t[1:]
print(t)
```

!warn A tuple **can** contain a list, and the list can still change: `t = (1, [3, 4])` then `t[1][0] = 111` works.

## Everything that doesn't change still works
```run
t = (1, 2, 3, 4, 5)
print(t[1], t[-1], t[:2], t[-3:-1], len(t))
print((1, 2) + (3,), (0,) * 3)
print((1, 2, 3) == (1, 2, 3), (3, 2, 1) == (1, 2, 3))
print(3 in t, t[::-1])
```

## count, index and unpacking
```run
votes = (1, 2, 2, 3, 2, 1)
print(votes.count(2), votes.index(3))
a, b, c = (2, 4, 5)           # unpacking: one variable for each element
print(a * b * c)
x, y = 1, 2
x, y = y, x                   # swapping is unpacking too
print(x, y)
print(sorted((3, 1, 2)))      # sorted() always gives a LIST
```

!warn Unpacking needs exactly the right number of variables: `a, b = (1, 2, 3)` is a `ValueError`.

@tasks
- Split random numbers into even and odd, once from a list and once from a tuple.
- Count how many elements of a mixed list are **not** tuples.
- Calculate the average of every tuple in `((1, 2, 3), (3, 4), (10, 20, 60))`.

```predict
t = (5,)
print(type(t) == tuple, len(t))
```
```predict
t = (1, 2) * 2 + (3,)
print(t)
```
```predict
a, b, c = "xyz"
print(c, a)
```
```predict
t = (4, [1, 2])
t[1].append(3)
print(t)
```

#S 11 | Tuple practice | tuples in real problems
Problems where tuples shine: pairs of data that belong together.

@learn
- store (points, grade) pairs
- compare tuples with sorted()
- find symmetric pairs
- find the nearest neighbour
- convert binary digits to a number

## Points and grades
```run
points = [92, 47, 73, 58, 85]
results = []
for p in points:
    if p >= 85:
        results.append((p, 5))
    elif p >= 70:
        results.append((p, 4))
    elif p >= 55:
        results.append((p, 3))
    elif p >= 40:
        results.append((p, 2))
    else:
        results.append((p, 1))
results = tuple(results)
print(results)
grades = [r[1] for r in results]
print("Average grade:", sum(grades) / len(grades))
print("Best points:", max(results)[0])
```

## Same elements?
```run
t1 = (3, 1, 2, 2)
t2 = (2, 3, 2, 1)
print(t1 == t2, sorted(t1) == sorted(t2))
```

## Symmetric pairs
```run
pairs = [(6, 7), (2, 3), (7, 6), (9, 8), (10, 2), (8, 9)]
symmetric = []
for p in pairs:
    if p[::-1] in pairs and p[::-1] not in symmetric:
        symmetric.append(p)
print(symmetric)
```

## The nearest neighbour
Which tuple's second number (index `K = 1`) is the closest to 23?

```run
pairs = [(3, 4), (78, 76), (2, 3), (9, 8), (19, 21)]
target = (17, 23)
K = 1
best = 0
for i in range(len(pairs)):
    if abs(pairs[i][K] - target[K]) < abs(pairs[best][K] - target[K]):
        best = i
print(pairs[best])
```

## Binary digits to a number
Shift left and add the new bit:

```run
bits = (1, 1, 0, 1, 0, 0, 1)
decimal = 0
for b in bits:
    decimal = (decimal << 1) | b
print(decimal, int("1101001", 2))
```

@tasks
- Count how many students got each grade, and find the most and the least common grade.
- Make pairs: `('G', 'F', 'G')` → `(('G', 'F'), ('G', 'G'))`.
- Turn `[('1', '4', '6'), ('5', '8')]` into the string `"1 4 6 5 8"`.

```predict
print((2, 5) < (2, 7), (3, 0) > (2, 9))
```
```predict
p = (4, 9)
print(p[::-1], max(p))
```
```predict
d = 0
for b in (1, 0, 1):
    d = d * 2 + b
print(d)
```

#S 12 | Text files | open() · read() · write() · with
Variables disappear when the program ends. **Files** keep data, even after the computer is turned off.

@learn
- open, read and close a file
- read characters, lines, or everything
- write and append
- use with so files close by themselves

## File modes
```table
Mode | Means | If the file doesn't exist
`"r"` | read (default) | `FileNotFoundError`
`"w"` | write: **deletes** the old content | creates it
`"a"` | append: write at the end | creates it
`"w+"` / `"a+"` | write (or append) **and** read | creates it
```

## Writing and reading
```run
f = open("story.txt", "w", encoding="utf-8")
f.write("Harry lived under the stairs.\n")
f.write("One day an owl came.\n")
f.write("It brought a letter.\n")
f.close()

f = open("story.txt", "r", encoding="utf-8")
print(f.read(5))       # the first 5 characters
f.seek(0)              # back to the beginning
print(f.read())
f.close()
```

!tip `write()` doesn't start a new line by itself: add `"\n"` at the end.

## Line by line
```run
with open("story.txt", encoding="utf-8") as f:
    lines = f.readlines()
print(lines[0])
print(len(lines), "lines")
for line in lines[-2:]:            # the last 2 lines
    print(line.strip())
```

`with` closes the file automatically at the end of the block, even after an error. Use it whenever you can.

## Searching in a file
```run
with open("story.txt", encoding="utf-8") as f:
    text = f.read()
print("owl" in text, "Harry" in text, text.count("e"))
```

## Appending and copying
```run
with open("story.txt", "a", encoding="utf-8") as f:
    f.write("The end.\n")
with open("story.txt", encoding="utf-8") as f:
    text = f.read()
with open("no_spaces.txt", "w", encoding="utf-8") as g:
    g.write(text.replace(" ", ""))
with open("no_spaces.txt", encoding="utf-8") as g:
    print(g.readlines()[-1])
```

!warn Opening a file in `"w"` mode deletes everything in it immediately, even if you never write anything.

@tasks
- Write the numbers 1 to 10 into a new file, then read it back.
- Print the last n lines of a text file.
- Replace the first line of a file with a new one (use a temporary file, then `os.remove()`).

```predict
with open("t.txt", "w") as f:
    f.write("ab")
    f.write("cd")
with open("t.txt") as f:
    print(f.read())
```
```predict
with open("t.txt", "w") as f:
    f.write("1\n2\n3\n")
with open("t.txt") as f:
    print(len(f.readlines()))
```
```predict
with open("t.txt", "w") as f:
    f.write("hi")
with open("t.txt", "a") as f:
    f.write("!")
with open("t.txt") as f:
    print(f.read())
```
