# Task 1 - Returns the length of the text
print(input("Give me a poem:\n").__len__())
# Task 2 - Split the text at different characters
print(input("Give me a poem:\n").split(' ')) #split at whitespace
print(input("Give me a poem:\n").split('a')) #split at letter a
#Task 3 - Count something specific in a string
print(input("Give me a poem:\n").count('a'))
 # Task 4 - Find a specific character or word in the text
 # Note: Tt returns the index of first occurrence of the substring, or it returns -1, if the substring is not found.
print(input("Give me a poem:\n").find('e'))
print(input("Give me a poem:\n").find("lamb"))

# Task 5 - Examine the string to see if it starts or ends which a specific character
# If it returns True, then the text starts/ends with that character, if not then it returns False
print(input("Give me a poem:\n").startswith('M'))
print(input("Give me a poem:\n").endswith('w'))

# Task 6 - You can check if the string is decimal, alphabetic, digit, uppercase or lowercase
print(input("Give me a poem:\n").isdecimal())
print(input("Give me a poem:\n").isnumeric())
print(input("Give me a poem:\n").isalpha())
print(input("Give me a poem:\n").isupper())
print(input("Give me a poem:\n").islower())

# Task 7 - creating a person
firstname = "Rob"
lastname = "Logi"
age = 7
jobtype = "Junior programmer"
gender = "robot"
country = "Hungary"
born_in = "Budapest"
weight = 50  # calculating as kg

print(firstname)
print(lastname)
print(age)
print(jobtype)
print(weight)

# Task 8 - creating a pet as well
pet_1_name = "Winston"
pet_1_age = 2
pet_1_species = "dog"
pet_1_gender = "female"
pet_1_born_in = "New York"
pet_1_weight = 31.7 # calculating as kg

print(pet_1_name)
print(pet_1_age)
print(pet_1_species)
print(pet_1_weight)

# Task 9 - changes these variables values - change the type of the variable
pet_1_age = 3
pet_1_weight = 32.2
age = 8
jobtype = "Senior programmer"
weight = 48.4

print(pet_1_age)
print(jobtype)
print(weight)

# Task 10 - print the type of a variable
print(type(jobtype))
print(type(weight))
print(type(age))

# Task 11 - Converting variables
# int to float
print(age)
print(float(age))

print(weight)
print(int(weight))

# string to int -> not working if we want to print the data -> print() is always return a string type
print(int(jobtype))
