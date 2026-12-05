# Python 433 - Lesson 10 - Strings and lists in depth: Secret Agent
# Topics: quotes and escaping, multi-line strings, string operators,
#         slicing with steps, immutability, string methods,
#         aliasing vs copying lists, del, sorted() vs sort(), the matrix trap


# Warm-up - Predict!
code = "AGENT"
print(code[1], code[-1])     # G T
print(code * 2 + "!")        # AGENTAGENT!
print("GEN" in code)         # True


# Step 1 - Writing secret messages (Task 1)
note = 'The agent\'s password is "falcon"'
print(note)
print("Line 1\nLine 2\tafter a tab")
print("A backslash: \\")
orders = """Meet at the bridge.
Bring the map.
Don't be late!"""
print(orders)
print(len("\n"))             # 1 - an escape sequence is ONE character


# Step 2 - The decoder: slicing (Task 2)
secret = "!nwot eht fo tuo og"
print(secret[::-1])          # go out of the town!

hidden = "mXeXeXtX XaXtX X9"
print(hidden[::2])           # meet at 9

word = "DOCUMENT"
print(word[:3], word[-4:], word[2:6])   # DOC MENT CUME
print(word[2:100])           # CUMENT - slicing never raises an error
# print(word[100])           # IndexError - indexing does


# Step 3 - Strings cannot change (Task 3)
codename = "falcon"
# codename[0] = "F"          # TypeError: strings are immutable
codename = "F" + codename[1:]    # we create a NEW string instead
print(codename)              # Falcon
print(codename.upper(), codename.replace("con", "ken"))   # FALCON Falken


# Task 4 - Analyzing an intercepted message
message = "  the red fox meets the old owl at midnight  "
words = message.strip().split()
print(words)
print(" ".join(words).upper())
print(message.count("the"), message.find("fox"))   # 2 10

lengths = {}
for w in words:
    lengths[w] = len(w)
print(lengths)

longest = ""
for w in words:
    if len(w) > len(longest):
        longest = w
print(longest)               # midnight


# Step 4 - Your own cipher (Task 5)
def encode(text):
    return text[::-1].upper().replace(" ", "#")


def decode(text):
    return text.replace("#", " ")[::-1].lower()


while True:
    choice = input("(e)ncode, (d)ecode or (q)uit? ")
    if choice == "q":
        break
    text = input("Message: ")
    if choice == "e":
        print(encode(text))
    elif choice == "d":
        print(decode(text))


# Step 5 - The agent team: aliasing and copying (Task 6)
team = ["Ann", "Ben", "Cleo"]
backup = team                # NOT a copy: both names point to the same list
backup.append("Dan")
print(team)                  # ['Ann', 'Ben', 'Cleo', 'Dan']
print(backup is team)        # True

copy_1 = team[:]             # three ways to make a real copy
copy_2 = list(team)
copy_3 = team.copy()
copy_1.append("Eve")
print(team, copy_1)          # team did not change
print(copy_1 == team, copy_2 is team)   # False False

# Task 7 - del, insert(), index(), sorted() and sort()
del team[0]                  # delete by index
print(team)                  # ['Ben', 'Cleo', 'Dan']
del team[1:]                 # delete a slice
print(team)                  # ['Ben']
team.insert(0, "Fay")        # insert before index 0
print(team)                  # ['Fay', 'Ben']
print(team.index("Ben"))     # 1 - the index of the element
# print(team.index("Zed"))   # ValueError: 'Zed' is not in list
agents = ["Zoe", "Max", "Ivy"]
print(sorted(agents))        # ['Ivy', 'Max', 'Zoe'] - a new list
print(agents)                # the original did not change
print(agents.sort())         # None - sort() changes the list itself
print(agents)                # ['Ivy', 'Max', 'Zoe']


# Step 6 - The city map: the matrix trap (Task 8)
city = [["."] * 3] * 3       # 3 references to the SAME row!
city[0][1] = "A"
print(city)                  # the "A" appears in every row

city = [["."] * 3 for i in range(3)]   # 3 different rows
city[0][1] = "A"
city[2][2] = "A"
for row in city:
    print(" ".join(row))

# Task 9 - Where are our agents?
for r in range(len(city)):
    for c in range(len(city[r])):
        if city[r][c] == "A":
            print("Agent at row", r, "column", c)


# Exam challenge (Task 10) - predict the output before running
# Solutions: 1) nohtyP  2) ['a', 'b', 'c', 'd']  3) 3  4) None [1, 2, 3]  5) [[9], [9]]  6) sy
# 1
# print("Python"[::-1])
# 2
# x = ["a", "b", "c"]
# y = x
# y.append("d")
# print(x)
# 3
# print(len("a\tb"))
# 4
# n = [3, 1, 2]
# print(n.sort(), n)
# 5
# m = [[0]] * 2
# m[0][0] = 9
# print(m)
# 6
# s = "spy"
# print(s[0] + s[2:5])


# Extra tasks - sample solutions
# Task 11 - Palindrome password check
# def is_palindrome(text):
#     text = text.lower().replace(" ", "")
#     return text == text[::-1]
#
# print(is_palindrome("Never odd or even"))   # True
#
# Task 12 - Fill the uneven map with zeros
# grid = [[4, 23, 8], [2], [63, 4, 15, 16], [4, 7]]
# longest = 0
# for row in grid:
#     if len(row) > longest:
#         longest = len(row)
# for row in grid:
#     row.extend([0] * (longest - len(row)))
# print(grid)
