import matplotlib.pyplot as plt
import numpy as np
import random

# Task 1 - yield command
def nextSquare():
    k = 1
    # An Infinite loop to generate squares
    while True:
        yield k * k  # return the data, but not stop the process
        k += 1  # Next execution resumes from this point

for num in nextSquare():
    if num > 100:
        break
    print(num)
print("")


# Task 2 - yield command and random list
def print_even(test):
    for i in test:
        if i % 2 == 0:
            yield i

test_list = []
while len(test_list) < 20:
    value = random.randint(1,100)
    if not test_list.__contains__(value):
        test_list.append(value)
print(f"The original list is : {test_list}")
print("The even numbers in list are : ", end=" ")
for j in print_even(test_list):
    print(j, end=" ")
print("\n")


# Task 3 - Randomly buying items
prices = [9.50, 26.76, 89.99, 12.99, 649.99]
items = ["Led Strip", "Wifi extender", "Mini projector", "Socks", "laptop"]
basket = []
item_price = []

def buy_items():
    item_count = int(input("How many items do you want to buy?\n"))
    for i in range(item_count):
        rand = random.randint(0, len(items) - 1)
        basket.append(items[rand])
        item_price.append(prices[rand])
        print(f"{basket[i]} - {item_price[i]}$")
buy_items()


# Task 4 - Total price of items
def total_price():
    s = 0
    for item in item_price:
        s += item
    return s
#price = total_price()
#print(f"Total price: {round(price, 2)}$")


# Task 5 - Find the most expensive item price
def expensive_item():
    e = 0
    for item in item_price:
        if e < item:
            e = item
    return e
exp = expensive_item()
print(f"expensive item price: {exp}$")


# Task 6 - Find the cheapest item price
def cheapest_item():
    c = expensive_item()
    for item in item_price:
        if c > item:
            c = item
    return c
cheap = cheapest_item()
print(f"cheapest item price: {cheap}$")
print("")


# Task 7 - Lottery
def lottery(db, num):
    rand_item = random.randint(1,len(lottery_list))
    my_nums.append(lottery_list[rand_item])
    lottery_list.pop(rand_item)
    if len(my_nums) < db:
        lottery(db, num)
    else:
        lotto_number = 1
        for items in my_nums:
            print("Lottery number {}".format(lotto_number), items)
            lotto_number += 1
numbers = 0
lot = int(input("Which lottery do you want to play?"))
if lot == 5:
    numbers = 90
elif lot == 6:
    numbers = 45
else:
    print("I don't know this kind of lottery.")
lottery_list = []
for i in range(numbers):
    lottery_list.append(i+1)
my_nums = []
if numbers != 0:
    lottery(lot, lottery_list)


# Task 8 - Mini-game
def mini_game():
    winner = 0  # 0 - tie, 1 - user win, 2 - computer win
    rnd = random.randint(0, len(options)-1)
    computer_input = options[rnd]
    print(f"Computer choice: {computer_input}")
    # user win condition
    if (user_input == options[0] and computer_input == options[1]) or (user_input == options[1] and computer_input == options[2]) or (user_input == options[2] and computer_input == options[0]):
        winner = 1
    # computer win condition
    if (user_input == options[1] and computer_input == options[0]) or (user_input == options[2] and computer_input == options[1]) or (user_input == options[0] and computer_input == options[2]):
        winner = 2
    # tie
    if user_input == computer_input:
        winner = 0
    return winner
options = ['scissors', 'paper', 'rock']
win = lose = tie = 0
round_number = int(input("How many rounds do you want to play?\n"))
for i in range(round_number):
    print(f"Round {i+1}")
    user_input = input("Choose from the following(paper, rock, scissors):\n")
    game = mini_game()
    if game == 0:
        print("Tie")
        tie += 1
    elif game == 1:
        print("user win")
        win += 1
    else:
        print("computer win")
        lose += 1
print(f"Player Totals; Win(s): {win}, Lose(s): {lose}, Tie(s): {tie}")


# Task 9 - Creating a horizontal bar chart
def chart():
    fig, ax = plt.subplots()

    labels = ['Wins', 'Loses', 'Tie']
    y_pos = np.arange(len(labels))

    ax.barh(y_pos, [win, lose, tie], align='center')
    ax.set_yticks(y_pos)
    ax.set_yticklabels(labels)
    ax.invert_yaxis()  # labels read top-to-bottom
    ax.set_xlabel('Games performance')
    ax.set_title('Games results?')

    plt.show()
chart()
