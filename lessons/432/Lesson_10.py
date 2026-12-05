# Task 1 - Creating tuples

empty_tuple = ()
tuple1 = (1, 2, 3, 4)
tuple2 = (1, "sth", True, [1, 2, 3], tuple1)
print(empty_tuple, tuple1, tuple2)
tuple3 = (1)
print(type(tuple3))
tuple4 = (4,)
print(type(tuple4))
tuple5 = 1, 10, 20
print(tuple5)
tuple6 = tuple((1, 2, 3))
print(tuple6)

# Task 2 - List-tuples converter

list1 = [1, 2, 3]
print(type(list1))
tuple1 = tuple(list1)
print(type(tuple1))
list2 = list(tuple1)
print(type(list2))

# Task 3/a - Cannot change tuples

list1 = [1, 2, 3]
tuple1 = (1, 2, 3)
list1.append(4)
del list1[3]
list1.insert(1, 10)
list1[2] = 20
print(list1)

# Comment this section to remove errors
tuple1.append(4)
del tuple1[3]
tuple1.insert(1,10)
tuple1[2] = 20

del tuple1

# Task 3/b - Slicing and indexing

list1 = [1, 2, 3, 4, 5]
tuple1 = (1, 2, 3, 4, 5)
print(list1[1], tuple1[1])
print(list1[:2], tuple1[:2])
print(list1[-3:-1], tuple1[-3:-1])
print(list1[3:], tuple1[3:])
print(len(list1), len(tuple1))

# Task 4 - Even and odd

import random
list1 = [random.randint(1, 100) for i in range(10)]
tuple1 = tuple(random.randint(1, 100) for j in range(10))
even_list = []
odd_list = []
even_tuple = []
odd_tuple = []
for i in range(len(list1)):
    if list1[i] % 2 == 0:
        even_list.append(list1[i])
    else:
        odd_list.append(list1[i])
    if tuple1[i] % 2 == 0:
        even_tuple.append(tuple1[i])
    else:
        odd_tuple.append(tuple1[i])
print(list1, even_list, odd_list)
print(tuple1, even_tuple, odd_tuple)

# Task 5 - Comparison

tuple1 = (1, 2, 3)
tuple2 = (1, 4, 5)
print(tuple1 == tuple2)

tuple3 = (3, 2, 1)
tuple4 = (1, 2, 3)
print(tuple3 == tuple4)

tuple5 = (6, 6, 5)
tuple6 = (6, 6, 5)
print(tuple5 == tuple6)

# Task 6 - Addition and multiplication

import random
tuple1 = tuple(random.randint(1, 10) for i in range(5))
tuple2 = tuple(random.randint(1, 10) for i in range(5))
print(tuple1, tuple2)
print(tuple1+tuple2)
print(3*tuple1)

# Task 7 - Element multiplication

import random
tuple1 = tuple(random.randint(1, 10) for i in range(5))
print(tuple1)
for i in tuple1:
    print(i*3, end=" ")

# Task 8 - Append the square of every element

import random
list1 = [random.randint(1, 10) for i in range(5)]
print(list1)
for i in range(len(list1)):
    list1.append(list1[i]**2)
print(list1)

# Task 9 - Add two one-length tuple

tup1 = (1,)
tup2 = (1,)
tup3 = tup1+tup2
print(tup3)

# Task 10 - Contain

tup1 = ("asd", 10, None)
list1 = [13, "tuple", tup1]
if 10 in tup1:
    print("It is in tup1")
if None in tup1:
    print("None is here")
if None not in list1:
    print("None is not here")

# Task 11 - Contain competition

import random
tup1 = (3, 6, 1, 5, 9)
list1 = [2, 6, 4, 8, 1]
inTuple = 0
inList = 0
numbers = []  # collect the numbers
for i in range(10):
    number = random.randint(1, 20)
    numbers.append(number)
    if number in list1:
        inList += 1
    if number in tup1:
        inTuple += 1
print("numbers: ", numbers, "in list: ", inList, " in tuple: ", inTuple)

# Task 12 - Change tuple values
tup1 = (1, 2, 3)
tup2 = (3, 4, 5)
tup3 = 1, 4, 5
print(tup1, tup2, tup3)
tup1, tup2, tup3 = tup3, tup2, tup1
print(tup1, tup2, tup3)

tup2 = (1, 2, 3, 4)
print(tup2)
tup2 = tup2[::-1]
print(tup2)

# Task 13 - Change tuple elements
tup1 = (1, 2, 3, 4)
print(tup1)
list_tup = list(tup1)
list_tup[2] = "Logiscool"
tup1 = tuple(list_tup)
print(tup1)
tup1 = tup1[:1]+(33,)+tup1[1:]
print(tup1)
list_tup = list(tup1)
del list_tup[4]
tup1 = tuple(list_tup)
print(tup1)

tup2 = (1, [3, 4])
tup2[1][0] = 111
print(tup2)

# Task 14 - Count and index
tup1 = (1, 1, 1, 1, 2, 2, 2, 3, 3, 3, 2, 2, 1, 1, 1, 2, 3, 2, 1, 2, 3)
print(tup1.count(2))
print(tup1.index(2))

# Task 15 - Save elements to variables
tup1 = 2, 4, 5
a, b, c = tup1
print(a*b*c)

# Task 16 - Not tuple
list1 = [(1, 2), "asd", 113, (1, 3, 4, 5), None, True]
not_tuple = 0
for i in list1:
    if type(i) != tuple:
        not_tuple += 1
print(not_tuple)

# Task 17 - Averages
tup1 = ((1, 2, 3), (3, 4), (10, 20, 60), (3, 4, 5))
averages = []
for i in tup1:
    average = sum(i)/len(i)
    averages.append(average)
print(averages)
