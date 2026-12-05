// Logiscool Exam (practice version: the same ideas as the end of course exam, with new code and numbers)
// and the Self-Test (another version). Source of LGS_EXAM: tools/practice_exam.py
window.LGS_EXAM = [
 {
  "topic": "basics",
  "type": "single",
  "q": "Which operator checks whether the left value is greater than or equal to the right value?",
  "options": [
   "=>",
   "> =",
   ">=",
   "=<"
  ],
  "answer": 2,
  "explain": "<code>>=</code> means \"greater than or equal to\". The order of the two characters matters: <code>=></code> is a SyntaxError.",
  "id": "E-01",
  "topicName": "Basics & operators"
 },
 {
  "topic": "strings",
  "type": "single",
  "q": "What will be printed?",
  "code": "print(\"Hi\", \"there\", sep=\"--\")",
  "options": [
   "Hi there--",
   "Hi--there",
   "--Hi--there",
   "Hi--there--"
  ],
  "answer": 1,
  "explain": "<code>sep</code> is printed only BETWEEN the values, never before the first or after the last one.",
  "id": "E-02",
  "topicName": "Strings & print"
 },
 {
  "topic": "lists",
  "type": "single",
  "q": "What will be the output of the following snippet?",
  "code": "lst = [x for x in range(5, 5)]\nprint(len(lst))",
  "options": [
   "1",
   "5",
   "0",
   "-1"
  ],
  "answer": 2,
  "explain": "<code>range(5, 5)</code> starts at 5 and must stop BEFORE 5, so it has no numbers at all. The list is empty.",
  "id": "E-03",
  "topicName": "Lists & tuples"
 },
 {
  "topic": "lists",
  "type": "multi",
  "q": "What is true for the variable used in this snippet?",
  "code": "values = [9, 4, 1, 7]\nvalues[0], values[-1] = values[-1], values[0]",
  "options": [
   "values[0] is 7",
   "values becomes a longer list",
   "values[-1] is 9",
   "the elements are in descending order"
  ],
  "answer": [
   0,
   2
  ],
  "explain": "The first and the last elements are swapped: <code>[7, 4, 1, 9]</code>. The length is still 4, and the list is not in order.",
  "id": "E-04",
  "topicName": "Lists & tuples"
 },
 {
  "topic": "lists",
  "type": "single",
  "q": "What happens if we run the following snippet?",
  "code": "my_tuple = (4, 5)\nmy_tuple.append(6)\nprint(my_tuple)",
  "options": [
   "the output will be: (4, 5, 6)",
   "the output will be: (6, 4, 5)",
   "the code is incorrect, we get an error message",
   "the output will be: (4, 5)"
  ],
  "answer": 2,
  "explain": "Tuples are immutable, so they have no <code>append()</code> method: Python raises an AttributeError.",
  "id": "E-05",
  "topicName": "Lists & tuples"
 },
 {
  "topic": "files",
  "type": "multi",
  "q": "Which lines can give a random whole number between 3 and 7 (3 and 7 included)?",
  "options": [
   "random.randint(3, 7)",
   "random.randrange(3, 7)",
   "random.randint(3, 8)",
   "random.randrange(3, 8)"
  ],
  "answer": [
   0,
   3
  ],
  "explain": "<code>randint(a, b)</code> includes BOTH ends. <code>randrange(a, b)</code> works like <code>range</code>: the end is not included, so we need 8 to reach 7.",
  "id": "E-06",
  "topicName": "Files & modules"
 },
 {
  "topic": "files",
  "type": "multi",
  "q": "Which modes let us READ the content of a file?",
  "options": [
   "'r'",
   "'w'",
   "'r+'",
   "'a'"
  ],
  "answer": [
   0,
   2
  ],
  "explain": "<code>\"r\"</code> is for reading and <code>\"r+\"</code> is for reading and writing. <code>\"w\"</code> and <code>\"a\"</code> are for writing only.",
  "id": "E-07",
  "topicName": "Files & modules"
 },
 {
  "topic": "libs",
  "type": "single",
  "q": "How can we get the column (age) from a table (people) using the pandas module?",
  "options": [
   "people.column(age)",
   "people['age']",
   "people(age)",
   "people{'age'}"
  ],
  "answer": 1,
  "explain": "A pandas column is selected with square brackets and the column name as a string.",
  "id": "E-08",
  "topicName": "pygame & pandas"
 },
 {
  "topic": "libs",
  "type": "multi",
  "q": "What is true for the pygame module?",
  "options": [
   "pygame.display.set_caption() sets the title of the game window",
   "pygame makes our game objects fall automatically",
   "pygame.init() should be called before we use the pygame modules",
   "we can only use the pictures that come with pygame"
  ],
  "answer": [
   0,
   2
  ],
  "explain": "pygame has no built-in gravity: we program falling ourselves. We can load our own images with <code>pygame.image.load()</code>.",
  "id": "E-09",
  "topicName": "pygame & pandas"
 },
 {
  "topic": "lists",
  "type": "multi",
  "q": "What is true for the variables used in this snippet?",
  "code": "a = [1, 2, 3]\nb = list(a)\nb.pop()",
  "options": [
   "a and b refer to the same list",
   "a is longer than b",
   "b has 2 elements",
   "a and b have the same length"
  ],
  "answer": [
   1,
   2
  ],
  "explain": "<code>list(a)</code> makes a real COPY, so <code>pop()</code> changes only b. a still has 3 elements, b has 2.",
  "id": "E-10",
  "topicName": "Lists & tuples"
 },
 {
  "topic": "basics",
  "type": "multi",
  "q": "What is true about compilation and interpretation?",
  "options": [
   "A compiled program can run without the compiler",
   "Python code is usually run by an interpreter",
   "An interpreter first creates a separate executable file",
   "Interpreted code always runs faster than compiled code"
  ],
  "answer": [
   0,
   1
  ],
  "explain": "A compiler translates the code into machine code once, so the user only needs the executable. Python is an interpreted language: the interpreter runs the source code, which is usually slower.",
  "id": "E-11",
  "topicName": "Basics & operators"
 },
 {
  "topic": "basics",
  "type": "group",
  "q": "Which can or can not be a variable name?",
  "groups": [
   "Can be a variable name",
   "Can not be a variable name"
  ],
  "items": [
   [
    "Else",
    0
   ],
   [
    "_x2",
    0
   ],
   [
    "camelCase",
    0
   ],
   [
    "print",
    0
   ],
   [
    "else",
    1
   ],
   [
    "3rd",
    1
   ],
   [
    "my name",
    1
   ],
   [
    "x-y",
    1
   ]
  ],
  "explain": "<code>Else</code> is not a keyword (Python is case-sensitive). <code>print</code> is the name of a function, not a keyword, so it CAN be used (but it's a bad idea). A name can't start with a digit and can't contain a space or <code>-</code>.",
  "id": "E-12",
  "topicName": "Basics & operators"
 },
 {
  "topic": "lists",
  "type": "single",
  "q": "What will be the value of the variable?",
  "code": "var1 = [4, 5, 6]\nfor i in range(3):\n    var1.insert(2, i)\ndel var1[0]",
  "options": [
   "[5, 0, 1, 2, 6]",
   "[5, 2, 1, 0, 6]",
   "[4, 2, 1, 0, 6]",
   "[2, 1, 0, 5, 6]"
  ],
  "answer": 1,
  "explain": "Each new number goes to index 2, in front of the previous one: <code>[4, 5, 2, 1, 0, 6]</code>. Then <code>del var1[0]</code> removes the 4.",
  "id": "E-13",
  "topicName": "Lists & tuples"
 },
 {
  "topic": "errors",
  "type": "single",
  "q": "What error will appear if the user enters 5?",
  "code": "val = input(\"Enter a number: \")\nprint(val + 1)",
  "options": [
   "ValueError",
   "TypeError",
   "ZeroDivisionError",
   "NameError"
  ],
  "answer": 1,
  "explain": "<code>input()</code> gives back the STRING \"5\", and a string and a number can't be added with <code>+</code>.",
  "id": "E-14",
  "topicName": "Exceptions & errors"
 },
 {
  "topic": "funcs",
  "type": "multi",
  "q": "Which of the following lines correctly invoke the function defined below?",
  "code": "def func(a, b, c=0, d=1):\n    # Body of the function",
  "options": [
   "func(1, 2)",
   "func(a=1, c=2)",
   "func(1, 2, d=5)",
   "func(b=1, 1)"
  ],
  "answer": [
   0,
   2
  ],
  "explain": "a and b have no default value, so both must always be given. <code>func(a=1, c=2)</code> is missing b, and in <code>func(b=1, 1)</code> a positional argument follows a keyword argument (SyntaxError).",
  "id": "E-15",
  "topicName": "Functions & recursion"
 },
 {
  "topic": "basics",
  "type": "single",
  "q": "What value will be assigned to the 'z' variable?",
  "code": "x = 2\ny = 8\nz = x > y or not y > x and x != y",
  "options": [
   "True",
   "False",
   "2",
   "8"
  ],
  "answer": 1,
  "explain": "Order: comparisons, then <code>not</code>, then <code>and</code>, then <code>or</code>. <code>not True and True</code> is False, and <code>x > y</code> is False, so <code>False or False</code> is False.",
  "id": "E-16",
  "topicName": "Basics & operators"
 },
 {
  "topic": "basics",
  "type": "single",
  "q": "What is the value of the variable?",
  "code": "var1 = (4 + 2.0) ** 2 // 5",
  "options": [
   "7",
   "7.2",
   "7.0",
   "8.0"
  ],
  "answer": 2,
  "explain": "<code>6.0 ** 2 = 36.0</code>, then <code>36.0 // 5 = 7.0</code>. <code>//</code> rounds down, and a float in the calculation makes the result a float.",
  "id": "E-17",
  "topicName": "Basics & operators"
 },
 {
  "topic": "flow",
  "type": "gap",
  "q": "What command should we write if we want to see exactly 1 hash?",
  "code": "i = 0\nwhile i < 5:\n    print(\"#\")\n    if i == 0:\n        [[1]]\n    i += 1",
  "gaps": [
   [
    "break"
   ]
  ],
  "explain": "The first hash is printed, then <code>break</code> stops the loop. (<code>continue</code> would skip <code>i += 1</code> and the loop would never end.)",
  "id": "E-18",
  "topicName": "Conditions & loops"
 },
 {
  "topic": "funcs",
  "type": "single",
  "q": "What will be the output of the following snippet?",
  "code": "def func(x=2, y=6):\n    return (x * y - x) / x\nprint(func(x=4))",
  "options": [
   "5",
   "5.0",
   "2.5",
   "The snippet is erroneous."
  ],
  "answer": 1,
  "explain": "y keeps its default 6, x is 4: <code>(24 - 4) / 4 = 5.0</code>. <code>/</code> always gives a float.",
  "id": "E-19",
  "topicName": "Functions & recursion"
 },
 {
  "topic": "flow",
  "type": "gap",
  "q": "What should we write in the gap if we want to see 10 hashes?",
  "code": "for i in range(10):\n    if (i < 3 [[1]] i >= 3):\n        print(\"#\")",
  "gaps": [
   [
    "or"
   ]
  ],
  "explain": "Every number is either smaller than 3 or at least 3, so with <code>or</code> all 10 numbers pass. With <code>and</code>, no number could pass.",
  "id": "E-20",
  "topicName": "Conditions & loops"
 },
 {
  "topic": "flow",
  "type": "gap",
  "q": "What should we write in the gap if we want to see 4 stars?",
  "code": "for i in range(3, [[1]]):\n    print(\"*\")",
  "gaps": [
   [
    "7"
   ]
  ],
  "explain": "<code>range(3, 7)</code> gives 3, 4, 5, 6: four numbers, because the end is not included.",
  "id": "E-21",
  "topicName": "Conditions & loops"
 },
 {
  "topic": "dicts",
  "type": "single",
  "q": "What will be the output of the following snippet?",
  "code": "dct = {}\ndct[\"x\"] = [3, 4]\ndct[\"y\"] = [5, 6]\nfor k in dct:\n    print(dct[k][-1], end=\"!\")",
  "options": [
   "!4!6",
   "3!5!",
   "4!6!",
   "4!6"
  ],
  "answer": 2,
  "explain": "A loop over a dictionary gives the keys. <code>dct[k][-1]</code> is the last element: 4, then 6. <code>end=\"!\"</code> is printed AFTER every value.",
  "id": "E-22",
  "topicName": "Dictionaries"
 },
 {
  "topic": "errors",
  "type": "single",
  "q": "What will be the output of the following snippet?",
  "code": "try:\n    x = int(\"a\")\nexcept:\n    print(\"A\")\nexcept ValueError:\n    print(\"B\")",
  "options": [
   "A",
   "B",
   "A\nB",
   "It will cause a SyntaxError"
  ],
  "answer": 3,
  "explain": "A bare <code>except:</code> must be the LAST branch. Here it comes first, so Python doesn't run the code at all: <i>SyntaxError: default 'except:' must be last</i>.",
  "id": "E-23",
  "topicName": "Exceptions & errors"
 },
 {
  "topic": "flow",
  "type": "single",
  "q": "How many stars will be printed after we run the following snippet?",
  "code": "i = 10\nwhile i > 1:\n    print(\"*\")\n    i //= 2\nelse:\n    print(\"*\")",
  "options": [
   "3",
   "4",
   "5",
   "2"
  ],
  "answer": 1,
  "explain": "i = 10, 5 and 2 print a star. Then i = 1, the condition is False, the loop ends normally, and <code>else</code> prints one more: 4 stars.",
  "id": "E-24",
  "topicName": "Conditions & loops"
 },
 {
  "topic": "flow",
  "type": "text",
  "q": "What will be the output of the following snippet?",
  "code": "text = \"Dubai Mall\"\nfor letter in text:\n    if letter == \" \":\n        break\n    print(letter, end=\"\")",
  "answer": [
   "Dubai"
  ],
  "explain": "The loop prints D, u, b, a, i. At the space, <code>break</code> stops the loop.",
  "id": "E-25",
  "topicName": "Conditions & loops"
 },
 {
  "topic": "funcs",
  "type": "single",
  "q": "How many times will the function be called if we run this snippet?",
  "code": "def recurs(n):\n    if n % 4 != 0:\n        return recurs(n - 3)\n    else:\n        return n\nprint(recurs(13))",
  "options": [
   "3",
   "4",
   "5",
   "13"
  ],
  "answer": 1,
  "explain": "recurs(13) → recurs(10) → recurs(7) → recurs(4). 4 % 4 is 0, so it stops: 4 calls, counting the first one.",
  "id": "E-26",
  "topicName": "Functions & recursion"
 },
 {
  "topic": "funcs",
  "type": "single",
  "q": "What will be the output of the following snippet?",
  "code": "def func(n):\n    if n > 4:\n        return n - 1\n    else:\n        return n * 2\nprint(func(func(3)))",
  "options": [
   "6",
   "5",
   "4",
   "The snippet is erroneous."
  ],
  "answer": 1,
  "explain": "Start from the inside: <code>func(3)</code> is 6. Then <code>func(6)</code>: 6 > 4, so it returns 5.",
  "id": "E-27",
  "topicName": "Functions & recursion"
 },
 {
  "topic": "files",
  "type": "order",
  "q": "Put the parts in the correct order to import ONE function with a short name:",
  "items": [
   "from",
   "<module name>",
   "import",
   "<function name>",
   "as",
   "<short name>"
  ],
  "explain": "For example: <code>from random import randint as ri</code>. Then we can write <code>ri(1, 6)</code>.",
  "id": "E-28",
  "topicName": "Files & modules"
 },
 {
  "topic": "strings",
  "type": "text",
  "q": "What is the output of the following snippet if the user enters 1 and 2 respectively?",
  "code": "x = input()\ny = input()\ny = y + x\nx = y + y + x\nprint(x)",
  "answer": [
   "21211"
  ],
  "explain": "The inputs are STRINGS: y = \"2\" + \"1\" = \"21\", then x = \"21\" + \"21\" + \"1\" = \"21211\".",
  "id": "E-29",
  "topicName": "Strings & print"
 },
 {
  "topic": "basics",
  "type": "single",
  "q": "What will be the output of the following snippet?",
  "code": "a = 5\nb = 3\na = a ^ b\nb = a & b\nprint(a, b)",
  "options": [
   "2 6",
   "7 1",
   "6 3",
   "6 2"
  ],
  "answer": 3,
  "explain": "5 is 101 and 3 is 011. <code>^</code> keeps the bits that are DIFFERENT: 110 = 6. Then <code>6 & 3</code> = 110 & 011 = 010 = 2.",
  "id": "E-30",
  "topicName": "Basics & operators"
 },
 {
  "topic": "flow",
  "type": "single",
  "q": "What will be the output of the following snippet?",
  "code": "x = 3\ny = 3.0\nz = \"3\"\nif x == z:\n    print(\"one\")\nif y == float(z):\n    print(\"two\")\nelif x == y:\n    print(\"three\")\nelse:\n    print(\"four\")",
  "options": [
   "one\ntwo",
   "two",
   "two\nthree",
   "four"
  ],
  "answer": 1,
  "explain": "A number is never equal to a string, so \"one\" is not printed. The second <code>if</code>: <code>3.0 == 3.0</code> is True: two. The <code>elif</code> and <code>else</code> are skipped.",
  "id": "E-31",
  "topicName": "Conditions & loops"
 },
 {
  "topic": "dicts",
  "type": "single",
  "q": "What will be the output of the following snippet?",
  "code": "dct = {\"red\": \"blue\", \"blue\": \"green\", \"green\": \"red\"}\nv = dct[\"green\"]\nfor i in range(4):\n    v = dct[v]\nprint(v)",
  "options": [
   "red",
   "blue",
   "green",
   "KeyError"
  ],
  "answer": 1,
  "explain": "v starts as \"red\". Four steps: red → blue → green → red → blue.",
  "id": "E-32",
  "topicName": "Dictionaries"
 },
 {
  "topic": "errors",
  "type": "group",
  "q": "Group the snippets based on their error type!",
  "groups": [
   "ValueError",
   "TypeError"
  ],
  "items": [
   [
    "int(\"12a\")",
    0
   ],
   [
    "a, b = [7]",
    0
   ],
   [
    "[3, 4].remove(9)",
    0
   ],
   [
    "import math\nmath.log(-1)",
    0
   ],
   [
    "\"7\" - 2",
    1
   ],
   [
    "x = 5\nx[0]",
    1
   ],
   [
    "len(3.5)",
    1
   ],
   [
    "abs(\"9\")",
    1
   ]
  ],
  "explain": "<b>ValueError</b>: the type is right, but the value is wrong (text that isn't a number, too few values to unpack, an element that isn't in the list, no logarithm of a negative number). <b>TypeError</b>: the type is wrong for that operation.",
  "id": "E-33",
  "topicName": "Exceptions & errors"
 },
 {
  "topic": "errors",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "def f1():\n    pass\ndef f2():\n    return f1() + \"!\"\nprint(f2())",
  "options": [
   "The output will be: None!",
   "The output will be: !",
   "The snippet will cause TypeError.",
   "The snippet will cause SyntaxError."
  ],
  "answer": 2,
  "explain": "<code>f1()</code> has no <code>return</code>, so it gives back None. <code>None + \"!\"</code> is an operation on the wrong type: TypeError.",
  "id": "E-34",
  "topicName": "Exceptions & errors"
 },
 {
  "topic": "lists",
  "type": "single",
  "q": "How many hashes will be on the screen after we run the following snippet?",
  "code": "mat = [[x + y for x in range(3)] for y in range(3)]\nfor row in range(3):\n    for column in range(3):\n        if mat[row][column] > 2:\n            print(\"#\")",
  "options": [
   "4",
   "2",
   "3",
   "5"
  ],
  "answer": 2,
  "explain": "mat is <code>[[0, 1, 2], [1, 2, 3], [2, 3, 4]]</code>. The values greater than 2: 3 in row 1, and 3 and 4 in row 2. Total: 3.",
  "id": "E-35",
  "topicName": "Lists & tuples"
 }
];
window.SELF_TEST = [
 {
  "topic": "basics",
  "type": "single",
  "q": "Which operator checks whether two values are equal?",
  "options": [
   "==",
   "=",
   "===",
   "eq"
  ],
  "answer": 0,
  "explain": "<code>==</code> compares two values. A single <code>=</code> assigns a value to a variable. <code>===</code> exists in JavaScript, not in Python.",
  "id": "S-01",
  "topicName": "Basics & operators"
 },
 {
  "topic": "strings",
  "type": "single",
  "q": "What will be printed?",
  "code": "print(\"a\", \"b\", \"c\", sep=\"-\", end=\"!\")",
  "options": [
   "a-b-c!",
   "a b c!",
   "-a-b-c!",
   "a-b-c-!"
  ],
  "answer": 0,
  "explain": "<code>sep</code> goes only BETWEEN the values, and <code>end</code> is printed once at the very end.",
  "id": "S-02",
  "topicName": "Strings & print"
 },
 {
  "topic": "lists",
  "type": "single",
  "q": "What will be the output of the following snippet?",
  "code": "lst = [x for x in range(10, 4, -2)]\nprint(len(lst))",
  "options": [
   "3",
   "4",
   "2",
   "0"
  ],
  "answer": 0,
  "explain": "<code>range(10, 4, -2)</code> counts down: 10, 8, 6. It stops BEFORE 4, so the list has 3 elements.",
  "id": "S-03",
  "topicName": "Lists & tuples"
 },
 {
  "topic": "lists",
  "type": "multi",
  "q": "What is true for the variable used in this snippet?",
  "code": "values = [5, 6, 7, 8]\nvalues[1], values[3] = values[3], values[1]",
  "options": [
   "values has the same length",
   "values[1] is 8",
   "the elements are in ascending order",
   "values[3] is 8"
  ],
  "answer": [
   0,
   1
  ],
  "explain": "This line swaps two elements, so the list becomes <code>[5, 8, 7, 6]</code>. Nothing is added or removed, so the length stays 4.",
  "id": "S-04",
  "topicName": "Lists & tuples"
 },
 {
  "topic": "strings",
  "type": "single",
  "q": "What happens if we run the following snippet?",
  "code": "my_str = \"cat\"\nmy_str[0] = \"b\"\nprint(my_str)",
  "options": [
   "the output will be: bat",
   "the output will be: cat",
   "we get an error message",
   "the output will be: bcat"
  ],
  "answer": 2,
  "explain": "Strings are <b>immutable</b>: we cannot change one character. Python raises a <code>TypeError</code>. To get \"bat\", create a new string: <code>\"b\" + my_str[1:]</code>.",
  "id": "S-05",
  "topicName": "Strings & print"
 },
 {
  "topic": "files",
  "type": "multi",
  "q": "Which lines create a random whole number between 0 and 10 (0 and 10 included)?",
  "options": [
   "random.randint(0, 10)",
   "random.randrange(0, 11)",
   "random.randint(0, 11)",
   "random.randrange(0, 10)"
  ],
  "answer": [
   0,
   1
  ],
  "explain": "<code>randint(a, b)</code> includes BOTH ends. <code>randrange(a, b)</code> works like <code>range</code>: the end is NOT included, so we need 11 to reach 10.",
  "id": "S-06",
  "topicName": "Files & modules"
 },
 {
  "topic": "files",
  "type": "single",
  "q": "Which mode deletes the old content of the file when it opens it?",
  "options": [
   "'r' - read",
   "'w' - write",
   "'a' - append",
   "'i' - insert"
  ],
  "answer": 1,
  "explain": "<code>\"w\"</code> empties the file (or creates a new one). <code>\"a\"</code> keeps the old content and writes at the end. <code>\"r\"</code> only reads, and <code>\"i\"</code> doesn't exist.",
  "id": "S-07",
  "topicName": "Files & modules"
 },
 {
  "topic": "libs",
  "type": "single",
  "q": "How can we refer to the column (score) in a table (results) using the pandas module?",
  "options": [
   "results('score')",
   "results[[score]]",
   "results['score']",
   "results.get(score)"
  ],
  "answer": 2,
  "explain": "A pandas column is selected with square brackets and the column name as a string: <code>results['score']</code>. Round brackets would call a function.",
  "id": "S-08",
  "topicName": "pygame & pandas"
 },
 {
  "topic": "libs",
  "type": "multi",
  "q": "What is true for the pygame module?",
  "options": [
   "pygame.display.set_mode() creates the game window with the given size",
   "pygame.init() should be called before we use the pygame modules",
   "pygame has a built-in gravity setting that we only have to switch on",
   "we can load our own pictures with pygame.image.load()"
  ],
  "answer": [
   0,
   1,
   3
  ],
  "explain": "pygame has no built-in physics or gravity: if we want gravity, we program it ourselves (e.g. we increase the speed of falling every frame).",
  "id": "S-09",
  "topicName": "pygame & pandas"
 },
 {
  "topic": "lists",
  "type": "multi",
  "q": "What is true for the variables used in this snippet?",
  "code": "a = [1, 2]\nb = a\nb.append(3)",
  "options": [
   "they refer to the same list with different names",
   "a and b have the same length",
   "b is longer than a",
   "they refer to different lists"
  ],
  "answer": [
   0,
   1
  ],
  "explain": "<code>b = a</code> does NOT copy the list, it gives it a second name. So <code>append</code> changes the list that both names point to. To copy: <code>a[:]</code>, <code>list(a)</code> or <code>a.copy()</code>.",
  "id": "S-10",
  "topicName": "Lists & tuples"
 },
 {
  "topic": "basics",
  "type": "multi",
  "q": "What is true about interpretation?",
  "options": [
   "The code is executed line by line by the interpreter",
   "The end user needs the interpreter to run the code",
   "It creates a separate executable file before running",
   "It is faster than running compiled code"
  ],
  "answer": [
   0,
   1
  ],
  "explain": "An interpreter reads and runs the source code directly, so the user needs it too. A compiler translates the whole code into machine code once, which runs faster.",
  "id": "S-11",
  "topicName": "Basics & operators"
 },
 {
  "topic": "basics",
  "type": "group",
  "q": "Which can or can not be a variable name?",
  "groups": [
   "Can be a variable name",
   "Can not be a variable name"
  ],
  "items": [
   [
    "total",
    0
   ],
   [
    "Total2",
    0
   ],
   [
    "_score",
    0
   ],
   [
    "my_var",
    0
   ],
   [
    "2total",
    1
   ],
   [
    "my-var",
    1
   ],
   [
    "while",
    1
   ],
   [
    "True",
    1
   ]
  ],
  "explain": "A name can contain letters, digits and <code>_</code>, but it can't start with a digit. <code>-</code> is not allowed (it means minus). <code>while</code> and <code>True</code> are keywords.",
  "id": "S-12",
  "topicName": "Basics & operators"
 },
 {
  "topic": "lists",
  "type": "single",
  "q": "What will be the value of the variable?",
  "code": "var1 = [5, 6, 7]\nfor i in range(2):\n    var1.insert(0, i)\ndel var1[1]",
  "options": [
   "[1, 5, 6, 7]",
   "[0, 5, 6, 7]",
   "[1, 0, 6, 7]",
   "[1, 0, 5, 6, 7]"
  ],
  "answer": 0,
  "explain": "i = 0: <code>[0, 5, 6, 7]</code>. i = 1: <code>[1, 0, 5, 6, 7]</code>. Then <code>del var1[1]</code> removes the 0: <code>[1, 5, 6, 7]</code>.",
  "id": "S-13",
  "topicName": "Lists & tuples"
 },
 {
  "topic": "strings",
  "type": "single",
  "q": "What will be printed if the user enters 4?",
  "code": "val = input(\"Enter a number: \")\nprint(val * 2)",
  "options": [
   "8",
   "44",
   "TypeError",
   "4 4"
  ],
  "answer": 1,
  "explain": "<code>input()</code> ALWAYS gives back a string. <code>\"4\" * 2</code> repeats the string: <code>\"44\"</code>. To calculate, convert it first: <code>int(val) * 2</code>.",
  "id": "S-14",
  "topicName": "Strings & print"
 },
 {
  "topic": "funcs",
  "type": "multi",
  "q": "Which of the following lines correctly invoke the function defined below?",
  "code": "def func(a, b=1, c=2):\n    # Body of the function",
  "options": [
   "func(5)",
   "func(b=3)",
   "func(1, c=4)",
   "func(c=1, 2)"
  ],
  "answer": [
   0,
   2
  ],
  "explain": "<code>a</code> has no default value, so it must always be given. <code>func(b=3)</code> is missing <code>a</code>, and in <code>func(c=1, 2)</code> a positional argument follows a keyword argument (SyntaxError).",
  "id": "S-15",
  "topicName": "Functions & recursion"
 },
 {
  "topic": "basics",
  "type": "single",
  "q": "What value will be assigned to the 'z' variable?",
  "code": "x = 4\ny = 9\nz = x > y or y > x and not x == 4",
  "options": [
   "False",
   "True",
   "4",
   "9"
  ],
  "answer": 0,
  "explain": "Order: comparisons, then <code>not</code>, then <code>and</code>, then <code>or</code>. <code>y > x and not True</code> is False, and <code>x > y</code> is False too, so <code>False or False</code> is False.",
  "id": "S-16",
  "topicName": "Basics & operators"
 },
 {
  "topic": "basics",
  "type": "single",
  "q": "What is the value of the variable?",
  "code": "var1 = (2 + 1.0) ** 2 // 2",
  "options": [
   "4",
   "4.5",
   "4.0",
   "5.0"
  ],
  "answer": 2,
  "explain": "<code>(3.0) ** 2</code> is <code>9.0</code>, then <code>9.0 // 2</code> is <code>4.0</code>. <code>//</code> rounds down, and because one number is a float, the result is a float.",
  "id": "S-17",
  "topicName": "Basics & operators"
 },
 {
  "topic": "flow",
  "type": "gap",
  "q": "What command should we write if we want to see exactly 2 hashes?",
  "code": "i = 1\nwhile i <= 6:\n    if i % 3 == 0:\n        [[1]]\n    print(\"#\")\n    i += 1",
  "explain": "i = 1 and i = 2 print a hash. At i = 3, <code>break</code> stops the loop. (<code>continue</code> would cause an infinite loop here, because <code>i += 1</code> would be skipped.)",
  "id": "S-18",
  "topicName": "Conditions & loops",
  "gaps": [
   [
    "break"
   ]
  ]
 },
 {
  "topic": "funcs",
  "type": "single",
  "q": "What will be the output of the following snippet?",
  "code": "def func(a=2, b=5):\n    return (a * b + a) / b\nprint(func(b=2))",
  "options": [
   "3.0",
   "3",
   "2.4",
   "The snippet is erroneous."
  ],
  "answer": 0,
  "explain": "<code>a</code> keeps its default 2, <code>b</code> is 2. <code>(2 * 2 + 2) / 2 = 6 / 2 = 3.0</code>. The <code>/</code> operator always gives a float.",
  "id": "S-19",
  "topicName": "Functions & recursion"
 },
 {
  "topic": "flow",
  "type": "gap",
  "q": "What should we write in the gap if we want to see 2 hashes?",
  "code": "for i in range(8):\n    if (i > 2 [[1]] i < 5):\n        print(\"#\")",
  "explain": "With <code>and</code>, both conditions must be true: only i = 3 and i = 4. With <code>or</code>, every number would pass (8 hashes).",
  "id": "S-20",
  "topicName": "Conditions & loops",
  "gaps": [
   [
    "and"
   ]
  ]
 },
 {
  "topic": "flow",
  "type": "gap",
  "q": "What should we write in the gap if we want to see 4 stars?",
  "code": "for i in range(1, [[1]]):\n    print(\"*\")",
  "explain": "<code>range(1, 5)</code> gives 1, 2, 3, 4: four numbers, because the end is not included.",
  "id": "S-21",
  "topicName": "Conditions & loops",
  "gaps": [
   [
    "5"
   ]
  ]
 },
 {
  "topic": "dicts",
  "type": "single",
  "q": "What will be the output of the following snippet?",
  "code": "d = {'a': (5, 6), 'b': (7, 8)}\nfor k in d.keys():\n    print(d[k][1], end=\"-\")",
  "options": [
   "6-8-",
   "-6-8",
   "5-7-",
   "6-8"
  ],
  "answer": 0,
  "explain": "<code>d[k][1]</code> is the second element of each tuple: 6 and 8. <code>end=\"-\"</code> is printed AFTER every value, also after the last one.",
  "id": "S-22",
  "topicName": "Dictionaries"
 },
 {
  "topic": "errors",
  "type": "single",
  "q": "What will be the output of the following snippet?",
  "code": "try:\n    print(int(\"7\") / 0)\nexcept ValueError:\n    print(\"A\")\nexcept ZeroDivisionError:\n    print(\"B\")\nexcept:\n    print(\"C\")",
  "options": [
   "A",
   "B",
   "C",
   "It will cause a SyntaxError"
  ],
  "answer": 1,
  "explain": "<code>int(\"7\")</code> works fine, so there's no ValueError. Dividing by 0 raises ZeroDivisionError, and the first matching branch prints B. The bare <code>except:</code> is last, so there's no SyntaxError.",
  "id": "S-23",
  "topicName": "Exceptions & errors"
 },
 {
  "topic": "flow",
  "type": "single",
  "q": "How many stars will be printed after we run the following snippet?",
  "code": "i = 6\nwhile i > 0:\n    print(\"*\")\n    i -= 3\nelse:\n    print(\"*\")",
  "options": [
   "2",
   "3",
   "4",
   "1"
  ],
  "answer": 1,
  "explain": "i = 6 and i = 3 print a star (2 stars). Then i = 0, the condition is False and the loop ends normally, so the <code>else</code> branch prints one more: 3 stars.",
  "id": "S-24",
  "topicName": "Conditions & loops"
 },
 {
  "topic": "flow",
  "type": "text",
  "q": "What will be the output of the following snippet?",
  "code": "text = \"Python\"\nfor letter in text:\n    if letter == \"h\":\n        continue\n    print(letter, end=\"\")",
  "answer": [
   "Pyton"
  ],
  "explain": "<code>continue</code> only skips the current letter (h), then the loop goes on. With <code>break</code>, the output would be \"Pyt\".",
  "id": "S-25",
  "topicName": "Conditions & loops"
 },
 {
  "topic": "funcs",
  "type": "single",
  "q": "How many times will the function be called if we run this snippet?",
  "code": "def recurs(n):\n    if n % 4 != 0:\n        return recurs(n + 1)\n    else:\n        return n\nprint(recurs(5))",
  "options": [
   "1",
   "3",
   "4",
   "5"
  ],
  "answer": 2,
  "explain": "recurs(5) → recurs(6) → recurs(7) → recurs(8). 8 % 4 is 0, so it stops there. That's 4 calls, counting the first one.",
  "id": "S-26",
  "topicName": "Functions & recursion"
 },
 {
  "topic": "funcs",
  "type": "single",
  "q": "What will be the output of the following snippet?",
  "code": "def func(n):\n    if n < 10:\n        return n * 2\n    else:\n        return n\nprint(func(func(3)))",
  "options": [
   "6",
   "12",
   "24",
   "The snippet is erroneous."
  ],
  "answer": 1,
  "explain": "Start from the inside: <code>func(3)</code> is 6. Then <code>func(6)</code> is 12.",
  "id": "S-27",
  "topicName": "Functions & recursion"
 },
 {
  "topic": "files",
  "type": "order",
  "q": "Put the parts in the correct order to import a whole module with a short name:",
  "items": [
   "import",
   "<module name>",
   "as",
   "<short name>"
  ],
  "explain": "For example: <code>import random as rnd</code>. Then we can write <code>rnd.randint(1, 6)</code>.",
  "id": "S-28",
  "topicName": "Files & modules"
 },
 {
  "topic": "strings",
  "type": "text",
  "q": "What is the output of the following snippet if the user enters 2 and 5 respectively?",
  "code": "x = input()\ny = input()\ny = x + y\nx = y * 2\nprint(x)",
  "answer": [
   "2525"
  ],
  "explain": "Both inputs are strings. <code>\"2\" + \"5\"</code> is <code>\"25\"</code>, and <code>\"25\" * 2</code> is <code>\"2525\"</code>.",
  "id": "S-29",
  "topicName": "Strings & print"
 },
 {
  "topic": "basics",
  "type": "single",
  "q": "What will be the output of the following snippet?",
  "code": "a = 6\nb = 3\nprint(a & b, a | b)",
  "options": [
   "2 7",
   "7 2",
   "5 7",
   "2 5"
  ],
  "answer": 0,
  "explain": "6 is 110 and 3 is 011 in binary. <code>&</code> keeps the bits that are 1 in BOTH: 010 = 2. <code>|</code> keeps the bits that are 1 in EITHER: 111 = 7.",
  "id": "S-30",
  "topicName": "Basics & operators"
 },
 {
  "topic": "flow",
  "type": "single",
  "q": "What will be the output of the following snippet?",
  "code": "x = 5\ny = 5.0\nz = \"5\"\nif x == y:\n    print(\"A\")\nif y == z:\n    print(\"B\")\nelif x == int(z):\n    print(\"C\")\nelse:\n    print(\"D\")",
  "options": [
   "A\nC",
   "A\nB",
   "A",
   "A\nD"
  ],
  "answer": 0,
  "explain": "<code>5 == 5.0</code> is True: A. The second <code>if</code> is a NEW, separate check: a float is never equal to a string, so it's False, then <code>5 == int(\"5\")</code> is True: C.",
  "id": "S-31",
  "topicName": "Conditions & loops"
 },
 {
  "topic": "dicts",
  "type": "single",
  "q": "What will be the output of the following snippet?",
  "code": "d = {\"a\": \"c\", \"b\": \"a\", \"c\": \"b\"}\nv = \"a\"\nfor i in range(2):\n    v = d[v]\nprint(v)",
  "options": [
   "a",
   "b",
   "c",
   "KeyError"
  ],
  "answer": 1,
  "explain": "Follow the chain: v = d[\"a\"] = \"c\", then v = d[\"c\"] = \"b\".",
  "id": "S-32",
  "topicName": "Dictionaries"
 },
 {
  "topic": "errors",
  "type": "group",
  "q": "Group the snippets based on their error type!",
  "groups": [
   "ValueError",
   "TypeError"
  ],
  "items": [
   [
    "int(\"3.5\")",
    0
   ],
   [
    "float(\"abc\")",
    0
   ],
   [
    "[1, 2].index(5)",
    0
   ],
   [
    "a, b = [1, 2, 3]",
    0
   ],
   [
    "len(10)",
    1
   ],
   [
    "\"5\" * \"2\"",
    1
   ],
   [
    "[1, 2][\"0\"]",
    1
   ],
   [
    "None + 1",
    1
   ]
  ],
  "explain": "<b>ValueError</b>: the type is right, but the value is wrong (a string that isn't a number, an element that isn't in the list, the wrong number of values to unpack). <b>TypeError</b>: the type itself is wrong for that operation.",
  "id": "S-33",
  "topicName": "Exceptions & errors"
 },
 {
  "topic": "errors",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "def f():\n    print(\"hi\")\nx = f() + 1",
  "options": [
   "The output will be: hi, then the snippet causes a TypeError",
   "The output will be: 1",
   "The output will be: hi 1",
   "The snippet will cause ValueError."
  ],
  "answer": 0,
  "explain": "<code>f()</code> prints hi, but it has no <code>return</code>, so it gives back <code>None</code>. <code>None + 1</code> is a TypeError.",
  "id": "S-34",
  "topicName": "Exceptions & errors"
 },
 {
  "topic": "lists",
  "type": "single",
  "q": "How many hashes will be on the screen after we run the following snippet?",
  "code": "mat = [[x * y for x in range(3)] for y in range(3)]\nfor row in range(3):\n    for column in range(3):\n        if mat[row][column] >= row:\n            print(\"#\")",
  "options": [
   "7",
   "6",
   "5",
   "9"
  ],
  "answer": 0,
  "explain": "mat is <code>[[0, 0, 0], [0, 1, 2], [0, 2, 4]]</code>. Row 0: 3 values ≥ 0. Row 1: 1 and 2 are ≥ 1. Row 2: 2 and 4 are ≥ 2. Total: 3 + 2 + 2 = 7.",
  "id": "S-35",
  "topicName": "Lists & tuples"
 }
];
