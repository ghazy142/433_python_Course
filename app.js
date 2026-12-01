// Python 433 Exam Trainer
(function () {
  "use strict";

  const SETS = {
    practice: { title: "Practice set", desc: "Similar questions with new code and values", list: PRACTICE },
    original: { title: "Original exam", desc: "The questions from the end of course exam", list: ORIGINAL }
  };
  const MODES = {
    train: { title: "Training", desc: "Check every answer and see the explanation right away" },
    exam: { title: "Exam simulation", desc: "60 minutes, results and explanations at the end" }
  };
  const EXAM_MINUTES = 60;
  const PASS = 70;
  const TYPE_LABEL = {
    single: "Select one answer", multi: "Select ALL correct answers", text: "Type in your answer",
    gap: "Fill in the gap", order: "Put them in the correct order", group: "Sort them into the groups"
  };

  const app = document.getElementById("app");
  const timerEl = document.getElementById("timer");
  let S = null;                 // current session
  let setup = { set: "practice", mode: "train", shuffle: false };

  // ---------- storage (optional, never required) ----------
  function load(key, fallback) {
    try { const v = localStorage.getItem(key); return v === null ? fallback : JSON.parse(v); }
    catch (e) { return fallback; }
  }
  function save(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* ignore */ }
  }

  // ---------- helpers ----------
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function shuffled(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function range(n) { return Array.from({ length: n }, (_, i) => i); }
  function norm(s) {
    return String(s).trim().replace(/^["']+|["']+$/g, "").replace(/\s+/g, " ");
  }
  function fmtTime(sec) {
    sec = Math.max(0, Math.round(sec));
    const m = Math.floor(sec / 60), s = sec % 60;
    return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
  }

  // ---------- theme ----------
  const themeBtn = document.getElementById("themeBtn");
  const savedTheme = load("q433_theme", null);
  if (savedTheme) document.documentElement.setAttribute("data-theme", savedTheme);
  themeBtn.addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme")
      || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const next = cur === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    save("q433_theme", next);
  });
  document.getElementById("homeLink").addEventListener("click", () => {
    if (S && !S.finished) confirmBox("Leave this quiz? Your answers will be lost.", renderStart);
    else renderStart();
  });

  // ---------- modal ----------
  function confirmBox(text, onYes, yesLabel) {
    const modal = document.getElementById("modal");
    document.getElementById("modalText").textContent = text;
    const yes = document.getElementById("modalYes");
    const no = document.getElementById("modalNo");
    yes.textContent = yesLabel || "Yes";
    modal.classList.remove("hidden");
    const close = () => { modal.classList.add("hidden"); yes.onclick = null; no.onclick = null; };
    yes.onclick = () => { close(); onYes(); };
    no.onclick = close;
  }

  // ======================================================================
  // START SCREEN
  // ======================================================================
  function renderStart() {
    stopTimer();
    S = null;
    const name = load("q433_name", "");
    const choice = (group, key, obj) =>
      `<button class="choice ${setup[group] === key ? "on" : ""}" data-group="${group}" data-key="${key}">
         <b>${obj.title}</b><span>${obj.desc}</span></button>`;

    app.innerHTML = `
      <div class="card">
        <div class="hero">
          <h1>Get ready for the Python exam</h1>
          <p class="sub">35 questions like the end of course exam. You need ${PASS}% to pass.</p>
        </div>
        <div class="field">
          <label for="nameIn">Your name</label>
          <input id="nameIn" type="text" maxlength="40" placeholder="Type your name" value="${esc(name)}">
        </div>
        <div class="field">
          <label>Question set</label>
          <div class="choice-grid">${choice("set", "practice", SETS.practice)}${choice("set", "original", SETS.original)}</div>
        </div>
        <div class="field">
          <label>Mode</label>
          <div class="choice-grid">${choice("mode", "train", MODES.train)}${choice("mode", "exam", MODES.exam)}</div>
        </div>
        <label class="check-line"><input id="shuffleIn" type="checkbox" ${setup.shuffle ? "checked" : ""}> Shuffle the order of the questions</label>
        <button id="startBtn" class="btn primary">Start</button>
        <div class="best" id="bestLine"></div>
      </div>`;

    app.querySelectorAll(".choice").forEach(btn => {
      btn.addEventListener("click", () => {
        setup[btn.dataset.group] = btn.dataset.key;
        app.querySelectorAll(`.choice[data-group="${btn.dataset.group}"]`).forEach(b => b.classList.toggle("on", b === btn));
        showBest();
      });
    });
    document.getElementById("shuffleIn").addEventListener("change", e => { setup.shuffle = e.target.checked; });
    document.getElementById("startBtn").addEventListener("click", () => {
      const n = document.getElementById("nameIn").value.trim();
      save("q433_name", n);
      startSession(setup.set, setup.mode, setup.shuffle, null, n);
    });
    showBest();
  }

  function showBest() {
    const best = load(`q433_best_${setup.set}_${setup.mode}`, null);
    const el = document.getElementById("bestLine");
    if (el) el.textContent = best === null ? "" : `Your best score here on this device: ${best}%`;
  }

  // ======================================================================
  // SESSION
  // ======================================================================
  function startSession(setKey, mode, shuffle, onlyIdx, name) {
    const bank = SETS[setKey].list;
    let idxs = onlyIdx ? onlyIdx.slice() : range(bank.length);
    if (shuffle) idxs = shuffled(idxs);

    const items = idxs.map(idx => {
      const q = bank[idx];
      const it = { q, idx };
      if (q.type === "single" || q.type === "multi") it.optOrder = shuffled(range(q.options.length));
      if (q.type === "group") it.itemOrder = shuffled(range(q.items.length));
      return it;
    });

    S = {
      setKey, mode, name: name || "", items, i: 0,
      resp: items.map(it => initialResp(it.q)),
      checked: items.map(() => false),
      firstTry: items.map(() => null),
      start: Date.now(), finished: false, retry: !!onlyIdx
    };
    if (mode === "exam") startTimer();
    else stopTimer();
    renderQuestion();
  }

  function initialResp(q) {
    switch (q.type) {
      case "single": return null;
      case "multi": return [];
      case "text": case "gap": return "";
      case "order": {
        let arr = shuffled(range(q.items.length));
        let guard = 0;
        while (arr.every((v, k) => v === k) && guard++ < 10) arr = shuffled(arr);
        return { arr, touched: false };
      }
      case "group": return q.items.map(() => null);
    }
  }

  function isAnswered(q, r) {
    switch (q.type) {
      case "single": return r !== null;
      case "multi": return r.length > 0;
      case "text": case "gap": return norm(r) !== "";
      case "order": return r.touched;
      case "group": return r.every(v => v !== null);
    }
  }

  function isCorrect(q, r) {
    switch (q.type) {
      case "single": return r === q.answer;
      case "multi": {
        const a = q.answer.slice().sort(), b = r.slice().sort();
        return a.length === b.length && a.every((v, k) => v === b[k]);
      }
      case "text": case "gap": return q.answer.some(a => norm(a) === norm(r));
      case "order": return r.arr.every((v, k) => v === k);
      case "group": return q.items.every((it, k) => r[k] === it[1]);
    }
  }

  // ---------- timer ----------
  let timerId = null;
  function startTimer() {
    stopTimer();
    timerEl.classList.remove("hidden");
    const tick = () => {
      if (!S) return;
      const left = EXAM_MINUTES * 60 - (Date.now() - S.start) / 1000;
      timerEl.textContent = "⏱ " + fmtTime(left);
      timerEl.classList.toggle("low", left < 300);
      if (left <= 0) { stopTimer(); finish(true); }
    };
    tick();
    timerId = setInterval(tick, 1000);
  }
  function stopTimer() {
    if (timerId) clearInterval(timerId);
    timerId = null;
    timerEl.classList.add("hidden");
  }

  // ======================================================================
  // QUESTION SCREEN
  // ======================================================================
  function renderQuestion() {
    const it = S.items[S.i], q = it.q, r = S.resp[S.i];
    const total = S.items.length;
    const locked = S.mode === "train" && S.checked[S.i];
    const answeredCount = S.items.filter((x, k) => isAnswered(x.q, S.resp[k])).length;

    let body = "";
    let codeHtml = q.code ? esc(q.code) : "";
    if (q.type === "gap") {
      codeHtml = codeHtml.replace("____", `<input class="gap" id="gapIn" autocomplete="off" spellcheck="false" ${locked ? "disabled" : ""}>`);
    }

    if (q.type === "single" || q.type === "multi") {
      body = `<div class="options">` + it.optOrder.map(o => {
        const on = q.type === "single" ? r === o : r.includes(o);
        let cls = on ? "on" : "";
        if (locked) {
          const right = q.type === "single" ? q.answer === o : q.answer.includes(o);
          if (right) cls = "right";
          else if (on) cls = "wrong";
        }
        const sym = q.type === "single" ? "●" : "✓";
        return `<button class="opt ${q.type} ${cls}" data-o="${o}" ${locked ? "disabled" : ""}>
                  <span class="mark">${sym}</span><span class="txt mono">${esc(q.options[o])}</span></button>`;
      }).join("") + `</div>`;
    } else if (q.type === "text") {
      body = `<input id="textIn" class="text-answer mono" autocomplete="off" spellcheck="false" placeholder="Type the output here" ${locked ? "disabled" : ""}>`;
    } else if (q.type === "order") {
      body = `<div class="order-list">` + r.arr.map((itemIdx, pos) => {
        let cls = "";
        if (locked) cls = itemIdx === pos ? "right" : "wrong";
        return `<div class="order-item ${cls}">
            <span class="num">${pos + 1}</span><span class="txt mono">${esc(q.items[itemIdx])}</span>
            <span class="arrows">
              <button data-move="${pos}" data-dir="-1" ${locked || pos === 0 ? "disabled" : ""} aria-label="Move up">▲</button>
              <button data-move="${pos}" data-dir="1" ${locked || pos === r.arr.length - 1 ? "disabled" : ""} aria-label="Move down">▼</button>
            </span></div>`;
      }).join("") + `</div>`;
    } else if (q.type === "group") {
      body = `<div class="group-list">` + it.itemOrder.map(k => {
        let cls = "";
        if (locked) cls = r[k] === q.items[k][1] ? "right" : "wrong";
        return `<div class="group-item ${cls}">
            <pre class="mono">${esc(q.items[k][0])}</pre>
            <div class="seg">${q.groups.map((g, gi) =>
              `<button data-item="${k}" data-g="${gi}" class="${r[k] === gi ? "on" : ""}" ${locked ? "disabled" : ""}>${esc(g)}</button>`).join("")}
            </div></div>`;
      }).join("") + `</div>`;
    }

    let feedback = "";
    if (locked) {
      const ok = isCorrect(q, r);
      feedback = `<div class="feedback ${ok ? "ok" : "no"}">
          <div class="verdict">${ok ? "✔ Correct!" : "✘ Not quite."}</div>
          ${ok ? "" : `<div class="correct"><b>Correct answer:</b> <span class="mono">${esc(correctText(q))}</span></div>`}
          <div>${q.explain}</div></div>`;
    }

    // action buttons
    let actions = "";
    const isLast = S.i === total - 1;
    if (S.mode === "train") {
      const prev = `<button class="btn ghost" id="prevBtn" ${S.i === 0 ? "disabled" : ""}>← Back</button>`;
      let right;
      if (!locked) right = `<button class="btn primary" id="checkBtn" ${isAnswered(q, r) ? "" : "disabled"}>Check</button>`;
      else {
        const ok = isCorrect(q, r);
        right = (ok ? "" : `<button class="btn ghost" id="retryBtn">Try again</button>`) +
          `<button class="btn primary" id="nextBtn">${isLast ? "See results" : "Next →"}</button>`;
      }
      actions = `${prev}<div class="right-group">${right}</div>`;
    } else {
      actions = `<button class="btn ghost" id="prevBtn" ${S.i === 0 ? "disabled" : ""}>← Previous</button>
        <div class="right-group">
          ${isLast ? "" : `<button class="btn primary" id="nextBtn">Next →</button>`}
          <button class="btn ${isLast ? "primary" : "ghost"}" id="finishBtn">Finish exam</button>
        </div>`;
    }

    // navigator
    const nav = S.items.map((x, k) => {
      let cls = "";
      if (S.mode === "train" && S.checked[k]) cls = S.firstTry[k] ? "right" : "wrong";
      else if (isAnswered(x.q, S.resp[k])) cls = "answered";
      if (k === S.i) cls += " current";
      return `<button class="${cls}" data-go="${k}">${k + 1}</button>`;
    }).join("");

    app.innerHTML = `
      <div class="progress-wrap">
        <div class="progress-info"><span>Question ${S.i + 1} of ${total}</span>
          <span>${S.mode === "exam" ? `${answeredCount} answered` : `${S.checked.filter(Boolean).length} checked`}</span></div>
        <div class="progress"><div style="width:${((S.i + 1) / total) * 100}%"></div></div>
      </div>
      <div class="card">
        <div class="qmeta"><span class="tag type">${TYPE_LABEL[q.type]}</span><span class="tag">${TOPICS[q.topic]}</span></div>
        <p class="qtext">${esc(q.q)}</p>
        ${q.code ? `<pre class="code">${codeHtml}</pre>` : ""}
        ${body}
        ${feedback}
        <div class="actions">${actions}</div>
        <div class="nav-grid">${nav}</div>
      </div>`;

    wireQuestion(it, q, locked);
  }

  function wireQuestion(it, q, locked) {
    const refresh = () => renderQuestion();

    // restore typed values
    const textIn = document.getElementById("textIn") || document.getElementById("gapIn");
    if (textIn) {
      textIn.value = S.resp[S.i];
      textIn.addEventListener("input", e => {
        S.resp[S.i] = e.target.value;
        const cb = document.getElementById("checkBtn");
        if (cb) cb.disabled = !isAnswered(q, S.resp[S.i]);
      });
      textIn.addEventListener("keydown", e => {
        if (e.key === "Enter") {
          const cb = document.getElementById("checkBtn") || document.getElementById("nextBtn");
          if (cb && !cb.disabled) cb.click();
        }
      });
      if (!locked) setTimeout(() => textIn.focus(), 0);
    }

    app.querySelectorAll(".opt").forEach(btn => btn.addEventListener("click", () => {
      const o = Number(btn.dataset.o);
      if (q.type === "single") S.resp[S.i] = o;
      else {
        const arr = S.resp[S.i];
        const k = arr.indexOf(o);
        if (k >= 0) arr.splice(k, 1); else arr.push(o);
      }
      refresh();
    }));

    app.querySelectorAll("[data-move]").forEach(btn => btn.addEventListener("click", () => {
      const pos = Number(btn.dataset.move), dir = Number(btn.dataset.dir);
      const r = S.resp[S.i];
      [r.arr[pos], r.arr[pos + dir]] = [r.arr[pos + dir], r.arr[pos]];
      r.touched = true;
      refresh();
    }));

    app.querySelectorAll("[data-item]").forEach(btn => btn.addEventListener("click", () => {
      S.resp[S.i][Number(btn.dataset.item)] = Number(btn.dataset.g);
      refresh();
    }));

    app.querySelectorAll("[data-go]").forEach(btn => btn.addEventListener("click", () => {
      S.i = Number(btn.dataset.go); refresh(); window.scrollTo(0, 0);
    }));

    const on = (id, fn) => { const el = document.getElementById(id); if (el) el.addEventListener("click", fn); };
    on("prevBtn", () => { S.i--; refresh(); window.scrollTo(0, 0); });
    on("nextBtn", () => {
      if (S.mode === "train" && S.i === S.items.length - 1) return finish(false);
      S.i++; refresh(); window.scrollTo(0, 0);
    });
    on("checkBtn", () => {
      S.checked[S.i] = true;
      if (S.firstTry[S.i] === null) S.firstTry[S.i] = isCorrect(q, S.resp[S.i]);
      refresh();
    });
    on("retryBtn", () => {
      S.checked[S.i] = false;
      S.resp[S.i] = initialResp(q);
      if (q.type === "single" || q.type === "multi") it.optOrder = shuffled(it.optOrder);
      refresh();
    });
    on("finishBtn", () => {
      const left = S.items.filter((x, k) => !isAnswered(x.q, S.resp[k])).length;
      const msg = left ? `You still have ${left} unanswered question${left > 1 ? "s" : ""}. Finish the exam anyway?` : "Finish the exam and see your results?";
      confirmBox(msg, () => finish(false), "Finish");
    });
  }

  // ---------- answer texts ----------
  function correctText(q) {
    switch (q.type) {
      case "single": return q.options[q.answer];
      case "multi": return q.answer.map(a => q.options[a]).join("  +  ");
      case "text": case "gap": return q.answer[0];
      case "order": return q.items.join("  →  ");
      case "group": return q.groups.map((g, gi) =>
        g + ": " + q.items.filter(x => x[1] === gi).map(x => x[0].replace(/\n/g, "; ")).join(", ")).join("  |  ");
    }
  }
  function yourText(q, r) {
    if (!isAnswered(q, r)) return "(no answer)";
    switch (q.type) {
      case "single": return q.options[r];
      case "multi": return r.slice().sort().map(a => q.options[a]).join("  +  ");
      case "text": case "gap": return r.trim();
      case "order": return r.arr.map(k => q.items[k]).join("  →  ");
      case "group": return q.groups.map((g, gi) =>
        g + ": " + q.items.filter((x, k) => r[k] === gi).map(x => x[0].replace(/\n/g, "; ")).join(", ")).join("  |  ");
    }
  }

  // ======================================================================
  // RESULTS
  // ======================================================================
  function finish(timeUp) {
    stopTimer();
    S.finished = true;
    S.end = Date.now();
    const results = S.items.map((it, k) => {
      if (S.mode === "train") return S.firstTry[k] === true;
      return isCorrect(it.q, S.resp[k]);
    });
    S.results = results;
    const score = results.filter(Boolean).length;
    const pct = Math.round((score / results.length) * 100);
    if (!S.retry) {
      const key = `q433_best_${S.setKey}_${S.mode}`;
      const best = load(key, null);
      if (best === null || pct > best) save(key, pct);
    }
    renderResults(score, pct, timeUp, "all");
  }

  function renderResults(score, pct, timeUp, filter) {
    const total = S.items.length;
    const passed = pct >= PASS;
    const mins = Math.round((S.end - S.start) / 60000);

    // topic breakdown
    const topics = {};
    S.items.forEach((it, k) => {
      const t = it.q.topic;
      topics[t] = topics[t] || { ok: 0, all: 0 };
      topics[t].all++;
      if (S.results[k]) topics[t].ok++;
    });
    const topicRows = Object.keys(topics)
      .sort((a, b) => topics[a].ok / topics[a].all - topics[b].ok / topics[b].all)
      .map(t => {
        const p = Math.round((topics[t].ok / topics[t].all) * 100);
        const color = p >= 70 ? "var(--good)" : p >= 40 ? "var(--warn)" : "var(--bad)";
        return `<div class="topic-row"><span>${TOPICS[t]}</span>
          <div class="bar"><div style="width:${p}%;background:${color}"></div></div>
          <span class="mono">${topics[t].ok}/${topics[t].all}</span></div>`;
      }).join("");

    const wrongIdx = S.items.map((it, k) => S.results[k] ? null : it.idx).filter(v => v !== null);

    const review = S.items.map((it, k) => {
      const ok = S.results[k];
      if (filter === "wrong" && ok) return "";
      const q = it.q;
      const yours = S.mode === "train" && S.firstTry[k] === null ? "(not checked)" : yourText(q, S.resp[k]);
      return `<div class="review-item">
          <div class="review-head"><span class="badge ${ok ? "ok" : "no"}">${ok ? "✔" : "✘"} ${k + 1}</span><b>${esc(q.q)}</b></div>
          ${q.code ? `<pre class="code">${esc(q.code)}</pre>` : ""}
          ${S.mode === "exam" ? `<div class="answer-line"><b>Your answer</b><span class="mono">${esc(yours)}</span></div>` : ""}
          <div class="answer-line"><b>Correct</b><span class="mono">${esc(correctText(q))}</span></div>
          <div class="explain">${q.explain}</div>
        </div>`;
    }).join("");

    const who = S.name ? `${esc(S.name)}, ` : "";
    app.innerHTML = `
      <div class="stack">
        <div class="card">
          <div class="score-box">
            <div class="ring" style="--p:${pct};--ring-color:${passed ? "var(--good)" : "var(--bad)"}">
              <div><div><b>${pct}%</b><span>${score} / ${total}</span></div></div>
            </div>
            <div>
              <div class="pass ${passed ? "ok" : "no"}">${passed ? "🎉 Passed!" : "Not passed yet"}</div>
              <p class="sub" style="margin:6px 0 0">${who}${SETS[S.setKey].title} · ${MODES[S.mode].title}${S.retry ? " (wrong questions only)" : ""}<br>
              ${timeUp ? "Time is up! " : ""}Time: ${mins} min · Pass mark: ${PASS}%
              ${S.mode === "train" ? "<br>In training mode, only your FIRST try counts." : ""}</p>
            </div>
          </div>
          <div class="actions">
            <button class="btn ghost" id="homeBtn">← Start page</button>
            <div class="right-group">
              ${wrongIdx.length ? `<button class="btn primary" id="wrongBtn">Practice my ${wrongIdx.length} wrong questions</button>` : ""}
            </div>
          </div>
        </div>
        <div class="card">
          <h2>Your topics</h2>
          ${topicRows}
        </div>
        <div class="card">
          <h2>Review the answers</h2>
          <div class="filter">
            <button class="btn small ${filter === "all" ? "primary" : "ghost"}" data-filter="all">All</button>
            <button class="btn small ${filter === "wrong" ? "primary" : "ghost"}" data-filter="wrong">Wrong only</button>
          </div>
          ${review || `<p class="sub">No wrong answers. Great job! 🎉</p>`}
        </div>
      </div>`;
    window.scrollTo(0, 0);

    document.getElementById("homeBtn").addEventListener("click", renderStart);
    const wb = document.getElementById("wrongBtn");
    if (wb) wb.addEventListener("click", () => startSession(S.setKey, "train", false, wrongIdx, S.name));
    app.querySelectorAll("[data-filter]").forEach(b =>
      b.addEventListener("click", () => renderResults(score, pct, timeUp, b.dataset.filter)));
  }

  renderStart();
})();
