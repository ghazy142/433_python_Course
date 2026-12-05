// PCEP-30-02 practice bank - original questions, answers verified by running the code
window.PCEP_BANK = [
 {
  "sec": 1,
  "topic": "Operators",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "print(2 ** 3 ** 2)",
  "options": [
   "64",
   "512",
   "36",
   "SyntaxError"
  ],
  "answer": 1,
  "explain": "<code>**</code> is right-associative: it is calculated from right to left. <code>3 ** 2 = 9</code>, then <code>2 ** 9 = 512</code>.",
  "id": "P1-01",
  "diff": 2
 },
 {
  "sec": 1,
  "topic": "Operators",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "print(-7 // 2)",
  "options": [
   "-3",
   "-4",
   "-3.5",
   "3"
  ],
  "answer": 1,
  "explain": "<code>//</code> always rounds DOWN, towards minus infinity: -3.5 becomes -4, not -3.",
  "id": "P1-02",
  "diff": 2
 },
 {
  "sec": 1,
  "topic": "Operators",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "print(7 % -3)",
  "options": [
   "1",
   "-1",
   "2",
   "-2"
  ],
  "answer": 3,
  "explain": "The result of <code>%</code> has the sign of the divisor (-3). <code>7 // -3 = -3</code>, and <code>7 - (-3 * -3) = 7 - 9 = -2</code>.",
  "id": "P1-03",
  "diff": 2
 },
 {
  "sec": 1,
  "topic": "Literals",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "print(0o17 + 0x1)",
  "options": [
   "18",
   "16",
   "171",
   "The code raises an error"
  ],
  "answer": 1,
  "explain": "<code>0o17</code> is octal: 1*8 + 7 = 15. <code>0x1</code> is hexadecimal 1. 15 + 1 = 16.",
  "id": "P1-04",
  "diff": 2
 },
 {
  "sec": 1,
  "topic": "Literals",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "print(0b101 + 1)",
  "options": [
   "102",
   "6",
   "0b110",
   "5"
  ],
  "answer": 1,
  "explain": "<code>0b101</code> is a binary literal: 4 + 0 + 1 = 5. Then 5 + 1 = 6. print() shows numbers in decimal.",
  "id": "P1-05",
  "diff": 2
 },
 {
  "sec": 1,
  "topic": "Literals",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "print(1e2)",
  "options": [
   "100",
   "100.0",
   "1e2",
   "10.0"
  ],
  "answer": 1,
  "explain": "Scientific notation always creates a float: <code>1e2</code> = 1 × 10² = 100.0.",
  "id": "P1-06",
  "diff": 2
 },
 {
  "sec": 1,
  "topic": "Literals",
  "type": "multi",
  "pick": 2,
  "q": "Which of the following literals represent the integer 10?",
  "options": [
   "0b1010",
   "0xA",
   "\"10\"",
   "1e1"
  ],
  "answer": [
   0,
   1
  ],
  "explain": "<code>0b1010</code> (binary) and <code>0xA</code> (hexadecimal) are both the int 10. <code>\"10\"</code> is a string, and <code>1e1</code> is the float 10.0.",
  "id": "P1-07",
  "diff": 3
 },
 {
  "sec": 1,
  "topic": "Data types",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "print(type(6 / 3))",
  "options": [
   "<class 'int'>",
   "<class 'float'>",
   "<class 'str'>",
   "2"
  ],
  "answer": 1,
  "explain": "The <code>/</code> operator ALWAYS gives a float, even if the result is a whole number (2.0).",
  "id": "P1-08",
  "diff": 2
 },
 {
  "sec": 1,
  "topic": "Type casting",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "x = int(\"12\") + int(3.9)\nprint(x)",
  "options": [
   "15",
   "16",
   "15.9",
   "ValueError"
  ],
  "answer": 0,
  "explain": "<code>int(\"12\")</code> is 12. <code>int(3.9)</code> cuts off the decimal part (it does not round): 3. 12 + 3 = 15.",
  "id": "P1-09",
  "diff": 2
 },
 {
  "sec": 1,
  "topic": "Type casting",
  "type": "single",
  "q": "What happens when we run the following snippet?",
  "code": "print(int(\"3.5\"))",
  "options": [
   "It prints 3",
   "It prints 4",
   "It prints 3.5",
   "It raises a ValueError"
  ],
  "answer": 3,
  "explain": "<code>int()</code> can convert the string \"3\", but not \"3.5\": the type is right, but the value is wrong, so it's a ValueError. <code>int(float(\"3.5\"))</code> would work.",
  "id": "P1-10",
  "diff": 2
 },
 {
  "sec": 1,
  "topic": "Strings",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "print(\"ab\" * 3)",
  "options": [
   "ab3",
   "ababab",
   "ab ab ab",
   "TypeError"
  ],
  "answer": 1,
  "explain": "Multiplying a string by an int repeats it.",
  "id": "P1-11",
  "diff": 2
 },
 {
  "sec": 1,
  "topic": "Strings",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "print(\"5\" + \"5\")",
  "options": [
   "10",
   "55",
   "5 5",
   "TypeError"
  ],
  "answer": 1,
  "explain": "<code>+</code> joins (concatenates) two strings, it doesn't add numbers.",
  "id": "P1-12",
  "diff": 2
 },
 {
  "sec": 1,
  "topic": "Operators",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "print(10 / 4, 10 // 4)",
  "options": [
   "2.5 2",
   "2 2",
   "2.5 2.5",
   "2.5 3"
  ],
  "answer": 0,
  "explain": "<code>/</code> is true division (2.5). <code>//</code> is integer division, rounded down (2).",
  "id": "P1-13",
  "diff": 2
 },
 {
  "sec": 1,
  "topic": "Logic",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "print(not 0)",
  "options": [
   "0",
   "1",
   "True",
   "False"
  ],
  "answer": 2,
  "explain": "0 counts as False, so <code>not 0</code> is True.",
  "id": "P1-14",
  "diff": 2
 },
 {
  "sec": 1,
  "topic": "Operators",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "x = 5\nx += 3\nx *= 2\nprint(x)",
  "options": [
   "11",
   "13",
   "16",
   "10"
  ],
  "answer": 2,
  "explain": "<code>x += 3</code> makes x 8, then <code>x *= 2</code> makes it 16.",
  "id": "P1-15",
  "diff": 2
 },
 {
  "sec": 1,
  "topic": "Logic",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "print(3 > 2 > 1)",
  "options": [
   "True",
   "False",
   "TypeError",
   "1"
  ],
  "answer": 0,
  "explain": "Comparisons can be chained: <code>3 > 2 > 1</code> means <code>3 > 2 and 2 > 1</code>, which is True.",
  "id": "P1-16",
  "diff": 2
 },
 {
  "sec": 1,
  "topic": "Logic",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "print(1 == 1.0, \"1\" == 1)",
  "options": [
   "True True",
   "True False",
   "False False",
   "False True"
  ],
  "answer": 1,
  "explain": "An int and a float with the same value are equal. A string is never equal to a number, even if it looks the same.",
  "id": "P1-17",
  "diff": 2
 },
 {
  "sec": 1,
  "topic": "Bitwise",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "print(12 & 10, 12 | 10)",
  "options": [
   "8 14",
   "14 8",
   "22 2",
   "1 1"
  ],
  "answer": 0,
  "explain": "12 = 1100, 10 = 1010. <code>&</code> keeps bits that are 1 in BOTH: 1000 = 8. <code>|</code> keeps bits that are 1 in EITHER: 1110 = 14.",
  "id": "P1-18",
  "diff": 2
 },
 {
  "sec": 1,
  "topic": "Bitwise",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "print(5 ^ 3)",
  "options": [
   "125",
   "6",
   "2",
   "8"
  ],
  "answer": 1,
  "explain": "<code>^</code> is bitwise XOR, not a power! 101 ^ 011 = 110 = 6 (1 where the bits are DIFFERENT).",
  "id": "P1-19",
  "diff": 2
 },
 {
  "sec": 1,
  "topic": "Bitwise",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "print(~5)",
  "options": [
   "-5",
   "-6",
   "4",
   "5"
  ],
  "answer": 1,
  "explain": "<code>~x</code> is always <code>-x - 1</code>. So <code>~5</code> is -6.",
  "id": "P1-20",
  "diff": 2
 },
 {
  "sec": 1,
  "topic": "Bitwise",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "print(1 << 3, 20 >> 2)",
  "options": [
   "8 5",
   "3 10",
   "4 40",
   "8 80"
  ],
  "answer": 0,
  "explain": "<code>&lt;&lt; n</code> multiplies by 2ⁿ: 1 × 8 = 8. <code>&gt;&gt; n</code> divides by 2ⁿ (integer division): 20 // 4 = 5.",
  "id": "P1-21",
  "diff": 2
 },
 {
  "sec": 1,
  "topic": "Operator precedence",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "print(2 + 3 * 4 ** 2 // 8)",
  "options": [
   "8",
   "12",
   "5",
   "7.0"
  ],
  "answer": 0,
  "explain": "First <code>**</code>: 4 ** 2 = 16. Then from left to right: 3 * 16 = 48, 48 // 8 = 6. Last the addition: 2 + 6 = 8.",
  "id": "P1-22",
  "diff": 2
 },
 {
  "sec": 1,
  "topic": "Operator precedence",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "print(-3 ** 2)",
  "options": [
   "9",
   "-9",
   "6",
   "-6"
  ],
  "answer": 1,
  "explain": "<code>**</code> is stronger than the minus sign in front of the number: <code>-(3 ** 2) = -9</code>. <code>(-3) ** 2</code> would be 9.",
  "id": "P1-23",
  "diff": 2
 },
 {
  "sec": 1,
  "topic": "Operator precedence",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "print(17 // 5 * 5 + 17 % 5)",
  "options": [
   "17",
   "15",
   "2",
   "3"
  ],
  "answer": 0,
  "explain": "17 // 5 = 3, 3 * 5 = 15, 17 % 5 = 2, and 15 + 2 = 17. This is always true: <code>(a // b) * b + a % b == a</code>.",
  "id": "P1-24",
  "diff": 2
 },
 {
  "sec": 1,
  "topic": "Interpreter & compiler",
  "type": "multi",
  "pick": 2,
  "q": "Which of the following statements are true?",
  "options": [
   "An interpreter executes the source code instruction by instruction",
   "The end user needs the interpreter to run interpreted code",
   "A compiled program needs the compiler every time it runs",
   "Interpreted code usually runs faster than compiled code"
  ],
  "answer": [
   0,
   1
  ],
  "explain": "An interpreter reads and runs the source code directly, so it's needed every time. A compiler translates the code ONCE into machine code, which then runs on its own, and usually faster.",
  "id": "P1-25",
  "diff": 3
 },
 {
  "sec": 1,
  "topic": "Keywords",
  "type": "group",
  "q": "Drag each word into the correct group.",
  "groups": [
   "Python keyword",
   "Not a keyword"
  ],
  "items": [
   [
    "if",
    0
   ],
   [
    "None",
    0
   ],
   [
    "pass",
    0
   ],
   [
    "True",
    0
   ],
   [
    "print",
    1
   ],
   [
    "Print",
    1
   ],
   [
    "input",
    1
   ],
   [
    "list",
    1
   ]
  ],
  "explain": "<code>print</code>, <code>input</code> and <code>list</code> are built-in functions, not keywords (we could even use them as names, but we shouldn't). Python is case-sensitive, so <code>Print</code> isn't a keyword either.",
  "id": "P1-26",
  "diff": 3
 },
 {
  "sec": 1,
  "topic": "Names",
  "type": "group",
  "q": "Drag each name into the correct group.",
  "groups": [
   "Valid variable name",
   "Invalid variable name"
  ],
  "items": [
   [
    "_total",
    0
   ],
   [
    "Total",
    0
   ],
   [
    "total_2",
    0
   ],
   [
    "__x",
    0
   ],
   [
    "2total",
    1
   ],
   [
    "total-2",
    1
   ],
   [
    "global",
    1
   ],
   [
    "my var",
    1
   ]
  ],
  "explain": "A name can contain letters, digits and _, but it cannot start with a digit, it cannot contain - or spaces, and it cannot be a keyword (<code>global</code>).",
  "id": "P1-27",
  "diff": 3
 },
 {
  "sec": 1,
  "topic": "Variables",
  "type": "order",
  "q": "Arrange the lines so that the program prints 12.",
  "items": [
   "x = 2",
   "x = x + 4",
   "x = x * 2",
   "print(x)"
  ],
  "explain": "2 + 4 = 6, then 6 * 2 = 12. If we multiplied first, we would get 2 * 2 + 4 = 8.",
  "id": "P1-28",
  "diff": 3
 },
 {
  "sec": 1,
  "topic": "print()",
  "type": "gap",
  "q": "Drag the correct keyword into the gap so that the program prints <code>A-B</code>.",
  "code": "print(\"A\", \"B\", [[1]]=\"-\")",
  "gaps": [
   [
    "sep"
   ]
  ],
  "bank": [
   "sep",
   "end",
   "split",
   "join"
  ],
  "explain": "<code>sep</code> is printed BETWEEN the values. <code>end=\"-\"</code> would print <code>A B-</code>.",
  "id": "P1-29",
  "diff": 3
 },
 {
  "sec": 1,
  "topic": "print()",
  "type": "gap",
  "q": "Drag the correct keyword into the gap so that the program prints <code>Hi!there</code> in one line.",
  "code": "print(\"Hi\", [[1]]=\"!\")\nprint(\"there\")",
  "gaps": [
   [
    "end"
   ]
  ],
  "bank": [
   "sep",
   "end",
   "split",
   "join"
  ],
  "explain": "<code>end</code> replaces the newline at the end of the print, so the next print continues in the same line.",
  "id": "P1-30",
  "diff": 3
 },
 {
  "sec": 1,
  "topic": "input()",
  "type": "text",
  "q": "What is the output if the user enters 3?",
  "code": "x = input()\nprint(x * 2)",
  "answer": [
   "33"
  ],
  "explain": "<code>input()</code> ALWAYS returns a string. <code>\"3\" * 2</code> repeats the string: 33. To calculate, convert first: <code>int(x) * 2</code>.",
  "id": "P1-31",
  "diff": 2
 },
 {
  "sec": 1,
  "topic": "Lexis, syntax, semantics",
  "type": "single",
  "q": "A program runs without any error message, but it gives a wrong result. What kind of error is this?",
  "options": [
   "A lexical error",
   "A syntax error",
   "A semantic (logical) error",
   "An IndentationError"
  ],
  "answer": 2,
  "explain": "Syntax errors stop the program before it runs. If the program runs but does the wrong thing, the error is in the meaning (semantics), and Python can't find it for us.",
  "id": "P1-32",
  "diff": 1
 },
 {
  "sec": 1,
  "topic": "Comments",
  "type": "single",
  "q": "Which line is a correct one-line comment in Python?",
  "options": [
   "// This is a comment",
   "# This is a comment",
   "/* This is a comment */",
   "<!-- This is a comment -->"
  ],
  "answer": 1,
  "explain": "In Python a comment starts with <code>#</code> and lasts until the end of the line.",
  "id": "P1-33",
  "diff": 1
 },
 {
  "sec": 1,
  "topic": "Type casting",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "print(int(True) + float(\"2\"))",
  "options": [
   "3",
   "3.0",
   "True2",
   "TypeError"
  ],
  "answer": 1,
  "explain": "<code>int(True)</code> is 1, <code>float(\"2\")</code> is 2.0, and int + float gives a float: 3.0.",
  "id": "P1-34",
  "diff": 2
 },
 {
  "sec": 1,
  "topic": "Data types",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "print(bool(\"\"), bool(\" \"), bool(0.0))",
  "options": [
   "False True False",
   "False False False",
   "True True False",
   "False True True"
  ],
  "answer": 0,
  "explain": "An empty string and zero are False. A string with a space is NOT empty, so it's True.",
  "id": "P1-35",
  "diff": 2
 },
 {
  "sec": 1,
  "topic": "Strings",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "print(len(\"a\\tb\\\\\"))",
  "options": [
   "4",
   "5",
   "6",
   "3"
  ],
  "answer": 0,
  "explain": "<code>\\t</code> is one character (tab) and <code>\\\\</code> is one character (a backslash). a + tab + b + backslash = 4 characters.",
  "id": "P1-36",
  "diff": 2
 },
 {
  "sec": 2,
  "topic": "range()",
  "type": "single",
  "q": "How many stars will the following snippet print?",
  "code": "for i in range(1, 10, 3):\n    print(\"*\")",
  "options": [
   "2",
   "3",
   "4",
   "9"
  ],
  "answer": 1,
  "explain": "<code>range(1, 10, 3)</code> gives 1, 4, 7. The next one would be 10, but the end is not included.",
  "id": "P2-01",
  "diff": 2
 },
 {
  "sec": 2,
  "topic": "range()",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "for i in range(5, 0, -2):\n    print(i, end=\" \")",
  "options": [
   "5 3 1",
   "5 3",
   "4 2 0",
   "5 4 3 2 1"
  ],
  "answer": 0,
  "explain": "It counts down by 2 from 5: 5, 3, 1. The end (0) is not included.",
  "id": "P2-02",
  "diff": 2
 },
 {
  "sec": 2,
  "topic": "Loop else",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "for i in range(3, 3):\n    print(i)\nelse:\n    print(\"done\")",
  "options": [
   "3",
   "done",
   "3\ndone",
   "Nothing is printed"
  ],
  "answer": 1,
  "explain": "<code>range(3, 3)</code> is empty, so the loop body never runs. The loop still ends normally (no break), so the <code>else</code> branch runs.",
  "id": "P2-03",
  "diff": 2
 },
 {
  "sec": 2,
  "topic": "while",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "i = 0\nwhile i < 5:\n    i += 2\nprint(i)",
  "options": [
   "4",
   "5",
   "6",
   "8"
  ],
  "answer": 2,
  "explain": "i becomes 2, 4, 6. When i is 6, the condition <code>6 &lt; 5</code> is False, so the loop stops.",
  "id": "P2-04",
  "diff": 2
 },
 {
  "sec": 2,
  "topic": "break",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "for i in range(4):\n    if i == 2:\n        break\nelse:\n    print(\"else\")\nprint(i)",
  "options": [
   "2",
   "3",
   "else\n3",
   "else\n2"
  ],
  "answer": 0,
  "explain": "<code>break</code> stops the loop when i is 2. Because of the break, the <code>else</code> branch does NOT run.",
  "id": "P2-05",
  "diff": 2
 },
 {
  "sec": 2,
  "topic": "continue",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "for i in range(5):\n    if i % 2:\n        continue\n    print(i, end=\"\")",
  "options": [
   "024",
   "13",
   "01234",
   "0"
  ],
  "answer": 0,
  "explain": "For odd numbers <code>i % 2</code> is 1 (True), so <code>continue</code> skips the print. Only 0, 2 and 4 are printed.",
  "id": "P2-06",
  "diff": 2
 },
 {
  "sec": 2,
  "topic": "Nested loops",
  "type": "single",
  "q": "How many hashes will the following snippet print?",
  "code": "for i in range(3):\n    for j in range(i):\n        print(\"#\")",
  "options": [
   "9",
   "6",
   "3",
   "0"
  ],
  "answer": 2,
  "explain": "The inner loop runs 0 times (i = 0), 1 time (i = 1), then 2 times (i = 2): 0 + 1 + 2 = 3.",
  "id": "P2-07",
  "diff": 2
 },
 {
  "sec": 2,
  "topic": "if-elif-else",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "x = 15\nif x > 10:\n    print(\"A\")\nelif x > 5:\n    print(\"B\")\nelse:\n    print(\"C\")",
  "options": [
   "A",
   "B",
   "A\nB",
   "C"
  ],
  "answer": 0,
  "explain": "Only the FIRST true branch runs. <code>x > 10</code> is true, so the rest is skipped, even though <code>x > 5</code> is also true.",
  "id": "P2-08",
  "diff": 2
 },
 {
  "sec": 2,
  "topic": "if-elif-else",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "x = 0\nif x:\n    print(\"yes\")\nelse:\n    print(\"no\")",
  "options": [
   "yes",
   "no",
   "0",
   "Nothing"
  ],
  "answer": 1,
  "explain": "0 counts as False in a condition.",
  "id": "P2-09",
  "diff": 2
 },
 {
  "sec": 2,
  "topic": "Loop else",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "n = 3\nwhile n > 0:\n    n -= 1\nelse:\n    print(n)",
  "options": [
   "0",
   "1",
   "-1",
   "Nothing is printed"
  ],
  "answer": 0,
  "explain": "The loop ends normally when n becomes 0, so the <code>else</code> branch prints 0.",
  "id": "P2-10",
  "diff": 2
 },
 {
  "sec": 2,
  "topic": "break",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "c = 0\nwhile True:\n    c += 1\n    if c == 4:\n        break\nprint(c)",
  "options": [
   "3",
   "4",
   "5",
   "It's an infinite loop"
  ],
  "answer": 1,
  "explain": "<code>while True</code> would run forever, but <code>break</code> stops it when c reaches 4.",
  "id": "P2-11",
  "diff": 2
 },
 {
  "sec": 2,
  "topic": "range()",
  "type": "multi",
  "pick": 2,
  "q": "Which of the following loops print exactly 3 lines?",
  "options": [
   "for i in range(3): print(i)",
   "for i in range(1, 4): print(i)",
   "for i in range(0, 3, 2): print(i)",
   "for i in range(3, 0): print(i)"
  ],
  "answer": [
   0,
   1
  ],
  "explain": "<code>range(3)</code> → 0, 1, 2 and <code>range(1, 4)</code> → 1, 2, 3. <code>range(0, 3, 2)</code> gives only 0 and 2. <code>range(3, 0)</code> is empty, because the step is +1.",
  "id": "P2-12",
  "diff": 3
 },
 {
  "sec": 2,
  "topic": "range()",
  "type": "gap",
  "q": "What should we write in the gap so that the program prints <code>01234</code>?",
  "code": "for i in range([[1]]):\n    print(i, end=\"\")",
  "gaps": [
   [
    "5",
    "0, 5",
    "0,5",
    "0, 5, 1",
    "0,5,1"
   ]
  ],
  "explain": "<code>range(5)</code> starts at 0 and stops BEFORE 5.",
  "id": "P2-13",
  "diff": 3
 },
 {
  "sec": 2,
  "topic": "break",
  "type": "gap",
  "q": "Drag the correct instruction into the gap so that the program prints <code>012</code>.",
  "code": "for i in range(10):\n    if i == 3:\n        [[1]]\n    print(i, end=\"\")",
  "gaps": [
   [
    "break"
   ]
  ],
  "bank": [
   "break",
   "continue",
   "pass",
   "return"
  ],
  "explain": "<code>break</code> stops the whole loop at 3. <code>continue</code> would only skip 3 (0124...9), <code>pass</code> does nothing, and <code>return</code> can't be used outside a function.",
  "id": "P2-14",
  "diff": 3
 },
 {
  "sec": 2,
  "topic": "continue",
  "type": "gap",
  "q": "Drag the correct instruction into the gap so that the program prints <code>012456789</code>.",
  "code": "for i in range(10):\n    if i == 3:\n        [[1]]\n    print(i, end=\"\")",
  "gaps": [
   [
    "continue"
   ]
  ],
  "bank": [
   "break",
   "continue",
   "pass",
   "return"
  ],
  "explain": "<code>continue</code> skips the rest of the current round (the print), and the loop goes on with 4.",
  "id": "P2-15",
  "diff": 3
 },
 {
  "sec": 2,
  "topic": "pass",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "for i in range(3):\n    pass\nprint(i)",
  "options": [
   "2",
   "3",
   "0",
   "NameError"
  ],
  "answer": 0,
  "explain": "<code>pass</code> does nothing. After the loop, i keeps its last value: 2.",
  "id": "P2-16",
  "diff": 2
 },
 {
  "sec": 2,
  "topic": "if-elif-else",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "x = 7\nif x % 2 == 0:\n    print(\"even\")\nelif x % 3 == 1:\n    print(\"one\")\nelse:\n    print(\"other\")",
  "options": [
   "even",
   "one",
   "other",
   "one\nother"
  ],
  "answer": 1,
  "explain": "7 % 2 is 1 (not even). 7 % 3 is 1, so the elif branch runs.",
  "id": "P2-17",
  "diff": 2
 },
 {
  "sec": 2,
  "topic": "Nested if",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "a = 5\nb = 10\nif a > 3:\n    if b < 5:\n        print(\"X\")\n    else:\n        print(\"Y\")\nelse:\n    print(\"Z\")",
  "options": [
   "X",
   "Y",
   "Z",
   "Y\nZ"
  ],
  "answer": 1,
  "explain": "The outer condition is true. Inside, <code>b &lt; 5</code> is false, so the inner <code>else</code> prints Y. The indentation shows which <code>if</code> an <code>else</code> belongs to.",
  "id": "P2-18",
  "diff": 2
 },
 {
  "sec": 2,
  "topic": "for",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "for ch in \"abc\":\n    print(ch * 2, end=\"\")",
  "options": [
   "aabbcc",
   "abcabc",
   "a2b2c2",
   "abc2"
  ],
  "answer": 0,
  "explain": "The loop goes through the string letter by letter, and every letter is repeated twice.",
  "id": "P2-19",
  "diff": 2
 },
 {
  "sec": 2,
  "topic": "for",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "total = 0\nfor i in range(1, 6):\n    total += i\nprint(total)",
  "options": [
   "10",
   "15",
   "21",
   "5"
  ],
  "answer": 1,
  "explain": "1 + 2 + 3 + 4 + 5 = 15. <code>range(1, 6)</code> stops before 6.",
  "id": "P2-20",
  "diff": 2
 },
 {
  "sec": 2,
  "topic": "while",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "i = 10\nwhile i > 0:\n    i //= 3\nprint(i)",
  "options": [
   "0",
   "1",
   "3",
   "-1"
  ],
  "answer": 0,
  "explain": "10 → 3 → 1 → 0. When i is 0, the condition is false, and 0 is printed.",
  "id": "P2-21",
  "diff": 2
 },
 {
  "sec": 2,
  "topic": "while",
  "type": "single",
  "q": "How many times will \"Hi\" be printed?",
  "code": "i = 0\nwhile i <= 10:\n    print(\"Hi\")\n    i += 3",
  "options": [
   "3",
   "4",
   "10",
   "11"
  ],
  "answer": 1,
  "explain": "i takes the values 0, 3, 6, 9: four times. 12 is not &lt;= 10.",
  "id": "P2-22",
  "diff": 2
 },
 {
  "sec": 2,
  "topic": "for",
  "type": "order",
  "q": "Arrange the lines so that the program prints the sum of the numbers from 1 to 3 (6).",
  "items": [
   "total = 0",
   "for i in range(1, 4):",
   "    total += i",
   "print(total)"
  ],
  "explain": "The total starts at 0 BEFORE the loop, the indented line is the loop body, and the print comes AFTER the loop.",
  "id": "P2-23",
  "diff": 3
 },
 {
  "sec": 2,
  "topic": "Nested loops",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "for i in range(2):\n    for j in range(2):\n        print(i + j, end=\" \")",
  "options": [
   "0 1 1 2",
   "0 1 2 3",
   "0 0 1 1",
   "1 2 2 3"
  ],
  "answer": 0,
  "explain": "(i, j) goes through (0,0), (0,1), (1,0), (1,1), so the sums are 0, 1, 1, 2.",
  "id": "P2-24",
  "diff": 2
 },
 {
  "sec": 2,
  "topic": "while",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "x = 1\nwhile x < 100:\n    x *= 3\nprint(x)",
  "options": [
   "81",
   "99",
   "243",
   "100"
  ],
  "answer": 2,
  "explain": "1, 3, 9, 27, 81, 243. At 81 the condition is still true, so it's multiplied once more.",
  "id": "P2-25",
  "diff": 2
 },
 {
  "sec": 2,
  "topic": "Loop else",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "for i in range(3):\n    if i == 5:\n        break\nelse:\n    print(\"not found\")",
  "options": [
   "not found",
   "Nothing is printed",
   "5",
   "2"
  ],
  "answer": 0,
  "explain": "i is never 5, so <code>break</code> never runs. A loop without a break runs its <code>else</code> branch.",
  "id": "P2-26",
  "diff": 2
 },
 {
  "sec": 2,
  "topic": "range()",
  "type": "group",
  "q": "Drag each loop into the correct group.",
  "groups": [
   "The body runs at least once",
   "The body never runs"
  ],
  "items": [
   [
    "for i in range(1):",
    0
   ],
   [
    "for i in range(5, 1, -1):",
    0
   ],
   [
    "for i in range(-3, 0):",
    0
   ],
   [
    "for i in range(0, 10, 20):",
    0
   ],
   [
    "for i in range(0):",
    1
   ],
   [
    "for i in range(5, 1):",
    1
   ],
   [
    "for i in range(1, 5, -1):",
    1
   ],
   [
    "for i in range(-1, -3):",
    1
   ]
  ],
  "explain": "With a positive step, the start must be smaller than the end. With a negative step, the start must be bigger. <code>range(0, 10, 20)</code> still gives 0 once.",
  "id": "P2-27",
  "diff": 3
 },
 {
  "sec": 2,
  "topic": "for",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "s = \"banana\"\ncount = 0\nfor c in s:\n    if c == \"a\":\n        count += 1\nprint(count)",
  "options": [
   "2",
   "3",
   "6",
   "1"
  ],
  "answer": 1,
  "explain": "b-a-n-a-n-a: the letter a appears 3 times.",
  "id": "P2-28",
  "diff": 2
 },
 {
  "sec": 2,
  "topic": "for",
  "type": "single",
  "q": "How many stars will the following snippet print in total?",
  "code": "for i in range(1, 4):\n    print(\"*\" * i)",
  "options": [
   "3",
   "4",
   "6",
   "9"
  ],
  "answer": 2,
  "explain": "Line 1: 1 star, line 2: 2 stars, line 3: 3 stars. 1 + 2 + 3 = 6.",
  "id": "P2-29",
  "diff": 2
 },
 {
  "sec": 2,
  "topic": "while",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "i = 6\nwhile i:\n    print(i, end=\"\")\n    i -= 2",
  "options": [
   "642",
   "6420",
   "64",
   "It's an infinite loop"
  ],
  "answer": 0,
  "explain": "6, 4, 2 are printed. Then i becomes 0, which is False, so the loop stops.",
  "id": "P2-30",
  "diff": 2
 },
 {
  "sec": 2,
  "topic": "for",
  "type": "text",
  "q": "What is the output of the following snippet?",
  "code": "for i in range(3):\n    print(i, end=\"-\")",
  "answer": [
   "0-1-2-"
  ],
  "explain": "<code>end=\"-\"</code> is printed after EVERY number, also after the last one.",
  "id": "P2-31",
  "diff": 2
 },
 {
  "sec": 2,
  "topic": "Nested loops",
  "type": "single",
  "q": "How many lines will the following snippet print?",
  "code": "for i in range(3):\n    for j in range(3):\n        if j == 1:\n            break\n        print(i, j)",
  "options": [
   "3",
   "6",
   "9",
   "1"
  ],
  "answer": 0,
  "explain": "<code>break</code> only stops the INNER loop. For every i, only j = 0 is printed, so there are 3 lines.",
  "id": "P2-32",
  "diff": 2
 },
 {
  "sec": 2,
  "topic": "if-elif-else",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "score = 70\nif score >= 90:\n    print(\"A\")\nif score >= 60:\n    print(\"B\")\nelse:\n    print(\"C\")",
  "options": [
   "B",
   "A\nB",
   "C",
   "B\nC"
  ],
  "answer": 0,
  "explain": "These are two SEPARATE if statements. The first is false. The second is true, so B is printed and its else is skipped.",
  "id": "P2-33",
  "diff": 2
 },
 {
  "sec": 3,
  "topic": "List slicing",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "lst = [1, 2, 3, 4, 5]\nprint(lst[1:4])",
  "options": [
   "[2, 3, 4]",
   "[1, 2, 3, 4]",
   "[2, 3, 4, 5]",
   "[1, 2, 3]"
  ],
  "answer": 0,
  "explain": "The slice starts at index 1 and stops BEFORE index 4.",
  "id": "P3-01",
  "diff": 2
 },
 {
  "sec": 3,
  "topic": "List indexing",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "lst = [1, 2, 3, 4, 5]\nprint(lst[-2])",
  "options": [
   "2",
   "4",
   "5",
   "[4, 5]"
  ],
  "answer": 1,
  "explain": "Negative indexes count from the end: -1 is the last element (5), -2 is 4.",
  "id": "P3-02",
  "diff": 2
 },
 {
  "sec": 3,
  "topic": "List slicing",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "lst = [1, 2, 3, 4, 5]\nprint(lst[::2])",
  "options": [
   "[1, 3, 5]",
   "[2, 4]",
   "[1, 2]",
   "[5, 3, 1]"
  ],
  "answer": 0,
  "explain": "A step of 2 takes every second element, starting at the beginning.",
  "id": "P3-03",
  "diff": 2
 },
 {
  "sec": 3,
  "topic": "List slicing",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "lst = [1, 2, 3, 4, 5]\nprint(lst[::-1][1])",
  "options": [
   "2",
   "4",
   "5",
   "1"
  ],
  "answer": 1,
  "explain": "<code>lst[::-1]</code> reverses the list: [5, 4, 3, 2, 1]. Its element at index 1 is 4.",
  "id": "P3-04",
  "diff": 2
 },
 {
  "sec": 3,
  "topic": "Copying lists",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "a = [1, 2, 3]\nb = a\nb[0] = 9\nprint(a)",
  "options": [
   "[1, 2, 3]",
   "[9, 2, 3]",
   "[9, 1, 2, 3]",
   "Error"
  ],
  "answer": 1,
  "explain": "<code>b = a</code> doesn't copy the list, it gives it a second name. Changing b changes the same list.",
  "id": "P3-05",
  "diff": 2
 },
 {
  "sec": 3,
  "topic": "Copying lists",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "a = [1, 2, 3]\nb = a[:]\nb[0] = 9\nprint(a)",
  "options": [
   "[1, 2, 3]",
   "[9, 2, 3]",
   "[9]",
   "Error"
  ],
  "answer": 0,
  "explain": "<code>a[:]</code> makes a real COPY, so changing b doesn't change a.",
  "id": "P3-06",
  "diff": 2
 },
 {
  "sec": 3,
  "topic": "List methods",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "lst = [3, 1, 2]\nlst.append(0)\nlst.insert(1, 7)\nprint(lst)",
  "options": [
   "[3, 7, 1, 2, 0]",
   "[7, 3, 1, 2, 0]",
   "[3, 1, 7, 2, 0]",
   "[3, 7, 2, 0]"
  ],
  "answer": 0,
  "explain": "<code>append(0)</code> → [3, 1, 2, 0]. <code>insert(1, 7)</code> puts 7 BEFORE index 1 → [3, 7, 1, 2, 0].",
  "id": "P3-07",
  "diff": 2
 },
 {
  "sec": 3,
  "topic": "del",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "lst = [1, 2, 3, 4]\ndel lst[1:3]\nprint(lst)",
  "options": [
   "[1, 4]",
   "[1, 2, 4]",
   "[4]",
   "[1, 3, 4]"
  ],
  "answer": 0,
  "explain": "<code>del lst[1:3]</code> deletes the elements at index 1 and 2 (the values 2 and 3).",
  "id": "P3-08",
  "diff": 2
 },
 {
  "sec": 3,
  "topic": "Nested lists",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "print(len([[1, 2], [3], []]))",
  "options": [
   "3",
   "2",
   "4",
   "5"
  ],
  "answer": 0,
  "explain": "The outer list has 3 elements (three lists). len() doesn't count what's inside them.",
  "id": "P3-09",
  "diff": 2
 },
 {
  "sec": 3,
  "topic": "Nested lists",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "m = [[1, 2], [3, 4]]\nprint(m[1][0])",
  "options": [
   "2",
   "3",
   "1",
   "4"
  ],
  "answer": 1,
  "explain": "<code>m[1]</code> is the second row [3, 4], and its element at index 0 is 3.",
  "id": "P3-10",
  "diff": 2
 },
 {
  "sec": 3,
  "topic": "List comprehension",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "print([x * 2 for x in range(4) if x % 2 == 0])",
  "options": [
   "[0, 4]",
   "[0, 2, 4, 6]",
   "[2, 6]",
   "[0, 2]"
  ],
  "answer": 0,
  "explain": "Only the even numbers 0 and 2 pass the condition, and they are doubled: 0 and 4.",
  "id": "P3-11",
  "diff": 2
 },
 {
  "sec": 3,
  "topic": "Tuples",
  "type": "single",
  "q": "What happens when we run the following snippet?",
  "code": "t = (1, 2, 3)\nt[0] = 5\nprint(t)",
  "options": [
   "It prints (5, 2, 3)",
   "It prints (1, 2, 3)",
   "It raises a TypeError",
   "It prints (5, 1, 2, 3)"
  ],
  "answer": 2,
  "explain": "Tuples are immutable: their elements can't be changed.",
  "id": "P3-12",
  "diff": 2
 },
 {
  "sec": 3,
  "topic": "Tuples",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "print(type((1)), type((1,)))",
  "options": [
   "<class 'int'> <class 'tuple'>",
   "<class 'tuple'> <class 'tuple'>",
   "<class 'int'> <class 'int'>",
   "<class 'tuple'> <class 'int'>"
  ],
  "answer": 0,
  "explain": "The comma makes a tuple, not the brackets. <code>(1)</code> is just the number 1 in brackets.",
  "id": "P3-13",
  "diff": 2
 },
 {
  "sec": 3,
  "topic": "Tuples",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "a, b, c = (1, 2, 3)\nprint(b)",
  "options": [
   "1",
   "2",
   "3",
   "(1, 2, 3)"
  ],
  "answer": 1,
  "explain": "Tuple unpacking: the three values go into the three variables in order.",
  "id": "P3-14",
  "diff": 2
 },
 {
  "sec": 3,
  "topic": "Dictionaries",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "d = {\"a\": 1, \"b\": 2}\nd[\"c\"] = 3\nd[\"a\"] = 5\nprint(len(d))",
  "options": [
   "3",
   "4",
   "2",
   "5"
  ],
  "answer": 0,
  "explain": "Adding \"c\" creates a new key. Assigning to \"a\" only changes the value of an existing key.",
  "id": "P3-15",
  "diff": 2
 },
 {
  "sec": 3,
  "topic": "Dictionaries",
  "type": "single",
  "q": "What happens when we run the following snippet?",
  "code": "d = {\"a\": 1}\nprint(d[\"b\"])",
  "options": [
   "It prints None",
   "It prints 0",
   "It raises a KeyError",
   "It raises an IndexError"
  ],
  "answer": 2,
  "explain": "Reading a key that doesn't exist raises a KeyError. <code>d.get(\"b\")</code> would give back None instead.",
  "id": "P3-16",
  "diff": 2
 },
 {
  "sec": 3,
  "topic": "Dictionaries",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "d = {\"x\": 1, \"y\": 2}\nprint(list(d.keys()))",
  "options": [
   "['x', 'y']",
   "[1, 2]",
   "[('x', 1), ('y', 2)]",
   "x y"
  ],
  "answer": 0,
  "explain": "<code>keys()</code> gives back the keys. <code>values()</code> would give the values, <code>items()</code> the pairs.",
  "id": "P3-17",
  "diff": 2
 },
 {
  "sec": 3,
  "topic": "Dictionaries",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "d = {1: \"a\", 2: \"b\"}\nfor k, v in d.items():\n    print(k, v, end=\" \")",
  "options": [
   "1 a 2 b",
   "a 1 b 2",
   "1 2 a b",
   "(1, 'a') (2, 'b')"
  ],
  "answer": 0,
  "explain": "<code>items()</code> gives the (key, value) pairs, which are unpacked into k and v.",
  "id": "P3-18",
  "diff": 2
 },
 {
  "sec": 3,
  "topic": "Dictionaries",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "d = {\"a\": 1, \"a\": 2}\nprint(d)",
  "options": [
   "{'a': 2}",
   "{'a': 1}",
   "{'a': 1, 'a': 2}",
   "It raises an error"
  ],
  "answer": 0,
  "explain": "Keys are unique. The second \"a\" overwrites the first one.",
  "id": "P3-19",
  "diff": 2
 },
 {
  "sec": 3,
  "topic": "String slicing",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "s = \"Python\"\nprint(s[1:4], s[-3:])",
  "options": [
   "yth hon",
   "Pyt hon",
   "yth on",
   "ytho hon"
  ],
  "answer": 0,
  "explain": "<code>s[1:4]</code> is the characters at index 1, 2 and 3. <code>s[-3:]</code> is the last three characters.",
  "id": "P3-20",
  "diff": 2
 },
 {
  "sec": 3,
  "topic": "Escape sequences",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "print(len(\"a\\nb\"))",
  "options": [
   "3",
   "4",
   "2",
   "1"
  ],
  "answer": 0,
  "explain": "<code>\\n</code> is ONE character (a new line), even though we write it with two.",
  "id": "P3-21",
  "diff": 2
 },
 {
  "sec": 3,
  "topic": "String immutability",
  "type": "single",
  "q": "What happens when we run the following snippet?",
  "code": "s = \"abc\"\ns[0] = \"z\"\nprint(s)",
  "options": [
   "It prints zbc",
   "It prints abc",
   "It raises a TypeError",
   "It prints zabc"
  ],
  "answer": 2,
  "explain": "Strings are immutable. To change them, we build a new string: <code>s = \"z\" + s[1:]</code>.",
  "id": "P3-22",
  "diff": 2
 },
 {
  "sec": 3,
  "topic": "Strings",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "print(\"th\" in \"Python\", \"ab\" + \"cd\"[1])",
  "options": [
   "True abd",
   "True abcd",
   "False abd",
   "True abc"
  ],
  "answer": 0,
  "explain": "<code>in</code> checks if a text is part of another. Indexing is stronger than <code>+</code>: <code>\"cd\"[1]</code> is \"d\".",
  "id": "P3-23",
  "diff": 2
 },
 {
  "sec": 3,
  "topic": "Lists",
  "type": "multi",
  "pick": 2,
  "q": "Which of the following create an empty list?",
  "options": [
   "[]",
   "list()",
   "{}",
   "()"
  ],
  "answer": [
   0,
   1
  ],
  "explain": "<code>{}</code> creates an empty dictionary and <code>()</code> an empty tuple.",
  "id": "P3-24",
  "diff": 3
 },
 {
  "sec": 3,
  "topic": "Tuples",
  "type": "multi",
  "pick": 2,
  "q": "Which statements about tuples are true?",
  "options": [
   "A tuple is immutable",
   "A tuple can contain a list",
   "We can add elements with append()",
   "A tuple must always be written in parentheses"
  ],
  "answer": [
   0,
   1
  ],
  "explain": "Tuples can't be changed, but they can contain anything, even a list. Tuples have no append(). <code>t = 1, 2</code> is also a tuple, without parentheses.",
  "id": "P3-25",
  "diff": 3
 },
 {
  "sec": 3,
  "topic": "Mutability",
  "type": "group",
  "q": "Drag each type into the correct group.",
  "groups": [
   "Mutable",
   "Immutable"
  ],
  "items": [
   [
    "list",
    0
   ],
   [
    "dict",
    0
   ],
   [
    "tuple",
    1
   ],
   [
    "str",
    1
   ],
   [
    "int",
    1
   ],
   [
    "float",
    1
   ]
  ],
  "explain": "Lists and dictionaries can be changed after we create them. Tuples, strings and numbers can't: every \"change\" creates a new object.",
  "id": "P3-26",
  "diff": 3
 },
 {
  "sec": 3,
  "topic": "List indexing",
  "type": "gap",
  "q": "What should we write in the gap so that the program prints <code>30</code>?",
  "code": "lst = [10, 20, 30]\nprint(lst[[[1]]])",
  "gaps": [
   [
    "2",
    "-1"
   ]
  ],
  "explain": "30 is at index 2, which is also index -1 (the last element).",
  "id": "P3-27",
  "diff": 3
 },
 {
  "sec": 3,
  "topic": "Dictionaries",
  "type": "gap",
  "q": "Drag the correct key into the gap so that the program prints <code>{'a': 1, 'b': 5}</code>.",
  "code": "d = {\"a\": 1}\nd[[[1]]] = 5\nprint(d)",
  "gaps": [
   [
    "\"b\""
   ]
  ],
  "bank": [
   "\"b\"",
   "b",
   "[b]",
   "{\"b\"}"
  ],
  "explain": "The key must be the string \"b\". Without quotes, Python looks for a variable called b (NameError).",
  "id": "P3-28",
  "diff": 3
 },
 {
  "sec": 3,
  "topic": "List methods",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "lst = [4, 5, 6]\nprint(lst.index(6))",
  "options": [
   "2",
   "3",
   "6",
   "-1"
  ],
  "answer": 0,
  "explain": "<code>index()</code> gives back the position of the element. 6 is at index 2.",
  "id": "P3-29",
  "diff": 2
 },
 {
  "sec": 3,
  "topic": "sorted() and sort()",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "lst = [5, 2, 8]\nprint(sorted(lst), lst)",
  "options": [
   "[2, 5, 8] [5, 2, 8]",
   "[2, 5, 8] [2, 5, 8]",
   "None [2, 5, 8]",
   "[8, 5, 2] [5, 2, 8]"
  ],
  "answer": 0,
  "explain": "<code>sorted()</code> gives back a NEW sorted list. The original stays the same.",
  "id": "P3-30",
  "diff": 2
 },
 {
  "sec": 3,
  "topic": "sorted() and sort()",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "lst = [5, 2, 8]\nprint(lst.sort())",
  "options": [
   "[2, 5, 8]",
   "None",
   "[5, 2, 8]",
   "[8, 5, 2]"
  ],
  "answer": 1,
  "explain": "<code>sort()</code> changes the list itself and gives back None.",
  "id": "P3-31",
  "diff": 2
 },
 {
  "sec": 3,
  "topic": "Lists",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "print([1, 2] * 2, 3 in [1, 2, 3], \"a\" in {\"a\": 1})",
  "options": [
   "[1, 2, 1, 2] True True",
   "[2, 4] True True",
   "[1, 2, 1, 2] True False",
   "[2, 4] True False"
  ],
  "answer": 0,
  "explain": "<code>* 2</code> repeats the list. <code>in</code> on a dictionary checks the KEYS.",
  "id": "P3-32",
  "diff": 2
 },
 {
  "sec": 3,
  "topic": "Nested lists",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "m = [[0] * 2] * 2\nm[0][0] = 1\nprint(m)",
  "options": [
   "[[1, 0], [1, 0]]",
   "[[1, 0], [0, 0]]",
   "[[1, 1], [0, 0]]",
   "[[1, 0, 0, 0]]"
  ],
  "answer": 0,
  "explain": "<code>[row] * 2</code> repeats a reference to the SAME row, so both rows change. Use <code>[[0] * 2 for i in range(2)]</code> to create separate rows.",
  "id": "P3-33",
  "diff": 2
 },
 {
  "sec": 3,
  "topic": "String slicing",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "s = \"hello\"\nprint(s[1:100])",
  "options": [
   "ello",
   "It raises an IndexError",
   "hello",
   "ell"
  ],
  "answer": 0,
  "explain": "Slicing never raises an error: if the end is beyond the string, it simply goes to the end. Indexing (<code>s[100]</code>) would raise an IndexError.",
  "id": "P3-34",
  "diff": 2
 },
 {
  "sec": 3,
  "topic": "Tuples",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "x, y = 1, 2\nx, y = y, x\nprint(x, y)",
  "options": [
   "2 1",
   "1 2",
   "2 2",
   "1 1"
  ],
  "answer": 0,
  "explain": "The right side is packed into a tuple (2, 1) first, then unpacked: this swaps the two values.",
  "id": "P3-35",
  "diff": 2
 },
 {
  "sec": 3,
  "topic": "Lists",
  "type": "order",
  "q": "Arrange the lines so that the program prints <code>[1, 2, 3]</code>.",
  "items": [
   "nums = []",
   "for i in range(1, 4):",
   "    nums.append(i)",
   "print(nums)"
  ],
  "explain": "Create the empty list first, fill it in the loop, then print it after the loop.",
  "id": "P3-36",
  "diff": 3
 },
 {
  "sec": 4,
  "topic": "Default parameters",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "def f(x, y=2):\n    return x * y\n\nprint(f(3))",
  "options": [
   "6",
   "3",
   "5",
   "TypeError"
  ],
  "answer": 0,
  "explain": "y isn't given, so it uses its default value 2: 3 * 2 = 6.",
  "id": "P4-01",
  "diff": 2
 },
 {
  "sec": 4,
  "topic": "Keyword arguments",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "def f(a, b=4):\n    return a - b\n\nprint(f(b=1, a=10))",
  "options": [
   "9",
   "-9",
   "6",
   "TypeError"
  ],
  "answer": 0,
  "explain": "Keyword arguments can be given in any order: a = 10, b = 1, so 10 - 1 = 9.",
  "id": "P4-02",
  "diff": 2
 },
 {
  "sec": 4,
  "topic": "None",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "def f():\n    print(\"x\")\n\nr = f()\nprint(r)",
  "options": [
   "x\nNone",
   "x\nx",
   "None",
   "x"
  ],
  "answer": 0,
  "explain": "Calling f() prints x. f has no return, so it gives back None, which the second print shows.",
  "id": "P4-03",
  "diff": 2
 },
 {
  "sec": 4,
  "topic": "Recursion",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "def f(n):\n    if n <= 1:\n        return 1\n    return n * f(n - 1)\n\nprint(f(4))",
  "options": [
   "24",
   "10",
   "4",
   "RecursionError"
  ],
  "answer": 0,
  "explain": "This is the factorial: 4 * 3 * 2 * 1 = 24. <code>n &lt;= 1</code> is the base case that stops the recursion.",
  "id": "P4-04",
  "diff": 2
 },
 {
  "sec": 4,
  "topic": "Recursion",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "def r(n):\n    if n == 0:\n        return 0\n    return 1 + r(n - 2)\n\nprint(r(6))",
  "options": [
   "3",
   "6",
   "4",
   "RecursionError"
  ],
  "answer": 0,
  "explain": "r(6) = 1 + r(4) = 1 + 1 + r(2) = 1 + 1 + 1 + r(0) = 3.",
  "id": "P4-05",
  "diff": 2
 },
 {
  "sec": 4,
  "topic": "Scope",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "x = 10\n\ndef f():\n    x = 5\n\nf()\nprint(x)",
  "options": [
   "10",
   "5",
   "None",
   "NameError"
  ],
  "answer": 0,
  "explain": "The x inside f is a NEW local variable. It doesn't change the global x.",
  "id": "P4-06",
  "diff": 2
 },
 {
  "sec": 4,
  "topic": "global",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "x = 1\n\ndef f():\n    global x\n    x += 1\n\nf()\nf()\nprint(x)",
  "options": [
   "3",
   "1",
   "2",
   "UnboundLocalError"
  ],
  "answer": 0,
  "explain": "With <code>global x</code>, the function changes the global variable. It's called twice: 1 → 2 → 3.",
  "id": "P4-07",
  "diff": 2
 },
 {
  "sec": 4,
  "topic": "Scope",
  "type": "single",
  "q": "What happens when we run the following snippet?",
  "code": "x = 1\n\ndef f():\n    x += 1\n\nf()\nprint(x)",
  "options": [
   "It prints 2",
   "It prints 1",
   "It raises an UnboundLocalError",
   "It prints None"
  ],
  "answer": 2,
  "explain": "Because x is assigned inside the function, Python treats it as LOCAL. <code>x += 1</code> tries to read it before it has a value. <code>global x</code> would fix it.",
  "id": "P4-08",
  "diff": 2
 },
 {
  "sec": 4,
  "topic": "Arguments",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "def f(a, b, c):\n    return a * 100 + b * 10 + c\n\nprint(f(1, c=3, b=2))",
  "options": [
   "123",
   "132",
   "321",
   "TypeError"
  ],
  "answer": 0,
  "explain": "a = 1 (positional), and the keyword arguments set b = 2 and c = 3, in any order.",
  "id": "P4-09",
  "diff": 2
 },
 {
  "sec": 4,
  "topic": "Arguments",
  "type": "single",
  "q": "What happens when we run the following snippet?",
  "code": "def f(a, b, c):\n    return a + b + c\n\nprint(f(1, b=2, 3))",
  "options": [
   "It prints 6",
   "It raises a SyntaxError",
   "It raises a TypeError",
   "It prints 123"
  ],
  "answer": 1,
  "explain": "A positional argument cannot come after a keyword argument. Python doesn't even start the program.",
  "id": "P4-10",
  "diff": 2
 },
 {
  "sec": 4,
  "topic": "Arguments",
  "type": "single",
  "q": "What happens when we run the following snippet?",
  "code": "def f(x=1, y):\n    return x + y\n\nprint(f(2))",
  "options": [
   "It prints 3",
   "It raises a SyntaxError",
   "It prints 2",
   "It raises a TypeError"
  ],
  "answer": 1,
  "explain": "In the definition, a parameter without a default value cannot come after one with a default value.",
  "id": "P4-11",
  "diff": 2
 },
 {
  "sec": 4,
  "topic": "Arguments",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "def f(lst):\n    lst.append(4)\n\na = [1]\nf(a)\nprint(a)",
  "options": [
   "[1, 4]",
   "[1]",
   "[4]",
   "None"
  ],
  "answer": 0,
  "explain": "The function gets the SAME list, and a list is mutable, so the change is visible outside too.",
  "id": "P4-12",
  "diff": 2
 },
 {
  "sec": 4,
  "topic": "Arguments",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "def f(n):\n    n += 1\n\nx = 5\nf(x)\nprint(x)",
  "options": [
   "5",
   "6",
   "None",
   "UnboundLocalError"
  ],
  "answer": 0,
  "explain": "Numbers are immutable. <code>n += 1</code> creates a new local value, x stays 5.",
  "id": "P4-13",
  "diff": 2
 },
 {
  "sec": 4,
  "topic": "try-except",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "try:\n    print(1 / 0)\nexcept ZeroDivisionError:\n    print(\"Z\")\nexcept:\n    print(\"E\")",
  "options": [
   "Z",
   "E",
   "Z\nE",
   "inf"
  ],
  "answer": 0,
  "explain": "Only the first matching except branch runs.",
  "id": "P4-14",
  "diff": 2
 },
 {
  "sec": 4,
  "topic": "try-except",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "try:\n    int(\"x\")\nexcept (TypeError, ValueError):\n    print(\"A\")\nelse:\n    print(\"B\")\nfinally:\n    print(\"C\")",
  "options": [
   "A\nC",
   "A\nB\nC",
   "B\nC",
   "C"
  ],
  "answer": 0,
  "explain": "<code>int(\"x\")</code> raises a ValueError, which is in the tuple, so A is printed. <code>else</code> only runs without an exception. <code>finally</code> always runs.",
  "id": "P4-15",
  "diff": 2
 },
 {
  "sec": 4,
  "topic": "Exception hierarchy",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "try:\n    x = [1][1]\nexcept LookupError:\n    print(\"L\")\nexcept IndexError:\n    print(\"I\")",
  "options": [
   "L",
   "I",
   "L\nI",
   "Nothing"
  ],
  "answer": 0,
  "explain": "IndexError is a child of LookupError, so the FIRST branch already catches it. The IndexError branch can never run here.",
  "id": "P4-16",
  "diff": 2
 },
 {
  "sec": 4,
  "topic": "try-except",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "try:\n    v = {}[\"k\"]\nexcept IndexError:\n    print(\"I\")\nexcept KeyError:\n    print(\"K\")",
  "options": [
   "K",
   "I",
   "I\nK",
   "Nothing"
  ],
  "answer": 0,
  "explain": "A missing dictionary key raises a KeyError, not an IndexError.",
  "id": "P4-17",
  "diff": 2
 },
 {
  "sec": 4,
  "topic": "try-except",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "try:\n    print(\"T\")\nexcept:\n    print(\"E\")\nelse:\n    print(\"L\")\nfinally:\n    print(\"F\")",
  "options": [
   "T\nL\nF",
   "T\nF",
   "T\nE\nF",
   "T\nE\nL\nF"
  ],
  "answer": 0,
  "explain": "No exception happens, so <code>else</code> runs, and <code>finally</code> runs in every case.",
  "id": "P4-18",
  "diff": 2
 },
 {
  "sec": 4,
  "topic": "raise",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "def f(x):\n    if x < 0:\n        raise ValueError(\"negative\")\n    return x\n\ntry:\n    print(f(-1))\nexcept ValueError as e:\n    print(e)",
  "options": [
   "negative",
   "-1",
   "ValueError",
   "None"
  ],
  "answer": 0,
  "explain": "<code>raise</code> creates the exception, and <code>as e</code> saves it. Printing it shows its message.",
  "id": "P4-19",
  "diff": 2
 },
 {
  "sec": 4,
  "topic": "Exception hierarchy",
  "type": "single",
  "q": "What happens when we run the following snippet?",
  "code": "try:\n    raise SystemExit\nexcept Exception:\n    print(\"caught\")\nfinally:\n    print(\"end\")",
  "options": [
   "It prints end, then the program stops",
   "It prints caught and end",
   "It prints caught",
   "Nothing is printed"
  ],
  "answer": 0,
  "explain": "SystemExit is NOT a child of Exception (only of BaseException), so <code>except Exception</code> doesn't catch it. <code>finally</code> still runs before the program stops.",
  "id": "P4-20",
  "diff": 2
 },
 {
  "sec": 4,
  "topic": "Exception hierarchy",
  "type": "group",
  "q": "Drag each exception under its parent.",
  "groups": [
   "LookupError",
   "ArithmeticError"
  ],
  "items": [
   [
    "IndexError",
    0
   ],
   [
    "KeyError",
    0
   ],
   [
    "ZeroDivisionError",
    1
   ],
   [
    "OverflowError",
    1
   ]
  ],
  "explain": "LookupError: an element was not found (IndexError, KeyError). ArithmeticError: a calculation went wrong (ZeroDivisionError, OverflowError).",
  "id": "P4-21",
  "diff": 3
 },
 {
  "sec": 4,
  "topic": "Exception hierarchy",
  "type": "multi",
  "pick": 2,
  "q": "Which exceptions can be caught by an <code>except Exception:</code> branch?",
  "options": [
   "ValueError",
   "KeyError",
   "SystemExit",
   "KeyboardInterrupt"
  ],
  "answer": [
   0,
   1
  ],
  "explain": "SystemExit and KeyboardInterrupt are children of BaseException, not of Exception. They mean someone wants to stop the program.",
  "id": "P4-22",
  "diff": 3
 },
 {
  "sec": 4,
  "topic": "Propagation",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "def a():\n    return 1 / 0\n\ndef b():\n    return a()\n\ntry:\n    b()\nexcept ZeroDivisionError:\n    print(\"caught in main\")",
  "options": [
   "caught in main",
   "ZeroDivisionError",
   "Nothing is printed",
   "inf"
  ],
  "answer": 0,
  "explain": "The exception starts in a(), passes through b() (no try there) and is caught where b() was called. This is called propagation.",
  "id": "P4-23",
  "diff": 2
 },
 {
  "sec": 4,
  "topic": "None",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "def f(x):\n    return\n\nprint(f(1))",
  "options": [
   "None",
   "1",
   "0",
   "SyntaxError"
  ],
  "answer": 0,
  "explain": "A <code>return</code> without a value gives back None.",
  "id": "P4-24",
  "diff": 2
 },
 {
  "sec": 4,
  "topic": "return",
  "type": "gap",
  "q": "Drag the correct keyword into the gap so that the program prints <code>5</code> (and nothing else).",
  "code": "def add(a, b):\n    [[1]] a + b\n\nprint(add(2, 3))",
  "gaps": [
   [
    "return"
   ]
  ],
  "bank": [
   "return",
   "print",
   "yield",
   "def"
  ],
  "explain": "<code>return</code> gives the result back to the caller. With <code>print</code>, the function would print 5, then the outer print would show None.",
  "id": "P4-25",
  "diff": 3
 },
 {
  "sec": 4,
  "topic": "try-except",
  "type": "gap",
  "q": "Drag the correct exception into the gap so that the program prints <code>bad</code>.",
  "code": "try:\n    x = int(\"abc\")\nexcept [[1]]:\n    print(\"bad\")",
  "gaps": [
   [
    "ValueError"
   ]
  ],
  "bank": [
   "ValueError",
   "TypeError",
   "KeyError",
   "IndexError"
  ],
  "explain": "<code>int(\"abc\")</code>: the type (string) is OK, but the value can't be converted, so it's a ValueError.",
  "id": "P4-26",
  "diff": 3
 },
 {
  "sec": 4,
  "topic": "try-except",
  "type": "order",
  "q": "Arrange the lines so that the program prints <code>oops</code> and then <code>done</code>.",
  "items": [
   "try:",
   "    x = 1 / 0",
   "except ZeroDivisionError:",
   "    print('oops')",
   "finally:",
   "    print('done')"
  ],
  "explain": "The order of the branches is always: try → except → (else) → finally.",
  "id": "P4-27",
  "diff": 3
 },
 {
  "sec": 4,
  "topic": "Recursion",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "def f(n):\n    if n > 0:\n        return n + f(n - 1)\n    return 0\n\nprint(f(3))",
  "options": [
   "6",
   "3",
   "0",
   "RecursionError"
  ],
  "answer": 0,
  "explain": "f(3) = 3 + f(2) = 3 + 2 + f(1) = 3 + 2 + 1 + f(0) = 6.",
  "id": "P4-28",
  "diff": 2
 },
 {
  "sec": 4,
  "topic": "Shadowing",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "def f(print):\n    return print * 2\n\nprint(f(3))",
  "options": [
   "6",
   "TypeError",
   "33",
   "None"
  ],
  "answer": 0,
  "explain": "Inside f, the parameter called print hides (shadows) the built-in function, but only inside the function. Outside, print works normally.",
  "id": "P4-29",
  "diff": 2
 },
 {
  "sec": 4,
  "topic": "Exception hierarchy",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "try:\n    raise KeyError\nexcept LookupError:\n    print(\"A\")\nexcept KeyError:\n    print(\"B\")",
  "options": [
   "A",
   "B",
   "A\nB",
   "KeyError"
  ],
  "answer": 0,
  "explain": "KeyError is a child of LookupError, and the first matching branch wins.",
  "id": "P4-30",
  "diff": 2
 },
 {
  "sec": 4,
  "topic": "Functions",
  "type": "text",
  "q": "What is the output of the following snippet?",
  "code": "def f(x):\n    return x * 2\n\nprint(f(\"ab\"))",
  "answer": [
   "abab"
  ],
  "explain": "Python doesn't check types: a string multiplied by 2 is repeated.",
  "id": "P4-31",
  "diff": 2
 },
 {
  "sec": 4,
  "topic": "Recursion",
  "type": "single",
  "q": "How many stars will the following snippet print?",
  "code": "def f(n):\n    print(\"*\")\n    if n > 0:\n        f(n - 1)\n\nf(2)",
  "options": [
   "3",
   "2",
   "1",
   "It's infinite"
  ],
  "answer": 0,
  "explain": "f(2), f(1) and f(0) all print a star. f(0) doesn't call itself again.",
  "id": "P4-32",
  "diff": 2
 },
 {
  "sec": 4,
  "topic": "try-except",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "try:\n    print(\"a\" + 1)\nexcept TypeError:\n    print(\"T\")\nexcept:\n    print(\"X\")",
  "options": [
   "T",
   "X",
   "a1",
   "T\nX"
  ],
  "answer": 0,
  "explain": "A string and a number can't be added: TypeError.",
  "id": "P4-33",
  "diff": 2
 },
 {
  "sec": 4,
  "topic": "return",
  "type": "single",
  "q": "What is the output of the following snippet?",
  "code": "def f():\n    return 1\n    return 2\n\nprint(f())",
  "options": [
   "1",
   "2",
   "1\n2",
   "None"
  ],
  "answer": 0,
  "explain": "<code>return</code> ends the function immediately, so the second return never runs.",
  "id": "P4-34",
  "diff": 2
 },
 {
  "sec": 4,
  "topic": "return",
  "type": "multi",
  "pick": 2,
  "q": "Which statements about functions are true?",
  "options": [
   "A function without a return statement gives back None",
   "return ends the function immediately",
   "A function can only return numbers",
   "return must be the last line of the function"
  ],
  "answer": [
   0,
   1
  ],
  "explain": "A function can return any value (strings, lists, ...), and return can appear anywhere, even several times.",
  "id": "P4-35",
  "diff": 3
 },
 {
  "sec": 4,
  "topic": "Exceptions",
  "type": "group",
  "q": "Drag each snippet under the exception it raises.",
  "groups": [
   "ValueError",
   "TypeError",
   "IndexError"
  ],
  "items": [
   [
    "int(\"1.5\")",
    0
   ],
   [
    "[1, 2].index(3)",
    0
   ],
   [
    "len(5)",
    1
   ],
   [
    "\"2\" * \"3\"",
    1
   ],
   [
    "[1, 2][2]",
    2
   ],
   [
    "\"abc\"[5]",
    2
   ]
  ],
  "explain": "ValueError: right type, wrong value. TypeError: wrong type for the operation. IndexError: no element at that index.",
  "id": "P4-36",
  "diff": 3
 }
];
