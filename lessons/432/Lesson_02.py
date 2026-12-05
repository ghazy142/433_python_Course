# Task 1 - Recursion
def recursion(num):
    print(num)
    if num > 0:
        num -= 1
        recursion(num)
recursion(10)

# Task 2 - Factorial recursively
def factorial_recursive(n):
    if n == 1:
        return 1
    else:
        return n * factorial_recursive(n-1)
number = int(input("Give me a number:"))
f = factorial_recursive(number)
print(number, "factorial is:", f)

# Task 3 - Fibonacci
def fibonacci_recursive(n):
    print(f"Calculating F({n})", end=", ")
    if n == 0:
        return 0
    elif n == 1:
        return 1
    else:
        return fibonacci_recursive(n-1) + fibonacci_recursive(n-2)
fibonacci_recursive(3)

# Task 4 - Harmonic sum
# Note: The harmonic sum is the sum of reciprocals of the positive integers.
def harmonic_sum(n):
    if n < 2:
        return 1
    else:
        return 1 / n + (harmonic_sum(n - 1))
print(harmonic_sum(7))
print(harmonic_sum(4))

# Task 5 - Write a Python program to calculate the value of 'a' to the power 'b', e.g.: (power(3,4) -> 3*3*3*3 = 81
def power(a, b):
    if b == 0:
        return 1
    elif a == 0:
        return 0
    elif b == 1:
        return a
    else:
        return a * power(a, b - 1)
p = power(3, 4)
print(p)

# Task 6 - Write a Python program to calculate the sum of a list of numbers
def list_sum(num_List):
    if len(num_List) == 1:
        return num_List[0]
    else:
        return num_List[0] + list_sum(num_List[1:])
numbers = [44, 54, 35, 43, 67, 33, 70, 47, 52]
print(list_sum(numbers))

# Task 7 - Caesar Cipher
sentence = []
def encryptWord(statement, shift):
    size = len(statement)
    encrypt(statement, size, shift)
def encrypt(statement, length, shifts, count = 0):
    if count == length:
        temp = ""
        new_word = temp.join(sentence)
        print(new_word)
    else:
        asci = (ord(statement[0]) + shifts) % 122
        if asci == 0:
            sentence.append(chr(122))
        elif asci < 97:
            sentence.append(chr(asci+96))
        else:
            sentence.append(chr(asci))
        encrypt(statement[1:], length, shifts, count+1)

message = input("Enter a statement to encrypt: ")  # goodmorning
n = int(input("Enter a number to shift characters : "))  # 5
encryptWord(message, n)  # -> lttirtwsnsl

# Task 8 - Insertion sorting recursively
def insertion_sort(arr, n):
    if n <= 1:
        return

    insertion_sort(arr, n - 1)

    last = arr[n - 1]
    j = n - 2
    while(j >= 0 and arr[j] > last):
        arr[j + 1] = arr[j]
        j = j - 1

    arr[j + 1] = last

arr = [72, 13, 25, 85, 56]
n = len(arr)
insertion_sort(arr, n)
for i in arr:
    print(i, end=', ')
print("")

# Task 9 - Pascal Triangle
def pascalTriangle(rows):
    if rows == 0:
        return []
    elif rows == 1:
        return [1]
    else:
        next_row = [1]
        prev_row = pascalTriangle(rows - 1)
        for i in range(0, len(prev_row) - 1):
            next_row.append(prev_row[i] + prev_row[i + 1])
        next_row += [1]
    return next_row

for i in range(1, 6):
    print(pascalTriangle(i))
