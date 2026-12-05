# Task 1 - iterate over the dictionary
d = {'x': 10, 'y': 20, 'z': 30}
for dict_key, dict_value in d.items():
    print(dict_key, '->', dict_value)


# Task 2 - Print specific pairs from dictionary
nums = {1: 1, 2: 2, 3: 3, 4: 4, 5: 5}
for dict_key, dict_value in nums.items():
    if dict_key % 2 == 0:
        print(dict_key, '->', dict_value)


# Task 3 - Create dictionary
d = dict()
for x in range(1, 11):
    d[x] = x**2
print(d)

# Task 4 - x:x**2 pairs from 1 to n
n = int(input("Input a number: "))
d = dict()
for x in range(1, n+1):
    d[x] = x**2
print(d)

# Task 5 - Multiply items
my_dict = {'data1': 1, 'data2': 2, 'data3': 3, 'data4': 4, 'data5': 5}
result = 1
for key in my_dict:
    result = result * my_dict[key]
print(result)


# Task 6 - Min and max of values in dictionary
my_dict = {'x': 500, 'y': 5874, 'z': 560}

print("Maximum value: ", max(my_dict.values()))
print("Minimum value: ", min(my_dict.values()))

# Task 7 - Lists as values
d = {'1': ['a', 'b'], '2': ['c', 'd']}
a, b = d.values()
print(a)
print(b)
for i in a:
    for j in b:
        print(i + j)


# Task 8 - Information about people
people = dict()
while True:
    person = input("What is the name of the next person?\n")
    if person == '':
        break
    else:
        person_list = []
        age = int(input("How old is " + person + "?\n"))
        gender = input("Is " + person + " a female or a male?\n")
        job = input("What is " + person + "'s job?\n")
        person_list.append(age)
        person_list.append(gender)
        person_list.append(job)
        people[person] = person_list
for person in people.keys():
    print(person, "->", people[person])


# Task 9 - Print keys by indexes
test_results = {'physics': 80, 'math': 90, 'chemistry': 86}
keys = list(test_results)
print(keys)
for i in range(len(keys)):
    print(keys[i])
del test_results['math']
test_results['algebra'] = 73
test_results['statistic'] = 92
test_results['analysis'] = 81
print(test_results)

# Task 10 - Is empty
my_dict = dict()
if len(my_dict) == 0:
    print("It is empty.")
else:
    print("It is not empty.")


# Task 11 - Remove duplicated people
import pprint
student_data = {
    'id1': {'name': ['Sara'], 'class': ['V'], 'subject_integration': ['english, math, science']},
    'id2': {'name': ['David'], 'class': ['V'], 'subject_integration': ['english, math, science']},
    'id3': {'name': ['Sara'], 'class': ['V'], 'subject_integration': ['english, math, science']},
    'id4': {'name': ['Surya'], 'class': ['V'], 'subject_integration': ['english, math, science']}
                }
pprint.pprint(student_data)
print("___________________")
result = {}
for key, value in student_data.items():
    if value not in result.values():
        result[key] = value
student_data = result
pprint.pprint(student_data)
