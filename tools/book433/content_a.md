#S 1 | Dictionaries | Block 3 · Data collections
Lists keep items in order and find them by **position**. A dictionary finds items by **name**. It stores pairs: a **key** and its **value**, like a word and its translation in a real dictionary.

@learn
- create a dictionary and read values with a key
- avoid a `KeyError` with the `in` operator
- loop over `keys()`, `values()` and `items()`
- add, change and remove pairs with `[]`, `update()`, `del`, `pop()` and `popitem()`

## Creating a dictionary
A dictionary is written in curly brackets. Every pair is `key: value`, and the pairs are separated by commas.

```run
dictionary = {"cat": "Katze", "dog": "Hund", "horse": "Pferd"}
phone_numbers = {"Lucas": 9425791354, "George": 9475248944}
empty_1 = {}
empty_2 = dict()
print(dictionary)
print(phone_numbers)
print(empty_1, empty_2, len(dictionary))
```

!tip `{}` is an empty **dictionary**, not an empty set. `len()` counts the **pairs**, not keys plus values.

When a dictionary is long, write one pair per line. This is called a *hanging indent* and it makes the code easier to read:

```py
animals = {
    "cat": "Katze",
    "dog": "Hund",
    "horse": "Pferd",
}
```

### Rules for keys
- Keys must be **unique**. If you write the same key twice, the last value wins.
- Keys must be **immutable**: strings, numbers and tuples are fine, lists are not.
- Values can be anything: numbers, strings, lists, even other dictionaries.
- Keys are **case-sensitive**: `"Cat"` and `"cat"` are two different keys.

```run
d = {"a": 1, "b": 2, "a": 3}
print(d)
print(len(d))
```

```run
bad = {[1, 2]: "list key"}
```

## Reading a value
Put the key in square brackets. If the key is not in the dictionary, Python raises a `KeyError`.

```run
dictionary = {"cat": "Katze", "dog": "Hund", "horse": "Pferd"}
print(dictionary["cat"])
print(dictionary["monkey"])
```

Check with `in` first. `in` looks only at the **keys**, never at the values:

```run
dictionary = {"cat": "Katze", "dog": "Hund", "horse": "Pferd"}
for word in ["cat", "lion", "horse"]:
    if word in dictionary:
        print(word, "->", dictionary[word])
    else:
        print(word, "is not in the dictionary.")
print("Katze" in dictionary)
```

!exam `"Katze" in dictionary` is `False`, because `in` checks keys only. To search the values, write `"Katze" in dictionary.values()`.

## keys(), values() and items()
These three methods let you walk through a dictionary with a `for` loop.

```table
Method | What it gives you | Example
`d.keys()` | all the keys | `for k in d.keys():`
`d.values()` | all the values | `for v in d.values():`
`d.items()` | (key, value) pairs as tuples | `for k, v in d.items():`
```

```run
animals = {"cat": "Katze", "dog": "Hund", "horse": "Pferd"}
for key in animals.keys():
    print(key, "->", animals[key])
print(animals.items())
for english, german in animals.items():
    print(english, "=", german)
```

!tip A `for` loop directly over a dictionary (`for k in animals:`) also gives the **keys**. `sorted(animals)` gives the keys in alphabetical order.

## Adding, changing and removing
The same line adds **or** changes a pair: if the key exists, the value is replaced; if not, a new pair is added.

```run
animals = {"cat": "Katze", "dog": "Hund", "horse": "Pferd"}
animals["cat"] = "Kätzchen"        # the key exists -> change
animals["swan"] = "Schwan"         # a new key -> add
animals.update({"duck": "Ente"})   # update() can add many pairs at once
print(animals)
del animals["dog"]                 # remove a pair
print(animals.pop("horse"))        # remove a pair AND return its value
animals.popitem()                  # remove the last added pair
print(animals)
```

### Renaming a key
There is no rename method. Move the value to a new key and remove the old one. `pop()` does both in one line:

```run
animals = {"horse": "Pferd"}
animals["donkey"] = animals.pop("horse")
print(animals)
```

### Joining dictionaries
```run
dic1 = {1: 10, 2: 20}
dic2 = {3: 30, 4: 40}
dic3 = {5: 50, 6: 60}
dic4 = {}
for d in (dic1, dic2, dic3):
    dic4.update(d)
print(dic4)
```

## Putting it together: test results
The program asks for names and scores until you press Enter on an empty name. Every student gets a tuple of scores, then we print the averages in alphabetical order.

```run in=Sara|90|Omar|70|Sara|80|
students = {}
while True:
    name = input("Name: ")
    if name == "":
        break
    score = int(input("Score: "))
    if name not in students:
        students[name] = (score,)
    else:
        students[name] += (score,)
for name in sorted(students.keys()):
    scores = students[name]
    print(name, ":", sum(scores) / len(scores))
```

!warn `(score,)` with a comma is a tuple with one element. `(score)` without the comma is just a number in brackets.

@tasks
- Task 1-2: create the animal dictionary and print the German word for "cat".
- Task 3: ask for three words and print the translation or "not in the dictionary".
- Task 8: change "cat", add "swan" and "duck", then rename "horse" to "donkey".
- Task 11: join three dictionaries into one with a loop.
- Task 12: the test results program above. Add the best score of every student.

```predict
d = {"x": 1, "y": 2}
d["x"] = 5
d["z"] = 3
print(len(d), d["x"])
```
```predict
d = {"a": 1, "b": 2}
print("b" in d, 2 in d)
```
```predict
d = {"one": 1}
print(d["One"])
```
```predict
d = {1: "a", 2: "b", 3: "c"}
d.pop(2)
print(list(d.keys()))
```
```predict
d = {"k": 1, "k": 2}
print(d)
```

#S 2 | Working with dictionaries | Block 3 · Data collections
Now that you know how a dictionary works, we use it to solve problems: building dictionaries with loops, storing lists inside them and finding the biggest or smallest value.

@learn
- build a dictionary with a loop
- filter pairs while looping over `items()`
- use `min()`, `max()` and `sum()` on the values
- store lists and dictionaries as values
- read a value safely with `get()`

## Building a dictionary with a loop
Start with an empty dictionary and add one pair in every turn of the loop.

```run
squares = {}
for x in range(1, 6):
    squares[x] = x ** 2
print(squares)
```

```run in=4
n = int(input("Input a number: "))
d = dict()
for x in range(1, n + 1):
    d[x] = x ** 2
print(d)
```

## Filtering pairs
Loop over `items()` and use an `if` to keep only some pairs.

```run
nums = {1: 1, 2: 4, 3: 9, 4: 16, 5: 25}
for key, value in nums.items():
    if key % 2 == 0:
        print(key, "->", value)
```

## Calculating with the values
`values()` can go straight into `min()`, `max()` and `sum()`.

```run
my_dict = {"x": 500, "y": 5874, "z": 560}
print("Maximum value:", max(my_dict.values()))
print("Minimum value:", min(my_dict.values()))
print("Total:", sum(my_dict.values()))
print(max(my_dict))
```

!exam `max(my_dict)` works on the **keys**, so it returns `'z'` (the last one alphabetically), not the biggest value.

To multiply all the values, start from 1 (not 0!):

```run
my_dict = {"data1": 1, "data2": 2, "data3": 3, "data4": 4, "data5": 5}
result = 1
for key in my_dict:
    result = result * my_dict[key]
print(result)
```

## Lists as values
A value can be a whole list. Then `d[key]` is a list and `d[key][0]` is its first element.

```run
people = {"Ali": [15, "student"], "Mona": [34, "doctor"]}
print(people["Mona"])
print(people["Mona"][1])
people["Ali"].append("Dubai")
print(people)
```

Unpacking also works on `values()`:

```run
d = {"1": ["a", "b"], "2": ["c", "d"]}
a, b = d.values()
for i in a:
    for j in b:
        print(i + j, end=" ")
```

## Keys by position
A dictionary has no index numbers, but `list(d)` turns its keys into a list that has.

```run
test_results = {"physics": 80, "math": 90, "chemistry": 86}
keys = list(test_results)
print(keys)
print(keys[0], test_results[keys[0]])
```

## Is it empty?
```run
my_dict = dict()
if len(my_dict) == 0:
    print("It is empty.")
if not my_dict:
    print("Also empty: an empty dictionary is False.")
```

## Nested dictionaries
A value can also be another dictionary. Read it with two pairs of brackets.

```run
student_data = {
    "id1": {"name": "Sara", "class": "V"},
    "id2": {"name": "David", "class": "V"},
    "id3": {"name": "Sara", "class": "V"},
}
print(student_data["id2"]["name"])
result = {}
for key, value in student_data.items():
    if value not in result.values():     # skip a student we already have
        result[key] = value
print(result)
```

## Reading safely with get()
`d.get(key)` returns `None` instead of raising a `KeyError`. You can also give a default value.

```run
stock = {"apple": 20, "banana": 30}
print(stock.get("apple"))
print(stock.get("kiwi"))
print(stock.get("kiwi", 0))
```

@tasks
- Task 3-4: a dictionary of `x: x**2` pairs from 1 to n.
- Task 5-6: the product, the minimum and the maximum of the values.
- Task 8: ask for people (name, age, gender, job) and store a list for each person.
- Task 9: print the keys by their position, then delete one subject and add three new ones.
- Task 11: remove the duplicated students from a nested dictionary.

```predict
d = {}
for i in range(3):
    d[i] = i * 10
print(d)
```
```predict
d = {"a": 5, "b": 9, "c": 1}
print(max(d.values()), max(d))
```
```predict
d = {"x": [1, 2]}
d["x"].append(3)
print(len(d), len(d["x"]))
```
```predict
d = {"a": 1}
print(d.get("b", "none"))
```
```predict
d = {"p": {"q": 7}}
print(d["p"]["q"] * 2)
```

#S 3 | Handling exceptions | Block 4 · Functions and exceptions
A program that crashes when a user types the wrong thing is not a good program. Exceptions let us **catch** the error and react to it.

@learn
- read an error message and name the exception
- protect code with `try` and `except`
- catch different exceptions in different branches
- use `else` and `finally`

## When things go wrong
When Python cannot do something, it **raises an exception** and stops the program. The last line of the message tells you the exception's name:

```run in=ten
value = int(input("Enter an integer: "))
print("The half of", value, "is", value / 2)
```

```table
Exception | When it happens | Example
`ValueError` | right type, but a wrong value | `int("ten")`
`ZeroDivisionError` | dividing by zero with `/`, `//` or `%` | `5 / 0`
`TypeError` | wrong type for the operation | `"5" + 5`
`IndexError` | no element at that index | `[1, 2][5]`
`KeyError` | no such key in a dictionary | `{"a": 1}["b"]`
`NameError` | the name does not exist (a typo!) | `prin("hi")`
```

## try and except
Put the risky code in the `try` block. If an exception happens, Python jumps to `except` and the program **does not crash**.

```run in=0
try:
    value = int(input("Enter an integer: "))
    print("The reciprocal of", value, "is", 1 / value)
except:
    print("I can't do this.")
```

!tip As soon as an error happens, the rest of the `try` block is **skipped**. Python never goes back to it.

## Different exceptions, different branches
Name the exception after `except`. Python checks the branches from top to bottom and runs **only the first one** that matches.

```run in=0
try:
    value = int(input("Enter an integer: "))
    print("The reciprocal of", value, "is", 1 / value)
except ValueError:
    print("That is not a number.")
except ZeroDivisionError:
    print("You tried to divide by 0.")
except:
    print("I have no idea what just happened.")
```

!warn A bare `except:` catches everything, so it must be the **last** branch. Putting it first is a `SyntaxError`.

## Errors that try cannot help
A `try` block only protects the code inside it. And Python only finds a typo like `prin` when that line actually runs. The program below works fine for positive numbers and crashes for negative ones:

```run in=-5
value = int(input("Enter an integer: "))
if value > 0:
    print("It is a positive number.")
elif value < 0:
    prin("It is a negative number.")
```

## else and finally
- `else` runs only if **no** exception happened in `try`.
- `finally` runs **always**: after an error, without an error, even after `return`.

```run
def division(a, b):
    try:
        c = a / b
        print(a, "/", b, "=", c)
    except TypeError:
        print("At least one parameter is incorrect.")
    except ZeroDivisionError:
        print("You divided by 0.")
    else:
        print("Well done.")
    finally:
        print("--- checked ---")

division(6, 3)
division(6, 0)
division(0, "a")
```

```table
Block | Runs when...
`try` | always starts first
`except` | an exception of that type happened
`else` | no exception happened
`finally` | always, at the very end
```

## Keep going after an error
Inside a loop, `try` lets the loop continue with the next element:

```run
my_list = [4, 8, "paper", 15, "code", 23]
total = 0
numbers = 0
for i in range(len(my_list)):
    try:
        total += my_list[i]
    except TypeError:
        print("I can't add", my_list[i], "- index", i)
    else:
        numbers += 1
print(numbers, "numbers, the sum is", total)
```

@tasks
- Task 1-2: halve an input number. First avoid the error with `isdecimal()`, then with `try`.
- Task 4-5: the reciprocal program with separate `ValueError` and `ZeroDivisionError` branches.
- Task 7: what does the program print if you enter 0? And "abc"?
- Task 8: `division()` with `else`.
- Task 10: add up the numbers of a mixed list and skip the strings.

```predict
try:
    print(int("7") + 1)
except ValueError:
    print("error")
```
```predict
try:
    x = 10 / 0
    print("A")
except ZeroDivisionError:
    print("B")
else:
    print("C")
```
```predict
try:
    print("start")
except:
    print("error")
else:
    print("else")
finally:
    print("end")
```
```predict
try:
    print([1, 2, 3][3])
except IndexError:
    print("index")
except:
    print("other")
```
```predict
try:
    n = "5" + 5
except ValueError:
    print("value")
except TypeError:
    print("type")
```

#S 4 | print(), literals and operators | Block 1 · Computer programming and Python fundamentals
This session goes back to the basics, but with the eyes of the PCEP exam: the exact way `print()` works, how numbers can be written, and in which order Python calculates.

@learn
- control `print()` with `sep` and `end`
- check a value's type with `type()`
- write integers in binary, octal and hexadecimal
- write floats in scientific notation
- work out an expression with the operator priority rules

## print() with sep and end
`print()` puts a **space** between the values (`sep=" "`) and a **new line** at the end (`end="\n"`). You can change both.

```run
print("Welcome", "to", "Logiscool", sep=", ", end="!\n")
print("A", "B", "C", sep="")
print("No new line", end=" ")
print("- the same line")
print()
print("After an empty line")
```

!exam `sep` and `end` must be written as **keyword** arguments, after the values: `print("a", "b", sep="-")`.

`print()` can show any type, but `+` only joins strings:

```run
a = 42
b = "apple"
c = True
print(a, b, c)
print(str(a) + " " + b + " " + str(c))
print(type(a), type(b), type(c))
```

## Integer literals
A literal is a value written straight into the code. Integers can be written in four number systems:

```table
System | Prefix | Digits | Example | Value
decimal | - | 0-9 | `123` | 123
binary | `0b` | 0-1 | `0b1111011` | 123
octal | `0o` | 0-7 | `0o173` | 123
hexadecimal | `0x` | 0-9, A-F | `0x7B` | 123
```

```run
print(0o123)          # 1*64 + 2*8 + 3
print(0x123)          # 1*256 + 2*16 + 3
print(0b101101)
print(bin(123), oct(123), hex(123))
print(1_000_000)      # underscores make big numbers readable
```

!tip `print()` always shows numbers in decimal. `bin()`, `oct()` and `hex()` return **strings**.

## Float literals
A number with a point is a float. `e` means "times 10 to the power of", so `2e-4` is 0.0002. Python uses this notation itself for very small or very big numbers.

```run
print(0.0002)
print(2e-4)
print(3e2)
print(0.0000000000000000000000001)
print(.5, 5.)
```

!exam `3e2` is the **float** `300.0`, not the integer 300. `.5` and `5.` are valid floats.

## Strings over several lines
Triple quotes (`"""` or `'''`) make a string that can contain line breaks and both kinds of quotes:

```run
print("""'Learning at Logiscool was the best decision of my life!' - said the wise old man
'And what was your worst decision?' - asked the student""")
```

## Operator priority
Python does not just calculate from left to right. Operators with a higher priority go first:

```table
Priority | Operators | Note
1 (highest) | `**` | works from **right to left**
2 | unary `+` `-` | `-2 ** 2` is `-4`
3 | `*` `/` `//` `%` | left to right
4 | `+` `-` | left to right
5 | `<` `<=` `>` `>=` `==` `!=` | comparisons
6 | `not` |
7 | `and` |
8 (lowest) | `or` |
```

Let's work out `3 + 20 % 4 ** 2 * 5 / 5 - 5` step by step:

```run
print(4 ** 2)                       # ** first: 16
print(20 % 16)                      # then left to right: 20 % 16 = 4
print(4 * 5 / 5)                    # 4 * 5 = 20, 20 / 5 = 4.0
print(3 + 4.0 - 5)                  # 2.0
print(3 + 20 % 4 ** 2 * 5 / 5 - 5)
```

Brackets change the order. These three lines use the same numbers:

```run
print(5 * 25 % 8 + 100 / 2 * 8 // 2)
print(5 * 25 % (8 + 100 / 2 * 8 // 2))
print(5 * ((25 % 8) + 100) / 2 * 8 // 2)
```

!warn If **any** part of a calculation is a float, the result is a float, even with `//`. That is why some answers above end in `.0`.

@tasks
- Task 1-2: print with `sep` and `end`, then join different types into one string.
- Task 4: print numbers in octal, hexadecimal and binary.
- Task 8-9: work out the priority puzzles on paper first, then run them.
- Task 10: divide random numbers and catch the `ZeroDivisionError`.

```predict
print("a", "b", "c", sep="*", end="#")
```
```predict
print(0x1F, 0o17, 0b11)
```
```predict
print(type(1e3))
```
```predict
print(2 + 3 * 4 ** 2 // 10)
```
```predict
print(-3 ** 2)
```
```predict
print(10 / 4 * 2, 10 // 4 * 2)
```

#S 5 | Data types and mutability | Block 3 · Data collections
Some objects can change after they are created (**mutable**), others can never change (**immutable**). This difference explains many surprising results in the exam.

@learn
- name Python's main data types
- tell mutable and immutable types apart
- follow an object with `id()`
- convert between types (type casting)
- use `//` and `%` to split a number into parts

## The main data types
```table
Type | Example | Mutable?
`int` | `42` | no
`float` | `3.14` | no
`bool` | `True` | no
`str` | `"Logiscool"` | no
`tuple` | `(55, 120, 200)` | no
`list` | `["apple", "kiwi"]` | **yes**
`dict` | `{"first": 1}` | **yes**
```

Every collection can be walked through with a `for` loop:

```run
my_string = "Python"
my_matrix = [[4, 5, 3], [1, 9, 7]]
my_dictionary = {"first": 1, "second": 2}
for ch in my_string:
    print(ch, end=" ")
print()
for row in my_matrix:
    for x in row:
        print(x, end=" ")
    print()
for key in my_dictionary:
    print(key, ":", my_dictionary[key], sep="")
```

## Mutable vs immutable
You can change one element of a list. You cannot change one element of a tuple or a string:

```run
my_list = ["apple", "orange", "pear"]
my_list[0] = 10
print(my_list)
my_tuple = (55, 120, 200)
my_tuple[0] = 10
```

## Following an object with id()
`id()` gives an object's identity number (where it lives in memory). It shows what really happens:

```run
my_integer = 42
before = id(my_integer)
my_integer = 100
print("Same object?", id(my_integer) == before)   # a NEW int object

my_list = [1, 2, 3]
before = id(my_list)
my_list.append(4)
my_list[0] = 999
print("Same object?", id(my_list) == before)      # the SAME list, changed
print(my_list)
```

!tip `x = 100` never changes an int. It makes the name `x` point to a different object.

## A tuple with a list inside
The tuple cannot change: it always holds the same objects. But if one of those objects is a list, the **list** can still change:

```run
t = ([1, 2, 3], 4, 5)
t[0][0] = 10
print(t)
```

## Type casting
`int()`, `float()`, `str()`, `list()`, `tuple()` and `bool()` make a new value of another type.

```run
print(int("42") + 1, float("2.5"), int(3.99))
print(str([4, 3, 2]), len(str([4, 3, 2])))
print(list("abc"), tuple([1, 2]))
print(bool(0), bool(""), bool([]), bool("False"))
```

!exam `int(3.99)` is `3`: it **cuts off** the decimal part, it does not round. `bool("False")` is `True`, because the string is not empty.

## Splitting a number with // and %
`//` tells you how many **whole** times something fits, `%` tells you what is **left over**. Together they turn seconds into a clock time:

```run in=45296
seconds = int(input("Seconds passed today: "))
hours = seconds // 3600
minutes = seconds % 3600 // 60
seconds = seconds % 60
print(hours, ":", minutes, ":", seconds, sep="")
```

## Building a new list
```run
numbers = [1, 2, 3, 4, 5]
squares = []
for n in numbers:
    squares.append(n ** 2)
print(squares)
result = []
for i in range(1000, 1100):
    if i % 7 == 0 and i % 5 != 0:
        result.append(i)
print(result)
```

@tasks
- Task 1-2: create one variable of every type and print each collection with a loop.
- Task 3-6: test mutability with `id()`, including the tuple with a list inside.
- Task 7: turn a list into a string. What does a loop over that string print?
- Task 9: the clock time program.
- Task 11: numbers between 1000 and 2500 divisible by 7 but not by 5.

```predict
t = (1, [2, 3])
t[1].append(4)
print(t)
```
```predict
print(int(7.9) + int("3"))
```
```predict
print(bool(0.0), bool(" "))
```
```predict
print(len(str(12345)))
```
```predict
s = "cat"
s[0] = "b"
print(s)
```
```predict
print(125 // 60, 125 % 60)
```

#S 6 | Loops | Block 2 · Control flow
Loops repeat code. The PCEP exam loves loops: how many times does it run, what is printed, and what do `break`, `continue` and `else` do?

@learn
- choose between `while` and `for`
- use `range()` with one, two or three arguments
- stop a loop with `break` and skip a turn with `continue`
- understand the loop's `else` block
- use nested loops

## The while loop
`while` repeats as long as its condition is `True`. Something inside the loop must change, or it runs forever.

```run
i = 0
while i < 5:
    print(i, end=" ")
    i += 1
print()
print("After the loop i is", i)
```

```run in=10
my_num = int(input("Enter an integer: "))
while my_num > 1:
    if my_num % 3 == 0:
        my_num //= 3
    else:
        my_num += 1
    print(my_num, end=" ")
```

## The for loop and range()
`for` walks through a collection, one element at a time. `range()` makes a sequence of numbers:

```table
Call | Numbers | Note
`range(5)` | 0 1 2 3 4 | starts at 0, **stops before** 5
`range(2, 6)` | 2 3 4 5 | start, stop
`range(1, 10, 3)` | 1 4 7 | start, stop, step
`range(5, 0, -1)` | 5 4 3 2 1 | a negative step counts down
`range(5, 0)` | (nothing) | it cannot go up from 5 to 0
```

```run
pets = ["dog", "cat", "lizard"]
for i in range(len(pets)):
    print(i, pets[i])
for pet in pets:
    print(pet.upper(), end=" ")
print()
print(list(range(10, 0, -3)))
```

## Counting in a string
```run in=Python 3.12!
text = input("Input a string: ")
digits = 0
letters = 0
for char in text:
    if char.isdigit():
        digits += 1
    elif char.isalpha():
        letters += 1
    else:
        pass
print("Letters:", letters, "Digits:", digits)
```

!tip `pass` does nothing. It is there because Python needs at least one line inside a block.

## break and continue
- `break` **leaves** the loop at once.
- `continue` skips the rest of this turn and **jumps to the next** turn.

```run
for i in range(1, 10):
    if i == 3:
        continue
    if i == 7:
        break
    print(i, end=" ")
```

```run
def is_prime(p):
    for d in range(2, p):
        if p % d == 0:
            return False
    return True

primes = []
n = 2
while True:
    if is_prime(n):
        primes.append(n)
    if len(primes) == 8:
        break
    n += 1
print(primes)
```

## The loop's else block
A loop can have an `else`. It runs when the loop finishes **normally**, and is skipped when the loop ends with `break`.

```run in=kiwi|15
basket = {"apple": 20, "banana": 30, "orange": 10}
fruit = input("Enter a fruit: ")
for item in basket:
    if item == fruit:
        print("The basket has", basket[item], item)
        break
else:
    basket[fruit] = int(input("How many? "))
print(basket)
```

```run
i = 5
while i < 3:
    print("inside")
else:
    print("else runs even if the loop body never ran")
```

!exam No `break` happened = `else` runs. This is true for `for` **and** `while`, even when the loop runs zero times.

## Digits with // and %
`n % 10` is the last digit, `n // 10` removes it. Here we reverse a number:

```run in=1234
num = int(input("Enter an integer: "))
reverse = 0
while num > 0:
    reverse = reverse * 10 + num % 10
    num //= 10
print(reverse)
```

## Nested loops
A loop inside a loop. The inner loop runs completely for **every** turn of the outer loop:

```run
for row in range(1, 4):
    for col in range(1, 4):
        print(row * col, end="\t")
    print()
```

```run
count = 0
for i in range(3):
    for j in range(4):
        count += 1
print(count)
```

@tasks
- Task 1: the "modulo 3" loop. Try different numbers.
- Task 3-5: print a list with `while`, with `for` and `range()`, and with `for` directly.
- Task 7: a prime list with `break`.
- Task 8: the fruit basket with loop-else.
- Task 9: reverse a number. Task 11: check a password (length, digit, upper, lower, special character).

```predict
for i in range(2, 11, 4):
    print(i, end=" ")
```
```predict
i = 0
while i < 10:
    i += 3
print(i)
```
```predict
for i in range(5):
    if i == 2:
        break
else:
    print("done")
print(i)
```
```predict
for i in range(3):
    pass
else:
    print("else", i)
```
```predict
total = 0
for i in range(1, 6):
    if i % 2 == 0:
        continue
    total += i
print(total)
```
```predict
n = 0
for a in range(3):
    for b in range(a):
        n += 1
print(n)
```
