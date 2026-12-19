#S 7 | For loops and range() | for · range() · loops on text
`for` goes through a list, a text or a range of numbers, **one element at a time**. It's the easiest loop to use.

@learn
- loop with for and range()
- count up, count by 2, count down
- loop over the letters of a text
- solve a secret code

## range()
```table
Call | Numbers
`range(5)` | 0 1 2 3 4
`range(1, 6)` | 1 2 3 4 5
`range(2, 11, 2)` | 2 4 6 8 10
`range(5, 0, -1)` | 5 4 3 2 1
```

!tip `range()` always stops **before** the last number.

```run
for i in range(1, 6):
    print(i, end=" ")
print()
for i in range(10, 0, -3):
    print(i, end=" ")
```

## A multiplication table
```run in=7
num = int(input("Give me a number: "))
for i in range(1, 6):
    print(i, "*", num, "=", i * num)
```

## Letters of a text
```run
for letter in "Hello":
    print(letter, end="-")
```

## A secret message
The message is hidden in the **even** positions first, then the **odd** positions:

```run
secret = "Wyh earne  eclaenp hIa nbtu?"
message = ""
for i in range(len(secret)):
    if i % 2 == 0:
        message += secret[i]
for i in range(len(secret)):
    if i % 2 == 1:
        message += secret[i]
print(message)
```

## Is it in the list?
```run in=felix
names = ["Anna", "David", "George", "Felix"]
chosen = input("Give me a name: ")
found = False
for item in names:
    if chosen.lower() == item.lower():
        found = True
if found:
    print("Yes! This name is in the list!")
else:
    print("No, this name is NOT in the list.")
```

@tasks
- Print the even numbers up to 100.
- Make lists with range(): 0-49, 9-98, and 7 down to -19.
- Decode: "Mdy,  nJaammee si sB oBnodn." Then write a program that encodes your own message.

```predict
for i in range(3, 10, 3):
    print(i, end=" ")
```
```predict
total = 0
for i in range(5):
    total += i
print(total)
```
```predict
for ch in "abc":
    print(ch * 2, end=" ")
```

#S 8 | Problem solving | math puzzles · nested if
Today we use what we know to solve real problems. The secret: think first, code second.

@learn
- choose the quadrant of a point
- find the greatest common divisor
- split a number into prime factors
- work with binary numbers

## Which quadrant?
```run in=-4|7
x = int(input("x position: "))
y = int(input("y position: "))
if x >= 0:
    if y >= 0:
        print("First quadrant")
    else:
        print("Fourth quadrant")
else:
    if y >= 0:
        print("Second quadrant")
    else:
        print("Third quadrant")
```

## Greatest common divisor
Try every number: if it divides **both**, remember it. The last one we remember is the greatest.

```run
a = 24
b = 36
gcd = 1
for i in range(1, a + 1):
    if a % i == 0 and b % i == 0:
        gcd = i
print("GCD:", gcd)
```

## Prime factors
```run
number = 60
i = 2
factors = []
while number > 1:
    while number % i == 0:
        number //= i
        factors.append(i)
    i += 1
print(factors)
```

## Binary numbers
Computers count with only 0 and 1:

```run
print(bin(42))
print(bin(42)[2:])
print(int("101010", 2))
```

## Hangman
In class we built Hangman. The main idea: keep the hidden word with stars, and change a star to the letter when the player guesses right.

```run
puzzle = "python"
solution = "******"
tip = "o"
letters = list(solution)
for i in range(len(puzzle)):
    if puzzle[i] == tip:
        letters[i] = tip
solution = "".join(letters)
print(solution)
```

@tasks
- Finish Hangman with 10 lives and a list of wrong letters.
- Find the least common multiple of two numbers.
- Solve ax² + bx + c = 0 with the quadratic formula (square root: `** 0.5`).

```predict
print(bin(5)[2:], int("110", 2))
```
```predict
x = 30
f = []
d = 2
while x > 1:
    while x % d == 0:
        x //= d
        f.append(d)
    d += 1
print(f)
```
```predict
x, y = 3, -2
if x > 0 and y > 0:
    print("first")
elif x > 0:
    print("fourth")
```

#S 9 | Project: Tic-Tac-Toe | lists · loops · checking
Two players, one board, three in a row wins! This project puts together everything from the first 8 sessions.

@learn
- store the board in a list
- draw the board with a loop
- check the player's move
- find the winner

## The board is a list
We number the 9 squares 0 to 8:

```code
 0 | 1 | 2
 3 | 4 | 5
 6 | 7 | 8
```

```run
board = ["-"] * 9
board[4] = "X"
board[0] = "O"
for i in range(0, 9, 3):
    print(board[i], board[i + 1], board[i + 2])
```

## Row and column to position
The player gives a row and a column (1-3). We calculate the position:

```run
row = 2
column = 3
place = (row - 1) * 3 + (column - 1)
print("Position:", place)
```

## Is the square free?
Keep asking until the player chooses an empty square:

```run in=5|1
board = ["-"] * 9
board[4] = "X"
place = int(input("Square (1-9): ")) - 1
while board[place] != "-":
    print("That square is taken!")
    place = int(input("Square (1-9): ")) - 1
print("OK, square", place)
```

## Who wins?
There are 8 lines: 3 rows, 3 columns and 2 diagonals. We check them all with one list:

```run
board = ["X", "O", "-",
         "O", "X", "-",
         "-", "O", "X"]
lines = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6],
         [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]]
for a, b, c in lines:
    if board[a] == board[b] == board[c] != "-":
        print(board[a], "wins!")
```

!tip If nobody wins and there is no `"-"` left on the board (`"-" not in board`), it's a tie.

@tasks
- Build the full game: the players take turns until someone wins or it's a tie.
- Extra: count the wins of both players and play again.

```predict
b = ["-"] * 9
b[2] = "X"
print(b.count("-"))
```
```predict
row, col = 3, 1
print((row - 1) * 3 + (col - 1))
```
```predict
b = ["O", "O", "O"]
print(b[0] == b[1] == b[2])
```

#S 10 | Revision: mixed challenges | sep · split() · % · loops
A mix of everything we've learnt so far. Each task is a little puzzle.

@learn
- control print() with sep
- split a time like "14:35"
- build the Collatz sequence
- play Bim-Bum

## print() with sep
```run
print("a", "b", "c")
print("a", "b", "c", sep="*")
print("2026", "12", "19", sep="-")
```

## When does it end?
```run in=22:30|95
start = input("Start time: ")
duration = int(input("Duration (min): "))
hour, minutes = start.split(":")
total = int(hour) * 60 + int(minutes) + duration
print("End time:", total // 60 % 24, ":", total % 60, sep="")
```

## The Collatz sequence
Even number: divide it by 2. Odd number: times 3, plus 1. Repeat until we reach 1. Nobody has ever found a number that doesn't reach 1!

```run in=6
number = int(input("Start number: "))
steps = [number]
while number != 1:
    if number % 2 == 0:
        number //= 2
    else:
        number = 3 * number + 1
    steps.append(number)
print(steps)
```

## Bim-Bum
Numbers that divide by 3 say **bim**, numbers with a 3 in them say **bum**, both say **bimbum**:

```run
for i in range(1, 16):
    if i % 3 == 0 and "3" in str(i):
        print("bimbum", end=" ")
    elif i % 3 == 0:
        print("bim", end=" ")
    elif "3" in str(i):
        print("bum", end=" ")
    else:
        print(i, end=" ")
```

@tasks
- A converter: kg ↔ g, °C ↔ °F, km ↔ miles.
- Check a password: 6-16 characters, with a small letter, a capital, a number and a special character.
- Triangles: can it be drawn? Is it equilateral, isosceles or right-angled?

```predict
print(1, 2, 3, sep="")
```
```predict
h, m = "8:45".split(":")
print(int(h) * 60 + int(m))
```
```predict
n = 5
n = 3 * n + 1
print(n, n // 2)
```

#S 11 | Nested loops and patterns | loop in a loop · turtle
A loop inside a loop: the inner loop runs **completely** for every turn of the outer loop.

@learn
- draw number patterns
- make every pair from two lists
- draw shapes with turtle
- check if a number is prime
- rotate a list

## A number triangle
```run
for i in range(1, 6):
    for j in range(i):
        print(i, end=" ")
    print()
```

## Every combination
```run
first = ["Amy", "Jake"]
last = ["Peralta", "Santiago", "Holt"]
for f in first:
    for l in last:
        print(f, l)
```

All the pairs from one list, without repeats: the second index must be bigger.

```run
names = ["Tim", "Ana", "Sam", "Leo"]
for i in range(len(names)):
    for j in range(i + 1, len(names)):
        print(names[i], "and", names[j])
```

## Drawing with turtle
`turtle` draws on the screen. A loop makes shapes easy:

```py
import turtle
t = turtle.Turtle()
for i in range(3):          # a triangle: 3 sides, 120° turns
    t.forward(100)
    t.left(120)
turtle.exitonclick()
```

## Is it prime?
A prime number has only 2 divisors: 1 and itself.

```run in=21
n = int(input("Give me a number: "))
divisors = []
for i in range(1, n + 1):
    if n % i == 0:
        divisors.append(i)
if len(divisors) == 2:
    print(n, "is a prime number")
else:
    print(n, "is not prime, divisors:", divisors)
```

## Rotating a list
```run
numbers = [1, 2, 3, 4, 5, 6]
k = 2
print(numbers[k:] + numbers[:k])      # to the left
print(numbers[-k:] + numbers[:-k])    # to the right
```

@tasks
- Print the numbers from 1300 to 2100 that divide by 7 and by 4.
- Draw a square, a hexagon and a house with turtle.
- Draw 12 triangles turned around a centre.

```predict
for i in range(3):
    for j in range(2):
        print("*", end="")
```
```predict
c = 0
for i in range(4):
    for j in range(i):
        c += 1
print(c)
```
```predict
a = [1, 2, 3, 4]
print(a[1:] + a[:1])
```
