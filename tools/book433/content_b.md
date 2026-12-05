#S 7 | Logic and bitwise operators | Block 1 · Computer programming and Python fundamentals
Logical operators work with `True` and `False`. Bitwise operators work with the single **bits** (0s and 1s) of an integer. Both appear in every PCEP exam.

@learn
- combine conditions with `and`, `or` and `not`
- use De Morgan's laws
- calculate `&`, `|`, `^` and `~` on paper
- shift bits with `<<` and `>>`
- split a text input into a list of numbers

## and, or, not
```table
Operator | Result is True when... | Example
`and` | **both** sides are True | `x > 0 and x < 10`
`or` | **at least one** side is True | `x < 0 or x > 10`
`not` | the value is False | `not x > 10`
```

```run
x = 10
print(x > 10)
print(not (x > 10))
print(x % 2 == 0 and x % 3 > 0)
print(not (x % 3 == 0) or x < 10)
```

!tip Python stops early: in `False and ...` and `True or ...` the right side is **never** evaluated. This is called short-circuit evaluation.

## De Morgan's laws
- `not (p and q)` is the same as `not p or not q`
- `not (p or q)` is the same as `not p and not q`

```run
for p in [True, False]:
    for q in [True, False]:
        print(p, q, (not (p and q)) == (not p or not q), (not (p or q)) == (not p and not q))
```

## Bitwise operators
Write both numbers in binary and compare them **bit by bit**:

```table
Operator | Name | A result bit is 1 when...
`&` | AND | both bits are 1
`|` | OR | at least one bit is 1
`^` | XOR | the bits are different
`~` | NOT | (flips every bit: `~x` is always `-x - 1`)
```

```code
  42 = 101010        42 = 101010        42 = 101010
& 36 = 100100      | 36 = 100100      ^ 36 = 100100
  ---------          ---------          ---------
       100000 = 32        101110 = 46        001110 = 14
```

```run
num_1 = 42
num_2 = 36
print(num_1 & num_2, num_1 | num_2, num_1 ^ num_2)
print(~num_1, ~num_2, ~0)
```

!exam `~x` = `-x - 1`. So `~42` is `-43` and `~-1` is `0`. You do not need to work with the bits for `~`.

!warn Do not mix them up: `and` / `or` / `not` are **logical**, `&` / `|` / `~` are **bitwise**. `5 and 3` is `3`, but `5 & 3` is `1`.

## Shifting bits
- `x << n` moves the bits n places to the left = multiply by 2 to the power n.
- `x >> n` moves the bits n places to the right = divide by 2 to the power n, with `//`.

```run
num_1 = 42                     # 101010
num_2 = 63                     # 111111
print(bin(num_1 >> 2), num_1 >> 2)
print(bin(num_2 << 3), num_2 << 3)
print(1 << 4, 100 >> 3)
```

## Text input to a list of numbers
`split(",")` cuts a string into a list of strings. Then convert each part with `int()`:

```run in=4,8,15,16,23,42
values = input("Enter a comma separated sequence: ")
my_list = values.split(",")
for i in range(len(my_list)):
    my_list[i] = int(my_list[i])
print(my_list, sum(my_list))
```

## The brick pyramid
Each row has one more brick than the row above. How high can we build?

```run in=20
bricks = int(input("Number of bricks: "))
height = 0
while bricks >= height + 1:
    height += 1
    bricks -= height
print("Height:", height, "- bricks left:", bricks)
```

## Searching a dictionary of lists
```run
age_income = {"Joe": [32, 14500], "Emily": [27, 13000], "George": [58, 22000]}
youngest_name = ""
youngest_age = 1000
for name, data in age_income.items():
    if data[0] < youngest_age:
        youngest_age = data[0]
        youngest_name = name
print(youngest_name, "is the youngest.")
total = 0
for data in age_income.values():
    total += data[1]
print("Average salary:", total / len(age_income))
```

@tasks
- Task 1: the brick pyramid.
- Task 2: logical expressions and De Morgan's laws.
- Task 3-4: `&`, `|`, `^`, `~`, `<<` and `>>`. Work them out on paper before running.
- Task 5: the youngest employee, the best salary, the average age and salary.
- Task 6: a comma separated input turned into a list of integers.

```predict
print(12 & 10, 12 | 10, 12 ^ 10)
```
```predict
print(~7, ~-5)
```
```predict
print(3 << 2, 50 >> 2)
```
```predict
x = 5
print(not x > 3 and x < 10)
```
```predict
print(True or 1 / 0)
```
```predict
print("1,2,3".split(","))
```

#S 8 | Functions in depth | Block 4 · Functions and exceptions
We build a small game, **Dungeon Battle**, and learn on the way everything the exam asks about functions: parameters, default values, `return`, `None`, scope and generators.

@learn
- give parameters default values
- call functions with positional and keyword arguments
- understand `None` and functions without `return`
- tell local and global variables apart, and use `global`
- make a generator with `yield`

## Default values and keyword arguments
A parameter with a default value can be left out in the call. Keyword arguments can come in any order.

```run
def create_hero(name, hp=100, potions=3):
    return {"name": name, "hp": hp, "potions": potions}

print(create_hero("Arthur"))
print(create_hero("Robin", potions=5))
print(create_hero("Brienne", 120, potions=1))
```

```table
Rule | Wrong | Error
positional arguments come **before** keyword arguments | `create_hero(potions=2, "Conan")` | `SyntaxError`
a parameter can get only one value | `create_hero("Conan", name="Thor")` | `TypeError`
every parameter without a default needs a value | `create_hero()` | `TypeError`
parameters with defaults come **last** in `def` | `def f(hp=50, name):` | `SyntaxError`
```

```run
def create_hero(name, hp=100, potions=3):
    return {"name": name, "hp": hp, "potions": potions}

create_hero("Conan", name="Thor")
```

## return and None
`return` sends a value back and **ends** the function at once. A function without `return`, or with a bare `return`, gives back `None`.

```run
def shout():
    print("Charge!")

result = shout()
print(result)
print(shout())
```

```run
def attack(roll):
    if roll >= 5:
        return roll * 2
    # no return on a miss -> None

for roll in [8, 2]:
    damage = attack(roll)
    if damage is None:
        print("Missed!")
    else:
        print("Hit for", damage)
```

!tip Check for `None` with `is None`. `None` is the only value of its type, `NoneType`.

## Changing a list or dictionary in a function
A function gets the **same** object, not a copy. Changing a list or dictionary inside the function changes it outside too. Giving the parameter a new value does not.

```run
def take_damage(character, damage):
    character["hp"] -= damage           # changes the dictionary itself

def heal(hp, amount=20):
    hp += amount                        # only changes the local name hp

hero = {"name": "Robin", "hp": 100}
take_damage(hero, 30)
print(hero)
my_hp = 50
heal(my_hp)
print(my_hp)
```

## Scope: local and global
- A variable created **inside** a function is **local**: it exists only while the function runs.
- A function can **read** a global variable, but if it **assigns** to that name, Python treats it as local.
- To change a global variable, write `global name` first.

```run
gold = 0

def collect_gold(amount):
    global gold
    gold += amount

def roll_loot():
    loot = 12
    return loot

collect_gold(roll_loot())
collect_gold(5)
print("Gold:", gold)
print(loot)
```

```run
gold = 0

def collect_gold_buggy(amount):
    gold += amount

collect_gold_buggy(5)
```

!warn A local variable with the same name as a global one **hides** (shadows) it. Naming a variable `sum` or `list` hides the built-in function: `sum = 0` and then `sum([1, 2])` gives a `TypeError`.

## Generators and yield
A function with `yield` is a **generator**. Calling it does not run it; it returns a generator object. Each `next()` runs the code until the next `yield`, hands out that value and **pauses**.

```run
def enemy_waves():
    hp = 20
    for name in ["Goblin", "Skeleton", "Orc", "Troll"]:
        yield name, hp
        hp += 15

waves = enemy_waves()
print(next(waves))
print(next(waves))
for enemy in waves:            # continues where we stopped
    print(enemy)
try:
    next(waves)
except StopIteration:
    print("No more enemies!")
```

!exam After the last `yield`, `next()` raises `StopIteration`. A `for` loop stops quietly at that point. `list(generator)` collects all the remaining values.

## The game loop
Find the full Dungeon Battle game in the Lesson 8 code. The heart of it is this loop with a `for-else`:

```py
def play():
    hero = create_hero(input("Name of your hero: "))
    for enemy in enemy_waves():
        print("A wild", enemy["name"], "appears!")
        fight(hero, enemy)
        if hero["hp"] <= 0:
            print("You have been defeated...")
            break
    else:
        print("Victory! The dungeon is clear.")   # no break happened
```

@tasks
- Task 1-2: `create_hero()` with default values. Predict which calls give an error.
- Task 3-4: `attack()` that returns `None` on a miss, `show_status()` without `return`.
- Task 5-6: gold with `global`, then find the bugs (UnboundLocalError, shadowing `sum`).
- Task 7: enemy waves with a generator. Task 8-9: the game loop.
- Extra: a shop between waves, critical hits, a final boss wave.

```predict
def f(a, b=2, c=3):
    return a + b * c
print(f(1, c=0))
```
```predict
def g():
    print("hi")
x = g()
print(x)
```
```predict
coins = 1
def add():
    coins = 10
add()
print(coins)
```
```predict
def gen():
    yield 1
    yield 2
    yield 3
w = gen()
next(w)
print(list(w))
```
```predict
def change(lst):
    lst.append(99)
nums = [1]
change(nums)
print(nums)
```
```predict
def f(x):
    return x * 2
    print("after")
print(f("ab"))
```

#S 9 | Exceptions in depth | Block 4 · Functions and exceptions
In Session 3 we caught errors. Now we learn how exceptions are **related** to each other, how to **raise** our own, and where an exception goes when nobody catches it.

@learn
- read the exception family tree
- put `except` branches in the right order
- catch a whole group with `LookupError` or `ArithmeticError`
- raise exceptions with `raise` and follow how they propagate
- know why `SystemExit` and `KeyboardInterrupt` are special

## The exception family tree
Every exception is a class, and classes have parents. An `except` branch catches its exception **and all its children**.

```code
BaseException                        the top of the tree
 ├── SystemExit                      sys.exit() closes the program
 ├── KeyboardInterrupt               the user presses Ctrl+C
 └── Exception                       the parent of all "normal" errors
      ├── ArithmeticError            a calculation went wrong
      │    └── ZeroDivisionError     / // % by zero
      ├── LookupError                an element was not found
      │    ├── IndexError            no element at this index
      │    └── KeyError              no such key in the dictionary
      ├── TypeError                  "5" + 5, len(5)
      ├── ValueError                 int("two")
      ├── NameError                  a name that does not exist
      └── OSError                    a problem with a file
           └── FileNotFoundError     the file is not there
```

```run
bag = ["bread", "apple"]
heal = {"bread": 10}

def safe_lookup(collection, position):
    try:
        return collection[position]
    except LookupError:            # IndexError AND KeyError
        print("Nothing there!")

print(safe_lookup(bag, 10))
print(safe_lookup(heal, "spoon"))
```

## The order of except branches
Python runs the **first** branch that matches. So the most specific exception must come first and the most general one last.

```run
def check_order(position):
    try:
        print(["a", "b"][position])
    except IndexError:
        print("IndexError branch")
    except LookupError:
        print("LookupError branch")
    except Exception:
        print("Exception branch")

check_order(10)
check_order("one")
```

!exam If a parent comes before its child (`except LookupError:` above `except IndexError:`), the child branch can **never** run. Python does not report this as an error.

One branch can catch several exceptions with a tuple:

```run
def per_round(total, rounds_text):
    try:
        return total / int(rounds_text)
    except (ValueError, ZeroDivisionError):
        print("Invalid number of rounds:", rounds_text)
        return 0

print(per_round(60, "3"), per_round(60, "0"), per_round(60, "x"))
```

## raise
`raise` creates an exception on purpose. `except ... as error` gives you the exception object, and `print(error)` shows its message.

```run
def drink_potion(hero):
    if hero["potions"] == 0:
        raise ValueError("No potions left!")
    hero["potions"] -= 1

tom = {"name": "Tom", "potions": 0}
try:
    drink_potion(tom)
except ValueError as error:
    print("Caught:", error)
```

## Propagation
If a function does not catch an exception, it moves up to the code that **called** the function, and then further up, until a `try` catches it. If nobody catches it, the program stops.

```run
def drink_potion(hero):
    if hero["potions"] == 0:
        raise ValueError("No potions left!")

def open_chest(hero):
    drink_potion(hero)              # no try here -> the exception moves on
    print("This line is skipped")

def explore(hero):
    try:
        open_chest(hero)
    except ValueError as error:
        print("Exploring stopped:", error)

explore({"potions": 0})
```

!tip Read a traceback from the **bottom up**: the last line is the exception, the lines above show the way it travelled.

A bare `raise` inside `except` throws the same exception again, so it can travel further up:

```run
def careful(x):
    try:
        return 10 / x
    except ZeroDivisionError:
        print("Writing it into the log...")
        raise

try:
    careful(0)
except ArithmeticError:
    print("Handled outside")
```

## SystemExit and KeyboardInterrupt
`sys.exit()` raises `SystemExit`, and Ctrl+C raises `KeyboardInterrupt`. They are **not** children of `Exception`, so `except Exception:` does not stop them. A program can always be closed.

```run
import sys
try:
    sys.exit()
except SystemExit:
    print("SystemExit caught")
```

```run
try:
    print("start")
    raise SystemExit
except Exception:
    print("caught")
finally:
    print("finally")
print("This line never runs")
```

!exam `except Exception:` does **not** catch `SystemExit`, but `finally` still runs before the program closes. A bare `except:` would catch it.

@tasks
- Task 1: make the five crashes: `ValueError`, `IndexError`, `ZeroDivisionError`, `KeyError`, `TypeError`.
- Task 2: `safe_lookup()` with `LookupError`.
- Task 3-4: a safe inventory: wrong number, wrong index.
- Task 5-6: `raise ValueError` in `drink_potion()` and catch it two levels up.
- Task 7-8: quit with `sys.exit()`, but `finally` still prints the gold.

```predict
try:
    print(int("3.5"))
except ValueError:
    print("A")
except Exception:
    print("B")
```
```predict
try:
    x = [1, 2, 3][3]
except LookupError:
    print("L")
except IndexError:
    print("I")
```
```predict
def f():
    return 1 / 0
try:
    f()
except ArithmeticError:
    print("math")
else:
    print("ok")
finally:
    print("end")
```
```predict
try:
    raise KeyError
except IndexError:
    print("X")
except LookupError:
    print("Y")
```
```predict
def g(n):
    if n < 0:
        raise ValueError("negative")
    return n * 2
try:
    print(g(3))
    print(g(-1))
    print(g(5))
except ValueError as e:
    print(e)
```
```predict
print(issubclass(KeyboardInterrupt, Exception), issubclass(KeyError, LookupError))
```
