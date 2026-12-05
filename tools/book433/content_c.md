#S 10 | Strings and lists in depth | Block 3 · Data collections
As **secret agents** we write coded messages, decode them with slicing and manage our agent team. On the way we meet the traps that the exam likes most: escaping, immutability and copying lists.

@learn
- write quotes, new lines and backslashes inside strings
- slice with start, stop and step
- use the most important string methods
- tell aliasing and copying apart
- use `del`, `insert()`, `index()`, `sort()` and `sorted()`
- create a matrix without the "same row" trap

## Quotes and escape sequences
A backslash `\` starts an **escape sequence**: two characters in the code, but **one** character in the string.

```table
Sequence | Meaning
`\n` | new line
`\t` | tab
`\\` | one backslash
`\'` and `\"` | a quote that does not end the string
```

```run
note = 'The agent\'s password is "falcon"'
print(note)
print("Line 1\nLine 2\tafter a tab")
print("A backslash: \\")
print(len("\n"), len("a\tb"))
```

## String operators
```run
code = "AGENT"
print(code[1], code[-1])
print(code * 2 + "!")
print("GEN" in code, "gen" in code)
print("apple" < "banana", "Zoo" < "apple")
```

!exam Strings are compared letter by letter by their character codes. All capital letters come **before** all small letters, so `"Zoo" < "apple"` is `True`.

## Slicing: [start:stop:step]
- `start` is included, `stop` is **not**.
- A missing start or stop means "from the beginning" or "to the end".
- `step` jumps; a negative step goes backwards.

```run
word = "DOCUMENT"
print(word[:3], word[-4:], word[2:6])
print(word[::2], word[1::2])
print(word[::-1])
print(word[2:100])
print("!nwot eht fo tuo og"[::-1])
```

```run
word = "DOCUMENT"
print(word[100])
```

!tip Slicing never raises an error: it just returns less (or an empty string). Indexing outside the string raises `IndexError`.

## Strings cannot change
Strings are immutable. Methods like `upper()` and `replace()` return a **new** string and leave the old one untouched.

```run
codename = "falcon"
codename.upper()
print(codename)                     # unchanged!
codename = "F" + codename[1:]       # build a new string
print(codename, codename.replace("con", "ken"))
```

## Useful string methods
```table
Method | Result for `s = "  the red fox  "`
`s.strip()` | `"the red fox"`
`s.split()` | `["the", "red", "fox"]`
`" ".join(["a", "b"])` | `"a b"`
`s.upper()`, `s.lower()` | a new string in capitals / small letters
`s.count("e")` | 2
`s.find("red")` | 6 (the index, or -1 if not found)
`s.replace("red", "old")` | `"  the old fox  "`
`s.isdigit()`, `s.isalpha()` | `True` / `False` checks
```

```run
message = "  the red fox meets the old owl at midnight  "
words = message.strip().split()
print(words)
print("-".join(words[:3]).upper())
print(message.count("the"), message.find("fox"), message.find("cat"))
longest = ""
for w in words:
    if len(w) > len(longest):
        longest = w
print(longest)
```

## Your own cipher
```run
def encode(text):
    return text[::-1].upper().replace(" ", "#")

def decode(text):
    return text.replace("#", " ")[::-1].lower()

secret = encode("meet me at nine")
print(secret)
print(decode(secret))
```

## Aliasing and copying lists
`backup = team` does **not** copy the list. Both names point to the **same** list, so a change through one name is seen through the other.

```run
team = ["Ann", "Ben", "Cleo"]
backup = team
backup.append("Dan")
print(team)
print(backup is team)

copy_1 = team[:]                    # three ways to make a real copy
copy_2 = list(team)
copy_3 = team.copy()
copy_1.append("Eve")
print(team)
print(copy_1 == team, copy_2 == team, copy_2 is team)
```

!exam `==` asks "same contents?", `is` asks "the very same object?". A copy is `==` but not `is`.

## del, insert(), index(), sort() and sorted()
```run
team = ["Ann", "Ben", "Cleo", "Dan"]
del team[0]
print(team)
del team[1:]
print(team)
team.insert(0, "Fay")
print(team, team.index("Ben"))
agents = ["Zoe", "Max", "Ivy"]
print(sorted(agents))               # a NEW sorted list
print(agents)                       # unchanged
print(agents.sort())                # sorts the list itself, returns None
print(agents)
```

```run
team = ["Fay", "Ben"]
print(team.index("Zed"))
```

## The matrix trap
`[["."] * 3] * 3` copies the **reference** to one row three times. Change one row and you change "all" of them. Use a list comprehension to make separate rows.

```run
city = [["."] * 3] * 3
city[0][1] = "A"
print(city)

city = [["."] * 3 for i in range(3)]
city[0][1] = "A"
city[2][2] = "A"
for row in city:
    print(" ".join(row))
for r in range(len(city)):
    for c in range(len(city[r])):
        if city[r][c] == "A":
            print("Agent at row", r, "column", c)
```

@tasks
- Task 1-3: secret messages with escape sequences, decoding with slices, immutability.
- Task 4: analyse an intercepted message (`strip`, `split`, `join`, `count`, `find`).
- Task 5: your own cipher program with a menu.
- Task 6-7: the agent team: aliasing, copying, `del`, `insert`, `index`, `sort`.
- Task 8-9: the city map and the matrix trap. Extra: palindrome check, fill an uneven matrix.

```predict
print("Python"[::-1])
```
```predict
x = ["a", "b", "c"]
y = x
y.append("d")
print(x)
```
```predict
print(len("a\tb\\"))
```
```predict
n = [3, 1, 2]
print(n.sort(), n)
```
```predict
m = [[0]] * 2
m[0][0] = 9
print(m)
```
```predict
s = "spy"
print(s[0] + s[2:5])
```

#S 11 | Files and CSV | Block 4 · Functions and exceptions
Variables disappear when the program ends. Files keep the data. In this session we write and read text files, protect our code from missing files and read real movie data from a CSV file.

@learn
- open a file in the right mode
- use `with` so files are always closed
- read with `read()`, `readlines()` or a loop
- catch `FileNotFoundError`
- read a CSV file with the `csv` module

## Opening a file
`open(name, mode)` returns a file object. The mode says what you want to do:

```table
Mode | Meaning | If the file does not exist
`"r"` | read (the default) | `FileNotFoundError`
`"w"` | write: **deletes** the old content first | creates it
`"a"` | append: writes at the end | creates it
`"r+"` / `"w+"` | read and write | `r+`: error, `w+`: creates it
```

```run
with open("test.txt", "w") as file:
    file.write("A")
with open("test.txt", "w") as file:
    file.write("B")
with open("test.txt", "a") as file:
    file.write("C")
with open("test.txt") as file:
    print(file.read())
```

!tip `with` closes the file automatically when the block ends, even after an error. Without `with`, you must call `file.close()` yourself.

## Writing and reading lines
`write()` does not add a new line by itself; add `"\n"` at the end. `readlines()` returns a list of lines, each still ending with `"\n"`.

```run
with open("quotes.txt", "w", encoding="utf-8") as file:
    file.write("Do, or do not. There is no try.\n")
    file.write("Fear is the path to the dark side.\n")
with open("quotes.txt", encoding="utf-8") as file:
    lines = file.readlines()
print(lines)
for line in lines:
    print(line.strip())
```

```table
Method | Returns
`file.read()` | the whole file as one string
`file.read(5)` | the next 5 characters
`file.readline()` | the next line as a string
`file.readlines()` | a list of all lines
`for line in file:` | one line at a time
`file.write(text)` | writes a string (returns the number of characters)
`file.writelines(list)` | writes every string of a list
```

## Opening files safely
```run
def read_file(file_name):
    try:
        with open(file_name, encoding="utf-8") as file:
            text = file.read()
    except FileNotFoundError:
        print("There is no file called", file_name)
    else:
        return text

print(read_file("secret.txt"))
```

!exam `FileNotFoundError` is a child of `OSError`. So `except OSError:` also catches a missing file.

## Changing a file
To remove one line, read all the lines, then write back only the ones you keep:

```run
with open("shopping.txt", "w") as file:
    file.writelines(["bread\n", "milk\n", "cheese\n", "apple\n"])

def remove_item(item):
    with open("shopping.txt") as file:
        lines = file.readlines()
    with open("shopping.txt", "w") as file:
        for line in lines:
            if line.strip() != item:
                file.write(line)

remove_item("cheese")
with open("shopping.txt") as file:
    print(file.read().split())
```

## Combining two files
```run
with open("names.txt", "w") as f:
    f.write("Ann Ben Cleo")
with open("ages.txt", "w") as f:
    f.write("14 17 15")

with open("names.txt") as file:
    names = file.read().split()
with open("ages.txt") as file:
    ages = file.read().split()
people = {}
for i in range(len(names)):
    people[names[i]] = int(ages[i])
print(people)
oldest = max(people.values())
for name, age in people.items():
    if age == oldest:
        print("The oldest is", name)
```

## CSV files
CSV means *comma separated values*: a table saved as text. Why not just `split(",")`? Because a value can contain a comma itself:

```run
line = '1970,  73, "Hi, Mom!"'
print(line.split(","))
```

The `csv` module understands quotes. `next(reader)` reads the first row, which usually holds the column names:

```run
import csv
with open("movies.csv", "w") as f:
    f.write('Year, Score, Title\n1970, 73, "Hi, Mom!"\n1976, 86, "Taxi Driver"\n1990, 85, "Goodfellas"\n')

movies = []
with open("movies.csv") as file:
    reader = csv.reader(file, skipinitialspace=True)
    header = next(reader)
    for row in reader:
        movies.append((int(row[0]), int(row[1]), row[2]))
print(header)
print(movies)
best = movies[0]
for movie in movies:
    if movie[1] > best[1]:
        best = movie
print("Best:", best[2])
decades = {}
for year, score, title in movies:
    decade = year // 10 * 10
    decades[decade] = decades.get(decade, 0) + 1
print(decades)
```

@tasks
- Task 1: write quotes to a file, append one more and read them back.
- Task 2-3: `read_file()` with `FileNotFoundError`, then count a letter.
- Task 4: the shopping list and `remove_item()`.
- Task 5: combine names.txt and ages.txt, find the oldest person.
- Task 6-8: the De Niro movies CSV: best, worst, average, movies per decade. (Download the lesson files from the Lessons page.)

```predict
print("a,b,,c".split(","))
```
```predict
movie = (1990, 85, "Goodfellas")
year, score, title = movie
print(score)
```
```predict
print(1987 // 10 * 10)
```
```predict
print(" 73 ".strip() + "1", int(" 42 ") + 1)
```
```predict
with open("t.txt", "w") as f:
    f.write("hi\n")
    f.write("there")
with open("t.txt") as f:
    print(len(f.readlines()))
```
```predict
try:
    open("no_such_file.txt")
except OSError:
    print("OS")
except FileNotFoundError:
    print("FNF")
```

#S 12 | Python fundamentals and recursion | Block 1 · Computer programming and Python fundamentals
The last session works like a **detective's checklist** for Block 1 of the exam: the words of the language, the rules of writing it, the tricky division operators, float accuracy, precedence, and finally recursion.

@learn
- explain lexis, syntax and semantics
- spot keywords and invalid names
- write code in PEP 8 style
- calculate `//` and `%` with negative numbers
- explain why `0.1 + 0.2 == 0.3` is `False`
- write recursive functions with a base case

## Lexis, syntax and semantics
```table
Word | Meaning | Error example
**lexis** | the words a language has (keywords, names, literals) | `prnt` is not a known name
**syntax** | the rules for putting the words together | `if 5 > 3` without a colon
**semantics** | what the code means: does it make sense? | `average = 4 + 6 / 2` runs, but gives 7, not 5
```

## Keywords and names
Keywords are reserved words like `if`, `for`, `def`, `True`, `None`. A name (identifier) may contain letters, digits and `_`, must not start with a digit and must not be a keyword. Names are case-sensitive.

```run
import keyword
for name in ["score", "2nd_place", "my-name", "_hidden", "class", "Class", "None", "total_sum"]:
    if keyword.iskeyword(name):
        print(name, "-> keyword")
    elif name.isidentifier():
        print(name, "-> valid name")
    else:
        print(name, "-> invalid name")
```

## pass
A block can never be empty. `pass` does nothing, it just fills the block:

```run
def save_game():
    pass

print(save_game())
```

## PEP 8: the style guide
PEP 8 is the official style guide for Python code. Python does not force it, but every good programmer follows it.

```table
Rule | Good | Bad
4 spaces per indentation level | `    total += n` | 2 spaces, or tabs mixed with spaces
names of variables and functions: small letters with `_` | `calculate_average` | `CalcAvg`
constants: capital letters | `MAX_SCORE = 100` | `maxscore = 100`
spaces around `=` and operators | `s = s + x` | `s=s+x`
one statement per line | two lines | `for X in L:s+=X`
```

## Division with negative numbers
`//` always rounds **down** (towards minus infinity), not towards zero. The result of `%` has the **same sign as the divisor** (the number on the right).

```run
for a, b in [(7, 2), (-7, 2), (7, -2), (-7, -2)]:
    print(a, "//", b, "=", a // b, "   ", a, "%", b, "=", a % b)
```

!exam This is always true: `(a // b) * b + a % b == a`. Use it to check your answer: `-7 // 2` is `-4`, so `-7 % 2` must be `-7 - (-4 * 2)` = `1`.

`%` is great for things that go round in a circle, like clocks and weekdays:

```run
days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
today = 2
print("In 10 days:", days[(today + 10) % 7])
print("3 days ago:", days[(today - 3) % 7])
minutes = 135
print(minutes // 60, "hours", minutes % 60, "minutes")
```

## The type of a result
```run
print(type(7 / 7), 7 / 7)
print(type(7 // 7), type(7.0 // 7))
print(2 ** -1, 2 ** 0.5 == 2 ** (1 / 2))
```

!tip `/` **always** gives a float. `//`, `%` and `**` give an int only if both sides are ints (and for `**` the exponent is not negative).

## Float accuracy
Computers store floats in binary, and many decimals (like 0.1) cannot be stored exactly. Never compare floats with `==`:

```run
print(0.1 + 0.2)
print(0.1 + 0.2 == 0.3)
print(round(0.1 + 0.2, 2) == 0.3)
print(abs(0.1 + 0.2 - 0.3) < 1e-9)
print(1e3, 1.5e-4)
```

## Precedence puzzles
```run
print(2 ** 3 ** 2)        # ** from right to left: 2 ** 9
print(-2 ** 2)            # ** is stronger than the minus
print((-2) ** 2)
print(10 - 4 - 3)         # left to right
print(not True == False)  # == first, then not
```

## Recursion
A recursive function **calls itself**. It needs two parts:
- a **base case** where it stops,
- a **recursive case** that calls itself with a smaller problem.

```run
def countdown(n):
    if n == 0:
        print("Liftoff!")
    else:
        print(n)
        countdown(n - 1)

countdown(3)
```

```run
def digit_sum(n):
    if n < 10:
        return n
    return n % 10 + digit_sum(n // 10)

def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)

print(digit_sum(2024), factorial(5))
```

How does `factorial(4)` work? Every call waits for the next one:

```code
factorial(4) = 4 * factorial(3)
             = 4 * 3 * factorial(2)
             = 4 * 3 * 2 * factorial(1)
             = 4 * 3 * 2 * 1 = 24
```

Recursion is perfect for things inside things, like chests inside chests:

```run
treasure = [5, [10, [20, 1]], 3, [[7]]]

def count_gold(chest):
    total = 0
    for item in chest:
        if type(item) == list:
            total += count_gold(item)
        else:
            total += item
    return total

print(count_gold(treasure))
```

```run
def forever(n):
    return forever(n + 1)

forever(1)
```

!warn Without a base case the function never stops, and Python raises `RecursionError` (about 1000 calls deep).

@tasks
- Task 1-2: valid names and keywords, then find the syntax and semantic errors.
- Task 3: rewrite badly styled code in PEP 8 style.
- Task 4-6: division puzzles, the clock and calendar, the seconds converter.
- Task 7: float accuracy.
- Task 8-10: countdown, digit sum, treasure chests. Extra: factorial and reversing a word with recursion.

```predict
print(-11 // 3, -11 % 3)
```
```predict
print(1 + 2 * 3 ** 2 // 4)
```
```predict
def f(n):
    if n <= 0:
        return 0
    return n + f(n - 2)
print(f(5))
```
```predict
print(0.1 * 3 == 0.3)
```
```predict
print(9 % -4, 9 // -4)
```
```predict
def r(s):
    if len(s) <= 1:
        return s
    return r(s[1:]) + s[0]
print(r("abc"))
```
