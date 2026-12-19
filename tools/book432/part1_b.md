#S 5 | Matrices | lists in lists
A matrix is a list of lists: a table with **rows** and **columns**. Games boards, timetables and pictures are all matrices.

@learn
- create a matrix by hand and with loops
- read one element, one row, one column
- change an element
- sort a matrix
- build a magic square

## Creating a matrix
```run
matrix = [[1, 2, 3, 4],
          [5, 6, 7, 8],
          [9, 10, 11, 12]]
print(matrix[1])           # row 1
print(matrix[1][2])        # row 1, column 2
print(len(matrix), len(matrix[0]))   # rows, columns
```

With loops: a **new** row list for every row.

```run
grid = []
for i in range(3):         # 3 rows
    row = []
    for j in range(4):     # 4 columns
        row.append(j)
    grid.append(row)
print(grid)
```

!warn Create the `row = []` **inside** the outer loop. If all the rows are the same list, changing one row changes all of them.

## Reading rows and columns
```run
team = [[1, "Nora", 24, 176],
        [4, "Noemie", 25, 180],
        [13, "Emily", 22, 178]]
print(team[-1])            # last row
print(team[2][1])          # third row, second column
names = []
for player in team:
    names.append(player[1])
print(names)               # the second column
```

## Every element
```run
team = [[1, "Nora"], [4, "Noemie"]]
for row in team:
    for item in row:
        print(item, end=" | ")
```

## Changing and sorting
```run
m = [[5, 1, 9], [3, 8, 2], [5, 0, 4]]
m[0][0] = "X"
print(m)
m = [[5, 1, 9], [3, 8, 2], [5, 0, 4]]
m.sort()                   # sorts the ROWS, by their first element
print(m)
for row in m:
    row.sort()             # sorts inside every row
print(m)
```

## A magic square
Every row, column and diagonal adds up to the same number. Start in the middle of the top row, then always move up-right:

```run
n = 3
square = [[0] * n for i in range(n)]
i, j = 0, n // 2
for num in range(1, n * n + 1):
    square[i][j] = num
    new_i, new_j = (i - 1) % n, (j + 1) % n
    if square[new_i][new_j]:
        i += 1
    else:
        i, j = new_i, new_j
for row in square:
    print(row, sum(row))
```

@tasks
- Ask the user for a row, a column and a new value (and its type), then change the matrix.
- Make your own weekly timetable as a matrix and print it day by day.

```predict
m = [[1, 2], [3, 4], [5, 6]]
print(m[2][0] + m[0][1])
```
```predict
m = [[1, 2, 3], [4, 5, 6]]
print(len(m), len(m[1]))
```
```predict
m = [[2, 9], [1, 5]]
m.sort()
print(m)
```

#S 6 | List comprehensions | [x for x in ...]
A list comprehension builds a list in **one line**. It's shorter, and once you can read it, clearer too.

@learn
- turn a loop into a list comprehension
- add a condition
- build a matrix in one line
- work with 3D lists

## From loop to one line
```run
list_1 = []
for i in range(4, 10):
    list_1.append(i)

list_2 = [x for x in range(4, 10)]
print(list_1)
print(list_2)
```

```code
[ x * x      for x in range(10)      if x % 2 == 0 ]
   what to put    where it comes from    only if...
```

```run
evens = [x for x in range(20) if x % 2 == 0]
squares = [x * x for x in range(6)]
upper = [w.upper() for w in ["hi", "py"]]
print(evens, squares, upper)
```

## A matrix in one line
The inner comprehension makes **one row**, the outer one repeats it:

```run
a = [[i for i in range(4)] for j in range(3)]
b = [[j for i in range(4)] for j in range(3)]
print(a)
print(b)
```

!tip Read it from the outside in: "for every `j`, make a row; in the row, for every `i`, put ...".

## A month of temperatures
```run
import random
random.seed(1)
month = [[random.randint(-5, 32) for hour in range(24)] for day in range(30)]
averages = [round(sum(day) / 24, 1) for day in month]
hottest = max(averages)
print("Hottest day:", averages.index(hottest) + 1, "with", hottest, "°C on average")
```

## 3D lists
A list of matrices: buildings → floors → rooms.

```run
city = [[[b * 100 + f * 10 + r for r in range(3)] for f in range(2)] for b in range(2)]
print(city[1])            # building 1
print(city[1][0])         # building 1, floor 0
print(city[1][0][2])      # building 1, floor 0, room 2
```

!tip matplotlib can draw 3D shapes too (cubes with `ax.voxels()`, arrows with `ax.quiver()`): try the examples in the lesson file.

@tasks
- A tax calculator: 18% minus 560 gold up to 85,430 gold, above that 14,900 gold + 27% of the rest. Use it on a matrix of incomes.
- A matrix with `i ** 4 + j`: 3 rows, 10 columns.

```predict
print([x * 2 for x in range(4)])
```
```predict
print([c for c in "python" if c in "aeiou"])
```
```predict
m = [[r * c for c in range(3)] for r in range(3)]
print(m[2])
```

#S 7 | Modules, packages and dates | import · datetime · numpy
Now we make **our own** module, then work with dates and a bit of maths.

@learn
- create your own module and package
- import in different ways
- work with dates and time differences
- solve equations with numpy

## Your own module
A module is just a `.py` file. A package is a folder of modules (usually with an `__init__.py` file inside).

```code
my_project/
├── main.py
└── mypackage/
    ├── __init__.py
    └── tools.py        ← def average(a, b): return (a + b) / 2
```

```py
from mypackage import tools          # then: tools.average(33, 24)
from mypackage import tools as t     # a shorter name: t.average(33, 24)
from mypackage.tools import average  # just one function: average(33, 24)
```

## Dates with datetime
```run
import datetime
day = datetime.date(2026, 12, 19)
print(day)
print(day.strftime("%A, %d %B %Y"))
print("Day of the year:", day.strftime("%j"))
print("Tomorrow:", day + datetime.timedelta(days=1))
print("100 days later:", day + datetime.timedelta(days=100))
```

```table
Code | Means | Example
`%A` / `%a` | weekday | Saturday / Sat
`%B` / `%b` | month | December / Dec
`%d` | day of the month | 19
`%j` | day of the year | 353
`%W` | week of the year | 50
```

!tip `datetime.date.today()` gives today's date, and `datetime.datetime.now()` the exact time.

## How many days?
```run
import datetime
birthday = datetime.date(2014, 3, 15)
today = datetime.date(2026, 12, 19)
print((today - birthday).days, "days old")
```

## Time zones with pendulum
```py
import pendulum
for city in ["Asia/Dubai", "Europe/London", "America/New_York"]:
    print(city, pendulum.now(city).to_datetime_string())
```

## Solving equations with numpy
A shop sold 20 apples and 10 cakes for 350, then 17 apples and 22 cakes for 500. What is the price of one apple and one cake?

```run
import numpy as np
sold = [[20, 10], [17, 22]]
income = [350, 500]
print(np.linalg.solve(sold, income).round(2))
```

@tasks
- Create `mypackage` with `average()`, `power()` and `prime_finder()`, and use it from another file.
- Print yesterday, today and tomorrow.

```predict
import datetime
d = datetime.date(2026, 1, 31)
print(d + datetime.timedelta(days=1))
```
```predict
import datetime
a = datetime.date(2026, 3, 1)
b = datetime.date(2026, 2, 1)
print((a - b).days)
```
```predict
from math import sqrt as s
print(s(49))
```

#S 8 | Practice: Sudoku solver | backtracking · recursion · matrices
We solve any Sudoku with a short program! It uses a matrix, nested loops and recursion together.

@learn
- find an empty cell
- check a number in a row, column and box
- solve with backtracking

## The idea: backtracking
1. Find an empty cell (0). If there is none, the puzzle is solved.
2. Try the numbers 1-9. If a number is valid, put it there and solve the rest (**recursion**).
3. If the rest can't be solved, take the number back (**backtrack**) and try the next one.

## Finding an empty cell
```run
def find_empty(bo):
    for i in range(len(bo)):
        for j in range(len(bo[0])):
            if bo[i][j] == 0:
                return (i, j)
    return None

print(find_empty([[5, 3], [0, 7]]))
```

## Is the number valid?
The 3×3 box of a cell starts at `row // 3 * 3` and `col // 3 * 3`.

```py
def valid(bo, num, pos):
    row, col = pos
    for i in range(9):                       # row and column
        if bo[row][i] == num and i != col:
            return False
        if bo[i][col] == num and i != row:
            return False
    box_y, box_x = row // 3 * 3, col // 3 * 3
    for i in range(box_y, box_y + 3):        # 3x3 box
        for j in range(box_x, box_x + 3):
            if bo[i][j] == num and (i, j) != pos:
                return False
    return True
```

## Solving
```run wide
board = [[7, 8, 0, 4, 0, 0, 1, 2, 0], [6, 0, 0, 0, 7, 5, 0, 0, 9],
         [0, 0, 0, 6, 0, 1, 0, 7, 8], [0, 0, 7, 0, 4, 0, 2, 6, 0],
         [0, 0, 1, 0, 5, 0, 9, 3, 0], [9, 0, 4, 0, 6, 0, 0, 0, 5],
         [0, 7, 0, 3, 0, 0, 0, 1, 2], [1, 2, 0, 0, 0, 7, 4, 0, 0],
         [0, 4, 9, 2, 0, 6, 0, 0, 7]]

def find_empty(bo):
    for i in range(9):
        for j in range(9):
            if bo[i][j] == 0:
                return (i, j)
    return None

def valid(bo, num, pos):
    row, col = pos
    for i in range(9):
        if bo[row][i] == num or bo[i][col] == num:
            return False
    by, bx = row // 3 * 3, col // 3 * 3
    for i in range(by, by + 3):
        for j in range(bx, bx + 3):
            if bo[i][j] == num:
                return False
    return True

def solve(bo):
    find = find_empty(bo)
    if not find:
        return True                  # nothing empty: solved!
    row, col = find
    for num in range(1, 10):
        if valid(bo, num, (row, col)):
            bo[row][col] = num
            if solve(bo):
                return True
            bo[row][col] = 0         # backtrack
    return False

solve(board)
for row in board:
    print(row)
```

!tip In the solver, the cell we check is still 0, so we don't need the `i != col` checks: a simpler `valid()` works too.

@tasks
- Write `print_board()` that prints the board with `|` and `- - -` lines between the 3×3 boxes.
- Count how many numbers the solver tried (add a global counter).

```predict
row, col = 7, 4
print(row // 3 * 3, col // 3 * 3)
```
```predict
bo = [[1, 0], [0, 4]]
for i in range(2):
    for j in range(2):
        if bo[i][j] == 0:
            print((i, j))
            break
```
```predict
print(None is None, not None)
```
