"""Logiscool Exam practice version: the same ideas as the end of course exam,
with new code, new numbers and new answers (ids E-01 ... E-35).

python3 tools/practice_exam.py   -> checks every question, then rewrites data/logiscool.js
(LGS_EXAM is replaced, SELF_TEST is kept as it is).
"""
import contextlib, io, json, keyword, random, re, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TOPICS = {"basics": "Basics & operators", "strings": "Strings & print", "lists": "Lists & tuples",
          "files": "Files & modules", "libs": "pygame & pandas", "errors": "Exceptions & errors",
          "funcs": "Functions & recursion", "flow": "Conditions & loops", "dicts": "Dictionaries"}

Q = []


def add(**q):
    Q.append(q)


# ---------------------------------------------------------------- the questions
add(topic="basics", type="single", q="Which operator checks whether the left value is greater than or equal to the right value?",
    options=["=>", "> =", ">=", "=<"], answer=2,
    explain="<code>>=</code> means \"greater than or equal to\". The order of the two characters matters: <code>=></code> is a SyntaxError.")

add(topic="strings", type="single", q="What will be printed?", code='print("Hi", "there", sep="--")',
    options=["Hi there--", "Hi--there", "--Hi--there", "Hi--there--"], answer=1,
    explain="<code>sep</code> is printed only BETWEEN the values, never before the first or after the last one.")

add(topic="lists", type="single", q="What will be the output of the following snippet?",
    code="lst = [x for x in range(5, 5)]\nprint(len(lst))",
    options=["1", "5", "0", "-1"], answer=2,
    explain="<code>range(5, 5)</code> starts at 5 and must stop BEFORE 5, so it has no numbers at all. The list is empty.")

add(topic="lists", type="multi", q="What is true for the variable used in this snippet?",
    code="values = [9, 4, 1, 7]\nvalues[0], values[-1] = values[-1], values[0]",
    options=["values[0] is 7", "values becomes a longer list", "values[-1] is 9", "the elements are in descending order"], answer=[0, 2],
    check="values == [7, 4, 1, 9]",
    explain="The first and the last elements are swapped: <code>[7, 4, 1, 9]</code>. The length is still 4, and the list is not in order.")

add(topic="lists", type="single", q="What happens if we run the following snippet?",
    code="my_tuple = (4, 5)\nmy_tuple.append(6)\nprint(my_tuple)",
    options=["the output will be: (4, 5, 6)", "the output will be: (6, 4, 5)", "the code is incorrect, we get an error message", "the output will be: (4, 5)"], answer=2,
    expect_error="AttributeError",
    explain="Tuples are immutable, so they have no <code>append()</code> method: Python raises an AttributeError.")

add(topic="files", type="multi", q="Which lines can give a random whole number between 3 and 7 (3 and 7 included)?",
    options=["random.randint(3, 7)", "random.randrange(3, 7)", "random.randint(3, 8)", "random.randrange(3, 8)"], answer=[0, 3],
    explain="<code>randint(a, b)</code> includes BOTH ends. <code>randrange(a, b)</code> works like <code>range</code>: the end is not included, so we need 8 to reach 7.")

add(topic="files", type="multi", q="Which modes let us READ the content of a file?",
    options=["'r'", "'w'", "'r+'", "'a'"], answer=[0, 2],
    explain="<code>\"r\"</code> is for reading and <code>\"r+\"</code> is for reading and writing. <code>\"w\"</code> and <code>\"a\"</code> are for writing only.")

add(topic="libs", type="single", q="How can we get the column (age) from a table (people) using the pandas module?",
    options=["people.column(age)", "people['age']", "people(age)", "people{'age'}"], answer=1,
    explain="A pandas column is selected with square brackets and the column name as a string.")

add(topic="libs", type="multi", q="What is true for the pygame module?",
    options=["pygame.display.set_caption() sets the title of the game window", "pygame makes our game objects fall automatically",
             "pygame.init() should be called before we use the pygame modules", "we can only use the pictures that come with pygame"], answer=[0, 2],
    explain="pygame has no built-in gravity: we program falling ourselves. We can load our own images with <code>pygame.image.load()</code>.")

add(topic="lists", type="multi", q="What is true for the variables used in this snippet?",
    code="a = [1, 2, 3]\nb = list(a)\nb.pop()",
    options=["a and b refer to the same list", "a is longer than b", "b has 2 elements", "a and b have the same length"], answer=[1, 2],
    check="a == [1, 2, 3] and b == [1, 2]",
    explain="<code>list(a)</code> makes a real COPY, so <code>pop()</code> changes only b. a still has 3 elements, b has 2.")

add(topic="basics", type="multi", q="What is true about compilation and interpretation?",
    options=["A compiled program can run without the compiler", "Python code is usually run by an interpreter",
             "An interpreter first creates a separate executable file", "Interpreted code always runs faster than compiled code"], answer=[0, 1],
    explain="A compiler translates the code into machine code once, so the user only needs the executable. Python is an interpreted language: the interpreter runs the source code, which is usually slower.")

add(topic="basics", type="group", q="Which can or can not be a variable name?",
    groups=["Can be a variable name", "Can not be a variable name"],
    items=[["Else", 0], ["_x2", 0], ["camelCase", 0], ["print", 0], ["else", 1], ["3rd", 1], ["my name", 1], ["x-y", 1]],
    explain="<code>Else</code> is not a keyword (Python is case-sensitive). <code>print</code> is the name of a function, not a keyword, so it CAN be used (but it's a bad idea). A name can't start with a digit and can't contain a space or <code>-</code>.")

add(topic="lists", type="single", q="What will be the value of the variable?",
    code="var1 = [4, 5, 6]\nfor i in range(3):\n    var1.insert(2, i)\ndel var1[0]",
    options=["[5, 0, 1, 2, 6]", "[5, 2, 1, 0, 6]", "[4, 2, 1, 0, 6]", "[2, 1, 0, 5, 6]"], answer=1,
    check="var1 == [5, 2, 1, 0, 6]",
    explain="Each new number goes to index 2, in front of the previous one: <code>[4, 5, 2, 1, 0, 6]</code>. Then <code>del var1[0]</code> removes the 4.")

add(topic="errors", type="single", q="What error will appear if the user enters 5?",
    code='val = input("Enter a number: ")\nprint(val + 1)', inputs=["5"],
    options=["ValueError", "TypeError", "ZeroDivisionError", "NameError"], answer=1, expect_error="TypeError",
    explain="<code>input()</code> gives back the STRING \"5\", and a string and a number can't be added with <code>+</code>.")

add(topic="funcs", type="multi", q="Which of the following lines correctly invoke the function defined below?",
    code="def func(a, b, c=0, d=1):\n    # Body of the function",
    options=["func(1, 2)", "func(a=1, c=2)", "func(1, 2, d=5)", "func(b=1, 1)"], answer=[0, 2],
    explain="a and b have no default value, so both must always be given. <code>func(a=1, c=2)</code> is missing b, and in <code>func(b=1, 1)</code> a positional argument follows a keyword argument (SyntaxError).")

add(topic="basics", type="single", q="What value will be assigned to the 'z' variable?",
    code="x = 2\ny = 8\nz = x > y or not y > x and x != y",
    options=["True", "False", "2", "8"], answer=1, check="z is False",
    explain="Order: comparisons, then <code>not</code>, then <code>and</code>, then <code>or</code>. <code>not True and True</code> is False, and <code>x > y</code> is False, so <code>False or False</code> is False.")

add(topic="basics", type="single", q="What is the value of the variable?", code="var1 = (4 + 2.0) ** 2 // 5",
    options=["7", "7.2", "7.0", "8.0"], answer=2, check="var1 == 7.0 and type(var1) is float",
    explain="<code>6.0 ** 2 = 36.0</code>, then <code>36.0 // 5 = 7.0</code>. <code>//</code> rounds down, and a float in the calculation makes the result a float.")

add(topic="flow", type="gap", q="What command should we write if we want to see exactly 1 hash?",
    code='i = 0\nwhile i < 5:\n    print("#")\n    if i == 0:\n        [[1]]\n    i += 1', gaps=[["break"]],
    explain="The first hash is printed, then <code>break</code> stops the loop. (<code>continue</code> would skip <code>i += 1</code> and the loop would never end.)")

add(topic="funcs", type="single", q="What will be the output of the following snippet?",
    code="def func(x=2, y=6):\n    return (x * y - x) / x\nprint(func(x=4))",
    options=["5", "5.0", "2.5", "The snippet is erroneous."], answer=1,
    explain="y keeps its default 6, x is 4: <code>(24 - 4) / 4 = 5.0</code>. <code>/</code> always gives a float.")

add(topic="flow", type="gap", q="What should we write in the gap if we want to see 10 hashes?",
    code='for i in range(10):\n    if (i < 3 [[1]] i >= 3):\n        print("#")', gaps=[["or"]],
    explain="Every number is either smaller than 3 or at least 3, so with <code>or</code> all 10 numbers pass. With <code>and</code>, no number could pass.")

add(topic="flow", type="gap", q="What should we write in the gap if we want to see 4 stars?",
    code='for i in range(3, [[1]]):\n    print("*")', gaps=[["7"]],
    explain="<code>range(3, 7)</code> gives 3, 4, 5, 6: four numbers, because the end is not included.")

add(topic="dicts", type="single", q="What will be the output of the following snippet?",
    code='dct = {}\ndct["x"] = [3, 4]\ndct["y"] = [5, 6]\nfor k in dct:\n    print(dct[k][-1], end="!")',
    options=["!4!6", "3!5!", "4!6!", "4!6"], answer=2,
    explain="A loop over a dictionary gives the keys. <code>dct[k][-1]</code> is the last element: 4, then 6. <code>end=\"!\"</code> is printed AFTER every value.")

add(topic="errors", type="single", q="What will be the output of the following snippet?",
    code='try:\n    x = int("a")\nexcept:\n    print("A")\nexcept ValueError:\n    print("B")',
    options=["A", "B", "A\nB", "It will cause a SyntaxError"], answer=3, expect_error="SyntaxError",
    explain="A bare <code>except:</code> must be the LAST branch. Here it comes first, so Python doesn't run the code at all: <i>SyntaxError: default 'except:' must be last</i>.")

add(topic="flow", type="single", q="How many stars will be printed after we run the following snippet?",
    code='i = 10\nwhile i > 1:\n    print("*")\n    i //= 2\nelse:\n    print("*")',
    options=["3", "4", "5", "2"], answer=1,
    explain="i = 10, 5 and 2 print a star. Then i = 1, the condition is False, the loop ends normally, and <code>else</code> prints one more: 4 stars.")

add(topic="flow", type="text", q="What will be the output of the following snippet?",
    code='text = "Dubai Mall"\nfor letter in text:\n    if letter == " ":\n        break\n    print(letter, end="")', answer=["Dubai"],
    explain="The loop prints D, u, b, a, i. At the space, <code>break</code> stops the loop.")

add(topic="funcs", type="single", q="How many times will the function be called if we run this snippet?",
    code="def recurs(n):\n    if n % 4 != 0:\n        return recurs(n - 3)\n    else:\n        return n\nprint(recurs(13))",
    options=["3", "4", "5", "13"], answer=1, calls=("recurs", 4),
    explain="recurs(13) → recurs(10) → recurs(7) → recurs(4). 4 % 4 is 0, so it stops: 4 calls, counting the first one.")

add(topic="funcs", type="single", q="What will be the output of the following snippet?",
    code="def func(n):\n    if n > 4:\n        return n - 1\n    else:\n        return n * 2\nprint(func(func(3)))",
    options=["6", "5", "4", "The snippet is erroneous."], answer=1,
    explain="Start from the inside: <code>func(3)</code> is 6. Then <code>func(6)</code>: 6 > 4, so it returns 5.")

add(topic="files", type="order", q="Put the parts in the correct order to import ONE function with a short name:",
    items=["from", "<module name>", "import", "<function name>", "as", "<short name>"],
    explain="For example: <code>from random import randint as ri</code>. Then we can write <code>ri(1, 6)</code>.")

add(topic="strings", type="text", q="What is the output of the following snippet if the user enters 1 and 2 respectively?",
    code="x = input()\ny = input()\ny = y + x\nx = y + y + x\nprint(x)", inputs=["1", "2"], answer=["21211"],
    explain="The inputs are STRINGS: y = \"2\" + \"1\" = \"21\", then x = \"21\" + \"21\" + \"1\" = \"21211\".")

add(topic="basics", type="single", q="What will be the output of the following snippet?",
    code="a = 5\nb = 3\na = a ^ b\nb = a & b\nprint(a, b)",
    options=["2 6", "7 1", "6 3", "6 2"], answer=3,
    explain="5 is 101 and 3 is 011. <code>^</code> keeps the bits that are DIFFERENT: 110 = 6. Then <code>6 & 3</code> = 110 & 011 = 010 = 2.")

add(topic="flow", type="single", q="What will be the output of the following snippet?",
    code='x = 3\ny = 3.0\nz = "3"\nif x == z:\n    print("one")\nif y == float(z):\n    print("two")\nelif x == y:\n    print("three")\nelse:\n    print("four")',
    options=["one\ntwo", "two", "two\nthree", "four"], answer=1,
    explain="A number is never equal to a string, so \"one\" is not printed. The second <code>if</code>: <code>3.0 == 3.0</code> is True: two. The <code>elif</code> and <code>else</code> are skipped.")

add(topic="dicts", type="single", q="What will be the output of the following snippet?",
    code='dct = {"red": "blue", "blue": "green", "green": "red"}\nv = dct["green"]\nfor i in range(4):\n    v = dct[v]\nprint(v)',
    options=["red", "blue", "green", "KeyError"], answer=1,
    explain="v starts as \"red\". Four steps: red → blue → green → red → blue.")

add(topic="errors", type="group", q="Group the snippets based on their error type!", groups=["ValueError", "TypeError"],
    items=[['int("12a")', 0], ["a, b = [7]", 0], ["[3, 4].remove(9)", 0], ["import math\nmath.log(-1)", 0],
           ['"7" - 2', 1], ["x = 5\nx[0]", 1], ["len(3.5)", 1], ['abs("9")', 1]],
    explain="<b>ValueError</b>: the type is right, but the value is wrong (text that isn't a number, too few values to unpack, an element that isn't in the list, no logarithm of a negative number). <b>TypeError</b>: the type is wrong for that operation.")

add(topic="errors", type="single", q="What is the output of the following snippet?",
    code='def f1():\n    pass\ndef f2():\n    return f1() + "!"\nprint(f2())',
    options=["The output will be: None!", "The output will be: !", "The snippet will cause TypeError.", "The snippet will cause SyntaxError."], answer=2,
    expect_error="TypeError",
    explain="<code>f1()</code> has no <code>return</code>, so it gives back None. <code>None + \"!\"</code> is an operation on the wrong type: TypeError.")

add(topic="lists", type="single", q="How many hashes will be on the screen after we run the following snippet?",
    code='mat = [[x + y for x in range(3)] for y in range(3)]\nfor row in range(3):\n    for column in range(3):\n        if mat[row][column] > 2:\n            print("#")',
    options=["4", "2", "3", "5"], answer=2,
    explain="mat is <code>[[0, 1, 2], [1, 2, 3], [2, 3, 4]]</code>. The values greater than 2: 3 in row 1, and 3 and 4 in row 2. Total: 3.")


# ---------------------------------------------------------------- checking
def run(code, inputs=None):
    inputs = list(inputs or [])
    buf = io.StringIO()
    ns = {"input": lambda p="": inputs.pop(0)}
    try:
        compiled = compile(code, "<q>", "exec")
    except SyntaxError:
        return "", "SyntaxError", ns
    try:
        with contextlib.redirect_stdout(buf):
            exec(compiled, ns)
    except Exception as e:
        return buf.getvalue(), type(e).__name__, ns
    return buf.getvalue(), None, ns


def strip_opt(o):
    return re.sub(r"^the output will be: ", "", o, flags=re.I)


def verify():
    problems = []
    for k, q in enumerate(Q, 1):
        tag = f"E-{k:02d}"
        code = q.get("code", "")
        if q["type"] == "single" and code and "Body of the function" not in code:
            out, err, ns = run(code, q.get("inputs"))
            right = q["options"][q["answer"]]
            if "check" in q:
                if not eval(q["check"], ns):
                    problems.append(f"{tag}: check failed")
            elif "calls" in q:
                name, n = q["calls"]
                cnt = {"n": 0}
                src = code.replace(f"def {name}(n):", f"def {name}(n):\n    _c['n'] += 1")
                out2, err2, _ = run("_c = {'n': 0}\n" + src + "\nprint('CALLS', _c['n'])")
                if f"CALLS {n}" not in out2:
                    problems.append(f"{tag}: calls {out2!r}")
            elif "expect_error" in q:
                if err != q["expect_error"]:
                    problems.append(f"{tag}: expected {q['expect_error']}, got {err}")
                if q["expect_error"] not in right and "error" not in right.lower() and "TypeError" not in right:
                    problems.append(f"{tag}: answer text doesn't mention the error: {right}")
            elif q["q"].startswith("How many") and ("stars" in q["q"] or "hashes" in q["q"]):
                if err or out.count("*") + out.count("#") != int(right):
                    problems.append(f"{tag}: count {out.count('*') + out.count('#')} answer {right}")
            else:
                if err or out.rstrip("\n") != strip_opt(right).rstrip("."):
                    problems.append(f"{tag}: printed {out!r} err={err}, answer {right!r}")
            # no other option may also be right
            if not err and "check" not in q and "calls" not in q and not q["q"].startswith("How many"):
                for i, o in enumerate(q["options"]):
                    if i != q["answer"] and strip_opt(o) == out.rstrip("\n"):
                        problems.append(f"{tag}: option {i} also matches")
        elif q["type"] == "multi" and code and "check" in q:
            out, err, ns = run(code)
            if err or not eval(q["check"], ns):
                problems.append(f"{tag}: multi check failed")
        elif q["type"] == "text":
            out, err, _ = run(code, q.get("inputs"))
            if out.rstrip("\n") != q["answer"][0]:
                problems.append(f"{tag}: text printed {out!r}")
        elif q["type"] == "gap":
            filled = code.replace("[[1]]", q["gaps"][0][0])
            if "while" in code:
                filled = "_n = 0\n" + filled.replace("print(", "_n += 1; print(")
            out, err, _ = run(filled)
            want = int(re.search(r"(\d+) (hash|star)", q["q"]).group(1)) if re.search(r"(\d+) (hash|star)", q["q"]) else None
            if want is None:
                want = 1 if "exactly 1" in q["q"] else None
            if err or out.count("#") + out.count("*") != want:
                problems.append(f"{tag}: gap gives {out.count('#') + out.count('*')} want {want}")
    # extra checks that need custom code
    q = Q[5]   # randint/randrange
    samples = {o: set(eval(o, {"random": random}) for _ in range(3000)) for o in q["options"]}
    for i, o in enumerate(q["options"]):
        ok = samples[o] == {3, 4, 5, 6, 7}
        if ok != (i in q["answer"]):
            problems.append(f"E-06: option {o} -> {sorted(samples[o])}")
    q = Q[11]  # variable names
    for name, g in q["items"]:
        valid = name.isidentifier() and not keyword.iskeyword(name)
        if valid != (g == 0):
            problems.append(f"E-12: {name}")
    q = Q[14]  # function calls
    base = "def func(a, b, c=0, d=1):\n    pass\n"
    for i, o in enumerate(q["options"]):
        _, err, _ = run(base + o)
        if (err is None) != (i in q["answer"]):
            problems.append(f"E-15: {o} err={err}")
    q = Q[32]  # error groups
    for snippet, g in q["items"]:
        _, err, _ = run(snippet)
        if err != q["groups"][g]:
            problems.append(f"E-33: {snippet!r} gives {err}")
    return problems


def export():
    out = []
    for k, q in enumerate(Q, 1):
        d = {key: v for key, v in q.items() if key not in ("check", "expect_error", "calls", "inputs")}
        d["id"] = f"E-{k:02d}"
        d["topicName"] = TOPICS[q["topic"]]
        out.append(d)
    path = ROOT / "data" / "logiscool.js"
    src = path.read_text(encoding="utf-8")
    start = src.index("window.SELF_TEST")
    header = ("// Logiscool Exam (practice version: the same ideas as the end of course exam, with new code and numbers)\n"
              "// and the Self-Test (another version). Source of LGS_EXAM: tools/practice_exam.py\n")
    path.write_text(header + "window.LGS_EXAM = " + json.dumps(out, indent=1, ensure_ascii=False) + ";\n" + src[start:], encoding="utf-8")
    print("written", path, len(out), "questions")


if __name__ == "__main__":
    assert len(Q) == 35, len(Q)
    probs = verify()
    for p in probs:
        print("PROBLEM", p)
    if probs:
        sys.exit(1)
    print("all 35 questions verified")
    export()
