# Task 1 - math module and constants
import math
import random
import matplotlib.pyplot as plt

print(math.pi)
print(math.tau)
print(math.e)
print(math.inf)
print(math.nan)

# Task 2 - Circle with math.pi

def circle(radius):
    print("The circumference of this circle is", round(radius*math.tau, 3), "cm.")
    print("The area of this circle is", round(radius ** 2 * math.pi, 4), "cm2.")

circle(3)

print(math.factorial(5))
print(math.sqrt(4))

# Task 3 - random numbers

numbers = []
for i in range(0, 100):
    numbers.append(random.randrange(0, 10, 2))
print(numbers)
print(math.fabs(-5))

# Task 4 - I thought of a number...

chances = 7
solution = random.randint(1,101)
tip = 0
def check(num):
    if num > solution:
        return "I thought of a smaller number."
    elif num < solution:
        return "I thought of a greater number."
    else:
        return "The game will end now..."


while tip != solution and chances > 0:
    tip = int(input("Guess a number:\n"))
    print(check(tip))
    chances -= 1
if tip == solution:
    print("Congratulations, the number was", tip, "indeed.")
else:
    print("Maybe next time, the number was" + str(tip) + ".")

# Task 5 - Using a package and creating a pie chart

def piechart(size, lab):
    plt.pie(size, labels=lab, autopct='%.2f%%')
    plt.show()


n = int(input("How many games do you like?\n"))
games = []  # games names
likes = []  # data in values
data = []  # data in %
db = s = 0
for i in range(n):
    game_name = input("Give me the game name:\n")
    like = int(input("How much do you like that game, in 1-10 scale?\n"))
    db += like
    games.append(game_name)
    likes.append(like)
for i in range(n):
    s = likes[i] / db * 100
    s = round(s, 1)
    data.append(s)

piechart(data, games)

# Task 6 - Body fat percentage calculator
def bmi(weight, height):
    m = height / 100
    h = m * m
    bmi = round(weight / h, 2)
    return bmi

w = int(input("What is your weight?"))
h = int(input("What is your height?"))
eva = bmi(w, h)
print(f"Your body mass index is: {eva}")

# Task 7 - Random numbers chart

numbers = []
for i in range(0, 200):
    numbers.append(random.randrange(0, 10, 2))
names = ['Zero', 'Two', 'Four', 'Six', 'Eight']
quantity = []
for i in range(0,5):
    quantity.append(numbers.count(i*2))
plt.pie(quantity, labels=names, autopct='%.0f%%')
plt.show()

# Task 8 - Roll a dice
dices = int(input("How many dices do you need?\n"))
max_value = int(input("What is the maximum value on the dices?\n"))
while True:
    input("Press Enter to roll the dice(s)...")
    dice_values = []
    for i in range(0, dices):
        dice_values.append(random.randint(1,max_value))
    for i in range(0, dices):
        print("The value of dice", i+1, "is", dice_values[i])
