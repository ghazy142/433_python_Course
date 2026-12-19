// =====================================================================
//  SITE CONTENT - edit this file to add course book PDFs
// =====================================================================
//  Course book: put the PDF in the "coursebook" folder, then add a line:
//    { course: "Python 433", title: "Session 13 - ...", file: "coursebook/your-file.pdf", desc: "Short description" },
// =====================================================================

window.SITE = {
  courseTitle: "Python 433",
  trainer: "Eng. Mohamed Ghazy",

  // course = the heading the book appears under on the Course Book page
  coursebook: [
    { course: "Python 433", title: "Python 433 Course Book: Sessions 1-12", file: "coursebook/Python_433_Course_Book_Sessions_1-12.pdf",
      desc: "One chapter per session: explanations, code with real outputs, PCEP exam tips, practice tasks, Check yourself questions, cheat sheet and answer key." },
    { course: "Python 433", title: "The Python Exception Family Tree", file: "coursebook/Python_Exception_Tree.pdf",
      desc: "One-page handout: the exception hierarchy with examples and the exam rules (Sessions 9 & 11)." },

    { course: "Python 432", title: "Python 432 Course Book, Part 1: Sessions 1-8", file: "coursebook/Python_432_Course_Book_Part_1_Sessions_1-8.pdf",
      desc: "Functions, recursion, math and random, generators, matrices, list comprehensions, modules and dates, and the Sudoku solver." },
    { course: "Python 432", title: "Python 432 Course Book, Part 2: Sessions 9-16", file: "coursebook/Python_432_Course_Book_Part_2_Sessions_9-16.pdf",
      desc: "Number systems and bitwise operators, tuples, text files, CSV and pandas, data cleaning, and the Space fight game with pygame." },
    { course: "Python 432", title: "Extra reading: Tuples in depth", file: "coursebook/Python_432_Advanced_Coursebook_2.pdf",
      desc: "Optional, for students who want to go deeper: immutability, best practices, 14 common mistakes, how tuples work behind the scenes, cheat sheet and glossary." },

    { course: "Python 431", title: "Python 431 Course Book: Sessions 1-16", file: "coursebook/Python_431_Course_Book_Sessions_1-16.pdf",
      desc: "Short chapters for every session: print and input, variables, decisions, loops, lists and the projects, with real outputs, tasks, quick checks and a cheat sheet." }
  ]
};
