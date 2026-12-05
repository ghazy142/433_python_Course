// =====================================================================
//  SITE CONTENT - edit this file to add course book PDFs and lessons
// =====================================================================
//  Course book: put the PDF in the "coursebook" folder, then add a line:
//    { course: "Python 433", title: "Session 13 - ...", file: "coursebook/your-file.pdf", desc: "Short description" },
//
//  Lessons: put the file in the "lessons/<course>" folder (431, 432 or 433), then add a line:
//    { course: "433", n: 13, title: "...", topics: ["...", "..."], file: "lessons/433/Lesson_13.py", block: 2 },
//    block = the PCEP block it belongs to (1-4), used for the "Practice this topic" button
// =====================================================================

window.SITE = {
  courseTitle: "Python 433",
  trainer: "Eng. Mohamed Ghazy",

  // course = the heading the book appears under on the Course Book page
  coursebook: [
    { course: "Python 433", title: "Python 433 Course Book: Sessions 1-12", file: "coursebook/Python_433_Course_Book_Sessions_1-12.pdf",
      desc: "One chapter per session: explanations, code with real outputs, PCEP exam tips, practice tasks, Check yourself questions, cheat sheet and answer key." },
    { course: "Python 433", title: "The Python Exception Family Tree", file: "coursebook/Python_Exception_Tree.pdf",
      desc: "One-page handout: the exception hierarchy with examples and the exam rules (Lessons 9 & 11)." },

    { course: "Python 432", title: "Python Programming Course Book: Sessions 1-9", file: "coursebook/Python_432_Course_Book_Sessions_1-9.pdf",
      desc: "Functions, recursion, yield, list comprehensions, modules and packages, number systems: explanations, examples and tasks." },
    { course: "Python 432", title: "Advanced Course Book, Part 1: Tuples (Session 10)", file: "coursebook/Python_432_Advanced_Coursebook_1.pdf",
      desc: "What tuples are, how they differ from lists, creating, indexing and slicing tuples." },
    { course: "Python 432", title: "Advanced Course Book, Part 2: Tuples in depth", file: "coursebook/Python_432_Advanced_Coursebook_2.pdf",
      desc: "Immutability, best practices, common mistakes, how tuples work behind the scenes, cheat sheet and glossary." },
    { course: "Python 432", title: "Advanced Course Book, Part 3: Answer Key", file: "coursebook/Python_432_Advanced_Coursebook_3_Answer_Key.pdf",
      desc: "Answers to the Session 10 final assessment (multiple choice, true/false, short answers, coding problems), plus files and CSV notes." },

    { course: "Python 431", title: "Python 431 Course Book", file: "coursebook/Python_431_Course_Book.pdf",
      desc: "Sessions 1-10: print and input, variables, conditions, loops, lists, projects (Hangman, Tic-Tac-Toe) and a full question bank." }
  ],

  // course = which course tab the lesson appears in
  lessons: [
    { course: "433", n: 1,  title: "Dictionaries", topics: ["creating dictionaries", "keys()", "values()", "items()", "update()", "del", "pop()"], file: "lessons/433/Lesson_01.py", block: 3 },
    { course: "433", n: 2,  title: "Dictionary practice", topics: ["iterating", "lists as values", "min / max", "nested dictionaries"], file: "lessons/433/Lesson_02.py", block: 3 },
    { course: "433", n: 3,  title: "Exceptions basics", topics: ["try", "except", "else", "finally", "ValueError", "ZeroDivisionError"], file: "lessons/433/Lesson_03.py", block: 4 },
    { course: "433", n: 4,  title: "print(), number systems and priorities", topics: ["sep and end", "type()", "octal / hex / binary", "operator priority"], file: "lessons/433/Lesson_04.py", block: 1 },
    { course: "433", n: 5,  title: "Data types and mutability", topics: ["mutable vs immutable", "id()", "tuples", "type casting"], file: "lessons/433/Lesson_05.py", block: 3 },
    { course: "433", n: 6,  title: "Loops", topics: ["while", "for", "break", "continue", "loop-else", "nested loops"], file: "lessons/433/Lesson_06.py", block: 2 },
    { course: "433", n: 7,  title: "Logic and bitwise operators", topics: ["and / or / not", "De Morgan", "& | ^ ~", "<< >>"], file: "lessons/433/Lesson_07.py", block: 1 },
    { course: "433", n: 8,  title: "Functions in depth: Dungeon Battle", topics: ["default parameters", "keyword arguments", "None", "scope", "global", "generators"], file: "lessons/433/Lesson_08.py", block: 4 },
    { course: "433", n: 9,  title: "Exceptions 2: Dungeon Battle under attack", topics: ["exception tree", "order of except", "raise", "propagation", "SystemExit"], file: "lessons/433/Lesson_09.py", block: 4 },
    { course: "433", n: 10, title: "Strings and lists in depth: Secret Agent", topics: ["escaping", "slicing with steps", "immutability", "copying lists", "sort() vs sorted()"], file: "lessons/433/Lesson_10.py", block: 3 },
    { course: "433", n: 11, title: "Files and CSV: Movie Data", topics: ["file modes", "with", "FileNotFoundError", "csv module"], file: "lessons/433/Lesson_11.py", block: 4,
      extra: { label: "Lesson files: deniro.csv, names.txt, ages.txt, poem.txt (zip)", url: "lessons/433/Lesson_11_files.zip" } },
    { course: "433", n: 12, title: "Python Detective: fundamentals and recursion", topics: ["keywords", "PEP 8", "// and % with negatives", "float accuracy", "recursion"], file: "lessons/433/Lesson_12.py", block: 1 },

    { course: "432", n: 1, title: "Functions", topics: ["def", "parameters and arguments", "keyword arguments", "scope", "return"], file: "lessons/432/Lesson_01.py" },
    { course: "432", n: 2, title: "Recursion", topics: ["recursion", "factorial", "Fibonacci", "Caesar cipher", "Pascal triangle"], file: "lessons/432/Lesson_02.py" },
    { course: "432", n: 3, title: "Modules: math and random", topics: ["math", "math.pi", "random", "matplotlib charts", "dice"], file: "lessons/432/Lesson_03.py" },
    { course: "432", n: 4, title: "Generators: yield", topics: ["yield", "random lists", "shopping prices", "lottery", "mini-game"], file: "lessons/432/Lesson_04.py" },
    { course: "432", n: 5, title: "Matrices (lists in lists)", topics: ["creating matrices", "changing elements", "reading values", "sorting", "magic square"], file: "lessons/432/Lesson_05.py" },
    { course: "432", n: 6, title: "List comprehensions", topics: ["list comprehension", "even numbers", "matrix comprehension", "temperatures"], file: "lessons/432/Lesson_06.py" },
    { course: "432", n: 7, title: "Modules, packages and dates", topics: ["pendulum", "creating a package", "datetime", "time differences"], file: "lessons/432/Lesson_07.py",
      extra: { label: "Lesson files: mypackage (zip)", url: "lessons/432/Lesson_07_files.zip" } },
    { course: "432", n: 8, title: "Practice: Sudoku solver", topics: ["backtracking", "checking rows, columns, boxes", "recursion"], file: "lessons/432/Lesson_08.py" },
    { course: "432", n: 9, title: "Number systems and bitwise operators", topics: ["& | ^ ~", "<< >>", "even or odd", "power of 2"], file: "lessons/432/Lesson_09.py" },
    { course: "432", n: 10, title: "Tuples", topics: ["creating tuples", "list ↔ tuple", "immutability", "slicing", "tuple operators", "in"], file: "lessons/432/Lesson_10.py" },
    { course: "432", n: 11, title: "Tuple practice", topics: ["grades", "same elements", "symmetric tuples", "nearest neighbour", "binary to decimal"], file: "lessons/432/Lesson_11.py" },
    { course: "432", n: 12, title: "Text files", topics: ["open()", "read()", "readlines()", "searching in a file", "writing files"], file: "lessons/432/Lesson_12.py" },
    { course: "432", n: 13, title: "CSV files and pandas", topics: ["csv module", "pandas read_csv", "columns", "plotting"], file: "lessons/432/Lesson_13.py",
      extra: { label: "Lesson files: 3 CSV files (zip)", url: "lessons/432/Lesson_13_files.zip" } },
    { course: "432", n: 14, title: "Cleaning data with pandas", topics: ["dropping columns", "re-indexing", "renaming columns", "reading rows"], file: "lessons/432/Lesson_14.py",
      extra: { label: "Lesson files: olympics and library CSV (zip)", url: "lessons/432/Lesson_14_files.zip" } },
    { course: "432", n: 15, title: "Project: Space fight with pygame", topics: ["pygame window", "moving spaceships", "bullets", "sounds and images"], file: "lessons/432/Lesson_15.py",
      extra: { label: "Game assets: images and sounds (zip)", url: "lessons/432/Lesson_15_files.zip" } },

    { course: "431", n: 1, title: "First steps: print(), input() and comments", topics: ["print()", "new lines", "multi-line text", "input()", "comments", "replace()"], file: "lessons/431/Lesson_01.py" },
    { course: "431", n: 2, title: "Strings and variables", topics: ["len()", "split()", "count()", "find()", "startswith() / endswith()", "type()", "type casting"], file: "lessons/431/Lesson_02.py" },
    { course: "431", n: 3, title: "Joining text and if-else", topics: ["concatenation", "str()", "story with variables", "if / else"], file: "lessons/431/Lesson_03.py" },
    { course: "431", n: 4, title: "Operators", topics: ["arithmetic", "assignment", "comparison", "identity", "membership", "operators in if"], file: "lessons/431/Lesson_04.py" },
    { course: "431", n: 5, title: "While loops", topics: ["while", "infinite loops", "sum of numbers", "guessing game", "Fibonacci"], file: "lessons/431/Lesson_05.py" },
    { course: "431", n: 6, title: "Lists basics", topics: ["creating lists", "len()", "indexing", "slicing", "insert()", "deleting items"], file: "lessons/431/Lesson_06.py" },
    { course: "431", n: 7, title: "For loops and range()", topics: ["for", "range()", "loops on strings", "multiplication table", "encryption"], file: "lessons/431/Lesson_07.py" },
    { course: "431", n: 8, title: "Problem solving", topics: ["Hangman", "quadrants", "GCD and LCM", "prime factors", "binary numbers", "quadratic formula"], file: "lessons/431/Lesson_08.py" },
    { course: "431", n: 9, title: "Project: Tic-Tac-Toe", topics: ["game board", "checking input", "rows, columns, diagonals", "tie"], file: "lessons/431/Lesson_09.py" },
    { course: "431", n: 10, title: "Revision: mixed challenges", topics: ["converters", "Collatz conjecture", "Bim-Bum game", "password check", "triangles"], file: "lessons/431/Lesson_10.py" },
    { course: "431", n: 11, title: "Nested loops and patterns", topics: ["number triangles", "divisibility", "all pairs", "drawing shapes", "prime check", "rotating a list"], file: "lessons/431/Lesson_11.py" },
    { course: "431", n: 12, title: "More list practice", topics: ["removing duplicates", "extend()", "largest gap", "second largest", "sorting"], file: "lessons/431/Lesson_12.py" },
    { course: "431", n: 13, title: "List challenges", topics: ["common values", "is it sorted?", "shop prices", "100th Fibonacci number", "running results"], file: "lessons/431/Lesson_13.py" },
    { course: "431", n: 14, title: "Text and list tasks", topics: ["text to list", "anagrams", "slow down", "burger voting"], file: "lessons/431/Lesson_14.py" },
    { course: "431", n: 15, title: "Revision tasks", topics: ["volume of a cone", "swapping variables", "most popular fruit", "vowels", "Cows and Bulls"], file: "lessons/431/Lesson_15.py" },
    { course: "431", n: 16, title: "Project: Escape room game", topics: ["game loop", "lists", "conditions", "story game"], file: "lessons/431/Lesson_16.py" }
  ]
};
