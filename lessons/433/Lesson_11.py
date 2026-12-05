# Python 433 - Lesson 11 - Files and CSV
# Topics: file modes, with, FileNotFoundError, writing lists into files,
#         combining files, reading CSV files with the csv module
# Files needed next to this script: names.txt, ages.txt, deniro.csv (poem.txt for the extra task)

import csv


# Warm-up - Predict! What will the file contain?
with open("test.txt", "w") as file:
    file.write("A")
with open("test.txt", "w") as file:
    file.write("B")
with open("test.txt", "a") as file:
    file.write("C")
with open("test.txt") as file:
    print(file.read())       # BC - "w" deletes the old content, "a" appends


# Step 1 - Writing and reading (Task 1)
with open("quotes.txt", "w", encoding="utf-8") as file:
    file.write("Do, or do not. There is no try. - Yoda\n")
with open("quotes.txt", "a", encoding="utf-8") as file:
    file.write("Fear is the path to the dark side. - Yoda\n")
with open("quotes.txt", encoding="utf-8") as file:
    for line in file.readlines():
        print(line.strip())


# Step 2 - Opening files safely (Task 2)
def read_file(file_name):
    try:
        with open(file_name, encoding="utf-8") as file:
            text = file.read()
    except FileNotFoundError:
        print("There is no file called", file_name)
    else:
        return text


print(read_file("quotes.txt"))
print(read_file("secret.txt"))           # There is no file called secret.txt / None

# Task 3 - Counting letters
quotes = read_file("quotes.txt")
print("Letter o:", quotes.lower().count("o"))


# Step 3 - The shopping list (Task 4)
shopping = ["bread\n", "milk\n", "cheese\n", "apple\n"]
with open("shopping.txt", "w") as file:
    file.writelines(shopping)


def remove_item(item):
    with open("shopping.txt") as file:
        lines = file.readlines()
    with open("shopping.txt", "w") as file:
        for line in lines:
            if line.strip() != item:
                file.write(line)


remove_item("cheese")
print(read_file("shopping.txt"))


# Step 4 - Combining two files (Task 5)
with open("names.txt") as file:
    names = file.read().split()
with open("ages.txt") as file:
    ages = file.read().split()

people = {}
for i in range(len(names)):
    people[names[i]] = int(ages[i])
print(people)

with open("pairs.txt", "w") as file:
    for name, age in people.items():
        file.write(name + ": " + str(age) + "\n")

oldest = max(people.values())
for name, age in people.items():
    if age == oldest:
        print("The oldest is", name, "-", age)


# Step 5 - CSV files (Task 6)
line = '1970,  73, "Hi, Mom!"'
print(line.split(","))       # 4 parts: the comma in the title breaks it!

movies = []
with open("deniro.csv") as file:
    reader = csv.reader(file, skipinitialspace=True)
    header = next(reader)    # the first row contains the column names
    print(header)
    for row in reader:
        movies.append((int(row[0]), int(row[1]), row[2]))
print(len(movies), "movies, the first one:", movies[0])

# Task 7 - Best, worst and average
best = movies[0]
worst = movies[0]
total = 0
for movie in movies:
    if movie[1] > best[1]:
        best = movie
    if movie[1] < worst[1]:
        worst = movie
    total += movie[1]
print("Best:", best[2], best[1])
print("Worst:", worst[2], worst[1])
print("Average score:", round(total / len(movies), 1))

# Task 8 - Movies per decade
decades = {}
for year, score, title in movies:
    decade = year // 10 * 10
    if decade in decades:
        decades[decade] += 1
    else:
        decades[decade] = 1
for decade, count in decades.items():
    print(str(decade) + "s:", count, "movies")


# Exam challenge (Task 9) - predict the output before running
# Solutions: 1) ['a', 'b', '', 'c']  2) 85  3) 1980  4) 731  5) 43  6) None False
# 1
# print("a,b,,c".split(","))
# 2
# movie = (1990, 85, "Goodfellas")
# year, score, title = movie
# print(score)
# 3
# print(1987 // 10 * 10)
# 4
# print(" 73 ".strip() + "1")
# 5
# print(int(" 42 ") + 1)
# 6
# d = {"a": 1}
# print(d.get("b"), "b" in d)


# Extra tasks - sample solutions
# Task 10 - Short words in the poem
# with open("poem.txt", encoding="utf-8") as file:
#     for word in file.read().split():
#         if len(word) < 4:
#             print(word, end=", ")
#
# Task 11 - Plot the scores (pip install matplotlib)
# import matplotlib.pyplot as plt
# years = []
# scores = []
# for year, score, title in movies:
#     years.append(year)
#     scores.append(score)
# plt.scatter(years, scores)
# plt.title("Robert De Niro's movies")
# plt.xlabel("Year")
# plt.ylabel("Score")
# plt.show()
