# Task 1 - How to create a dictionary
dictionary = {"cat": "Katze", "dog": "Hund", "horse": "Pferd"}  # both strings
phone_numbers = {'Lucas': 9425791354, 'George': 9475248944}  # string keys, integer values
empty_dictionary = dict() #{}

print(dictionary)
print(phone_numbers)
print(empty_dictionary)

# Task 2 - Get value from dictionary
print(dictionary['cat'])  # keys are case-sensitive
# print(dictionary['monkey']) - it causes a key error, as there is no 'monkey' key in the dictionary

# Task 3 - Avoid errors when no key is found
words = ["cat", "lion", "horse"]
for word in words:
    if word in dictionary:
        print(word, "->", dictionary[word])
    else:
        print(word, "is not in dictionary.")


# Task 4 - Creating longer dictionaries - hanging indents formatting
animals = {
            "cat": "Katze",
            "dog": "Hund",
            "horse": "Pferd"
          }


# Task 5 - How to browse in keys
for key in animals.keys(): # keys() returns an iterable object with all the keys from the dictionary
    print(key, "->", animals[key])
# we can also search in the sorted dictionary -> sorted(animals.keys())


# Task 6 - items() method
print(animals.items())
for english, german in animals.items():
    print(english, "->", german)

# Task 7 - values() - similar to keys() but returns values
for german in animals.values():
    print(german)


# Task 8 - Modifying and adding values
animals['cat'] = 'Kätzchen'
print(animals)
animals['swan'] = 'Schwan' #edit an existing key-value pair or add a new one 
print(animals)
animals.update({"duck": "Ente"})#add a new key-value pair to the dictionary
print(animals)

animals = {
            "horse": "Pferd"
          }
animals["donkey"] = animals.pop("horse")
print(animals)

animals["donkey"] = animals["horse"]
del animals["horse"]
print(animals)

# Task 9 - Removing a key -> also removes the value as they can't exist in the dict. without the other
del animals['dog']
print(animals)
animals.popitem()  # removes the last item from the dictionary


# Task 10 - Practicing dictionaries
# create one and add a key to it
# change a value in it


# Task 11 - Mix multiple dictionaries
dic1 = {1: 10, 2: 20}
dic2 = {3: 30, 4: 40}
dic3 = {5: 50, 6: 60}
dic4 = {}
dic4.update(dic1)
dic4.update(dic2)
dic4.update(dic3)
print(dic4)

# Better solution
dic1 = {1: 10, 2: 20}
dic2 = {3: 30, 4: 40}
dic3 = {5: 50, 6: 60}
dic4 = {}
for d in (dic1, dic2, dic3):
    dic4.update(d)
print(dic4)

# Task 12 - Complex task together  
# students' test results - names and scores
# add the name then their scores
# print average scores of the students
students = {}

while True:
    name = input("Enter the student's name: ")

    if name == "":
        break

    score = int(input("Enter the student's score: "))

    if name not in students:
        students[name] = (score,)
    else:
        students[name] += (score,)

for name in sorted(students.keys()):
    total = 0
    counter = 0

    for score in students[name]:
        total += score
        counter += 1

    print(name, ":", total / counter)
