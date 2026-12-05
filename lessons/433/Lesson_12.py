# Python 433 - Lesson 12 - Python Detective: fundamentals and recursion
# Topics: lexis, syntax, semantics, keywords, pass, PEP 8,
#         / // % with negative numbers, float accuracy, operator precedence, recursion

import keyword


# Warm-up - Predict!
print(type(7 / 7))       # <class 'float'> - / always gives a float
print(type(7 // 7))      # <class 'int'>
print(type(7.0 // 7))    # <class 'float'> - if one side is a float, the result is a float


# Step 1 - Lexis, syntax, semantics (Task 1)
print(keyword.kwlist)    # the reserved words of Python

names = ["score", "2nd_place", "my-name", "_hidden", "class", "Class", "for", "total_sum"]
for name in names:
    if keyword.iskeyword(name):
        print(name, "-> keyword, it cannot be a name")
    elif name.isidentifier():
        print(name, "-> valid name")
    else:
        print(name, "-> invalid name")


# Task 2 - Find the error
# if 5 > 3                     # syntax error: missing colon
#     print("yes")
#
# average = 4 + 6 / 2          # semantic error: it runs, but the result is 7, not 5
#
# def save_game():             # an empty block is a syntax error...
#                              # IndentationError


def save_game():
    pass                     # ...pass means "do nothing", it fills the empty block


save_game()


# Step 2 - PEP 8 (Task 3)
# Before:
# def CalcAvg(L):
#   s=0
#   for X in L:s+=X
#   return s/len(L)

MAX_SCORE = 100


def calculate_average(numbers):
    total = 0
    for number in numbers:
        total += number
    return total / len(numbers)


print(calculate_average([80, 95, MAX_SCORE]))


# Step 3 - Division puzzles (Task 4)
for a, b in [(7, 2), (-7, 2), (7, -2), (-7, -2)]:
    print(a, b, "->", a // b, a % b)
# // rounds DOWN (towards minus infinity): -7 // 2 is -4, not -3
# the result of % has the same sign as the divisor: -7 % 2 is 1, 7 % -2 is -1
# it is always true: (a // b) * b + a % b == a

# Task 5 - Clock and calendar
minutes = 135
print(minutes // 60, "hours", minutes % 60, "minutes")   # 2 hours 15 minutes

days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
today = 2                                 # Wed
print("In 10 days:", days[(today + 10) % 7])    # Sat
print("3 days ago:", days[(today - 3) % 7])     # Sun: -1 % 7 is 6


# Task 6 - Seconds converter
seconds = int(input("Seconds: "))
hours = seconds // 3600
minutes = seconds % 3600 // 60
print(hours, "h", minutes, "min", seconds % 60, "s")


# Step 4 - Float accuracy (Task 7)
print(0.1 + 0.2)                          # 0.30000000000000004
print(0.1 + 0.2 == 0.3)                   # False
print(round(0.1 + 0.2, 2) == 0.3)         # True
print(abs(0.1 + 0.2 - 0.3) < 1e-9)        # True - "close enough"
print(1e3, 1.5e-4)                        # 1000.0 0.00015 - scientific notation


# Step 5 - Precedence puzzles (shown by the trainer)
print(2 ** 3 ** 2)        # 512 - ** works from right to left: 2 ** 9
print(-2 ** 2)            # -4 - ** is stronger than the unary minus
print((-2) ** 2)          # 4
print(10 - 4 - 3)         # 3 - the other operators work from left to right
print(not True == False)  # True - first ==, then not


# Step 6 - Recursion (Task 8)
def countdown(n):
    if n == 0:                    # base case: here it stops
        print("Liftoff!")
    else:
        print(n)
        countdown(n - 1)          # recursive case: the function calls itself


countdown(3)


# Task 9 - Digit sum
def digit_sum(n):
    if n < 10:
        return n
    return n % 10 + digit_sum(n // 10)


print(digit_sum(2024))            # 8


# Task 10 - Treasure chests in chests
treasure = [5, [10, [20, 1]], 3, [[7]]]


def count_gold(chest):
    total = 0
    for item in chest:
        if type(item) == list:
            total += count_gold(item)   # open the smaller chest
        else:
            total += item
    return total


print(count_gold(treasure))       # 46

# Without a base case, the function calls itself forever:
# def forever(n):
#     return forever(n + 1)
# forever(1)                      # RecursionError


# Exam challenge (Task 11) - predict the output before running
# Solutions: 1) -4 1  2) 0.5  3) 5  4) 9  5) False  6) -3
# 1
# print(-11 // 3, -11 % 3)
# 2
# print(2 ** -1)
# 3
# print(1 + 2 * 3 ** 2 // 4)
# 4
# def f(n):
#     if n <= 0:
#         return 0
#     return n + f(n - 2)
# print(f(5))
# 5
# print(0.1 * 3 == 0.3)
# 6
# print(9 % -4)


# Extra tasks - sample solutions
# Task 12 - Factorial with recursion
# def factorial(n):
#     if n <= 1:
#         return 1
#     return n * factorial(n - 1)
#
# print(factorial(5))             # 120
#
# Task 13 - Reverse a word with recursion
# def reverse(word):
#     if len(word) <= 1:
#         return word
#     return reverse(word[1:]) + word[0]
#
# print(reverse("python"))        # nohtyp
