# Task 1 - Grades
# a - Generating the grades
list1 = []
for i in range(5):
    list1.append(int(input()))
tuple_list = []
for i in list1:
    if i >= 85:
        tuple_list.append(tuple((i, 5)))
    elif i >= 70:
        tuple_list.append(tuple((i, 4)))
    elif i >= 55:
        tuple_list.append(tuple((i, 3)))
    elif i >= 40:
        tuple_list.append(tuple((i, 2)))
    else:
        tuple_list.append(tuple((i, 1)))
tuple_list = tuple(tuple_list)
print(tuple_list)

# b - Minimum and maximum point
minimum = 101
maximum = -10
for i in tuple_list:
    if i[0] > maximum:
        maximum = i[0]
    if i[0] < minimum:
        minimum = i[0]
print("The maximum points: ", maximum, " and the minimum points: ", minimum)

# c - Average of points and grades
average_points = 0
sum_points = 0
average_grades = 0
sum_grades = 0
for i in tuple_list:
    sum_points += i[0]
    sum_grades += i[1]
average_points = sum_points / len(tuple_list)
average_grades = sum_grades / len(tuple_list)
print("The average point was:", average_points, "and the average grade was", average_grades)

# d - How many grades
list_grades = [[1, 0], [2, 0], [3, 0], [4, 0], [5, 0]]
for i in range(1, 6):
    for j in tuple_list:
        if j[1] == i:
            list_grades[i - 1][1] += 1
print(list_grades)

# e - The few and the most grade
maximum_number = 0
maximum_pair = []
minimum_number = len(tuple_list) + 1
minimum_pair = []
for i in list_grades:
    if i[1] > maximum_number:
        maximum_pair = i
	maximum_number = i[1]
    if i[1] < minimum_number:
        minimum_pair = i
	minimum_number = i[1]
print("The most was from:", maximum_pair[0], "grade, and the least was:", minimum_pair[0])

# Task 2 - Check if two tuples contain the same elements
list1 = []
list2 = []
for i in range(5):
    list1.append(int(input("Number " + str(i + 1) + " value:")))
for i in range(5):
    list2.append(int(input("Number " + str(i + 1) + " value:")))
tup1 = tuple(list1)
tup2 = tuple(list2)
sorted_tup1 = tuple(sorted(tup1))
sorted_tup2 = tuple(sorted(tup2))
print(tup1, tup2)
if sorted_tup1 == sorted_tup2:
    print("Yes, they are the same")
else:
    print("No, they are not the same")

# Task 3 - find symmetric tuples
test_list = [(6, 7), (2, 3), (7, 6), (9, 8), (10, 2), (8, 9)]
symmetric = []
for i in test_list:
    temp = i[::-1]
    if temp not in symmetric:
        if temp in test_list:
            symmetric.append(i)
if len(symmetric) != 0:
    print("We have symmetric tuples:", symmetric)
else:
    print("There is no symmetric tuple in the list.")

# Task 4 - Nearest neighbor
test_list = [(3, 4), (78, 76), (2, 3), (9, 8), (19, 23)]
print("The original list is : " + str(test_list))

# Initializing tuple
tup = (17, 23)
print("We search the nearest tuple for:", tup)

# Initializing the index that we consider
K = 1

# Closest pair to Kth index element in tuple
min_dif = 99999999999
result_index = 0
for i in range(len(test_list)):
    difference = abs(test_list[i][K] - tup[K])
    if difference < min_dif:
        result_index = i
        min_dif = difference

# Printing result
print("The nearest tuple to Kth index element is : " + str(test_list[result_index]))

# Task 5 - Binary to decimal
test_tup = (1, 1, 0, 1, 0, 0, 1)
print("The original tuple is : " + str(test_tup))

decimal = 0
for i in test_tup:
    # Left bit shift and or operator
    decimal = (decimal << 1) | i

# Printing result
print("Decimal number is : " + str(decimal))

# Task 6 - Tuple pairs
test_tuple = ('G', 'F', 'G')
print("The original tuple : " + str(test_tuple))

start = test_tuple[0]
items = []
for i in test_tuple[1:]:
    item = (start, i)
    items.append(item)
items = tuple(items)
print(items)

# Task 7 - Tuples to string
test_list = [('1', '4', '6'), ('5', '8'), ('2', '9'), ('1', '10')]
print("The original list : " + str(test_list))

result = ""
for i in test_list:
    for j in i:
        result += str(j) + " "

print("Tuple list converted to String is : " + result)
