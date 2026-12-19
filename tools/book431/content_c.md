#S 12 | More list practice | not in · extend() · sorting
More tricks with lists: remove duplicates, filter, find the biggest and sort.

@learn
- count different kinds of numbers
- remove duplicates
- extend() vs append()
- keep only some types
- sort a list yourself

## Removing duplicates
```run
nums = [1, 2, 3, 2, 5, 1, 3, 0]
new_nums = []
for n in nums:
    if n not in new_nums:
        new_nums.append(n)
print(new_nums)
```

## extend() or append()?
```run
a = [1, 2]
a.extend([3, 4])     # adds each element
print(a)
a.append([5, 6])     # adds the whole list as ONE element
print(a)
a.extend("Hi")       # a string is a list of letters
print(a)
```

!warn `a.extend(5)` gives a `TypeError`: `extend()` needs something it can loop over, like a list or a string.

## Keeping only the whole numbers
```run
things = [2, 3.14, "Bob", -2, 42, True, "null", 0]
whole = []
for t in things:
    if type(t) == int:
        whole.append(t)
print(whole)
```

## Biggest, smallest, and where
```run
numbers = [12, 33, 39, 83, 75, 28, 99, 52]
print(min(numbers), max(numbers))
print(numbers.index(max(numbers)))
print("The gap is", max(numbers) - min(numbers))
```

## Bubble sort
Compare neighbours and swap them if they are in the wrong order. Repeat until no swap is needed.

```run
nums = [41, 4, 13, 43, 30, 22]
done = False
while not done:
    done = True
    for i in range(len(nums) - 1):
        if nums[i] > nums[i + 1]:
            nums[i], nums[i + 1] = nums[i + 1], nums[i]
            done = False
print(nums)
```

!tip Python can also do it in one step: `nums.sort()`. But now you know what happens inside!

@tasks
- Ask for 10 numbers and count the evens, odds, positives, negatives and zeros.
- Find the largest and the second largest number of a list.

```predict
a = [3, 3, 1, 3, 1]
b = []
for x in a:
    if x not in b:
        b.append(x)
print(b)
```
```predict
a = [1]
a.extend("ok")
print(a, len(a))
```
```predict
a = [5, 9, 2]
print(a.index(max(a)))
```

#S 13 | List challenges | two lists · sorted? · Fibonacci
Harder list puzzles. Many of them work with **two lists that belong together**.

@learn
- find common values
- check if a list is sorted
- work with two lists together
- find the 100th Fibonacci number

## Common values
```run
list_1 = [61, 5, 6, 28, 87, 52]
list_2 = [5, 9, 62, 28, 52, 70]
common = []
for x in list_1:
    if x in list_2:
        common.append(x)
print(common)
```

## Numbers into one number
```run
numbers = [12, 54, 812]
text = ""
for n in numbers:
    text += str(n)
print(int(text) + 1)
```

## Is the list sorted?
```run
nums = [3, 8, 15, 12, 20]
is_sorted = True
for i in range(len(nums) - 1):
    if nums[i] > nums[i + 1]:
        is_sorted = False
print("Sorted?", is_sorted)
```

## Two lists that belong together
`items[i]` and `prices[i]` describe the same product. Use the **same index** for both:

```run
items = ["apple", "book", "bread", "socks"]
prices = [1500, 1000, 700, 500]
cheap = []
for i in range(len(prices)):
    if prices[i] < 1000:
        cheap.append(items[i])
print(cheap)
```

!warn When you sort one list, swap the elements of the other list in the same way, or they won't belong together any more.

## The 100th Fibonacci number
```run
series = [0, 1]
for i in range(98):
    series.append(series[-2] + series[-1])
print(len(series), series[-1])
```

@tasks
- Make two lists contain the same numbers, then sort both.
- 400m race: sort the runners by their times, and keep the names with the times.
- Price of a translation: 2 per character or 12 per word. Which is cheaper?

```predict
a = [1, 2, 3]
b = [2, 3, 4]
c = []
for x in a:
    if x in b:
        c.append(x)
print(c)
```
```predict
s = [0, 1]
for i in range(4):
    s.append(s[-2] + s[-1])
print(s)
```
```predict
names = ["Ann", "Bob"]
ages = [12, 9]
print(names[ages.index(min(ages))])
```

#S 14 | Text and list tasks | sorted() · f-strings
Real-life problems with text and lists: anagrams, traffic and voting.

@learn
- check if two words are anagrams
- format text with f-strings
- find a winner and a total

## Anagrams
Two words are anagrams if they use the same letters: "Amy" and "May". Sort the letters and compare:

```run
word_1 = "Listen"
word_2 = "Silent"
print(sorted(word_1.lower()))
if sorted(word_1.lower()) == sorted(word_2.lower()):
    print("These are anagrams.")
else:
    print("These are not anagrams.")
```

## Voting for the new burger
```run
burgers = ["Spicy Pinata", "Cheesy Dream", "Vegan Fluffy", "Tortuga"]
votes = [95061, 93439, 98563, 90915]
for i in range(len(burgers)):
    print(f"{burgers[i]}: {votes[i]} votes")
best = 0
for i in range(len(votes)):
    if votes[i] > votes[best]:
        best = i
print("The winner is", burgers[best])
print(sum(votes), "people voted.")
```

!tip In an f-string, everything inside `{ }` is calculated and put into the text: `f"{2 + 3} apples"` is `"5 apples"`.

## Slow down!
A car must slow down if a car **somewhere in front of it** is slower:

```run
speed = [96, 98, 72, 64, 93, 61]
slows = 0
for i in range(len(speed) - 1):
    if speed[i] > min(speed[i + 1:]):
        slows += 1
print(slows, "cars need to slow down.")
```

@tasks
- How many days old are you? Count the days from your birth date to today.
- Check your own anagrams: "Dormitory" and "Dirty room" (hint: remove the spaces with `replace()`).

```predict
print(sorted("cab"))
```
```predict
x = 4
print(f"{x} * 2 = {x * 2}")
```
```predict
v = [3, 9, 4]
print(min(v[1:]))
```

#S 15 | Revision tasks | everything together
Last practice before the final project: short tasks that use everything we've learnt.

@learn
- calculate with input values
- swap two variables
- turn a text into a list of numbers
- count vowels
- play Cows and Bulls

## The volume of a cone
```run in=3|10
radius = int(input("Radius: "))
height = int(input("Height: "))
volume = radius ** 2 * 3.14 * height / 3
print("The volume is", volume)
```

## Swapping two variables
```run
a = 10
b = 20
a, b = b, a          # Python's way
print(a, b)
temp = a             # the classic way, with a helper variable
a = b
b = temp
print(a, b)
```

## Text into numbers
```run in=4,8,15,16
text = input("Numbers with commas: ")
numbers = text.split(",")
for i in range(len(numbers)):
    numbers[i] = int(numbers[i])
print(numbers, sum(numbers))
```

## Counting vowels
```run
text = "The way to get started is to quit talking and begin doing."
count = 0
for letter in text:
    if letter in "aeiou":
        count += 1
print(count, "vowels")
```

## Cows and Bulls
Guess the 4-digit secret. A **cow** is a right digit in the right place, a **bull** is a right digit in the wrong place:

```run in=1234|3681|3618
puzzle = "3618"
tries = 0
while True:
    tip = input("Your guess: ")
    tries += 1
    cows = 0
    bulls = 0
    for i in range(4):
        if tip[i] == puzzle[i]:
            cows += 1
        elif tip[i] in puzzle:
            bulls += 1
    if cows == 4:
        break
    print("cows:", cows, "bulls:", bulls)
print("Well done! You needed", tries, "guesses.")
```

@tasks
- Find the most popular fruit from two lists (fruits and votes).
- Add up the first n whole numbers.
- Add 1 to every number of a list until all of them divide by 7.

```predict
a, b = 1, 2
a, b = b, a
print(a, b)
```
```predict
c = 0
for ch in "banana":
    if ch in "aeiou":
        c += 1
print(c)
```
```predict
print("1,2,3".split(","))
```

#S 16 | Project: Escape room | game loop · lists · flags
The final project: a text adventure! The player opens doors, collects items and tries to escape.

@learn
- keep a game running with a loop
- remember things in lists
- use True/False flags
- end the game with a win or a loss

## The plan
```table
Part | How we build it
The game keeps going | `while in_game:`
Which door? | `door = input(...)` and `if door == "1":`
What do we have? | a list: `items.append("key")`
Win or lose? | flags: `win = True`, `in_game = False`
```

## A mini escape room
Three doors, one key, one code. The program below is played with the answers 2, 1, 3, 4686:

```run in=2|1|3|4686
items = []
in_game = True
win = False
while in_game:
    door = input("Which door (1-3)? ")
    if door == "1":
        if "key" not in items:
            print("You find a key under the carpet!")
            items.append("key")
        else:
            print("The room is empty.")
    elif door == "2":
        print("A note on the wall: the code is 4686.")
    elif door == "3":
        if "key" in items:
            code = input("The exit is locked. Code? ")
            if code == "4686":
                win = True
            in_game = False
        else:
            print("The door is locked. You need a key.")
if win:
    print("Congratulations, you are free!")
else:
    print("GAME OVER")
```

!tip Write the story on paper first: which rooms, what's inside them, and what the player needs to escape. Then code one room at a time and test it.

## Ideas for your game
- A lion that eats you, unless you have raw meat for it.
- A code written in binary: the player must convert it.
- Only 3 tries for the final code.
- Typing `-1` prints everything the player has found so far.

@tasks
- Build your own escape room with at least 6 rooms.
- Give it to a friend and see if they can escape!

```predict
items = ["key"]
print("key" in items, "map" in items)
```
```predict
in_game = True
n = 0
while in_game:
    n += 1
    if n == 3:
        in_game = False
print(n)
```
```predict
items = []
items.append("key")
items.append("meat")
print(len(items), items[-1])
```
