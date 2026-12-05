# Python 433 - Lesson 9 - Exceptions 2: Dungeon Battle under attack
# Topics: the exception hierarchy, the order of except branches,
#         raise, propagation, SystemExit and KeyboardInterrupt

import random
import sys

# The game from Lesson 8 (unchanged parts)
def create_hero(name, hp=100, potions=3):
    return {"name": name, "hp": hp, "potions": potions}


def attack(hit_chance=75):
    if random.randint(1, 100) <= hit_chance:
        return random.randint(5, 15)


def take_damage(character, damage):
    character["hp"] -= damage


def show_status(character):
    print(character["name"], "- HP:", character["hp"])


gold = 0


def collect_gold(amount):
    global gold
    gold += amount


def roll_loot():
    loot = random.randint(5, 15)
    return loot


def enemy_waves():
    hp = 20
    for name in ["Goblin", "Skeleton", "Orc", "Troll"]:
        yield create_hero(name, hp, potions=0)
        hp += 15


# Warm-up - Which branch runs?
def split_loot(coins, players):
    try:
        print("Everyone gets", coins / players)
    except ZeroDivisionError:
        print("Nobody to share with!")
    else:
        print("Fair share!")
    finally:
        print("Loot checked")


split_loot(30, 3)   # Everyone gets 10.0 / Fair share! / Loot checked
split_loot(30, 0)   # Nobody to share with! / Loot checked


# Step 1 - Crash test (Task 1)
ITEM_HEAL = {"bread": 10, "apple": 5, "cheese": 15}
bag = ["bread", "apple", "cheese"]

# print(int("two"))           # ValueError
# print(bag[9])               # IndexError
# print(60 / 0)               # ZeroDivisionError
# print(ITEM_HEAL["spoon"])   # KeyError
# print("5" + 5)              # TypeError


# Step 2 - The exception family tree
# BaseException                    the top of the tree
#  ├── SystemExit                  sys.exit() closes the program
#  ├── KeyboardInterrupt           the user presses Ctrl+C
#  └── Exception                   the parent of all "normal" errors
#       ├── ArithmeticError        a calculation went wrong (abstract)
#       │    └── ZeroDivisionError     dividing by zero: /, //, %
#       ├── LookupError            an element was not found (abstract)
#       │    ├── IndexError            no element at this index
#       │    └── KeyError              no such key in the dictionary
#       ├── TypeError              wrong type: "5" + 5, len(5)
#       └── ValueError             right type, wrong value: int("two")

# Task 2
def safe_lookup(collection, position):
    try:
        return collection[position]
    except LookupError:          # catches both IndexError and KeyError
        print("Nothing there!")


print(safe_lookup(bag, 10))              # Nothing there! / None
print(safe_lookup(ITEM_HEAL, "spoon"))   # Nothing there! / None


# Step 3 - The order of except branches (shown by the trainer)
def check_order(position):
    try:
        print(bag[position])
    except IndexError:           # the most specific first
        print("IndexError branch")
    except LookupError:
        print("LookupError branch")
    except Exception:            # the most general last
        print("Exception branch")


check_order(10)       # IndexError branch
check_order("one")    # Exception branch (TypeError)


# Step 4 - A safe inventory (Task 3)
def use_item(hero):
    print(hero["items"])
    try:
        choice = int(input("Item number: "))
        item = hero["items"].pop(choice - 1)
    except ValueError:
        print("Please type a number!")
    except IndexError:
        print("There is no item with this number!")
    else:
        hero["hp"] += ITEM_HEAL[item]
        print(hero["name"], "eats the", item, "- HP:", hero["hp"])
        return item


# Step 5 - raise and propagation (Task 5)
def drink_potion(hero, amount=25):
    if hero["potions"] == 0:
        raise ValueError("No potions left!")
    hero["potions"] -= 1
    hero["hp"] += amount
    print(hero["name"], "drinks a potion. HP:", hero["hp"])


def open_chest(hero):
    drink_potion(hero)           # no try here -> the exception moves on


def explore(hero):
    try:
        open_chest(hero)
    except ValueError as error:
        print("Exploring stopped:", error)


tired_tom = create_hero("Tired Tom", potions=0)
explore(tired_tom)               # Exploring stopped: No potions left!
# open_chest(tired_tom)          # without try: read the traceback from the bottom up!


# Step 6 - Leaving the dungeon (Task 7)
try:
    sys.exit()
except SystemExit:
    print("SystemExit caught")

# except Exception does NOT catch SystemExit, so this would end the program:
# try:
#     sys.exit()
# except Exception:
#     print("This line never runs")


# The final game (Tasks 4, 6 and 8)
def fight(hero, enemy):
    while hero["hp"] > 0 and enemy["hp"] > 0:
        show_status(hero)
        show_status(enemy)
        choice = input("(a)ttack, (p)otion, (i)tem or (q)uit? ")
        if choice == "q":                    # Task 8
            sys.exit()
        elif choice == "p":                  # Task 6
            try:
                drink_potion(hero)
            except ValueError as error:
                print(error)
                continue
        elif choice == "i":                  # Task 4
            if use_item(hero) is None:
                continue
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
    try:                                     # Task 8
        hero = create_hero(input("Name of your hero: "))
        hero["items"] = ["bread", "apple", "cheese"]   # Task 4
        for enemy in enemy_waves():
            print("A wild", enemy["name"], "appears!")
            fight(hero, enemy)
            if hero["hp"] <= 0:
                print("You have been defeated...")
                break
        else:
            print("Victory! The dungeon is clear.")
    except KeyboardInterrupt:
        print("Game stopped with Ctrl+C.")
    except Exception as error:
        print("Unexpected error:", error)   # SystemExit is NOT caught here
    finally:
        print("Gold collected:", gold)       # runs even after sys.exit()


play()


# Exam challenge (Task 9) - predict the output before running
# Solutions: 1) A  2) L  3) math, end  4) Y  5) 6, negative
#            6) start, finally - and the program stops (caught is NOT printed)
# 1
# try:
#     print(int("3.5"))
# except ValueError:
#     print("A")
# except Exception:
#     print("B")
# 2
# try:
#     x = [1, 2, 3][3]
# except LookupError:
#     print("L")
# except IndexError:
#     print("I")
# 3
# def f():
#     return 1 / 0
# try:
#     f()
# except ArithmeticError:
#     print("math")
# else:
#     print("ok")
# finally:
#     print("end")
# 4
# try:
#     raise KeyError
# except IndexError:
#     print("X")
# except LookupError:
#     print("Y")
# 5
# def g(n):
#     if n < 0:
#         raise ValueError("negative")
#     return n * 2
# try:
#     print(g(3))
#     print(g(-1))
#     print(g(5))
# except ValueError as e:
#     print(e)
# 6 (run it last - it stops the program!)
# try:
#     print("start")
#     raise SystemExit
# except Exception:
#     print("caught")
# finally:
#     print("finally")


# Extra tasks - sample solutions
# Task 10 - Hero name check
# def ask_name():
#     name = input("Name of your hero: ")
#     if name.strip() == "":
#         raise ValueError("The name cannot be empty!")
#     return name
#
# while True:
#     try:
#         hero_name = ask_name()
#         break
#     except ValueError as error:
#         print(error)
#
# Task 11 - More exceptions in one branch
# def damage_per_round(total_damage, rounds_text):
#     try:
#         return total_damage / int(rounds_text)
#     except (ValueError, ZeroDivisionError):
#         print("Invalid number of rounds:", rounds_text)
#         return 0
#
# Task 12 - Re-raising an exception
# def careful_drink(hero):
#     try:
#         drink_potion(hero)
#     except ValueError:
#         print("Writing it into the battle log...")
#         raise
#
# Task 13 - Fixing the item number 0 bug (in use_item(), inside the try)
#         choice = int(input("Item number: "))
#         if choice < 1:
#             raise IndexError     # handled by the IndexError branch below
#         item = hero["items"].pop(choice - 1)
