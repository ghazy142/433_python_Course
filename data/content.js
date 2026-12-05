// =====================================================================
//  SITE CONTENT - edit this file to add course book PDFs and lessons
// =====================================================================
//  Course book: put the PDF in the "coursebook" folder, then add a line:
//    { course: "Python 433", title: "Session 13 - ...", file: "coursebook/your-file.pdf", desc: "Short description" },
//
//  Lessons: put the file in the "lessons" folder, then add a line:
//    { n: 13, title: "...", topics: ["...", "..."], file: "lessons/Lesson_13.py", block: 2 },
//    block = the PCEP block it belongs to (1-4), used for the "Practice this topic" button
// =====================================================================

window.SITE = {
  courseTitle: "Python 433",
  trainer: "Eng. Mohamed Ghazy",

  // course = the heading the book appears under on the Course Book page
  coursebook: [
    { course: "Python 433", title: "The Python Exception Family Tree", file: "coursebook/Python_Exception_Tree.pdf",
      desc: "One-page handout: the exception hierarchy with examples and the exam rules (Lessons 9 & 11)." },

    { course: "Python 432", title: "Python Programming Course Book: Sessions 1-9", file: "coursebook/Python_432_Course_Book_Sessions_1-9.pdf",
      desc: "Functions, recursion, yield, list comprehensions, modules and packages, number systems: explanations, examples and tasks." },
    { course: "Python 432", title: "Advanced Course Book, Part 1: Tuples (Session 10)", file: "coursebook/Python_432_Advanced_Coursebook_1.pdf",
      desc: "What tuples are, how they differ from lists, creating, indexing and slicing tuples." },
    { course: "Python 432", title: "Advanced Course Book, Part 2: Tuples in depth", file: "coursebook/Python_432_Advanced_Coursebook_2.pdf",
      desc: "Immutability, best practices, common mistakes, how tuples work behind the scenes, cheat sheet and glossary." },

    { course: "Python 431", title: "Python 431 Course Book", file: "coursebook/Python_431_Course_Book.pdf",
      desc: "Sessions 1-10: print and input, variables, conditions, loops, lists, projects (Hangman, Tic-Tac-Toe) and a full question bank." }
  ],

  lessons: [
    { n: 1,  title: "Dictionaries", topics: ["creating dictionaries", "keys()", "values()", "items()", "update()", "del", "pop()"], file: "lessons/Lesson_01.py", block: 3 },
    { n: 2,  title: "Dictionary practice", topics: ["iterating", "lists as values", "min / max", "nested dictionaries"], file: "lessons/Lesson_02.py", block: 3 },
    { n: 3,  title: "Exceptions basics", topics: ["try", "except", "else", "finally", "ValueError", "ZeroDivisionError"], file: "lessons/Lesson_03.py", block: 4 },
    { n: 4,  title: "print(), number systems and priorities", topics: ["sep and end", "type()", "octal / hex / binary", "operator priority"], file: "lessons/Lesson_04.py", block: 1 },
    { n: 5,  title: "Data types and mutability", topics: ["mutable vs immutable", "id()", "tuples", "type casting"], file: "lessons/Lesson_05.py", block: 3 },
    { n: 6,  title: "Loops", topics: ["while", "for", "break", "continue", "loop-else", "nested loops"], file: "lessons/Lesson_06.py", block: 2 },
    { n: 7,  title: "Logic and bitwise operators", topics: ["and / or / not", "De Morgan", "& | ^ ~", "<< >>"], file: "lessons/Lesson_07.py", block: 1 },
    { n: 8,  title: "Functions in depth: Dungeon Battle", topics: ["default parameters", "keyword arguments", "None", "scope", "global", "generators"], file: "lessons/Lesson_08.py", block: 4 },
    { n: 9,  title: "Exceptions 2: Dungeon Battle under attack", topics: ["exception tree", "order of except", "raise", "propagation", "SystemExit"], file: "lessons/Lesson_09.py", block: 4 },
    { n: 10, title: "Strings and lists in depth: Secret Agent", topics: ["escaping", "slicing with steps", "immutability", "copying lists", "sort() vs sorted()"], file: "lessons/Lesson_10.py", block: 3 },
    { n: 11, title: "Files and CSV: Movie Data", topics: ["file modes", "with", "FileNotFoundError", "csv module"], file: "lessons/Lesson_11.py", block: 4,
      extra: { label: "Lesson files: deniro.csv, names.txt, ages.txt, poem.txt (zip)", url: "lessons/Lesson_11_files.zip" } },
    { n: 12, title: "Python Detective: fundamentals and recursion", topics: ["keywords", "PEP 8", "// and % with negatives", "float accuracy", "recursion"], file: "lessons/Lesson_12.py", block: 1 }
  ]
};
