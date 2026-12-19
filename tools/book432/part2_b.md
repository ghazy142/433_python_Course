#S 13 | CSV files and pandas | csv · read_csv · columns · rows
A **CSV** file is a table saved as text: one row per line, values separated by commas. The **pandas** package reads it in one line and lets us ask questions about the data.

@learn
- read a CSV with the csv module
- read a CSV with pandas
- choose columns and rows
- calculate sums, averages, maximums
- filter rows

## A CSV file
```code
Index, Year, Age, Name, Movie
1, 1928, 22, "Janet Gaynor", "Seventh Heaven"
2, 1929, 37, "Mary Pickford", "Coquette"
```

```run wide
with open("oscars.csv", "w") as f:
    f.write("Year,Age,Name,Movie\n1928,22,Janet Gaynor,Seventh Heaven\n1929,37,Mary Pickford,Coquette\n"
            "1981,74,Katharine Hepburn,On Golden Pond\n1997,38,Frances McDormand,Fargo\n2015,25,Jennifer Lawrence,Silver Linings\n")

import csv
with open("oscars.csv", newline="") as f:
    for row in csv.reader(f):
        print(row)
```

## pandas
```run wide
import pandas as pd
data = pd.read_csv("oscars.csv")
print(data.head(3))
print(data["Age"].mean(), data["Age"].max())
```

!tip Install pandas once in PyCharm (*Settings → Python Interpreter → +*), then `import pandas as pd` in every program.

## Choosing columns and rows
```run wide
import pandas as pd
data = pd.read_csv("oscars.csv", usecols=["Age", "Name"])
print(data)
print(data.iloc[2])                    # row number 2
```

## Filtering rows
`data[condition]` keeps only the rows where the condition is True:

```run wide
import pandas as pd
data = pd.read_csv("oscars.csv")
oldest = data[data["Age"] == data["Age"].max()]
print(oldest.iloc[0]["Name"], "was", oldest.iloc[0]["Age"])
fargo = data[data["Movie"] == "Fargo"]
print("Fargo won in", fargo.iloc[0]["Year"])
print(len(data[data["Age"] < 30]), "winners were under 30")
```

## Charts from data
```py
import matplotlib.pyplot as plt
data.plot(x="Year", y="Age", kind="scatter")
plt.title("Year - Age")
plt.show()
```

@tasks
- Count the letters with a frequency of at least 4% in `letter_frequency.csv`, then add up the vowels.
- Secret Santa: shuffle the names with `data.sample(frac=1)` and pair each person with the next one.

```predict
row = "1997,38,Fargo".split(",")
print(int(row[1]) + 2)
```
```predict
ages = [22, 37, 74]
print(sum(ages) / len(ages), max(ages))
```
```predict
import pandas as pd
d = pd.DataFrame({"a": [1, 2, 3]})
print(d["a"].sum(), len(d))
```

#S 14 | Cleaning data with pandas | drop · set_index · loc · rename
Real data is messy: extra columns, strange dates, missing values. Cleaning it is the most important step in data work.

@learn
- drop the columns we don't need
- set a better index
- read rows with loc and iloc
- clean a column with str methods
- fill missing values
- rename columns

## A messy table
```run wide
with open("books.csv", "w") as f:
    f.write("Identifier,Shelfmark,Place of Publication,Date of Publication,Title\n"
            "206,X1,London,1879 [1878],Walter Forbes\n216,X2,London; Virtue & Yorston,1868,All for Greed\n"
            "218,X3,London,1869,Love the Avenger\n472,X4,Oxford [England],1851,Welsh Sketches\n"
            "480,X5,Plymouth,,A Journey\n")
import pandas as pd
books = pd.read_csv("books.csv")
print(books)
```

## Dropping columns and a new index
```run wide
import pandas as pd
books = pd.read_csv("books.csv")
books = books.drop(columns=["Shelfmark"])
print(books["Identifier"].is_unique)
books = books.set_index("Identifier")
print(books.loc[216])              # by the index VALUE
print(books.iloc[0]["Title"])      # by the row NUMBER
```

## Cleaning a column
Keep only the first 4 digits of the date, then fill the empty one with the average:

```run wide
import pandas as pd
books = pd.read_csv("books.csv").set_index("Identifier")
year = books["Date of Publication"].str.extract(r"^(\d{4})", expand=False)
books["Date of Publication"] = pd.to_numeric(year)
avg = round(books["Date of Publication"].mean())
books["Date of Publication"] = books["Date of Publication"].fillna(avg)
print(books["Date of Publication"])
```

## Simplifying places
```run wide
import pandas as pd
import numpy as np
books = pd.read_csv("books.csv").set_index("Identifier")
place = books["Place of Publication"]
books["Place of Publication"] = np.where(place.str.contains("London"), "London",
                                np.where(place.str.contains("Oxford"), "Oxford", place))
print(books["Place of Publication"].tolist())
```

## Renaming columns
```run wide
import pandas as pd
medals = pd.DataFrame({"Unnamed: 0": ["UAE", "Egypt"], "01 !": [1, 7]})
medals = medals.rename(columns={"Unnamed: 0": "Country", "01 !": "Gold"})
print(medals)
```

!warn Most pandas commands give back a **new** table. Write `books = books.drop(...)`, or the change is lost.

@tasks
- Find all the books published in London in 1892.
- Rename all the columns of `olympics.csv` (Summer gold, silver, bronze...).

```predict
import pandas as pd
d = pd.DataFrame({"x": [5, 7]}, index=[10, 20])
print(d.loc[20, "x"], d.iloc[0, 0])
```
```predict
import pandas as pd
s = pd.Series(["1879 [1878]", "1868"])
print(s.str[:4].tolist())
```
```predict
import pandas as pd
s = pd.Series([2, None, 4])
print(s.fillna(s.mean()).tolist())
```

#S 15 | Project: Space fight (part 1) | pygame · window · game loop · movement
The final project: a two-player space battle with **pygame**! Part 1: the window, the ships and moving them.

@learn
- open a pygame window
- write the game loop
- draw a background and images
- move objects with the keyboard

## Setting up
Install `pygame` in PyCharm, and put the pictures and sounds in an `Assets` folder next to your program.

```py
import pygame
import os

WIDTH, HEIGHT = 900, 500
WINDOW = pygame.display.set_mode((WIDTH, HEIGHT))
pygame.display.set_caption("Space fight")

FPS = 60              # frames per second
VEL = 5               # how many pixels a ship moves in one frame
```

## The game loop
A game is one big loop: **check events → update → draw**, 60 times a second.

```py
def main():
    clock = pygame.time.Clock()
    run = True
    while run:
        clock.tick(FPS)                       # never faster than 60 times a second
        for event in pygame.event.get():
            if event.type == pygame.QUIT:     # the X button
                run = False
        draw_window()
    pygame.quit()
```

## Pictures and rectangles
A ship is a picture **and** a `Rect`: the rectangle remembers where the ship is and how big it is.

```py
SHIP_W, SHIP_H = 80, 60
YELLOW_IMG = pygame.image.load(os.path.join("Assets", "spaceship_yellow.png"))
YELLOW_SHIP = pygame.transform.rotate(pygame.transform.scale(YELLOW_IMG, (SHIP_W, SHIP_H)), 90)
SPACE = pygame.transform.scale(pygame.image.load(os.path.join("Assets", "space.png")), (WIDTH, HEIGHT))
BORDER = pygame.Rect(WIDTH // 2 - 5, 0, 10, HEIGHT)

yellow = pygame.Rect(100, 300, SHIP_H, SHIP_W)

def draw_window():
    WINDOW.blit(SPACE, (0, 0))                       # background first
    pygame.draw.rect(WINDOW, (0, 0, 0), BORDER)       # the line in the middle
    WINDOW.blit(YELLOW_SHIP, (yellow.x, yellow.y))    # then the ship
    pygame.display.update()                           # show it all
```

!tip The point (0, 0) is the **top-left** corner. `x` grows to the right, `y` grows **downwards**.

## Moving with the keyboard
Move only if the ship stays inside its half of the screen:

```py
def yellow_control(keys, yellow):
    if keys[pygame.K_a] and yellow.x - VEL > 0:                           # left
        yellow.x -= VEL
    if keys[pygame.K_d] and yellow.x + VEL + yellow.width < BORDER.x:     # right
        yellow.x += VEL
    if keys[pygame.K_w] and yellow.y - VEL > 0:                           # up
        yellow.y -= VEL
    if keys[pygame.K_s] and yellow.y + VEL + yellow.height < HEIGHT:      # down
        yellow.y += VEL

# in the game loop:
keys = pygame.key.get_pressed()
yellow_control(keys, yellow)
```

The same check works without pygame. Try it:

```run
WIDTH, VEL, BORDER_X = 900, 5, 445
x, width = 362, 80
for step in range(3):
    if x + VEL + width < BORDER_X:
        x += VEL
    print("x =", x)
```

@tasks
- Add the red ship on the right side, moved with the arrow keys.
- Draw the screen with `WINDOW.fill()` instead of the picture. What's the difference?

```predict
x, y = 100, 300
y -= 5
x += 5 * 2
print(x, y)
```
```predict
WIDTH = 900
print(WIDTH // 2 - 5)
```
```predict
FPS = 60
print(FPS * 3, "frames in 3 seconds")
```

#S 16 | Project: Space fight (part 2) | bullets · collisions · events · winner
Part 2: shooting, hitting, health points, sounds and a winner. And then: meteors!

@learn
- keep bullets in a list
- move and remove bullets
- detect collisions with colliderect()
- create your own events
- show the winner

## Bullets are a list of rectangles
```py
MAX_BULLETS = 3
BULLET_VEL = 7
yellow_bullets = []

# in the event loop:
if event.type == pygame.KEYDOWN:
    if event.key == pygame.K_LCTRL and len(yellow_bullets) < MAX_BULLETS:
        bullet = pygame.Rect(yellow.x + yellow.width, yellow.y + yellow.height // 2, 10, 5)
        yellow_bullets.append(bullet)
        BULLET_FIRE_SOUND.play()
```

## Moving, hitting, removing
```py
RED_HIT = pygame.USEREVENT + 1           # our own event

def handle_bullets(yellow_bullets, red):
    for bullet in yellow_bullets:
        bullet.x += BULLET_VEL
        if red.colliderect(bullet):                      # the rectangles touch
            pygame.event.post(pygame.event.Event(RED_HIT))
            yellow_bullets.remove(bullet)
        elif bullet.x > WIDTH:                           # left the screen
            yellow_bullets.remove(bullet)
```

The same logic with plain numbers:

```run
WIDTH, BULLET_VEL = 900, 300
red_x = 700
bullets = [100, 450]
for frame in range(3):
    for b in bullets[:]:                 # [:] = loop over a copy while we remove
        bullets.remove(b)
        b += BULLET_VEL
        if red_x <= b <= red_x + 60:
            print("Hit!")
        elif b <= WIDTH:
            bullets.append(b)
    print("frame", frame, bullets)
```

!warn Removing elements from the list you are looping over can skip elements. Loop over a copy (`bullets[:]`) to be safe.

## Health and winner
```py
red_health = 10
# in the event loop:
if event.type == RED_HIT:
    red_health -= 1
    BULLET_HIT_SOUND.play()

if red_health <= 0:
    draw_winner("Yellow Wins!")
    break

def draw_winner(text):
    label = WINNER_FONT.render(text, True, (255, 255, 255))
    WINDOW.blit(label, (WIDTH / 2 - label.get_width() / 2, HEIGHT / 2 - label.get_height() / 2))
    pygame.display.update()
    pygame.time.delay(5000)
```

## Meteors
A meteor moves in a random direction. `cos` and `sin` split the speed into an x and a y part:

```run
import math
angle = math.radians(30)
speed = 2
print(round(math.cos(angle) * speed, 2), round(math.sin(angle) * speed, 2))
```

!tip When a meteor leaves the screen, put it back on the other side (`if meteor.x > WIDTH: meteor.x = 0`), so it keeps flying around.

@tasks
- Finish the game: red bullets, health text in the corners, sounds and the winner.
- Add three meteors that bounce or wrap around and hurt the ship that touches them.
- Your own idea: power-ups, a shield, a faster ship...

```predict
bullets = [1, 2, 3]
if len(bullets) < 3:
    bullets.append(4)
print(bullets)
```
```predict
health = 10
for hit in range(4):
    health -= 1
print("Yellow Wins!" if health <= 0 else health)
```
```predict
a = (0, 0, 60, 80)
b_x = 50
print(a[0] <= b_x <= a[0] + a[2])
```
