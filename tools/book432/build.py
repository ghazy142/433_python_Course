"""Build the two Python 432 course books (Part 1: Sessions 1-8, Part 2: Sessions 9-16).

python3 tools/book432/build.py        (both)   |   python3 tools/book432/build.py 1   (only part 1)
Uses the same builder and design as the 431 book (tools/book431/build.py).
"""
import sys
from pathlib import Path

HERE = Path(__file__).parent
import importlib.util
_spec = importlib.util.spec_from_file_location("book431_build", HERE.parent / "book431" / "build.py")
b431 = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(b431)

ROOT = HERE.parent.parent

CHEAT_1 = """
<section class="cheat" id="cheat"><span class="mk">MARKCHEATX</span>
<div class="shead small"><div><div class="sblock">Sessions 1 – 8 on one page</div><h1>Cheat sheet</h1></div></div>
<div class="cols"><div>
<h3>Functions</h3>
<pre class="plain mini">def area(w, h=1):          # h has a default value
    return w * h           # send the result back, end the function

area(3, 4)                 # positional arguments
area(h=4, w=3)             # keyword arguments: any order</pre>
<table class="tbl compact">
<tr><td>no <code>return</code></td><td>the function gives back <code>None</code></td></tr>
<tr><td>a variable made inside</td><td>is local: it disappears after the call</td></tr>
</table>
<h3>Recursion</h3>
<pre class="plain mini">def fact(n):
    if n == 1:             # base case: stop here
        return 1
    return n * fact(n - 1) # a smaller problem</pre>
<h3>Generators</h3>
<pre class="plain mini">def gen():
    yield 1                # give a value and pause
    yield 2
g = gen(); next(g)  →  1     list(g)  →  [2]</pre>
<h3>Modules</h3>
<table class="tbl compact">
<tr><td><code>import math</code></td><td><code>math.pi</code> <code>math.sqrt(16)</code> <code>math.factorial(5)</code></td></tr>
<tr><td><code>import random</code></td><td><code>randint(1, 6)</code> 1–6 · <code>randrange(0, 10, 2)</code> 0–8 · <code>choice(list)</code></td></tr>
<tr><td><code>from x import y as z</code></td><td>import one thing with a short name</td></tr>
</table>
</div><div>
<h3>Matrices</h3>
<table class="tbl compact">
<tr><td><code>m = [[1, 2], [3, 4]]</code></td><td>2 rows, 2 columns</td></tr>
<tr><td><code>m[1]</code> / <code>m[1][0]</code></td><td>row 1 / row 1, column 0 → 3</td></tr>
<tr><td><code>len(m)</code> / <code>len(m[0])</code></td><td>rows / columns</td></tr>
<tr><td><code>for row in m:</code></td><td>row by row</td></tr>
</table>
<h3>List comprehensions</h3>
<table class="tbl compact">
<tr><td><code>[x * 2 for x in range(4)]</code></td><td>[0, 2, 4, 6]</td></tr>
<tr><td><code>[x for x in range(9) if x % 3 == 0]</code></td><td>[0, 3, 6]</td></tr>
<tr><td><code>[[0 for c in range(3)] for r in range(2)]</code></td><td>a 2 × 3 matrix of zeros</td></tr>
</table>
<h3>Dates</h3>
<table class="tbl compact">
<tr><td><code>datetime.date(2026, 12, 19)</code></td><td>a date</td></tr>
<tr><td><code>date.today()</code></td><td>today</td></tr>
<tr><td><code>d + datetime.timedelta(days=1)</code></td><td>tomorrow</td></tr>
<tr><td><code>(d2 - d1).days</code></td><td>days between</td></tr>
<tr><td><code>d.strftime("%A %d %B")</code></td><td>Saturday 19 December</td></tr>
</table>
<h3>Common errors</h3>
<table class="tbl compact">
<tr><td><code>NameError</code></td><td>forgot to import, or used a local variable outside</td></tr>
<tr><td><code>TypeError</code></td><td>wrong number of arguments</td></tr>
<tr><td><code>RecursionError</code></td><td>no base case</td></tr>
<tr><td><code>StopIteration</code></td><td><code>next()</code> on a finished generator</td></tr>
</table>
</div></div></section>"""

CHEAT_2 = """
<section class="cheat" id="cheat"><span class="mk">MARKCHEATX</span>
<div class="shead small"><div><div class="sblock">Sessions 9 – 16 on one page</div><h1>Cheat sheet</h1></div></div>
<div class="cols"><div>
<h3>Number systems and bits</h3>
<table class="tbl compact">
<tr><td><code>0b1010</code> = 10</td><td><code>0o17</code> = 15</td><td><code>0x1F</code> = 31</td></tr>
<tr><td><code>bin(10)</code> '0b1010'</td><td><code>oct(15)</code> '0o17'</td><td><code>hex(31)</code> '0x1f'</td></tr>
<tr><td><code>12 &amp; 10</code> = 8</td><td><code>12 | 10</code> = 14</td><td><code>12 ^ 10</code> = 6</td></tr>
<tr><td><code>~x</code> = -x - 1</td><td><code>x &lt;&lt; n</code> = x · 2ⁿ</td><td><code>x &gt;&gt; n</code> = x // 2ⁿ</td></tr>
<tr><td><code>-7 // 2</code> = -4</td><td><code>-7 % 2</code> = 1</td><td><code>2**2**3</code> = 256</td></tr>
</table>
<h3>Tuples</h3>
<table class="tbl compact">
<tr><td><code>t = (1, 2, 3)</code> / <code>t = 1, 2, 3</code></td><td>a tuple</td></tr>
<tr><td><code>(5,)</code></td><td>one element: needs the comma</td></tr>
<tr><td><code>t[0]</code> <code>t[1:]</code> <code>len(t)</code> <code>x in t</code></td><td>like lists</td></tr>
<tr><td><code>t.count(x)</code> <code>t.index(x)</code></td><td>the only two methods</td></tr>
<tr><td><code>t[0] = 9</code> / <code>t.append(4)</code></td><td>TypeError / AttributeError</td></tr>
<tr><td><code>a, b = b, a</code></td><td>swap by unpacking</td></tr>
<tr><td><code>tuple(list)</code> / <code>list(tuple)</code></td><td>convert</td></tr>
</table>
<h3>Files</h3>
<pre class="plain mini">with open("f.txt", "w") as f:   # "r" read · "w" new · "a" append
    f.write("line\\n")
with open("f.txt") as f:
    text = f.read()               # or f.readlines() / f.read(5)</pre>
</div><div>
<h3>pandas</h3>
<table class="tbl compact">
<tr><td><code>import pandas as pd</code></td><td></td></tr>
<tr><td><code>d = pd.read_csv("x.csv")</code></td><td>read a table</td></tr>
<tr><td><code>d.head(5)</code></td><td>the first 5 rows</td></tr>
<tr><td><code>d["Age"]</code></td><td>one column</td></tr>
<tr><td><code>d["Age"].mean()</code> <code>.sum()</code> <code>.max()</code></td><td>calculate</td></tr>
<tr><td><code>d[d["Age"] &gt; 30]</code></td><td>only some rows</td></tr>
<tr><td><code>d.iloc[2]</code> / <code>d.loc[206]</code></td><td>row by number / by index</td></tr>
<tr><td><code>d.drop(columns=["X"])</code></td><td>remove a column</td></tr>
<tr><td><code>d.set_index("Id")</code></td><td>a new index</td></tr>
<tr><td><code>d.rename(columns={"a": "b"})</code></td><td>rename</td></tr>
<tr><td><code>d["c"].fillna(0)</code></td><td>fill empty values</td></tr>
</table>
<h3>pygame</h3>
<pre class="plain mini">WINDOW = pygame.display.set_mode((900, 500))
clock = pygame.time.Clock()
while run:
    clock.tick(60)
    for event in pygame.event.get():
        if event.type == pygame.QUIT: run = False
    keys = pygame.key.get_pressed()
    if keys[pygame.K_a]: ship.x -= 5
    WINDOW.blit(SPACE, (0, 0))
    pygame.display.update()</pre>
<p class="tiny"><code>pygame.Rect(x, y, w, h)</code> position + size · <code>a.colliderect(b)</code> do they touch? · (0, 0) is the top-left corner</p>
</div></div></section>"""

PARTS = {
    "1": dict(files=["part1_a.md", "part1_b.md"], cheat=CHEAT_1,
              out=ROOT / "coursebook" / "Python_432_Course_Book_Part_1_Sessions_1-8.pdf",
              book="Python 432 Course Book · Part 1", eyebrow="Part 1 · Sessions 1 – 8",
              cover_title="Python 432<br><span>Part 1</span>",
              cover_lead="Functions, recursion, modules, generators, matrices,<br>list comprehensions, dates and a Sudoku solver.",
              cover_code="def learn(session):\n    if session > 8:\n        return 'Part 2!'\n    return learn(session + 1)\n\nprint(learn(1))",
              intro_eyebrow="Python 432 · Part 1 · Sessions 1 – 8",
              pdf_title="Python 432 Course Book Part 1: Sessions 1-8"),
    "2": dict(files=["part2_a.md", "part2_b.md"], cheat=CHEAT_2,
              out=ROOT / "coursebook" / "Python_432_Course_Book_Part_2_Sessions_9-16.pdf",
              book="Python 432 Course Book · Part 2", eyebrow="Part 2 · Sessions 9 – 16",
              cover_title="Python 432<br><span>Part 2</span>",
              cover_lead="Bits and number systems, tuples, files, CSV and pandas,<br>and the Space fight game with pygame.",
              cover_code='skills = ("bits", "tuples", "files", "pandas")\nfor skill in skills:\n    level_up(skill)\nplay("Space fight")',
              intro_eyebrow="Python 432 · Part 2 · Sessions 9 – 16",
              pdf_title="Python 432 Course Book Part 2: Sessions 9-16"),
}

if __name__ == "__main__":
    for key in (sys.argv[1:] or ["1", "2"]):
        cfg = dict(PARTS[key])
        cheat = cfg.pop("cheat")
        b431.CFG.update(cfg, content_dir=HERE, short="Python 432", subject="Python 432 course book")
        b431.REPORT.clear()
        b431.build(cheat)
        for line in b431.REPORT:
            print(line)
        b431.to_pdf()
        print("written", b431.CFG["out"])
