#S 1 | Functions | def · parameters · return
A function is a reusable block of code with a name. Write it once, then use it as many times as you want, just like `print()` or `len()`.

@learn
- create and call a function
- send data with parameters
- use keyword arguments
- understand local and global variables
- send results back with return

## Creating and calling
`def` creates the function. Nothing happens until we **call** it with its name and `()`.

```run
def printer():
    print("Hello World")

printer()
printer()
```

!warn Forgetting the call is the most common mistake: a function that is only defined never runs.

## Parameters and arguments
A **parameter** is the variable in the `def` line. An **argument** is the value we send when we call the function.

```run
def is_prime(num):                 # num is the parameter
    prime = True
    for i in range(2, num):
        if num % i == 0:
            prime = False
    if prime:
        print(num, "is a prime number.")
    else:
        print(num, "is not a prime number.")

is_prime(73)                        # 73 is the argument
is_prime(12)
```

```run
def right_triangle(a, b, c):
    if a**2 + b**2 == c**2 or b**2 + c**2 == a**2 or c**2 + a**2 == b**2:
        print(a, b, c, "is a right triangle.")
    else:
        print(a, b, c, "is not a right triangle.")

right_triangle(3, 4, 5)
right_triangle(4, 5, 6)
```

## Keyword arguments
With the parameter's name, the order doesn't matter:

```run
def func_numbers(q, r, p):
    print(p + q**2 + r**3)

func_numbers(2, 1, 3)
func_numbers(p=3, q=2, r=1)
```

## Local and global
A variable created **inside** a function is **local**: it only exists while the function runs, and it doesn't change a variable outside with the same name.

```run
def func_num():
    x = 10
    print("inside:", x)

x = 20
func_num()
print("outside:", x)
```

## return
`return` sends a value back to the caller, and **ends the function at once**.

```run
def absolute(p):
    if p >= 0:
        return p
    return -p

def exit_early():
    for i in range(1, 10):
        if i > 3:
            return "Run is over"
        print(i)

print(absolute(6), absolute(-5))
print(exit_early())
```

```run
def square(x):
    x * x              # calculated, but not returned!

print(square(4))
```

!warn A function without `return` gives back `None`. If you want to use the result, `return` it.

@tasks
- Write the fuel converters: litres per 100 km → miles per gallon, and back (1 mile = 1.609344 km, 1 gallon = 3.785411 litres).
- Write `is_prime()` that **returns** True or False instead of printing.

```predict
def f(a, b=2):
    return a * b
print(f(4), f(4, 3))
```
```predict
def g():
    print("hi")
print(g())
```
```predict
n = 1
def h():
    n = 5
h()
print(n)
```

#S 2 | Recursion | a function that calls itself
A recursive function **calls itself** with a smaller problem, until the problem is so small that the answer is obvious.

@learn
- write a base case and a recursive case
- calculate factorial and Fibonacci
- add up a list recursively
- build Pascal's triangle

## The two parts
Every recursive function needs:
- a **base case**: where it stops,
- a **recursive case**: it calls itself with a **smaller** problem.

```run
def countdown(num):
    print(num, end=" ")
    if num > 0:
        countdown(num - 1)

countdown(5)
```

## Factorial
5! = 5 · 4 · 3 · 2 · 1. And 5! is just 5 · 4!

```run
def factorial(n):
    if n == 1:                     # base case
        return 1
    return n * factorial(n - 1)    # recursive case

print(factorial(5))
```

```code
factorial(4) = 4 * factorial(3)
             = 4 * 3 * factorial(2)
             = 4 * 3 * 2 * factorial(1)
             = 4 * 3 * 2 * 1  =  24
```

## Fibonacci
Each number is the sum of the two before it. Watch how many calls even F(4) needs:

```run
def fib(n):
    print(f"F({n})", end=" ")
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

print("=", fib(4))
```

## Power and list sum
```run
def power(a, b):
    if b == 0:
        return 1
    return a * power(a, b - 1)

def list_sum(nums):
    if len(nums) == 1:
        return nums[0]
    return nums[0] + list_sum(nums[1:])

print(power(3, 4))
print(list_sum([44, 54, 35, 43]))
```

## Pascal's triangle
Each row is built from the row above it:

```run
def pascal(rows):
    if rows == 1:
        return [1]
    prev = pascal(rows - 1)
    row = [1]
    for i in range(len(prev) - 1):
        row.append(prev[i] + prev[i + 1])
    return row + [1]

for i in range(1, 6):
    print(pascal(i))
```

!warn No base case, or a problem that doesn't get smaller (`f(n)` instead of `f(n - 1)`): the function never stops and Python raises `RecursionError`.

@tasks
- Harmonic sum: 1 + 1/2 + 1/3 + ... + 1/n, recursively.
- Caesar cipher: shift every letter of a word, recursively (hint: `ord()` and `chr()`).
- Insertion sort with recursion.

```predict
def f(n):
    if n == 0:
        return 0
    return n + f(n - 1)
print(f(4))
```
```predict
def p(a, b):
    if b == 0:
        return 1
    return a * p(a, b - 1)
print(p(2, 5))
```
```predict
def r(s):
    if s == "":
        return ""
    return r(s[1:]) + s[0]
print(r("abc"))
```

#S 3 | Modules: math and random | import · math · random · charts
A module is a file full of ready-made functions. We `import` it and use what's inside.

@learn
- import modules
- use math constants and functions
- create random numbers
- draw a pie chart with matplotlib

## The math module
```run
import math
print(math.pi, math.tau, math.e)
print(math.sqrt(16), math.factorial(5), math.fabs(-5))

def circle(radius):
    print("Circumference:", round(radius * math.tau, 3))
    print("Area:", round(radius ** 2 * math.pi, 3))

circle(3)
```

## The random module
```table
Function | Gives | Example
`random.randint(1, 6)` | a whole number, **both ends included** | 1, 2, ... 6
`random.randrange(0, 10, 2)` | like `range()`: the end is **not** included | 0, 2, 4, 6, 8
`random.choice(list)` | a random element | `"rock"`
`random.shuffle(list)` | mixes the list | 
```

```run
import random
random.seed(7)      # the same random numbers every time (good for testing)
print(random.randint(1, 6), random.randint(1, 6))
print(random.choice(["rock", "paper", "scissors"]))
dice = []
for i in range(5):
    dice.append(random.randint(1, 6))
print(dice)
```

!warn `random.randrange(0, 10)` never gives 10. And `random.randint(1, len(items))` can give an index that is too big: use `random.randint(0, len(items) - 1)`.

## A guessing game with a function
```py
import random
solution = random.randint(1, 100)

def check(num):
    if num > solution:
        return "I thought of a smaller number."
    elif num < solution:
        return "I thought of a greater number."
    return "You got it!"

tip = 0
chances = 7
while tip != solution and chances > 0:
    tip = int(input("Guess a number: "))
    print(check(tip))
    chances -= 1
```

## A pie chart
`matplotlib` is a **package**: many modules together. It has to be installed first (PyCharm: *Settings → Python Interpreter → +*).

```py
import matplotlib.pyplot as plt

games = ["Minecraft", "Roblox", "FIFA"]
likes = [9, 6, 7]
plt.pie(likes, labels=games, autopct="%.1f%%")
plt.show()        # without this the window never opens
```

@tasks
- Make a list of 100 random even numbers between 0 and 8.
- A BMI calculator function: weight (kg) / height (m)².
- Roll as many dice as the user wants, with any number of sides.

```predict
import math
print(math.sqrt(81), math.factorial(4))
```
```predict
import math
print(round(math.pi, 2))
```
```predict
print(list(range(0, 10, 2)))
```

#S 4 | Generators and practice | yield · next() · functions together
`yield` makes a special function, a **generator**, that hands out its values **one at a time** and remembers where it stopped.

@learn
- create a generator with yield
- stop an endless generator with break
- filter values with a generator
- build a program from small functions

## yield
`return` ends the function. `yield` gives a value and **pauses**. The next time we ask, it continues from there.

```run
def next_square():
    k = 1
    while True:              # endless, but that's fine for a generator
        yield k * k
        k += 1

for num in next_square():
    if num > 50:
        break
    print(num, end=" ")
```

```run
def countdown():
    yield 3
    yield 2
    yield 1

gen = countdown()
print(next(gen))
print(next(gen))
print(list(gen))             # the rest
```

!warn Calling a generator (`next_square()`) doesn't print anything by itself: use it in a `for` loop, `next()` or `list()`.

## Filtering with a generator
```run
def evens(numbers):
    for n in numbers:
        if n % 2 == 0:
            yield n

test = [17, 4, 22, 9, 30, 15]
for e in evens(test):
    print(e, end=" ")
```

## Many small functions: a shopping basket
```run
prices = [9.50, 26.76, 89.99, 12.99]
items = ["Led Strip", "Wifi extender", "Mini projector", "Socks"]

def total_price():
    s = 0
    for p in prices:
        s += p
    return round(s, 2)

def most_expensive():
    best = 0
    for i in range(len(prices)):
        if prices[i] > prices[best]:
            best = i
    return items[best]

print("Total:", total_price(), "$")
print("Most expensive:", most_expensive())
```

## Rock, paper, scissors
The winner check as a function:

```run
def winner(user, computer):
    beats = {"rock": "scissors", "scissors": "paper", "paper": "rock"}
    if user == computer:
        return "tie"
    if beats[user] == computer:
        return "user"
    return "computer"

print(winner("rock", "scissors"), winner("paper", "scissors"), winner("rock", "rock"))
```

@tasks
- Buy random items: ask how many, then pick random items and prices into a basket.
- Lottery: pick 5 different numbers from 1-90 (hint: remove a number from the list once it's picked).
- Play several rounds of rock-paper-scissors and show the results in a bar chart.

```predict
def g():
    yield "a"
    yield "b"
x = g()
print(next(x) + next(x))
```
```predict
def sq(n):
    for i in range(n):
        yield i * i
print(list(sq(4)))
```
```predict
def f():
    return 1
    return 2
print(f())
```
