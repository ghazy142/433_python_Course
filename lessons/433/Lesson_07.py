# Task 1 - Brick pyramid
bricks = int(input("Enter the number of bricks we have:\n"))
height = 0
while bricks > 0:
    if bricks >= height+1:
        bricks -= height+1
        height += 1
    else:
        break
print("The height of the pyramid is:", height)
print("We have", bricks, "bricks left after building it.")

# Task 2 - Logical expressions
x = 10
print(x > 10)
print(not (x > 10))
print(x % 2 == 0 and x % 3 > 0)
print(not (x % 3 == 0) or x < 10)

# De Morgan's laws
p = False
q = True
print(not (p and q) == (not p or not q))
print(not (p or q) == (not p and not q))


# Task 3 - bit operators
num_1 = 42  # 101010
num_2 = 36  # 100100
print(num_1 & num_2)  # 100000
print(num_1 | num_2)  # 101110
print(num_1 ^ num_2)  # 001110
print(~num_1)  # -101011
print(~num_2)  # -100101


# Task 4 - Bit shifting
num_1 = 42  # 101010
num_2 = 63  # 111111
print("The first number is", num_1, "and its binary value is", bin(num_1)[2:])
print("The second number is", num_2, "and its binary value is", bin(num_2)[2:])
num_1 >>= 2
num_2 <<= 3
print("The first number is", num_1, "after right shifting by 2 and its binary value is", bin(num_1)[2:])
print("The second number is", num_2, "after left shifting by 3 and its binary value is", bin(num_2)[2:])


# Task 5 - Data from dictionary
age_income = {"Joe": [32, 14500],
              "Emily": [27, 13000],
              "George": [58, 22000],
              "Michael": [42, 27000],
              "Lois": [39, 23000]
              }

# Youngest employee
youngest = 10000
youngest_person = ""
key_list = list(age_income.keys())
value_list = list(age_income.values())
for i in value_list:
    if i[0] < youngest:
        youngest = i[0]
        youngest_person = key_list[value_list.index(i)]
print(youngest_person, "is the youngest.")

# Best salary employee
salary = 0
best_salary_person = ""
key_list = list(age_income.keys())
value_list = list(age_income.values())
for i in value_list:
    if i[1] > salary:
        salary = i[1]
        best_salary_person = key_list[value_list.index(i)]
print(best_salary_person, "has the best salary.")

# Average age
avg = 0
for i in age_income.values():
    avg += i[0]
avg /= len(age_income)
print("The average age in the company is ", avg, ".", sep="")

# Average salary
avg = 0
for i in age_income.values():
    avg += i[1]
avg /= len(age_income)
print("The average salary in the company is ", avg, ".", sep="")


# Task 6 - Input sequence
values = input("Enter a comma separated integer sequence:\n")
myList = values.split(",")
for i in range(len(myList)):
    myList[i] = int(myList[i])
print(myList)
print(type(myList[0]))


# Task 7 - Prime spiral with turtle printing the numbers
import turtle


def is_prime(p):
    prime = True
    for ind in range(2, p//2 + 1):
        if p % ind == 0:
            prime = False
            break
    return prime


def draw():
    turtle.tracer(0, 0)
    limit = 10000
    count = 1
    row = 0
    turtle.penup()
    font = ('arial', 5, '')
    while count < limit:
        for deg in [0, 90, 180, 270]:
            if deg in [0, 180]:
                move = font[1] * 3
                row += 1
            else:
                move = 8
            turtle.seth(deg)
            for ind in range(row):
                turtle.forward(move)
                if is_prime(count):
                    turtle.dot(3)
                    # turtle.write(f'{count:4}', font=font)
                count += 1
    turtle.update()
    turtle.exitonclick()


draw()
