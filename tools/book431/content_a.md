#S 1 | Talking to the computer | print() · input() · comments
A program talks to us with `print()` and listens to us with `input()`. That is all you need for your first programs!

@learn
- print text and empty lines
- write text over many lines
- ask the user with input()
- change text with replace(), upper() and title()
- write comments

## print()
Whatever is inside the quotes appears on the screen, exactly as you wrote it. An empty `print()` makes an empty line.

```run
print("Hello Logiscool!")
print()
print("printing " + "many " + "things " + "with one print")
```

For text over many lines, use three quotes, or `\n` (new line) inside the text:

```run
print("""Nature's first green is gold,
Her hardest hue to hold.""")
print("Line one\nLine two")
```

## input()
`input()` shows a question and waits until the user types something and presses Enter.

```run in=Sara
name = input("What is your name? ")
print("Nice to meet you,", name)
```

## Changing text
We can change the text before we print it:

```run in=a happy cat
text = input("Give me a sentence: ")
print(text.replace("a", "e"))
print(text.upper())
print(text.title())
print(text.capitalize())
```

## Comments
Python skips everything after `#`. We write comments for people, not for the computer.

```py
# This is a comment: Python ignores it
print("Hi")   # a comment can be at the end of a line too
```

@tasks
- Print your name, then an empty line, then your favourite poem over several lines.
- Ask the user for a poem and print it in CAPITAL letters, then with every "a" changed to "e".

```predict
print("Hi" + "there")
```
```predict
print("python".upper())
```
```predict
print("hello world".title())
```

#S 2 | Strings and variables | len() · split() · type()
A **string** is text. A **variable** is a box with a name, where we keep a value to use later.

@learn
- measure and search text
- check what a text looks like
- create and change variables
- check and change a variable's type

## Looking into a string
```run
poem = "Mary had a little lamb"
print(len(poem))            # how many characters
print(poem.split(" "))      # cut it into words
print(poem.count("a"))      # how many "a"
print(poem.find("lamb"))    # where does "lamb" start?
print(poem.find("dog"))     # -1 means: not found
print(poem.startswith("M"), poem.endswith("w"))
```

!tip Positions (indexes) start at **0**, not 1. That is why `find("lamb")` gives 18.

```run
print("2024".isdigit(), "cat".isalpha(), "HI".isupper(), "hi".islower())
```

## Variables
```run
firstname = "Rob"
age = 7
weight = 50.5
print(firstname, age, weight)
age = 8                     # a variable can change
print(age)
```

## Types
Every value has a type: `str` (text), `int` (whole number), `float` (decimal number) and `bool` (True/False).

```run
print(type("Rob"), type(7), type(50.5), type(True))
print(float(7), int(48.9), int("12") + 1)
```

!warn `int()` cuts off the decimal part (it does not round), and `int("Rob")` gives a `ValueError`, because "Rob" is not a number.

@tasks
- Create a person with variables: name, age, job, country. Print them.
- Create a pet too, then change its age and weight and print the new values with their types.

```predict
print(len("Logiscool"))
```
```predict
print("banana".count("a"), "banana".find("n"))
```
```predict
print(type(3.0), int(9.99))
```

#S 3 | Joining text and making decisions | + · str() · if / elif / else
Now our programs can build sentences and make decisions!

@learn
- join strings with + and str()
- put values into text with %s
- make decisions with if, elif and else

## Joining strings
`+` joins strings. A number must be changed to a string first with `str()`:

```run
my_name = "Alex"
my_age = 14
print("My name is " + my_name)
print("I'm " + str(my_age) + " years old!")
print("I'm " + my_age + " years old!")
```

There are two more ways to put values into text:

```run
my_name = "Alex"
my_age = 14
print("Hello! My name is %s and I am %d years old." % (my_name, my_age))
print(f"Hello! My name is {my_name} and I am {my_age} years old.")
```

## if, elif, else
Python checks the conditions **from top to bottom** and runs only the **first** one that is True. `else` runs if none of them was True.

```run in=76
point = int(input("Your points: "))
if point >= 90:
    print("You got an A")
elif point >= 75:
    print("You got a B")
elif point >= 60:
    print("You got a C")
else:
    print("Keep practising!")
```

!warn Don't forget the colon `:` at the end of the `if` line, and the 4 spaces in front of the lines inside it.

```run in=7|7
a = int(input("First number: "))
b = int(input("Second number: "))
if a == b:
    print("They are equal!")
elif a > b:
    print("The first number is bigger.")
else:
    print("The second number is bigger.")
```

!tip `=` gives a value to a variable. `==` asks: "are they equal?"

@tasks
- Write a short story where the user gives the words (a name, a food, a place...). Print the story with their words in it.
- Make a grade system: A, B, C, D or E from the points.

```predict
print("a" + str(5) + "b")
```
```predict
x = 15
if x > 10:
    print("big")
elif x > 5:
    print("medium")
else:
    print("small")
```
```predict
age = 12
print("I am %d years old" % age)
```

#S 4 | Operators | + - * / // % ** · and · or · in
Operators are the small signs that calculate and compare.

@learn
- calculate with the 7 arithmetic operators
- use shortcuts like +=
- compare values
- combine conditions with and / or
- check with in

## Arithmetic
```table
Operator | Meaning | Example | Result
`+` `-` `*` | plus, minus, times | `9 * 10` | 90
`/` | divide | `9 / 2` | 4.5
`//` | divide, keep the whole part | `99 // 4` | 24
`%` | the remainder | `7 % 4` | 3
`**` | power | `3 ** 3` | 27
```

```run
print(9 / 3, 9 / 2, 99 // 4, 7 % 4, 3 ** 3)
```

!tip `/` always gives a decimal number (float): `9 / 3` is `3.0`, not `3`.

## Shortcuts
```run
num = 8
num += 7      # num = num + 7
print(num)
num -= 6
print(num)
num *= 5
print(num)
```

## Comparing and checking
```run
print(5 < 4, 32 > 9, 9 * 5 == 45, 3 != 4)
print("H" in "Hello world", "K" in "Hello world")
```

## and / or
- `and`: **both** must be True
- `or`: **at least one** must be True

```run
address = "me@logiscool.com"
if "@" in address and (address.endswith(".com") or address.endswith(".ae")):
    print("Valid address")
else:
    print("Invalid address")
```

## An if inside an if
```run in=-3
number = float(input("Enter a number: "))
if number >= 0:
    if number == 0:
        print("Zero")
    else:
        print("Positive number")
else:
    print("Negative number")
```

@tasks
- Check an e-mail address: it must have "@" and end with ".com" or ".ae".
- Ask for three numbers and print the biggest.
- "I thought of an animal": ask about legs, flying and swimming, then guess the animal.

```predict
print(17 // 5, 17 % 5)
```
```predict
x = 10
x += 5
x *= 2
print(x)
```
```predict
print(2 ** 4, 10 / 4)
```
```predict
print(5 > 3 and 2 > 4, 5 > 3 or 2 > 4)
```

#S 5 | While loops | while · counters · games
A loop repeats code so we don't have to write it again and again. `while` repeats **as long as** its condition is True.

@learn
- repeat with while
- count and add up numbers
- stop a loop at the right time
- build a guessing game

## Counting with while
```run
number = 1
total = 0
while number <= 10:
    total += number
    number += 1
print("The sum of 1 to 10 is", total)
```

!warn If the condition never becomes False, the loop runs **forever**. Something inside the loop must change, like `number += 1`. To stop a frozen program, press the red Stop button in PyCharm.

## How many digits?
`// 10` cuts off the last digit, so we count how many times we can do it:

```run
num = 9845198
count = 0
while num != 0:
    num //= 10
    count += 1
print("Number of digits:", count)
```

## A guessing game
```run in=50|30|42
secret = 42
guess = 0
while guess != secret:
    guess = int(input("Take a guess: "))
    if guess > secret:
        print("Smaller!")
    elif guess < secret:
        print("Bigger!")
print("Yes, it was", secret)
```

## Fibonacci numbers
Each number is the sum of the two before it:

```run
a = 0
b = 1
count = 10
while count > 0:
    print(a, end=" ")
    a, b = b, a + b
    count -= 1
```

@tasks
- Print the first 10 numbers and their sum.
- Make the guessing game with a limited number of guesses.
- Bonus: print all the prime numbers below 100.

```predict
i = 0
while i < 5:
    i += 2
print(i)
```
```predict
n = 3
while n > 0:
    print(n, end=" ")
    n -= 1
```
```predict
x = 1
while x < 50:
    x *= 3
print(x)
```

#S 6 | Lists | [ ] · index · slicing · append()
A list keeps many values in one variable, in order.

@learn
- create a list and read its elements
- cut a list with slicing
- add and remove elements
- walk through a list with a loop

## Creating and reading
```run
names = ["Anna", "Elizabeth", "George", "Tom", "Adam", "Chris"]
print(len(names))
print(names[0], names[-1], names[2])
```

!tip The first element is `[0]`. The last one is `[-1]`.

## Slicing
`[start:stop]` cuts a piece. The `stop` element is **not** included.

```run
names = ["Anna", "Elizabeth", "George", "Tom", "Adam", "Chris"]
print(names[0:3])
print(names[:2])
print(names[3:])
```

## Adding and removing
```run
pets = ["cat"]
pets.append("dog")           # to the end
pets.insert(0, "fish")       # to position 0
print(pets)
pets.remove("cat")           # remove by value
pets.pop(0)                  # remove by position
print(pets)
```

## Lists and loops
```run
odd = []
even = []
i = 0
while i < 10:
    if i % 2 == 1:
        odd.append(i)
    else:
        even.append(i)
    i += 1
print("Odd:", odd)
print("Even:", even)
```

```run
numbers = [1, 40, 523, 0, 8, 1]
total = 0
i = 0
while i < len(numbers):
    total += numbers[i]
    i += 1
print(total, sum(numbers))
```

@tasks
- Fill a list with the numbers 1 to 50 using a loop.
- Swap the elements of two lists.
- Ask for a value and count how many times it is in a list.

```predict
a = [10, 20, 30, 40]
print(a[1], a[-2])
```
```predict
a = [1, 2, 3, 4, 5]
print(a[1:4])
```
```predict
a = []
a.insert(0, "is")
a.insert(0, "Python")
a.append("fun")
print(a)
```
