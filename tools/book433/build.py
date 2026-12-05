"""Build the Python 433 Course Book (Sessions 1-12) as a PDF.

python3 tools/book433/build.py
Every ```run block and every ```predict block is executed, so the outputs and
answers printed in the book are the real Python results.
Needs: pygments, playwright (chromium), pypdf.
"""
import builtins, contextlib, html, io, os, re, sys, tempfile, traceback
from pathlib import Path
from pygments import highlight
from pygments.lexers import PythonLexer
from pygments.formatters import HtmlFormatter

HERE = Path(__file__).parent
ROOT = HERE.parent.parent
OUT = ROOT / "coursebook" / "Python_433_Course_Book_Sessions_1-12.pdf"
WORK = Path(tempfile.mkdtemp(prefix="book433_"))
REPORT = []


# ------------------------------------------------------------------ running code
def run(code, inputs=None):
    """Run code in a fresh namespace. Returns (output, error_line or None)."""
    inputs = list(inputs or [])
    buf = io.StringIO()

    def fake_input(prompt=""):
        v = inputs.pop(0) if inputs else ""
        buf.write(str(prompt) + v + "\n")
        return v

    ns = {"__name__": "__main__", "input": fake_input}
    err = None
    old = os.getcwd()
    os.chdir(WORK)
    try:
        with contextlib.redirect_stdout(buf):
            exec(compile(code, "<book>", "exec"), ns)
    except SystemExit:
        pass
    except BaseException as e:
        err = traceback.format_exception_only(type(e), e)[-1].strip()
        if isinstance(e, RecursionError):
            err = "RecursionError: maximum recursion depth exceeded"
    finally:
        os.chdir(old)
    return buf.getvalue(), err


# ------------------------------------------------------------------ inline markup
def inline(t):
    t = html.escape(t, quote=False)
    t = re.sub(r"`([^`]+)`", r"<code>\1</code>", t)
    t = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", t)
    t = re.sub(r"(?<![\w*])\*([^*]+)\*(?![\w*])", r"<i>\1</i>", t)
    return t


FMT = HtmlFormatter(nowrap=True)


def code_html(code):
    return highlight(code, PythonLexer(), FMT)


def output_html(out, err):
    body = html.escape(out.rstrip("\n"))
    if err:
        tb = '<span class="err">Traceback (most recent call last):\n  ...\n' + html.escape(err) + "</span>"
        body = (body + "\n" if body else "") + tb
    if not body:
        body = '<span class="muted">(no output)</span>'
    return f'<div class="out"><div class="lbl">Output</div><pre>{body}</pre></div>'


# ------------------------------------------------------------------ parser
def parse(md):
    sessions = []
    for chunk in re.split(r"^#S ", md, flags=re.M)[1:]:
        head, body = chunk.split("\n", 1)
        n, title, block = [x.strip() for x in head.split("|")]
        sessions.append({"n": int(n), "title": title, "block": block, "body": body})
    return sessions


def render_session(s):
    lines = s["body"].split("\n")
    out, predicts = [], []
    i = 0
    para = []

    def flush():
        if para:
            out.append(f"<p>{inline(' '.join(para))}</p>")
            para.clear()

    while i < len(lines):
        ln = lines[i]
        if ln.startswith("```"):
            flush()
            opts = ln[3:].strip()
            j = i + 1
            while not lines[j].startswith("```"):
                j += 1
            block = "\n".join(lines[i + 1:j])
            i = j + 1
            kind = opts.split()[0] if opts else "py"
            if kind == "table":
                rows = [r.split(" | ") for r in block.strip().split("\n")]
                th = "".join(f"<th>{inline(c)}</th>" for c in rows[0])
                tb = "".join("<tr>" + "".join(f"<td>{inline(c)}</td>" for c in r) + "</tr>" for r in rows[1:])
                out.append(f'<table class="tbl"><thead><tr>{th}</tr></thead><tbody>{tb}</tbody></table>')
            elif kind == "code":
                out.append(f'<pre class="plain">{html.escape(block)}</pre>')
            elif kind == "py":
                out.append(f'<div class="ex"><pre class="code">{code_html(block)}</pre></div>')
            elif kind == "run":
                m = re.search(r"in=(.*)$", opts)
                inputs = m.group(1).split("|") if m else []
                o, e = run(block, inputs)
                if e:
                    REPORT.append(f"S{s['n']} error example -> {e}")
                out.append(f'<div class="ex"><pre class="code">{code_html(block)}</pre>{output_html(o, e)}</div>')
            elif kind == "predict":
                o, e = run(block)
                ans = o.rstrip("\n")
                if e:
                    ans = (ans + "\n" if ans else "") + e
                predicts.append((block, ans))
            continue
        if ln.startswith("@learn") or ln.startswith("@tasks"):
            flush()
            kind = ln[1:].strip()
            items = []
            i += 1
            while i < len(lines) and lines[i].startswith("- "):
                items.append(lines[i][2:])
                i += 1
            lis = "".join(f"<li>{inline(x)}</li>" for x in items)
            if kind == "learn":
                out.append(f'<div class="learn"><div class="lbl">In this session you will learn to</div><ul>{lis}</ul></div>')
            else:
                out.append(f'<div class="tasks"><div class="lbl">Practise: lesson {s["n"]} tasks</div>'
                           f'<ul>{lis}</ul><div class="hint">The full solution code is on the website: Lessons → 433 → Lesson {s["n"]}.</div></div>')
            continue
        m = re.match(r"!(tip|exam|warn) (.*)", ln)
        if m:
            flush()
            label = {"tip": "Tip", "exam": "PCEP exam tip", "warn": "Watch out"}[m.group(1)]
            out.append(f'<div class="call {m.group(1)}"><span class="clabel">{label}</span>{inline(m.group(2))}</div>')
            i += 1
            continue
        if ln.startswith("## "):
            flush(); out.append(f"<h2>{inline(ln[3:])}</h2>"); i += 1; continue
        if ln.startswith("### "):
            flush(); out.append(f"<h3>{inline(ln[4:])}</h3>"); i += 1; continue
        if ln.startswith("- "):
            flush()
            items = []
            while i < len(lines) and lines[i].startswith("- "):
                items.append(lines[i][2:]); i += 1
            out.append("<ul>" + "".join(f"<li>{inline(x)}</li>" for x in items) + "</ul>")
            continue
        if not ln.strip():
            flush(); i += 1; continue
        para.append(ln.strip())
        i += 1
    flush()

    # check yourself
    cards = "".join(
        f'<div class="pq"><div class="pqn">{k}</div><pre class="code">{code_html(c)}</pre>'
        f'<div class="line">Your answer:</div></div>' for k, (c, a) in enumerate(predicts, 1))
    out.append(f'<div class="check"><h2>Check yourself</h2><p class="muted">What does each program print? '
               f'Write your answer first, then check it in the answer key at the back of the book.</p>'
               f'<div class="pqs">{cards}</div></div>')

    intro_end = s["body"].index("@learn")
    blk_no = re.search(r"Block (\d)", s["block"]).group(1)
    headhtml = (f'<section class="session" id="s{s["n"]}"><div class="shead"><span class="mk">MARKS{s["n"]}X</span><div class="snum"><span>SESSION</span>{s["n"]:02d}</div>'
                f'<div><div class="sblock">PCEP {inline(s["block"])}</div><h1>{inline(s["title"])}</h1></div></div>')
    # first paragraph is the intro (rendered as lead)
    body = "\n".join(out)
    body = body.replace("<p>", '<p class="lead">', 1)
    return headhtml + body + "</section>", predicts, blk_no


# ------------------------------------------------------------------ static pages
CHEAT = """
<section class="cheat" id="cheat"><span class="mk">MARKCHEATX</span>
<div class="shead small"><div><div class="sblock">Quick revision</div><h1>Cheat sheet</h1></div></div>
<div class="cols">
<div>
<h3>Operator priority (high → low)</h3>
<table class="tbl compact"><tr><td><code>**</code></td><td>right to left: <code>2**3**2</code> = 512</td></tr>
<tr><td>unary <code>+ - ~</code></td><td><code>-2**2</code> = -4</td></tr>
<tr><td><code>* / // %</code></td><td>left to right</td></tr>
<tr><td><code>+ -</code></td><td>left to right</td></tr>
<tr><td><code>&lt;&lt; &gt;&gt;</code></td><td>bit shifts</td></tr>
<tr><td><code>&amp;</code> then <code>^</code> then <code>|</code></td><td>bitwise</td></tr>
<tr><td><code>&lt; &lt;= &gt; &gt;= == != in is</code></td><td>comparisons</td></tr>
<tr><td><code>not</code> → <code>and</code> → <code>or</code></td><td>logic</td></tr></table>
<h3>Division</h3>
<table class="tbl compact"><tr><td><code>7 / 2</code></td><td>3.5 (always float)</td></tr>
<tr><td><code>-7 // 2</code></td><td>-4 (rounds down)</td></tr>
<tr><td><code>-7 % 2</code></td><td>1 (sign of the divisor)</td></tr>
<tr><td><code>7 % -2</code></td><td>-1</td></tr>
<tr><td><code>7.0 // 2</code></td><td>3.0</td></tr></table>
<h3>Number literals</h3>
<table class="tbl compact"><tr><td><code>0b1010</code> = 10</td><td><code>0o17</code> = 15</td><td><code>0x1F</code> = 31</td></tr>
<tr><td><code>1_000</code> = 1000</td><td><code>3e2</code> = 300.0</td><td><code>.5</code> = 0.5</td></tr></table>
<h3>Bitwise</h3>
<table class="tbl compact"><tr><td><code>12 &amp; 10</code> = 8</td><td><code>12 | 10</code> = 14</td><td><code>12 ^ 10</code> = 6</td></tr>
<tr><td><code>~x</code> = -x - 1</td><td><code>x &lt;&lt; n</code> = x · 2ⁿ</td><td><code>x &gt;&gt; n</code> = x // 2ⁿ</td></tr></table>
<h3>range()</h3>
<table class="tbl compact"><tr><td><code>range(4)</code></td><td>0 1 2 3</td></tr>
<tr><td><code>range(2, 8, 3)</code></td><td>2 5</td></tr>
<tr><td><code>range(3, 0, -1)</code></td><td>3 2 1</td></tr>
<tr><td><code>range(3, 0)</code></td><td>(empty)</td></tr></table>
<h3>Loops</h3>
<ul class="tight"><li><code>break</code> leaves the loop, <code>continue</code> jumps to the next turn.</li>
<li>The loop's <code>else</code> runs when there was <b>no</b> <code>break</code>.</li></ul>
</div>
<div>
<h3>Lists</h3>
<table class="tbl compact"><tr><td><code>a.append(x)</code></td><td>add to the end</td></tr>
<tr><td><code>a.insert(i, x)</code></td><td>insert before index i</td></tr>
<tr><td><code>a.pop()</code> / <code>a.pop(i)</code></td><td>remove and return</td></tr>
<tr><td><code>a.remove(x)</code></td><td>remove the first x</td></tr>
<tr><td><code>del a[i]</code>, <code>del a[i:j]</code></td><td>delete by index / slice</td></tr>
<tr><td><code>a.index(x)</code></td><td>position (ValueError if missing)</td></tr>
<tr><td><code>a.sort()</code></td><td>sorts in place, returns None</td></tr>
<tr><td><code>sorted(a)</code></td><td>a new sorted list</td></tr>
<tr><td><code>b = a</code></td><td>the SAME list (alias)</td></tr>
<tr><td><code>a[:]</code>, <code>list(a)</code>, <code>a.copy()</code></td><td>a real copy</td></tr></table>
<h3>Strings (immutable)</h3>
<table class="tbl compact"><tr><td><code>s[::-1]</code></td><td>reversed</td></tr>
<tr><td><code>s[1:4]</code></td><td>index 1, 2, 3</td></tr>
<tr><td><code>s.split()</code> / <code>"-".join(lst)</code></td><td>str → list / list → str</td></tr>
<tr><td><code>s.find(x)</code></td><td>index or -1</td></tr>
<tr><td><code>len("\\n")</code></td><td>1</td></tr></table>
<h3>Dictionaries</h3>
<table class="tbl compact"><tr><td><code>d[k] = v</code></td><td>add or change</td></tr>
<tr><td><code>d.get(k, default)</code></td><td>no KeyError</td></tr>
<tr><td><code>k in d</code></td><td>checks keys only</td></tr>
<tr><td><code>d.keys() values() items()</code></td><td>for loops</td></tr>
<tr><td><code>d.pop(k)</code>, <code>del d[k]</code>, <code>d.popitem()</code></td><td>remove</td></tr></table>
<h3>Functions</h3>
<ul class="tight"><li>No <code>return</code> → the function returns <code>None</code>.</li>
<li>Defaults last: <code>def f(a, b=2):</code>. Positional before keyword in calls.</li>
<li>Assigning to a name inside a function makes it local; use <code>global</code> to change a global.</li>
<li><code>yield</code> makes a generator; <code>next()</code> after the end → <code>StopIteration</code>.</li></ul>
<h3>Exceptions</h3>
<pre class="plain mini">BaseException
 ├── SystemExit, KeyboardInterrupt
 └── Exception
      ├── ArithmeticError → ZeroDivisionError
      ├── LookupError → IndexError, KeyError
      ├── TypeError, ValueError, NameError
      └── OSError → FileNotFoundError</pre>
<ul class="tight"><li>Specific <code>except</code> first, general last.</li>
<li><code>else</code>: no error. <code>finally</code>: always.</li></ul>
</div>
</div>
</section>"""


def build():
    md = "\n".join((HERE / f).read_text(encoding="utf-8") for f in ["content_a.md", "content_b.md", "content_c.md"])
    sessions = parse(md)
    parts, keys = [], []
    for s in sessions:
        h, pred, blk = render_session(s)
        s["blk"] = blk
        parts.append(h)
        keys.append((s, pred))

    # answer key
    ak = ['<section class="answers" id="answers"><span class="mk">MARKANSX</span><div class="shead small"><div><div class="sblock">Check yourself</div><h1>Answer key</h1></div></div><div class="akcols">']
    for s, pred in keys:
        rows = "".join(f'<div class="akr"><span class="akn">{k}</span><pre>{html.escape(a)}</pre></div>' for k, (c, a) in enumerate(pred, 1))
        ak.append(f'<div class="aks"><h3>Session {s["n"]} · {inline(s["title"])}</h3>{rows}</div>')
    ak.append("</div></section>")

    toc = "".join(f'<a class="tocr" href="#s{s["n"]}"><span class="tn">{s["n"]:02d}</span><span class="tt">{inline(s["title"])}</span>'
                  f'<span class="tb">Block {s["blk"]}</span><span class="tp" data-target="s{s["n"]}">{{p{s["n"]}}}</span></a>' for s in sessions)
    toc += ('<a class="tocr extra" href="#cheat"><span class="tn">★</span><span class="tt">Cheat sheet</span><span class="tb"></span><span class="tp">{pcheat}</span></a>'
            '<a class="tocr extra" href="#answers"><span class="tn">✓</span><span class="tt">Answer key</span><span class="tb"></span><span class="tp">{panswers}</span></a>')
    by_block = {}
    for s in sessions:
        by_block.setdefault(s["blk"], []).append(str(s["n"]))

    intro = f"""
<section class="intro">
<div class="shead small"><div><div class="sblock">Before you start</div><h1>How to use this book</h1></div></div>
<p class="lead">This book follows our Python 433 lessons, one chapter for every session. It explains the ideas behind the code we wrote in class and prepares you for the <b>PCEP-30-02</b> exam (Certified Entry-Level Python Programmer).</p>
<div class="howgrid">
<div class="how"><div class="hi">1</div><b>Read and run</b><p>Every example shows its real output. Type the code into PyCharm and change it: that is how you really learn.</p></div>
<div class="how"><div class="hi">2</div><b>Look for the boxes</b><p><span class="tag exam">PCEP exam tip</span> marks a classic exam trap. <span class="tag warn">Watch out</span> marks a common mistake. <span class="tag tip">Tip</span> adds something useful.</p></div>
<div class="how"><div class="hi">3</div><b>Check yourself</b><p>Each chapter ends with “predict the output” questions, just like the exam. Answer them on paper, then use the answer key.</p></div>
<div class="how"><div class="hi">4</div><b>Practise online</b><p>The course website has the lesson code, the Logiscool exam, a self-test and a full PCEP exam simulation.</p></div>
</div>
<h2>The PCEP-30-02 exam at a glance</h2>
<table class="tbl"><thead><tr><th>Block</th><th>Topic</th><th>Items</th><th>Sessions in this book</th></tr></thead><tbody>
<tr><td>1</td><td>Computer programming and Python fundamentals</td><td>7</td><td>{", ".join(by_block.get("1", []))}</td></tr>
<tr><td>2</td><td>Control flow: conditional blocks and loops</td><td>8</td><td>{", ".join(by_block.get("2", []))}</td></tr>
<tr><td>3</td><td>Data collections: tuples, dictionaries, lists and strings</td><td>7</td><td>{", ".join(by_block.get("3", []))}</td></tr>
<tr><td>4</td><td>Functions and exceptions</td><td>8</td><td>{", ".join(by_block.get("4", []))}</td></tr>
</tbody></table>
<div class="facts"><div><b>30</b><span>items</span></div><div><b>40</b><span>minutes</span></div><div><b>70%</b><span>to pass</span></div><div><b>6</b><span>question types</span></div></div>
<p class="muted small">Question types: single choice, multiple choice (“select two answers”), gap fill, drag and drop, put the lines in order, and sorting items into groups. You can practise all of them in the PCEP Exam Center on the course website.</p>
</section>
<section class="toc"><div class="shead small"><div><div class="sblock">Python 433</div><h1>Contents</h1></div></div>{toc}</section>"""

    css = (HERE / "book.css").read_text(encoding="utf-8") + FMT.get_style_defs(".code")
    doc = f"""<!DOCTYPE html><html><head><meta charset="utf-8"><title>Python 433 Course Book</title><style>{css}</style></head>
<body>{intro}{''.join(parts)}{CHEAT}{''.join(ak)}</body></html>"""
    cover = f"""<!DOCTYPE html><html><head><meta charset="utf-8"><style>{(HERE / 'book.css').read_text()}</style></head><body class="coverbody">
<div class="cover"><div class="cv-top"><div class="cv-logo">py</div><div>Python 433 · Course Book</div></div>
<div class="cv-mid"><div class="cv-eyebrow">Sessions 1 – 12</div><h1>Python 433<br><span>Course Book</span></h1>
<p>Dictionaries, exceptions, loops, functions, strings, lists, files and recursion,<br>with real outputs, exam tips and practice questions for <b>PCEP-30-02</b>.</p></div>
<div class="cv-code"><pre>{code_html('try:\n    pass_exam("PCEP-30-02")\nexcept FearError:\n    practise_more()\nelse:\n    print("Certified!")')}</pre></div>
<div class="cv-bot"><div><b>Prepared by Eng. Mohamed Ghazy</b><br>Senior Trainer</div><div class="cv-bars"><i></i><i></i><i></i><i></i></div></div></div></body></html>"""
    (WORK / "body.html").write_text(doc, encoding="utf-8")
    (WORK / "cover.html").write_text(cover, encoding="utf-8")
    return sessions


def to_pdf(sessions):
    from playwright.sync_api import sync_playwright
    from pypdf import PdfReader, PdfWriter
    footer = ('<div style="width:100%;font-family:Inter,sans-serif;font-size:8px;color:#8a93a3;padding:0 16mm;display:flex;justify-content:space-between">'
              '<span>Python 433 Course Book · Eng. Mohamed Ghazy</span><span class="pageNumber"></span></div>')
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page()
        body_html = (WORK / "body.html").read_text(encoding="utf-8")

        def render(htmltext, path):
            (WORK / "tmp.html").write_text(htmltext, encoding="utf-8")
            pg.goto((WORK / "tmp.html").as_uri())
            pg.evaluate("document.fonts.ready.then(() => true)")
            pg.wait_for_timeout(300)
            pg.pdf(path=str(path), format="A4", print_background=True, display_header_footer=True,
                   header_template="<span></span>", footer_template=footer,
                   margin={"top": "16mm", "bottom": "16mm", "left": "16mm", "right": "16mm"})

        body_pdf = WORK / "body.pdf"
        final = body_html
        nums = {}
        for attempt in range(4):            # repeat until the page numbers stop changing
            render(final, body_pdf)
            r = PdfReader(str(body_pdf))
            found = {}
            for k, pg_ in enumerate(r.pages):
                flat = (pg_.extract_text() or "").replace(" ", "").replace("\n", "")
                for m in re.findall(r"MARK(S\d+|CHEAT|ANS)X", flat):
                    key = {"CHEAT": "pcheat", "ANS": "panswers"}.get(m, "p" + m[1:])
                    found.setdefault(key, k + 1)
            if found == nums:
                break
            nums = found
            final = body_html
            for k, v in nums.items():
                final = final.replace("{" + k + "}", str(v))

        pg.goto((WORK / "cover.html").as_uri())
        cover_pdf = WORK / "cover.pdf"
        pg.pdf(path=str(cover_pdf), format="A4", print_background=True, margin={"top": "0", "bottom": "0", "left": "0", "right": "0"})
        b.close()
    w = PdfWriter()
    w.append(str(cover_pdf))
    w.append(str(body_pdf))
    w.add_metadata({"/Title": "Python 433 Course Book: Sessions 1-12", "/Author": "Eng. Mohamed Ghazy",
                    "/Subject": "Python 433 / PCEP-30-02 preparation"})
    w.write(str(OUT))
    print("pages:", len(PdfReader(str(OUT)).pages), "toc:", nums)


if __name__ == "__main__":
    ss = build()
    for line in REPORT:
        print(line)
    to_pdf(ss)
    print("written", OUT, "work dir", WORK)
