// Python 433 Hub - single page app (no build step)
(function () {
  "use strict";

  const SITE = window.SITE, PCEP = window.PCEP_BANK, LGS = window.LGS_EXAM, SELF = window.SELF_TEST;
  const app = document.getElementById("app");

  const BLOCKS = {
    1: { name: "Computer Programming and Python Fundamentals", short: "Fundamentals", weight: 18, items: 7, pts: [30, 30, 30, 30, 20, 20, 20],
         topics: ["interpreter vs compiler", "lexis, syntax, semantics", "literals and number systems", "print() and input()", "type casting", "operators and priority", "bitwise operators"] },
    2: { name: "Control Flow: Conditional Blocks and Loops", short: "Control flow", weight: 29, items: 8, pts: [40, 40, 40, 40, 40, 30, 30, 30],
         topics: ["if, if-else, if-elif-else", "nested conditions", "while and for loops", "range()", "break, continue, pass", "loop-else", "nested loops"] },
    3: { name: "Data Collections: Tuples, Dictionaries, Lists, and Strings", short: "Data collections", weight: 25, items: 7, pts: [40, 40, 40, 40, 30, 30, 30],
         topics: ["lists: indexing, slicing, methods", "copying lists, nested lists", "list comprehensions", "tuples and unpacking", "dictionaries: keys(), values(), items()", "strings: escaping, slicing, immutability"] },
    4: { name: "Functions and Exceptions", short: "Functions & exceptions", weight: 28, items: 8, pts: [40, 40, 40, 40, 30, 30, 30, 30],
         topics: ["defining and calling functions", "return and None", "positional, keyword and default arguments", "scope, global, shadowing", "recursion", "try-except-else-finally", "the exception hierarchy", "raise and propagation"] }
  };
  const TYPE_LABEL = {
    single: "Single choice", multi: "Multiple choice", text: "Type the output",
    gap: "Gap fill", gapbank: "Drag & drop", order: "Order the items", group: "Drag & drop"
  };
  const NUMS = ["", "one", "two", "three", "four"];

  // ---------------------------------------------------------------- storage
  const store = {
    get(k, d) { try { const v = localStorage.getItem("p433_" + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("p433_" + k, JSON.stringify(v)); } catch (e) { /* storage blocked */ } }
  };

  // ---------------------------------------------------------------- helpers
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const range = n => Array.from({ length: n }, (_, i) => i);
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  const normText = s => String(s).trim().replace(/^["']+|["']+$/g, "").replace(/[ \t]+/g, " ");
  const normCode = s => String(s).replace(/\s+/g, "");
  const fmt = sec => { sec = Math.max(0, Math.round(sec)); return String(Math.floor(sec / 60)).padStart(2, "0") + ":" + String(sec % 60).padStart(2, "0"); };
  const pctColor = p => p >= 70 ? "var(--good)" : p >= 50 ? "var(--warn)" : "var(--bad)";
  const today = () => new Date().toLocaleDateString(undefined, { day: "numeric", month: "short" }) + " " + new Date().toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" });

  const ICON = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 21.5A2.5 2.5 0 0 1 6.5 19H20v3H6.5"/></svg>',
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/></svg>',
    exam: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 3v3h6V3M9 12l2 2 4-4M9 17h6"/></svg>',
    target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></svg>',
    award: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 8 5-3 5 3-1.5-8"/></svg>'
  };

  // ---------------------------------------------------------------- shell
  const NAV = [
    { id: "", label: "Home", icon: "home" },
    { id: "coursebook", label: "Course Book", icon: "book" },
    { id: "lessons", label: "Lessons", icon: "code" },
    { sep: true },
    { id: "logiscool", label: "Logiscool Exam", icon: "exam" },
    { id: "selftest", label: "Self-Test", icon: "target" },
    { id: "pcep", label: "PCEP Exam Center", icon: "award", pill: "Key" }
  ];
  function renderNav(active) {
    document.getElementById("nav").innerHTML = NAV.map(n => n.sep ? '<div class="sep"></div>' :
      `<a href="#/${n.id}" class="${n.id === active ? "on" : ""}">${ICON[n.icon]}<span>${n.label}</span>${n.pill ? `<span class="pill">${n.pill}</span>` : ""}</a>`).join("");
  }
  document.getElementById("credit").textContent = `Prepared by ${SITE.trainer}`;
  document.getElementById("menuBtn").addEventListener("click", () => document.body.classList.toggle("menu-open"));
  document.getElementById("nav").addEventListener("click", () => document.body.classList.remove("menu-open"));
  app.addEventListener("click", () => document.body.classList.remove("menu-open"));

  // theme
  const themeBtn = document.getElementById("themeBtn");
  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  }
  function applyThemeLabel() { document.getElementById("themeLabel").textContent = currentTheme() === "dark" ? "Light mode" : "Dark mode"; }
  const savedTheme = store.get("theme", null);
  if (savedTheme) document.documentElement.setAttribute("data-theme", savedTheme);
  applyThemeLabel();
  themeBtn.addEventListener("click", () => {
    const next = currentTheme() === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    store.set("theme", next); applyThemeLabel();
  });

  // modal
  function confirmBox(title, text, yesLabel, onYes, noLabel) {
    const m = document.getElementById("modal");
    document.getElementById("modalTitle").textContent = title;
    document.getElementById("modalText").textContent = text;
    const yes = document.getElementById("modalYes"), no = document.getElementById("modalNo");
    yes.textContent = yesLabel; no.textContent = noLabel || "Cancel";
    m.classList.remove("hidden");
    const close = () => { m.classList.add("hidden"); yes.onclick = no.onclick = null; };
    yes.onclick = () => { close(); onYes(); };
    no.onclick = close;
  }

  // ---------------------------------------------------------------- router
  let S = null;        // running quiz session
  let leaving = false;
  function route() {
    if (S && !S.finished && location.hash === S.hash) return;
    if (S && !S.finished && !leaving) {
      const target = location.hash;
      history.replaceState(null, "", S.hash);
      confirmBox("Leave the test?", "Your answers in this test will be lost.", "Leave", () => {
        endSession(); leaving = true; location.hash = target; leaving = false; route();
      }, "Stay");
      return;
    }
    endSession();
    const parts = location.hash.replace(/^#\/?/, "").split("/");
    const page = parts[0] || "";
    renderNav(page);
    window.scrollTo(0, 0);
    if (page === "coursebook") return parts[1] !== undefined ? pageDoc(Number(parts[1])) : pageCoursebook();
    if (page === "lessons") {
      // #/lessons, #/lessons/431, #/lessons/431/5 (old links #/lessons/5 = course 433)
      if (COURSES.includes(parts[1])) return parts[2] ? pageLesson(parts[1], Number(parts[2])) : pageLessons(parts[1]);
      return parts[1] ? pageLesson("433", Number(parts[1])) : pageLessons();
    }
    if (page === "logiscool") return pageExamHub("logiscool");
    if (page === "selftest") return pageExamHub("selftest");
    if (page === "pcep") return pagePcep();
    return pageHome();
  }
  window.addEventListener("hashchange", route);

  // ================================================================ HOME
  function pcepStats() {
    const h = store.get("pcep_history", []);
    const last3 = h.slice(-3);
    const avg = last3.length ? Math.round(last3.reduce((s, x) => s + x.score, 0) / last3.length) : null;
    const best = h.length ? Math.max(...h.map(x => x.score)) : null;
    return { h, avg, best, count: h.length };
  }
  function readiness(avg, count) {
    if (avg === null) return { label: "Not started", tip: "Take your first full mock exam to see where you stand.", color: "var(--muted)" };
    if (count >= 3 && avg >= 850) return { label: "Exam ready", tip: "Excellent! Keep your score above 850 until the exam day.", color: "var(--good)" };
    if (avg >= 700) return { label: "Almost ready", tip: "You pass, but aim for 850+ in at least 3 mocks in a row to be safe.", color: "var(--warn)" };
    return { label: "Keep training", tip: "Practise your weakest block, then try another full mock.", color: "var(--bad)" };
  }

  function pageHome() {
    const name = store.get("name", "");
    const st = pcepStats(), rd = readiness(st.avg, st.count);
    const wrong = store.get("wrong_pcep", []).length;
    const card = (href, icon, title, text, cls) => `
      <a class="card section-card ${cls || ""}" href="${href}">
        <span class="ico">${ICON[icon]}</span><h3>${title}</h3><p class="muted small">${text}</p><span class="go">Open →</span></a>`;
    app.innerHTML = `
      <section class="hero">
        <div class="eyebrow" style="color:var(--yellow)">${esc(SITE.courseTitle)} · ${esc(SITE.trainer)}</div>
        <h1>${name ? `Welcome back, <em>${esc(name)}</em>.` : `Everything you need to <em>pass</em> the Python exams.`}</h1>
        <p>Read the course book, review every lesson, and train for the Logiscool exam and the PCEP-30-02 certification until you're ready.</p>
        <div class="row">
          <a class="btn cta lg" href="#/pcep">Start PCEP training</a>
          <a class="btn ghost lg" href="#/lessons" style="background:transparent;color:#fff;border-color:rgba(255,255,255,.25)">Browse lessons</a>
        </div>
        <div class="code-deco"><b>while</b> not ready:
    practise()
    mock_exam()
<b>print</b>("PCEP passed! 🎉")</div>
      </section>

      <div class="grid two" style="margin-bottom:18px">
        <div class="card">
          <div class="row"><h3>PCEP readiness</h3><span class="spacer"></span><b style="color:${rd.color}">${rd.label}</b></div>
          <div class="stats" style="margin-top:16px">
            <div class="stat"><b>${st.avg ?? "–"}</b><span>avg. of last 3 mocks</span></div>
            <div class="stat"><b>${st.best ?? "–"}</b><span>best score / 1000</span></div>
            <div class="stat"><b>${st.count}</b><span>mocks taken</span></div>
            <div class="stat"><b>${wrong}</b><span>mistakes to review</span></div>
          </div>
          <div class="meter" style="margin-top:16px"><div style="width:${st.avg ? st.avg / 10 : 0}%;background:${rd.color}"></div><span class="mark70"></span></div>
          <p class="muted small" style="margin-top:10px">${rd.tip}</p>
        </div>
        <div class="card">
          <h3>Your name</h3>
          <p class="muted small" style="margin:4px 0 12px">It appears on your results, so you can screenshot them for your trainer.</p>
          <div class="row"><input class="input" id="nameIn" maxlength="40" placeholder="Type your name" value="${esc(name)}" style="flex:1;min-width:180px"><button class="btn primary" id="saveName">Save</button></div>
          <p class="muted small" style="margin-top:12px">Your scores are saved only in this browser.</p>
        </div>
      </div>

      <div class="grid three">
        ${card("#/pcep", "award", "PCEP Exam Center", `Full PCEP-30-02 mock exams (30 items, 40 minutes), practice by block and a ${PCEP.length}-question bank with explanations.`, "featured")}
        ${card("#/coursebook", "book", "Course Book", "The course book and handouts for the sessions we've covered, as PDFs.")}
        ${card("#/lessons", "code", "Lessons", `All ${SITE.lessons.length} lessons of 431, 432 and 433 with the full solution code to read, copy or download.`)}
        ${card("#/logiscool", "exam", "Logiscool Exam", "35 practice questions on the same ideas as the end of course exam: train with explanations or take the 60-minute simulation.")}
        ${card("#/selftest", "target", "Self-Test", "The same exam with new code and numbers. Test yourself and see your score.")}
      </div>`;
    document.getElementById("saveName").addEventListener("click", () => {
      store.set("name", document.getElementById("nameIn").value.trim()); pageHome();
    });
  }

  // ================================================================ COURSE BOOK
  function pageCoursebook() {
    const list = SITE.coursebook || [];
    app.innerHTML = `
      <div class="page-head"><div class="eyebrow">Read</div><h1>Course Book</h1>
        <p class="lead">The course books for Python 431, 432 and 433. Open them here or download them.</p></div>
      ${list.length ? groupCourses(list).map(([course, docs]) => `
        <h2 style="margin:26px 0 14px">${esc(course)}</h2>
        <div class="grid two">${docs.map(({ d, i }) => `
        <div class="card doc-card">
          <div class="doc-ico">PDF</div>
          <div style="flex:1">
            <h3>${esc(d.title)}</h3>
            <p class="muted small" style="margin:4px 0 12px">${esc(d.desc || "")}</p>
            <div class="row"><a class="btn primary sm" href="#/coursebook/${i}">Open</a><a class="btn ghost sm" href="${esc(d.file)}" download>Download</a></div>
          </div>
        </div>`).join("")}</div>`).join("")
      : `<div class="card empty"><div class="big">📚</div><h3>Coming soon</h3><p>Your trainer will upload the course book here.</p></div>`}`;
  }
  function groupCourses(list) {
    const groups = new Map();
    list.forEach((d, i) => {
      const c = d.course || "Course book";
      if (!groups.has(c)) groups.set(c, []);
      groups.get(c).push({ d, i });
    });
    return Array.from(groups.entries());
  }
  function pageDoc(i) {
    const d = (SITE.coursebook || [])[i];
    if (!d) return pageCoursebook();
    renderNav("coursebook");
    app.innerHTML = `
      <div class="row" style="margin-bottom:16px">
        <a class="btn ghost sm" href="#/coursebook">← Course Book</a>
        <h2 style="margin-left:6px">${esc(d.title)}</h2><span class="spacer"></span>
        <a class="btn ghost sm" href="${esc(d.file)}" target="_blank" rel="noopener">Open in new tab</a>
        <a class="btn primary sm" href="${esc(d.file)}" download>Download</a>
      </div>
      <iframe class="viewer" src="${esc(d.file)}" title="${esc(d.title)}"></iframe>
      <p class="muted small" style="margin-top:8px">If the PDF doesn't show on your phone, use “Open in new tab”.</p>`;
  }

  // ================================================================ LESSONS
  const COURSES = ["431", "432", "433"];
  const COURSE_NAMES = { "431": "Python 431 · Basics", "432": "Python 432 · Intermediate", "433": "Python 433 · PCEP" };
  function pageLessons(course) {
    if (!COURSES.includes(course)) course = store.get("lesson_course", "433");
    if (!COURSES.includes(course)) course = "433";
    store.set("lesson_course", course);
    const list = SITE.lessons.filter(l => (l.course || "433") === course);
    app.innerHTML = `
      <div class="page-head"><div class="eyebrow">Review</div><h1>Lessons</h1>
        <p class="lead">Every lesson of Python 431, 432 and 433, with the full solution code. Read it, copy it into PyCharm, or download the file.</p></div>
      <div class="tabs" role="tablist">${COURSES.map(c => `
        <a role="tab" class="tab${c === course ? " on" : ""}" aria-selected="${c === course}" href="#/lessons/${c}">
          <b>${c}</b><span>${SITE.lessons.filter(l => (l.course || "433") === c).length} lessons</span></a>`).join("")}</div>
      <h2 class="tab-title">${COURSE_NAMES[course]}</h2>
      <div class="grid three">${list.map(l => `
        <div class="card lesson-card">
          <div class="lesson-num">LESSON ${String(l.n).padStart(2, "0")}</div>
          <h3>${esc(l.title)}</h3>
          <div class="chips">${l.topics.map(t => `<span class="chip">${esc(t)}</span>`).join("")}</div>
          <div class="row">
            <a class="btn primary sm" href="#/lessons/${course}/${l.n}">View code</a>
            <a class="btn ghost sm" href="${esc(l.file)}" download>Download</a>
          </div>
        </div>`).join("")}</div>`;
  }
  function pageLesson(course, n) {
    const l = SITE.lessons.find(x => (x.course || "433") === course && x.n === n);
    if (!l) return pageLessons(course);
    renderNav("lessons");
    const b = course === "433" ? BLOCKS[l.block] : null;
    app.innerHTML = `
      <div class="row" style="margin-bottom:14px"><a class="btn ghost sm" href="#/lessons/${course}">← All ${course} lessons</a></div>
      <div class="page-head"><div class="eyebrow">Python ${course} · Lesson ${l.n}</div><h1>${esc(l.title)}</h1>
        <div class="chips" style="margin-top:12px">${l.topics.map(t => `<span class="chip">${esc(t)}</span>`).join("")}</div></div>
      <div class="row" style="margin-bottom:14px">
        <button class="btn ghost sm" id="copyBtn">Copy code</button>
        <a class="btn ghost sm" href="${esc(l.file)}" download>Download .py</a>
        ${l.extra ? `<a class="btn ghost sm" href="${esc(l.extra.url)}" target="_blank" rel="noopener">${esc(l.extra.label)}</a>` : ""}
        <span class="spacer"></span>
        ${b ? `<button class="btn cta sm" id="practiceBtn">Practise PCEP block ${l.block}: ${b.short}</button>` : ""}
      </div>
      <pre class="code-view"><code class="language-python" id="codeBox">Loading…</code></pre>`;
    const box = document.getElementById("codeBox");
    fetch(l.file).then(r => { if (!r.ok) throw new Error(); return r.text(); }).then(t => {
      box.textContent = t;
      if (window.Prism) Prism.highlightElement(box);
      document.getElementById("copyBtn").onclick = () => {
        navigator.clipboard.writeText(t).then(() => { document.getElementById("copyBtn").textContent = "Copied ✓"; });
      };
    }).catch(() => { box.textContent = "The code could not be loaded here. Use the Download button."; });
    const pb = document.getElementById("practiceBtn");
    if (pb) pb.onclick = () => startPractice(PCEP.filter(q => q.sec === l.block), `PCEP practice · Block ${l.block}`, "#/pcep");
  }

  // ================================================================ EXAM HUBS (Logiscool + self-test)
  function pageExamHub(kind) {
    const isL = kind === "logiscool";
    const bank = isL ? LGS : SELF;
    const best = m => store.get(`best_${kind}_${m}`, null);
    app.innerHTML = `
      <div class="page-head"><div class="eyebrow">${isL ? "Practice for the end of course exam" : "Test yourself"}</div>
        <h1>${isL ? "Logiscool Exam" : "Self-Test"}</h1>
        <p class="lead">${isL ? "35 practice questions that test the same ideas as our end of course exam, with the correct answers and explanations. The questions in the real exam are different, so understand each answer, don't memorise it." :
          "Another version with new code and new numbers. It tests the same ideas, so it shows whether you really understand them."}
          You need 70% to pass.</p></div>
      <div class="grid two">
        <div class="card mode-card">
          <span class="chip blue" style="align-self:flex-start">Training</span>
          <h2>Learn with explanations</h2>
          <p class="muted">Answer a question, press Check, and see right away if you were right and why. Try again as many times as you want.</p>
          <p class="small muted">${best("train") !== null ? `Your best first-try score: <b>${best("train")}%</b>` : "&nbsp;"}</p>
          <div class="row"><button class="btn primary" data-start="train">Start training</button>
            <label class="small muted row" style="gap:6px"><input type="checkbox" id="shuf"> Shuffle questions</label></div>
        </div>
        <div class="card mode-card">
          <span class="chip yellow" style="align-self:flex-start">Exam simulation</span>
          <h2>60 minutes, like the real exam</h2>
          <p class="muted">${bank.length} questions, no help during the test. You get your score, your weak topics and a full review at the end.</p>
          <p class="small muted">${best("exam") !== null ? `Your best exam score: <b>${best("exam")}%</b>` : "&nbsp;"}</p>
          <div class="row"><button class="btn cta" data-start="exam">Start the exam</button></div>
        </div>
      </div>`;
    app.querySelectorAll("[data-start]").forEach(b => b.addEventListener("click", () => {
      const mode = b.dataset.start;
      const shuf = document.getElementById("shuf").checked && mode === "train";
      startSession({
        kind, hash: "#/" + kind, title: isL ? "Logiscool Exam" : "Self-Test", mode,
        items: (shuf ? shuffle(bank) : bank).map(q => ({ q })), limit: mode === "exam" ? 60 * 60 : 0,
        bestKey: `best_${kind}_${mode}`, wrongKey: "wrong_" + kind, scoring: "percent"
      });
    }));
  }

  // ================================================================ PCEP CENTER
  function pagePcep() {
    const st = pcepStats(), rd = readiness(st.avg, st.count);
    const wrongIds = store.get("wrong_pcep", []);
    const counts = b => PCEP.filter(q => q.sec === b).length;
    app.innerHTML = `
      <div class="page-head"><div class="eyebrow">PCEP-30-02 · Certified Entry-Level Python Programmer</div>
        <h1>PCEP Exam Center</h1>
        <p class="lead">Train until the real exam feels easy. Every mock exam takes new questions from a bank of ${PCEP.length}, with the same blocks, weights, time and question types as PCEP-30-02.</p></div>

      <div class="card mock-card" style="margin-bottom:18px">
        <div>
          <span class="chip yellow">Full exam simulation</span>
          <h2 style="margin:12px 0 8px">PCEP-30-02 mock exam</h2>
          <p>Exactly like the real test: 4 blocks in order, single-choice, multiple-choice, drag & drop, gap fill and code insertion items. You can mark items for review and change your answers until you end the exam.</p>
          <div class="row" style="margin-top:20px"><button class="btn cta lg" id="mockBtn">Start mock exam</button></div>
        </div>
        <div class="facts">
          <div class="fact"><b>30</b><span>items</span></div>
          <div class="fact"><b>40 min</b><span>exam time</span></div>
          <div class="fact"><b>1000</b><span>points in total</span></div>
          <div class="fact"><b>700</b><span>points to pass (70%)</span></div>
        </div>
      </div>

      <div class="grid two" style="margin-bottom:18px">
        <div class="card">
          <h3>Practise by block</h3>
          <p class="muted small" style="margin:4px 0 14px">Instant feedback and an explanation after every question.</p>
          <div class="grid" style="gap:10px">${[1, 2, 3, 4].map(b => `
            <button class="block-btn" data-block="${b}"><b>Block ${b} · ${BLOCKS[b].short}</b>
              <span>${BLOCKS[b].weight}% of the exam · ${BLOCKS[b].items} items · ${counts(b)} practice questions</span></button>`).join("")}
          </div>
        </div>
        <div class="stack">
          <div class="card">
            <h3>Quick drill</h3>
            <p class="muted small" style="margin:4px 0 14px">10 random questions from all blocks, with explanations. Perfect for 10 minutes a day.</p>
            <button class="btn primary" id="drillBtn">Start a 10-question drill</button>
          </div>
          <div class="card">
            <h3>My mistakes</h3>
            <p class="muted small" style="margin:4px 0 14px">${wrongIds.length ? `${wrongIds.length} question${wrongIds.length > 1 ? "s" : ""} you got wrong. When you answer one correctly, it leaves this list.` : "Questions you get wrong in mocks and practice will collect here."}</p>
            <button class="btn ghost" id="mistakesBtn" ${wrongIds.length ? "" : "disabled"}>Review my mistakes</button>
          </div>
        </div>
      </div>

      <div class="grid two">
        <div class="card">
          <div class="row"><h3>My mock exams</h3><span class="spacer"></span><b style="color:${rd.color}">${rd.label}</b></div>
          ${st.h.length ? `
            <table class="history" style="margin-top:12px"><thead><tr><th>Date</th><th>Score</th><th>B1</th><th>B2</th><th>B3</th><th>B4</th><th></th></tr></thead><tbody>
            ${st.h.slice(-8).reverse().map(x => `<tr><td>${esc(x.date)}</td><td><b>${x.score}</b></td>${x.blocks.map(p => `<td style="color:${pctColor(p)}">${p}%</td>`).join("")}
              <td class="${x.score >= 700 ? "tag-pass" : "tag-fail"}">${x.score >= 700 ? "PASS" : "FAIL"}</td></tr>`).join("")}
            </tbody></table>
            <p class="muted small" style="margin-top:10px">${rd.tip}</p>`
          : `<p class="muted small" style="margin-top:8px">No mock exams yet. Your results will appear here.</p>`}
        </div>
        <div class="card">
          <h3>About the exam</h3>
          <details class="info" open><summary>Format</summary><ul>
            <li>30 items in 40 minutes (plus about 5 minutes for the agreement and tutorial).</li>
            <li>Item types: single-choice, multiple-choice, drag & drop, gap fill, code insertion.</li>
            <li>Items are worth 20, 30 or 40 points. Maximum 1000 points, you pass with 700 (70%).</li>
            <li>Multiple-choice items tell you how many answers to select.</li>
          </ul></details>
          ${[1, 2, 3, 4].map(b => `<details class="info"><summary>Block ${b}: ${BLOCKS[b].name} (${BLOCKS[b].weight}%, ${BLOCKS[b].items} items)</summary><ul>
            ${BLOCKS[b].topics.map(t => `<li>${esc(t)}</li>`).join("")}</ul></details>`).join("")}
          <details class="info"><summary>Tips for the exam day</summary><ul>
            <li>About 80 seconds per item. Don't get stuck: mark it for review and move on.</li>
            <li>Trace the code on paper line by line, and write down the value of every variable.</li>
            <li>Watch out for: <code>input()</code> returns a string, <code>//</code> rounds down, <code>=</code> doesn't copy a list, the order of except branches.</li>
            <li>Answer every item: there's no penalty for a wrong answer.</li>
          </ul></details>
        </div>
      </div>`;

    document.getElementById("mockBtn").onclick = pcepIntro;
    app.querySelectorAll("[data-block]").forEach(b => b.onclick = () => {
      const n = Number(b.dataset.block);
      startPractice(PCEP.filter(q => q.sec === n), `PCEP practice · Block ${n}`, "#/pcep", true);
    });
    document.getElementById("drillBtn").onclick = () => startPractice(shuffle(PCEP).slice(0, 10), "PCEP quick drill", "#/pcep");
    document.getElementById("mistakesBtn").onclick = () => startPractice(PCEP.filter(q => wrongIds.includes(q.id)), "My PCEP mistakes", "#/pcep");
  }

  function startPractice(list, title, hash, doShuffle) {
    startSession({
      kind: "pcep-practice", hash, title, mode: "train",
      items: (doShuffle ? shuffle(list) : list).map(q => ({ q })), limit: 0, wrongKey: "wrong_pcep", scoring: "percent"
    });
  }

  function buildMock() {
    const items = [];
    [1, 2, 3, 4].forEach(b => {
      const pool = shuffle(PCEP.filter(q => q.sec === b));
      const n = BLOCKS[b].items;
      // at least 2 interactive items (not single choice) per block, like the real exam
      const inter = pool.filter(q => q.type !== "single").slice(0, 2);
      const rest = pool.filter(q => !inter.includes(q)).slice(0, n - inter.length);
      const picked = shuffle(inter.concat(rest));
      const byDiff = picked.slice().sort((a, c) => c.diff - a.diff);
      const pts = BLOCKS[b].pts.slice().sort((a, c) => c - a);
      const ptsOf = new Map(byDiff.map((q, k) => [q, pts[k]]));
      picked.forEach(q => items.push({ q, pts: ptsOf.get(q), block: b }));
    });
    return items;
  }

  function pcepIntro() {
    const name = store.get("name", "");
    document.body.classList.add("exam-mode");
    app.innerHTML = `
      <div class="xbar"><div class="xname">PCEP-30-02 Practice Exam<small>Certified Entry-Level Python Programmer</small></div></div>
      <div class="xbody">
        <div class="card stack">
          <h2>Before you start</h2>
          <ul style="margin:0;padding-left:20px;line-height:1.9">
            <li>The exam has <b>30 items</b> in <b>4 blocks</b>. You have <b>40 minutes</b>.</li>
            <li>Items are worth 20, 30 or 40 points (1000 in total). You need <b>700 points</b> to pass.</li>
            <li>Use <b>Next</b> and <b>Previous</b> to move between items. You can change your answers until you end the exam.</li>
            <li>Not sure? Press <b>Mark for review</b> and come back later from the <b>Review</b> screen.</li>
            <li>For multiple-choice items, the question tells you how many answers to select.</li>
            <li>For drag & drop items, tap (or drag) an answer, then tap the place where it goes.</li>
            <li>When the time is up, the exam ends automatically.</li>
          </ul>
          <div class="field"><label for="xName">Your name</label><input id="xName" class="input" value="${esc(name)}" placeholder="Type your name" style="max-width:360px"></div>
          <div class="row"><button class="btn ghost" id="xBack">Back</button><button class="btn cta lg" id="xGo">Start the exam</button></div>
        </div>
      </div>`;
    document.getElementById("xBack").onclick = () => { document.body.classList.remove("exam-mode"); pagePcep(); };
    document.getElementById("xGo").onclick = () => {
      store.set("name", document.getElementById("xName").value.trim());
      startSession({ kind: "pcep", hash: "#/pcep", title: "PCEP-30-02 Practice Exam", mode: "exam", items: buildMock(),
        limit: 40 * 60, wrongKey: "wrong_pcep", scoring: "points" });
    };
  }

  // ================================================================ SESSION ENGINE
  function prep(q) {
    const p = {};
    if (q.type === "single" || q.type === "multi") p.opt = shuffle(range(q.options.length));
    if (q.type === "group") p.items = shuffle(range(q.items.length));
    if (q.type === "gap" && q.bank) p.bank = shuffle(q.bank);
    return p;
  }
  function initResp(q) {
    switch (q.type) {
      case "single": return null;
      case "multi": return [];
      case "text": return "";
      case "gap": return q.gaps.map(() => "");
      case "order": { let a = shuffle(range(q.items.length)), g = 0; while (a.every((v, k) => v === k) && g++ < 20) a = shuffle(a); return { arr: a, touched: false }; }
      case "group": return q.items.map(() => null);
    }
  }
  function answered(q, r) {
    switch (q.type) {
      case "single": return r !== null;
      case "multi": return r.length > 0;
      case "text": return r.trim() !== "";
      case "gap": return r.every(v => String(v).trim() !== "");
      case "order": return r.touched;
      case "group": return r.every(v => v !== null);
    }
  }
  function correct(q, r) {
    switch (q.type) {
      case "single": return r === q.answer;
      case "multi": { const a = q.answer.slice().sort(), b = r.slice().sort(); return a.length === b.length && a.every((v, k) => v === b[k]); }
      case "text": return q.answer.some(a => normText(a) === normText(r));
      case "gap": return q.gaps.every((alts, k) => alts.some(a => normCode(a) === normCode(r[k])));
      case "order": return r.arr.every((v, k) => v === k);
      case "group": return q.items.every((it, k) => r[k] === it[1]);
    }
  }
  function correctText(q) {
    switch (q.type) {
      case "single": return q.options[q.answer];
      case "multi": return q.answer.map(a => q.options[a]).join("\n");
      case "text": return q.answer[0];
      case "gap": return q.gaps.map((g, k) => (q.gaps.length > 1 ? `gap ${k + 1}: ` : "") + g[0]).join("\n");
      case "order": return q.items.join("\n");
      case "group": return q.groups.map((g, gi) => g + ": " + q.items.filter(x => x[1] === gi).map(x => x[0].replace(/\n/g, "; ")).join(", ")).join("\n");
    }
  }
  function yourText(q, r) {
    if (!answered(q, r)) return "(no answer)";
    switch (q.type) {
      case "single": return q.options[r];
      case "multi": return r.slice().sort().map(a => q.options[a]).join("\n");
      case "text": return r.trim();
      case "gap": return r.map((v, k) => (r.length > 1 ? `gap ${k + 1}: ` : "") + v).join("\n");
      case "order": return r.arr.map(k => q.items[k]).join("\n");
      case "group": return q.groups.map((g, gi) => g + ": " + q.items.filter((x, k) => r[k] === gi).map(x => x[0].replace(/\n/g, "; ")).join(", ")).join("\n");
    }
  }
  function instruction(q) {
    switch (q.type) {
      case "single": return "Select one answer.";
      case "multi": return q.pick ? `Select ${NUMS[q.pick] || q.pick} answers.` : "Select all correct answers.";
      case "text": return "Type the exact output.";
      case "gap": return q.bank ? "Drag (or tap) an item into the gap." : "Type the missing code into the gap.";
      case "order": return "Use the arrows (or drag) to put the items in the correct order.";
      case "group": return "Drag (or tap) every item into the correct group.";
    }
  }
  const typeLabel = q => q.type === "gap" && q.bank ? TYPE_LABEL.gapbank : TYPE_LABEL[q.type];

  let timerId = null;
  function startSession(cfg) {
    S = Object.assign({ i: 0, start: Date.now(), finished: false }, cfg);
    S.items.forEach(it => { it.prep = prep(it.q); });
    S.resp = S.items.map(it => initResp(it.q));
    S.checked = S.items.map(() => false);
    S.first = S.items.map(() => null);
    S.flag = S.items.map(() => false);
    S.sel = null;       // selected token for tap-to-place
    S.view = "q";       // q | review
    if (location.hash !== S.hash) { leaving = true; location.hash = S.hash; setTimeout(() => { leaving = false; }, 0); }
    if (S.mode === "exam") document.body.classList.add("exam-mode");
    if (S.limit) { clearInterval(timerId); timerId = setInterval(tick, 1000); }
    render();
  }
  function endSession() {
    clearInterval(timerId); timerId = null;
    document.body.classList.remove("exam-mode");
    S = null;
  }
  function tick() {
    if (!S || S.finished) return;
    const left = S.limit - (Date.now() - S.start) / 1000;
    const el = document.getElementById("xTimer");
    if (el) { el.textContent = "⏱ " + fmt(left); el.classList.toggle("low", left < 300); }
    if (left <= 0) finish(true);
  }

  function render() {
    if (S.view === "review") return renderReview();
    const it = S.items[S.i], q = it.q, r = S.resp[S.i];
    const locked = S.mode === "train" && S.checked[S.i];
    const html = questionHTML(q, r, it.prep, locked);
    const n = S.items.length;

    if (S.mode === "exam") {
      const block = it.block ? `Block ${it.block} · ` : "";
      app.innerHTML = `
        <div class="xbar">
          <div class="xname">${esc(S.title)}<small>${block}${esc(BLOCKS[it.block] ? BLOCKS[it.block].short : (q.topicName || ""))}</small></div>
          <span class="xcount"><span class="lbl">Item </span>${S.i + 1}<span class="lbl"> of</span><span class="sl">/</span>${n}</span>
          <span class="xtimer" id="xTimer">⏱ --:--</span>
        </div>
        <div class="xbody">
          <div class="progress"><div style="width:${((S.i + 1) / n) * 100}%"></div></div>
          <div class="card">
            <div class="q-meta"><span class="chip blue">${typeLabel(q)}</span>${it.pts ? `<span class="pts">${it.pts} points</span>` : ""}</div>
            ${html}
          </div>
        </div>
        <div class="xfoot">
          <button class="btn ghost" id="bPrev" ${S.i === 0 ? "disabled" : ""}>←<span class="lbl"> Previous</span></button>
          <button class="btn ghost flag-btn ${S.flag[S.i] ? "on" : ""}" id="bFlag">⚑<span class="lbl"> ${S.flag[S.i] ? "Marked" : "Mark for review"}</span></button>
          <span class="spacer"></span>
          <button class="btn ghost" id="bReview">Review</button>
          ${S.i < n - 1 ? `<button class="btn primary" id="bNext">Next →</button>` : `<button class="btn cta" id="bReview2">Finish</button>`}
        </div>`;
      tick();
    } else {
      const ok = locked && correct(q, r);
      app.innerHTML = `
        <div class="q-wrap">
          <div class="q-top"><button class="btn ghost sm" id="bQuit">✕ Quit</button><span class="title">${esc(S.title)}</span><span class="spacer"></span>
            <span class="muted small">Question ${S.i + 1} of ${n} · ${S.checked.filter(Boolean).length} checked</span></div>
          <div class="progress"><div style="width:${((S.i + 1) / n) * 100}%"></div></div>
          <div class="card">
            <div class="q-meta"><span class="chip blue">${typeLabel(q)}</span><span class="chip">${esc(q.topicName || q.topic)}</span>${q.sec ? `<span class="chip">Block ${q.sec}</span>` : ""}</div>
            ${html}
            ${locked ? `<div class="fb ${ok ? "ok" : "no"}"><div class="verdict">${ok ? "✔ Correct!" : "✘ Not quite."}</div>
              ${ok ? "" : `<div class="correct"><b>Correct answer:</b> <span class="mono" style="white-space:pre-wrap">${esc(correctText(q))}</span></div>`}
              <div>${q.explain}</div></div>` : ""}
            <div class="q-actions">
              <button class="btn ghost" id="bPrev" ${S.i === 0 ? "disabled" : ""}>← Back</button>
              <span class="spacer"></span>
              ${!locked ? `<button class="btn primary" id="bCheck" ${answered(q, r) ? "" : "disabled"}>Check</button>`
                : `${ok ? "" : `<button class="btn ghost" id="bRetry">Try again</button>`}<button class="btn primary" id="bNext">${S.i === n - 1 ? "See results" : "Next →"}</button>`}
            </div>
            <div class="navgrid">${S.items.map((x, k) => {
              let c = S.checked[k] ? (S.first[k] ? "right" : "wrong") : (answered(x.q, S.resp[k]) ? "answered" : "");
              return `<button class="${c} ${k === S.i ? "cur" : ""}" data-go="${k}">${k + 1}</button>`;
            }).join("")}</div>
          </div>
        </div>`;
    }
    wire(q, it, locked);
  }

  // ---------- question body ----------
  function questionHTML(q, r, p, locked) {
    let code = "";
    if (q.code) {
      let c = esc(q.code);
      if (q.type === "gap") {
        q.gaps.forEach((alts, k) => {
          const mark = `[[${k + 1}]]`;
          let rep;
          if (q.bank) {
            const v = r[k];
            let cls = v ? "" : "empty";
            if (locked) cls = alts.some(a => normCode(a) === normCode(v)) ? "right" : "wrong";
            if (!locked && S.sel !== null) cls += " target";
            rep = `<span class="slot ${cls}" data-slot="${k}">${v ? esc(v) : "&nbsp;?&nbsp;"}</span>`;
          } else {
            rep = `<input class="gap-input" data-gap="${k}" autocomplete="off" autocapitalize="off" spellcheck="false" ${locked ? "disabled" : ""}>`;
          }
          c = c.replace(mark, rep);
        });
      }
      code = `<pre class="q-code">${c}</pre>`;
    }
    let body = "";
    if (q.type === "single" || q.type === "multi") {
      body = `<div class="options">${p.opt.map((o, k) => {
        const on = q.type === "single" ? r === o : r.includes(o);
        let cls = on ? "on" : "";
        if (locked) { const right = q.type === "single" ? q.answer === o : q.answer.includes(o); if (right) cls = "right"; else if (on) cls = "wrong"; }
        return `<button class="opt ${q.type} ${cls}" data-o="${o}" ${locked ? "disabled" : ""}><span class="mark">${q.type === "single" ? "●" : "✓"}</span><span class="letter">${"ABCDEFGH"[k]}.</span><span class="txt">${esc(q.options[o])}</span></button>`;
      }).join("")}</div>`;
    } else if (q.type === "text") {
      body = `<input class="text-answer" id="textIn" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type the output here" ${locked ? "disabled" : ""}>`;
    } else if (q.type === "gap" && q.bank) {
      body = `<div class="drop-hint">Answers:</div><div class="bank">${p.bank.map(t =>
        `<button class="token ${S.sel === t ? "sel" : ""}" draggable="${!locked}" data-tok="${esc(t)}" ${locked ? "disabled" : ""}>${esc(t)}</button>`).join("")}</div>`;
    } else if (q.type === "order") {
      body = `<div class="order-list" id="orderList">${r.arr.map((idx, pos) => {
        const cls = locked ? (idx === pos ? "right" : "wrong") : "";
        return `<div class="order-item ${cls}" draggable="${!locked}" data-pos="${pos}"><span class="num">${pos + 1}</span><span class="txt">${esc(q.items[idx])}</span>
          <span class="arrows"><button data-mv="${pos}" data-d="-1" ${locked || pos === 0 ? "disabled" : ""} aria-label="Up">▲</button><button data-mv="${pos}" data-d="1" ${locked || pos === r.arr.length - 1 ? "disabled" : ""} aria-label="Down">▼</button></span></div>`;
      }).join("")}</div>`;
    } else if (q.type === "group") {
      const tok = k => {
        let cls = S.sel === k ? "sel" : "";
        if (locked) cls = r[k] === q.items[k][1] ? "right" : "wrong";
        return `<button class="token ${cls}" draggable="${!locked}" data-item="${k}" ${locked ? "disabled" : ""}><pre>${esc(q.items[k][0])}</pre></button>`;
      };
      const pool = p.items.filter(k => r[k] === null);
      body = `${locked ? "" : `<div class="pool" data-box="-1"><div class="pool-label">Items</div><div class="bank">${pool.map(tok).join("") || '<span class="muted small">All items placed ✓</span>'}</div></div>`}
        <div class="groups g${q.groups.length}">${q.groups.map((g, gi) => `
          <div class="gbox ${!locked && S.sel !== null ? "target" : ""}" data-box="${gi}"><h4>${esc(g)}</h4><div class="bank">${p.items.filter(k => r[k] === gi).map(tok).join("")}</div></div>`).join("")}</div>`;
    }
    return `<div class="q-text">${q.q}</div><div class="instr">${instruction(q)}</div>${code}${body}`;
  }

  // ---------- events ----------
  function wire(q, it, locked) {
    const r = () => S.resp[S.i];
    const rerender = () => render();
    const on = (id, fn) => { const el = document.getElementById(id); if (el) el.onclick = fn; };

    // text inputs
    const tIn = document.getElementById("textIn");
    if (tIn) {
      tIn.value = r();
      tIn.oninput = e => { S.resp[S.i] = e.target.value; const c = document.getElementById("bCheck"); if (c) c.disabled = !answered(q, r()); };
      tIn.onkeydown = e => { if (e.key === "Enter") { const b = document.getElementById("bCheck") || document.getElementById("bNext"); if (b && !b.disabled) b.click(); } };
    }
    app.querySelectorAll("[data-gap]").forEach(inp => {
      const k = Number(inp.dataset.gap);
      inp.value = r()[k];
      inp.oninput = e => { r()[k] = e.target.value; const c = document.getElementById("bCheck"); if (c) c.disabled = !answered(q, r()); };
      inp.onkeydown = e => { if (e.key === "Enter") { const b = document.getElementById("bCheck") || document.getElementById("bNext"); if (b && !b.disabled) b.click(); } };
    });

    if (!locked) {
      // choices
      app.querySelectorAll(".opt").forEach(b => b.onclick = () => {
        const o = Number(b.dataset.o);
        if (q.type === "single") S.resp[S.i] = o;
        else { const a = r(), k = a.indexOf(o); if (k >= 0) a.splice(k, 1); else a.push(o); }
        rerender();
      });
      // gap bank: tap a token, then tap a slot (or drag)
      app.querySelectorAll("[data-tok]").forEach(t => {
        t.onclick = () => { S.sel = S.sel === t.dataset.tok ? null : t.dataset.tok; rerender(); };
        t.ondragstart = e => { e.dataTransfer.setData("text/plain", "tok:" + t.dataset.tok); };
      });
      app.querySelectorAll("[data-slot]").forEach(s => {
        const k = Number(s.dataset.slot);
        s.onclick = () => { if (S.sel !== null) { r()[k] = S.sel; S.sel = null; } else r()[k] = ""; rerender(); };
        s.ondragover = e => e.preventDefault();
        s.ondrop = e => { e.preventDefault(); const d = e.dataTransfer.getData("text/plain"); if (d.startsWith("tok:")) { r()[k] = d.slice(4); S.sel = null; rerender(); } };
      });
      // order
      app.querySelectorAll("[data-mv]").forEach(b => b.onclick = () => {
        const pos = Number(b.dataset.mv), d = Number(b.dataset.d), a = r().arr;
        [a[pos], a[pos + d]] = [a[pos + d], a[pos]]; r().touched = true; rerender();
      });
      app.querySelectorAll(".order-item[draggable='true']").forEach(el => {
        el.ondragstart = e => { e.dataTransfer.setData("text/plain", "pos:" + el.dataset.pos); el.classList.add("dragging"); };
        el.ondragend = () => el.classList.remove("dragging");
        el.ondragover = e => e.preventDefault();
        el.ondrop = e => {
          e.preventDefault(); const d = e.dataTransfer.getData("text/plain"); if (!d.startsWith("pos:")) return;
          const from = Number(d.slice(4)), to = Number(el.dataset.pos), a = r().arr;
          const [m] = a.splice(from, 1); a.splice(to, 0, m); r().touched = true; rerender();
        };
      });
      // group: tap an item, then tap a box (or drag)
      app.querySelectorAll("[data-item]").forEach(t => {
        t.onclick = e => {
          e.stopPropagation();
          const k = Number(t.dataset.item);
          if (S.sel === k) S.sel = null;
          else if (S.sel !== null && r()[k] !== null) { r()[S.sel] = r()[k]; S.sel = null; }  // tapped inside a box: put the selected item there
          else S.sel = k;
          rerender();
        };
        t.ondragstart = e => { e.dataTransfer.setData("text/plain", "item:" + t.dataset.item); };
      });
      app.querySelectorAll("[data-box]").forEach(bx => {
        const gi = Number(bx.dataset.box);
        bx.onclick = () => { if (S.sel === null) return; r()[S.sel] = gi === -1 ? null : gi; S.sel = null; rerender(); };
        bx.ondragover = e => e.preventDefault();
        bx.ondrop = e => { e.preventDefault(); const d = e.dataTransfer.getData("text/plain"); if (d.startsWith("item:")) { r()[Number(d.slice(5))] = gi === -1 ? null : gi; S.sel = null; rerender(); } };
      });
    }

    // navigation
    const go = k => { S.i = k; S.sel = null; S.view = "q"; rerender(); window.scrollTo(0, 0); };
    on("bPrev", () => go(S.i - 1));
    app.querySelectorAll("[data-go]").forEach(b => b.onclick = () => go(Number(b.dataset.go)));
    if (S.mode === "exam") {
      on("bNext", () => go(S.i + 1));
      on("bFlag", () => { S.flag[S.i] = !S.flag[S.i]; rerender(); });
      on("bReview", () => { S.view = "review"; rerender(); });
      on("bReview2", () => { S.view = "review"; rerender(); });
    } else {
      on("bQuit", () => confirmBox("Quit this practice?", "You can see your results so far, or leave without them.", "See results", () => finish(false), "Keep going"));
      on("bCheck", () => {
        S.checked[S.i] = true;
        if (S.first[S.i] === null) S.first[S.i] = correct(q, r());
        rerender();
      });
      on("bRetry", () => { S.checked[S.i] = false; S.resp[S.i] = initResp(q); it.prep = prep(q); rerender(); });
      on("bNext", () => { if (S.i === S.items.length - 1) finish(false); else go(S.i + 1); });
    }
  }

  // ---------- review screen (exam mode) ----------
  function renderReview() {
    const n = S.items.length;
    const un = S.items.filter((x, k) => !answered(x.q, S.resp[k])).length;
    const fl = S.flag.filter(Boolean).length;
    app.innerHTML = `
      <div class="xbar"><div class="xname">${esc(S.title)}<small>Review your answers</small></div>
        <span class="xcount">${n - un} of ${n} answered</span><span class="xtimer" id="xTimer">⏱ --:--</span></div>
      <div class="xbody">
        <div class="card stack">
          <h2>Review</h2>
          <p class="muted">Click an item to go back to it. ${un ? `<b style="color:var(--bad)">${un} unanswered</b>` : "All items are answered."} ${fl ? ` · <b style="color:var(--warn)">${fl} marked for review</b>` : ""}</p>
          <div class="review-grid">${S.items.map((x, k) => {
            const a = answered(x.q, S.resp[k]);
            return `<button class="review-cell ${a ? "" : "un"} ${S.flag[k] ? "fl" : ""}" data-go="${k}"><b>Item ${k + 1}${S.flag[k] ? " ⚑" : ""}</b>
              <span>${a ? "Answered" : "Not answered"}${x.block ? ` · Block ${x.block}` : ""}</span></button>`;
          }).join("")}</div>
          <div class="row" style="margin-top:8px">
            <button class="btn ghost" id="rBack">Back to the items</button>
            ${fl ? `<button class="btn ghost" id="rFlag">Go to first marked</button>` : ""}
            ${un ? `<button class="btn ghost" id="rUn">Go to first unanswered</button>` : ""}
            <span class="spacer"></span>
            <button class="btn cta" id="rEnd">End exam</button>
          </div>
        </div>
      </div>`;
    tick();
    const go = k => { S.i = k; S.view = "q"; render(); window.scrollTo(0, 0); };
    app.querySelectorAll("[data-go]").forEach(b => b.onclick = () => go(Number(b.dataset.go)));
    document.getElementById("rBack").onclick = () => go(S.i);
    const rf = document.getElementById("rFlag"); if (rf) rf.onclick = () => go(S.flag.indexOf(true));
    const ru = document.getElementById("rUn"); if (ru) ru.onclick = () => go(S.items.findIndex((x, k) => !answered(x.q, S.resp[k])));
    document.getElementById("rEnd").onclick = () => confirmBox("End the exam?",
      un ? `You still have ${un} unanswered item${un > 1 ? "s" : ""}. After you end the exam, you can't change your answers.` : "After you end the exam, you can't change your answers.",
      "End exam", () => finish(false));
  }

  // ================================================================ RESULTS
  function finish(timeUp) {
    if (!S || S.finished) return;
    clearInterval(timerId); timerId = null;
    S.finished = true; S.end = Date.now();
    const res = S.items.map((it, k) => S.mode === "train" ? S.first[k] === true : correct(it.q, S.resp[k]));
    S.res = res;
    const attempted = S.items.map((it, k) => S.mode === "exam" || S.first[k] !== null);

    // mistakes list
    if (S.wrongKey) {
      const set = new Set(store.get(S.wrongKey, []));
      S.items.forEach((it, k) => { if (!attempted[k]) return; if (res[k]) set.delete(it.q.id); else set.add(it.q.id); });
      store.set(S.wrongKey, Array.from(set));
    }

    let summary;
    if (S.scoring === "points") {
      const score = S.items.reduce((s, it, k) => s + (res[k] ? it.pts : 0), 0);
      const blocks = [1, 2, 3, 4].map(b => {
        const its = S.items.map((it, k) => ({ it, k })).filter(x => x.it.block === b);
        const max = its.reduce((s, x) => s + x.it.pts, 0), got = its.reduce((s, x) => s + (res[x.k] ? x.it.pts : 0), 0);
        return { b, got, max, pct: Math.round(got / max * 100) };
      });
      const h = store.get("pcep_history", []);
      h.push({ date: today(), score, blocks: blocks.map(x => x.pct) });
      store.set("pcep_history", h.slice(-30));
      summary = { score, max: 1000, pct: Math.round(score / 10), pass: score >= 700, blocks };
    } else {
      const done = attempted.filter(Boolean).length || 1;
      const score = res.filter(Boolean).length;
      const total = S.mode === "train" ? done : S.items.length;
      const pct = Math.round(score / total * 100);
      if (S.bestKey && (S.mode === "exam" || done === S.items.length)) {
        const b = store.get(S.bestKey, null);
        if (b === null || pct > b) store.set(S.bestKey, pct);
      }
      summary = { score, max: total, pct, pass: pct >= 70 };
    }
    S.summary = summary; S.timeUp = timeUp;
    document.body.classList.remove("exam-mode");
    renderResults("all");
  }

  function renderResults(filter) {
    const sm = S.summary, name = store.get("name", "");
    const mins = Math.max(1, Math.round((S.end - S.start) / 60000));
    let breakdown;
    if (sm.blocks) {
      breakdown = sm.blocks.map(x => `<div class="bar-row"><span>Block ${x.b} · ${BLOCKS[x.b].short}</span>
        <div class="bar"><div style="width:${x.pct}%;background:${pctColor(x.pct)}"></div></div><span class="mono">${x.got}/${x.max}</span></div>`).join("");
    } else {
      const t = {};
      S.items.forEach((it, k) => {
        if (S.mode === "train" && S.first[k] === null) return;
        const key = it.q.topicName || it.q.topic; t[key] = t[key] || { ok: 0, all: 0 }; t[key].all++; if (S.res[k]) t[key].ok++;
      });
      breakdown = Object.keys(t).sort((a, b) => t[a].ok / t[a].all - t[b].ok / t[b].all).map(k => {
        const p = Math.round(t[k].ok / t[k].all * 100);
        return `<div class="bar-row"><span>${esc(k)}</span><div class="bar"><div style="width:${p}%;background:${pctColor(p)}"></div></div><span class="mono">${t[k].ok}/${t[k].all}</span></div>`;
      }).join("") || '<p class="muted">No checked questions.</p>';
    }
    const wrongQs = S.items.filter((it, k) => !S.res[k] && (S.mode === "exam" || S.first[k] !== null)).map(it => it.q);

    const review = S.items.map((it, k) => {
      if (S.mode === "train" && S.first[k] === null) return "";
      const ok = S.res[k];
      if (filter === "wrong" && ok) return "";
      const q = it.q;
      return `<div class="rev-item">
        <div class="rev-head"><span class="badge ${ok ? "ok" : "no"}">${ok ? "✔" : "✘"} ${k + 1}</span><b>${q.q}</b>${it.pts ? `<span class="pts" style="margin-left:auto">${ok ? it.pts : 0}/${it.pts}</span>` : ""}</div>
        ${q.code ? `<pre class="q-code">${esc(q.code.replace(/\[\[(\d)\]\]/g, "____"))}</pre>` : ""}
        ${S.mode === "exam" ? `<div class="ans-line"><b>Your answer</b><span>${esc(yourText(q, S.resp[k]))}</span></div>` : ""}
        <div class="ans-line"><b>Correct</b><span>${esc(correctText(q))}</span></div>
        <div class="explain">${q.explain}</div></div>`;
    }).join("");

    renderNav(S.hash.replace("#/", ""));
    app.innerHTML = `
      <div class="stack">
        <div class="card">
          <div class="result-head">
            <div class="ring" style="--p:${sm.pct};--rc:${sm.pass ? "var(--good)" : "var(--bad)"}"><div><div><b>${S.scoring === "points" ? sm.score : sm.pct + "%"}</b><span>${S.scoring === "points" ? "of 1000 points" : `${sm.score} / ${sm.max}`}</span></div></div></div>
            <div>
              <div class="verdict-big ${sm.pass ? "ok" : "no"}">${sm.pass ? "Passed 🎉" : "Not passed yet"}</div>
              <p class="muted" style="margin-top:6px">${name ? `<b style="color:var(--ink)">${esc(name)}</b> · ` : ""}${esc(S.title)}${S.timeUp ? " · <b>Time is up</b>" : ""}<br>
              ${S.scoring === "points" ? "Pass mark: 700 points" : "Pass mark: 70%"} · ${mins} min · ${today()}
              ${S.mode === "train" ? "<br>In training, only your first try counts." : ""}</p>
            </div>
          </div>
          <div class="row" style="margin-top:20px">
            <a class="btn ghost" href="${S.hash}" id="backBtn">← Back</a><span class="spacer"></span>
            ${wrongQs.length ? `<button class="btn primary" id="redoBtn">Practise my ${wrongQs.length} wrong question${wrongQs.length > 1 ? "s" : ""}</button>` : ""}
            ${S.kind === "pcep" ? `<button class="btn cta" id="againBtn">New mock exam</button>` : ""}
          </div>
        </div>
        <div class="card"><h3 style="margin-bottom:14px">${sm.blocks ? "Score by block" : "Score by topic"}</h3>${breakdown}</div>
        <div class="card">
          <div class="row" style="margin-bottom:6px"><h3>Review</h3><span class="spacer"></span>
            <button class="btn sm ${filter === "all" ? "primary" : "ghost"}" data-f="all">All</button>
            <button class="btn sm ${filter === "wrong" ? "primary" : "ghost"}" data-f="wrong">Wrong only</button></div>
          ${review || `<p class="muted" style="padding:16px 0">No wrong answers. Excellent! 🎉</p>`}
        </div>
      </div>`;
    window.scrollTo(0, 0);
    const kind = S.kind, hash = S.hash;
    document.getElementById("backBtn").onclick = e => { e.preventDefault(); endSession(); location.hash = hash; route(); };
    const rb = document.getElementById("redoBtn");
    if (rb) rb.onclick = () => {
      const bankKey = kind.startsWith("pcep") ? "wrong_pcep" : "wrong_" + kind;
      startSession({ kind: kind === "pcep" ? "pcep-practice" : kind, hash, title: "Practise my wrong questions", mode: "train",
        items: wrongQs.map(q => ({ q })), limit: 0, wrongKey: bankKey, scoring: "percent" });
    };
    const ab = document.getElementById("againBtn");
    if (ab) ab.onclick = () => { endSession(); pcepIntro(); };
    app.querySelectorAll("[data-f]").forEach(b => b.onclick = () => renderResults(b.dataset.f));
  }

  route();
})();
