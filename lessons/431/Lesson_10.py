# Task 1 - Print in the same row
myList = []
for i in range(5):
    myList.append(input())
for j in myList:
    print(j)

# Task 2 - Print with * division
a = input()
b = input()
c = input()
print(a, b, c)
print(a, b, c, sep="*")

# Task 3 - Converter
types = input("Converter type: ")
# kg-g converter
if types == "kg":
    x = float(input("The value: "))
    unit = input("The unit: ")
    if unit == "kg":
        print(str(x) + " kg in g: " + str(x*1000))
    elif unit == "g":
        print(str(x) + " g in kg: " + str(x/1000))
    else:
        print("Not a real unit!")
# Celsius(c)-Fahrenheit(f) converter
elif types == "c":
    x = float(input("The value: "))
    unit = input("The unit: ")
    if unit == "c":
        print(str(x) + " celsius in Fahrenheit: " + str((x*1.8)+32))
    elif unit == "f":
        print(str(x) + " Fahrenheit in celsius: " + str((x-32)/1.8))
    else:
        print("Not a real unit!")
# km-miles(m) converter
elif types == "km":
    x = float(input("The value: "))
    unit = input("The unit: ")
    if unit == "km":
        print(str(x) + " km in miles: " + str(x*0.62137))
    elif unit == "m":
        print(str(x) + " miles in km: " + str(x/0.62137))
    else:
        print("Not a real unit!")
else:
    print("We don't have this converter!")

# Task 4 - Compute end time
time = input("Start time: ")
duration = int(input("Duration (min): "))
hour, minutes = time.split(":")
time_minutes = int(hour)*60+int(minutes)
end_minutes = time_minutes+duration
end_hour = (end_minutes//60) % 24
end_min = end_minutes - (end_minutes//60)*60
print("End time: "+str(end_hour)+":"+str(end_min))

# Task 5 - Collatz-conjecture
number = int(input())
collatz = [number]
while number != 1:
    if number % 2 == 0:
        number /= 2
        collatz.append(int(number))
    else:
        number = 3*number + 1
        collatz.append(int(number))
print(collatz)

# Task 6 - Bim-Bum game
numbers = []
for i in range(1, 36):
    numbers.append(i)
for i in range(len(numbers)):
    if numbers[i] % 3 == 0 and "3" in str(numbers[i]):
        numbers[i] = "bimbum"
    elif numbers[i] % 3 == 0:
        numbers[i] = "bim"
    elif "3" in str(numbers[i]):
        numbers[i] = "bum"
print(numbers)

# Task 7 - Password check
password = input()
characters = ["$", "&", "@", "#"]
if (len(password) >= 6) and (len(password) <= 16):
    print("The length is good")
for i in password:
    if i.islower():
        print("There is a lower-case letter")
    if i.isupper():
        print("There is a capital letter")
    if i in characters:
        print("There is a special character")
    if i.isdigit():
        print("There is a number")

# Task 8 - Triangle types
myList = []
a = int(input("First side: "))
b = int(input("Second side: "))
c = int(input("Third side: "))
myList.append(a)
myList.append(b)
myList.append(c)
# Check if it can be drawn
if(a+b > c) and (a+c > b) and (b+c > a):
    print("It can be a triangle!")
# Check the side length
if(a == b) and (b == c):
    print("It is an equilateral triangle")
elif(a == b) or (b == c) or (a == c):
    print("It is an isosceles triangle")
else:
    print("It is a simple triangle")
# Pythagorean theorem
minimum = min(myList)
maximum = max(myList)
myList.remove(minimum)
myList.remove(maximum)
middle = myList[0]
if minimum ** 2 + middle ** 2 == maximum ** 2:
    print("It is a right-angle triangle")

# Task 9 - Sport analysis
names = ["John", "Nicka", "Pala"]
goals = [5, 5, 2]
faults = [2, 9, 5]

# Find the top-scorer and the one who did the least mistakes
print("Top-scorer: " + names[goals.index(max(goals))])
print("The least mistaken: " + names[faults.index(min(faults))])

# Find the best-average player
average = []
for i in range(len(goals)):
    average.append(goals[i]-faults[i])
print("The best in average: " + names[average.index(max(average))] + " with an average of: " + str(
    average[average.index(max(average))]))

# Is it true: Who scored more than 3, did less than 5 mistakes
variable = True
for i in range(len(goals)):
    if goals[i] > 3:
        if faults[i] >= 5:
            variable = False
print("The sentence is: " + str(variable))

# The total scores and the average of scores
print("In total they scored: " + str(sum(goals)))
print("In average they scored: " + str(sum(goals)/len(goals)))

# More than 3 scores: how many and who
count = 0
top_scorers = ""
for i in range(len(goals)):
    if goals[i] > 3:
        count += 1
        top_scorers += str(names[i]) + " "
print("There were " + str(count) + " kid(s) who scored more than 3, they are: " + top_scorers)

# Count the a-s
count_a = 0
for i in names:
    num = i.count("a")
    count_a += num
print("There are " + str(count_a) + " a-s in the names.")
