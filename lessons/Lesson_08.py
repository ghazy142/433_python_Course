# Python 433 - Lesson 8 - Functions in depth: Dungeon Battle
# Topics: default parameters, mixed argument passing, None, scope,
#         the global keyword, shadowing, generators

import random


# Warm-up - Predict!
def battle_cry(sound):
    return sound * 2


print(battle_cry("Ha"))      # HaHa
print(battle_cry(3))         # 6


# Step 1 - Creating heroes: default values (Task 1)
def create_hero(name, hp=100, potions=3):
    return {"name": name, "hp": hp, "potions": potions}


hero_1 = create_hero("Arthur")                    # only the required parameter
hero_2 = create_hero("Robin", potions=5)          # keyword argument
hero_3 = create_hero("Brienne", 120, potions=1)   # mixed: positional first, then keyword
print(hero_1)
print(hero_2)
print(hero_3)

# Task 2 - Predict!
# create_hero(potions=2, "Conan")    # SyntaxError: positional argument follows keyword argument
# create_hero("Conan", name="Thor")  # TypeError: got multiple values for argument 'name'
# create_hero()                      # TypeError: missing 1 required positional argument: 'name'
# def create_enemy(hp=50, name):     # SyntaxError: parameter without a default follows
#     pass                           # parameter with a default


# Step 2 - Attacks: the None value (Task 3)
def attack(hit_chance=75):
    if random.randint(1, 100) <= hit_chance:
        return random.randint(5, 15)
    # no return on a miss -> the function returns None


def take_damage(character, damage):
    character["hp"] -= damage        # the dictionary changes outside the function too


def show_status(character):
    print(character["name"], "- HP:", character["hp"])


damage = attack()
if damage is None:
    print("Missed!")
else:
    take_damage(hero_2, damage)
show_status(hero_2)

# Task 4 - Predict!
print(show_status(hero_1))   # the status line, then None


# Step 3 - Gold and potions: scope (Task 5)
gold = 0


def collect_gold(amount):
    global gold              # without this line: UnboundLocalError
    gold += amount


def roll_loot():
    loot = random.randint(5, 15)   # local variable
    return loot


def drink_potion(hero, amount=25):
    if hero["potions"] == 0:
        print("No potions left!")
        return               # return without a value -> None
    hero["potions"] -= 1
    hero["hp"] += amount
    print(hero["name"], "drinks a potion. HP:", hero["hp"])


collect_gold(roll_loot())
print("Gold:", gold)
# print(loot)
# NameError: loot is a local variable

# Task 6 - Bug hunt
# def collect_gold_buggy(amount):
#     gold += amount         # UnboundLocalError
#
# treasure = [5, 12, 3]
# sum = 0
# for coin in treasure:
#     sum += coin
# print(sum(treasure))       # TypeError: the variable sum hides (shadows) the sum() function


# Step 4 - Enemy waves: generators (Task 7)
def enemy_waves():
    hp = 20
    for name in ["Goblin", "Skeleton", "Orc", "Troll"]:
        yield create_hero(name, hp, potions=0)
        hp += 15


waves = enemy_waves()
print(next(waves)["name"])   # Goblin
print(next(waves)["name"])   # Skeleton
for enemy in waves:          # the for loop continues from where we stopped
    print(enemy["name"])     # Orc, Troll
try:
    next(waves)
except StopIteration:
    print("No more enemies!")


# Step 5 - The game loop (Tasks 8-9)
def fight(hero, enemy):
    while hero["hp"] > 0 and enemy["hp"] > 0:
        show_status(hero)
        show_status(enemy)
        if input("(a)ttack or (p)otion? ") == "p":
            drink_potion(hero)
        else:
            damage = attack()
            if damage is None:
                print("You missed!")
            else:
                take_damage(enemy, damage)
                print("You hit the", enemy["name"], "for", damage)
        if enemy["hp"] > 0:
            damage = attack(hit_chance=50)
            if damage is not None:
                take_damage(hero, damage)
                print("The", enemy["name"], "hits you for", damage)
    if hero["hp"] > 0:
        collect_gold(roll_loot())


def play():
    global gold
    gold = 0
    hero = create_hero(input("Name of your hero: "))
    for enemy in enemy_waves():
        print("A wild", enemy["name"], "appears!")
        fight(hero, enemy)
        if hero["hp"] <= 0:
            print("You have been defeated...")
            break
    else:
        print("Victory! The dungeon is clear.")   # for-else: no break happened
    print("Gold collected:", gold)


play()


# Exam challenge (Task 10) - predict the output before running
# Solutions: 1) 50 3  2) 1  3) Charge! None  4) 1  5) 2  6) 50
# 1
# h = create_hero("Ann", 50)
# print(h["hp"], h["potions"])
# 2
# def bonus(x, y=2, z=3):
#     return x + y * z
# print(bonus(1, z=0))
# 3
# def shout():
#     print("Charge!")
# print(shout())
# 4
# coins = 1
# def add():
#     coins = 10
# add()
# print(coins)
# 5
# def mini_waves():
#     yield 1
#     yield 2
# w = mini_waves()
# next(w)
# print(next(w))
# 6
# def heal(hp, amount=20):
#     hp += amount
# my_hp = 50
# heal(my_hp)
# print(my_hp)


# Extra tasks - sample solutions
# Task 11 - Shop between the waves (call it in play() after a won fight)
# def buy_potion(hero, price=10):
#     global gold
#     if gold < price:
#         print("Not enough gold!")
#         return
#     gold -= price
#     hero["potions"] += 1
#
# Task 12 - Critical hits
# def attack(hit_chance=75, crit_chance=10):
#     if random.randint(1, 100) <= hit_chance:
#         damage = random.randint(5, 15)
#         if random.randint(1, 100) <= crit_chance:
#             print("Critical hit!")
#             damage *= 2
#         return damage
#
# Task 13 - Final boss wave
# def enemy_waves():
#     hp = 20
#     for name in ["Goblin", "Skeleton", "Orc", "Troll"]:
#         yield create_hero(name, hp, potions=0)
#         hp += 15
#     yield create_hero("Dragon", 120, potions=0)
