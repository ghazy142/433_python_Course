"""Build the short Python 431 Course Book (Sessions 1-16) as a PDF.

python3 tools/book431/build.py
Every ```run and ```predict block is executed, so outputs and answers are real.
Uses the helpers of tools/book433/build.py (running code, markup, highlighting).
"""
import html, re, sys, tempfile
from pathlib import Path

HERE = Path(__file__).parent
sys.path.insert(0, str(HERE.parent / "book433"))
import build as base  # noqa: E402
from build import run, inline, code_html, output_html, parse, FMT  # noqa: E402

ROOT = HERE.parent.parent
CFG = {
    "content_dir": HERE, "files": ["content_a.md", "content_b.md", "content_c.md"],
    "out": ROOT / "coursebook" / "Python_431_Course_Book_Sessions_1-16.pdf",
    "short": "Python 431", "book": "Python 431 Course Book",
    "eyebrow": "Python basics · Sessions 1 – 16",
    "cover_title": "Python 431<br><span>Course Book</span>",
    "cover_lead": "print, input, variables, decisions, loops and lists,<br>in short chapters with real outputs, tasks and quick checks.",
    "cover_code": 'name = input("Your name: ")\nfor session in range(1, 17):\n    learn(session)\nprint(name, "is a Python coder!")',
    "intro_eyebrow": "Python 431 · Python basics",
    "pdf_title": "Python 431 Course Book: Sessions 1-16", "subject": "Python 431 - Python basics",
}
OUT = None
WORK = Path(tempfile.mkdtemp(prefix="book431_"))
base.WORK = WORK
REPORT = []
ACCENTS = ["#ffd43b", "#5fb3f5", "#7ad19a", "#ff9f6b", "#c79bf2", "#ff7d9c"]


def render_session(s):
    lines = s["body"].split("\n")
    out, predicts, para = [], [], []
    i = 0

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
                    REPORT.append(f"S{s['n']} shows error -> {e}")
                wide = " wide" if " wide" in " " + opts else ""
                out.append(f'<div class="ex{wide}"><pre class="code">{code_html(block)}</pre>{output_html(o, e)}</div>')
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
            if kind == "learn":
                chips = "".join(f'<span class="goal">{inline(x)}</span>' for x in items)
                out.append(f'<div class="goals"><span class="glbl">Today you will</span>{chips}</div>')
            else:
                lis = "".join(f"<li>{inline(x)}</li>" for x in items)
                out.append(f'<div class="tasks"><div class="lbl">Your turn</div><ul>{lis}</ul></div>')
            continue
        m = re.match(r"!(tip|exam|warn) (.*)", ln)
        if m:
            flush()
            label = {"tip": "Tip", "exam": "Remember", "warn": "Watch out"}[m.group(1)]
            out.append(f'<div class="call {m.group(1)}"><span class="clabel">{label}</span>{inline(m.group(2))}</div>')
            i += 1
            continue
        if ln.startswith("## "):
            flush(); out.append(f"<h2>{inline(ln[3:])}</h2>"); i += 1; continue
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

    cards = "".join(
        f'<div class="pq"><div class="pqn">{k}</div><pre class="code">{code_html(c)}</pre>'
        f'<div class="line">Output:</div></div>' for k, (c, a) in enumerate(predicts, 1))
    out.append(f'<div class="check"><div class="chead"><b>Quick check</b><span>What does it print? Answers at the back.</span></div>'
               f'<div class="pqs n{len(predicts)}">{cards}</div></div>')
    accent = ACCENTS[(s["n"] - 1) % len(ACCENTS)]
    head = (f'<section class="session" id="s{s["n"]}" style="--acc:{accent}"><div class="shead"><span class="mk">MARKS{s["n"]}X</span>'
            f'<div class="snum"><span>SESSION</span>{s["n"]:02d}</div>'
            f'<div><div class="sblock">{inline(s["block"])}</div><h1>{inline(s["title"])}</h1></div></div>')
    body = "\n".join(out).replace("<p>", '<p class="lead">', 1)
    return head + body + "</section>", predicts


CHEAT = """
<section class="cheat" id="cheat"><span class="mk">MARKCHEATX</span>
<div class="shead small"><div><div class="sblock">Keep it next to your computer</div><h1>Cheat sheet</h1></div></div>
<div class="cols">
<div>
<h3>Text (strings)</h3>
<table class="tbl compact">
<tr><td><code>print("a", "b", sep="-")</code></td><td>a-b</td></tr>
<tr><td><code>name = input("Name? ")</code></td><td>always gives text</td></tr>
<tr><td><code>"Hi " + str(5)</code></td><td>Hi 5</td></tr>
<tr><td><code>f"{x} apples"</code></td><td>put x into the text</td></tr>
<tr><td><code>len("cat")</code></td><td>3</td></tr>
<tr><td><code>"a b".split(" ")</code></td><td>['a', 'b']</td></tr>
<tr><td><code>"cat".upper()</code> / <code>.lower()</code> / <code>.title()</code></td><td>CAT / cat / Cat</td></tr>
<tr><td><code>"hello".replace("l", "L")</code></td><td>heLLo</td></tr>
<tr><td><code>"hello".find("l")</code> / <code>.count("l")</code></td><td>2 / 2</td></tr>
<tr><td><code>"12".isdigit()</code></td><td>True</td></tr>
</table>
<h3>Numbers</h3>
<table class="tbl compact">
<tr><td><code>7 / 2</code></td><td>3.5</td><td><code>7 // 2</code></td><td>3</td></tr>
<tr><td><code>7 % 2</code></td><td>1 (remainder)</td><td><code>2 ** 3</code></td><td>8</td></tr>
<tr><td><code>int("5")</code></td><td>5</td><td><code>int(4.9)</code></td><td>4</td></tr>
<tr><td><code>x += 1</code></td><td>x = x + 1</td><td><code>bin(5)</code></td><td>'0b101'</td></tr>
</table>
<h3>Decisions</h3>
<pre class="plain mini">if points >= 90:
    print("A")
elif points >= 75:
    print("B")
else:
    print("Try again")</pre>
<p class="tiny"><code>==</code> equal · <code>!=</code> not equal · <code>and</code> both · <code>or</code> at least one · <code>in</code> is it inside?</p>
</div>
<div>
<h3>Loops</h3>
<pre class="plain mini">i = 1                    for i in range(1, 6):
while i <= 5:                print(i)
    print(i)
    i += 1</pre>
<table class="tbl compact">
<tr><td><code>range(4)</code></td><td>0 1 2 3</td></tr>
<tr><td><code>range(1, 5)</code></td><td>1 2 3 4</td></tr>
<tr><td><code>range(0, 10, 3)</code></td><td>0 3 6 9</td></tr>
<tr><td><code>range(3, 0, -1)</code></td><td>3 2 1</td></tr>
<tr><td><code>break</code></td><td>stop the loop now</td></tr>
</table>
<h3>Lists</h3>
<table class="tbl compact">
<tr><td><code>a = [5, 8, 2]</code></td><td>a list</td></tr>
<tr><td><code>a[0]</code> / <code>a[-1]</code></td><td>first / last</td></tr>
<tr><td><code>a[1:3]</code></td><td>index 1 and 2</td></tr>
<tr><td><code>a.append(x)</code></td><td>add to the end</td></tr>
<tr><td><code>a.insert(0, x)</code></td><td>add to the front</td></tr>
<tr><td><code>a.remove(x)</code> / <code>a.pop(i)</code></td><td>remove by value / by index</td></tr>
<tr><td><code>a.extend([1, 2])</code></td><td>add many elements</td></tr>
<tr><td><code>len(a)</code> <code>sum(a)</code> <code>min(a)</code> <code>max(a)</code></td><td>size, total, smallest, biggest</td></tr>
<tr><td><code>a.index(x)</code> / <code>a.count(x)</code></td><td>where is x / how many x</td></tr>
<tr><td><code>a.sort()</code> / <code>sorted(a)</code></td><td>sort it / a sorted copy</td></tr>
<tr><td><code>x in a</code> / <code>x not in a</code></td><td>True or False</td></tr>
</table>
<h3>Common errors</h3>
<table class="tbl compact">
<tr><td><code>SyntaxError</code></td><td>missing <code>:</code> or bracket</td></tr>
<tr><td><code>IndentationError</code></td><td>wrong spaces at the start</td></tr>
<tr><td><code>TypeError</code></td><td><code>"Age: " + 12</code></td></tr>
<tr><td><code>ValueError</code></td><td><code>int("cat")</code></td></tr>
<tr><td><code>IndexError</code></td><td>no element at that index</td></tr>
<tr><td><code>NameError</code></td><td>a typo in a name</td></tr>
</table>
</div></div></section>"""


def build(cheat=None):
    cheat = CHEAT if cheat is None else cheat
    md = "\n".join((CFG["content_dir"] / f).read_text(encoding="utf-8") for f in CFG["files"])
    sessions = parse(md)
    parts, keys = [], []
    for s in sessions:
        h, pred = render_session(s)
        parts.append(h)
        keys.append((s, pred))

    ak = ['<section class="answers" id="answers"><span class="mk">MARKANSX</span><div class="shead small"><div>'
          '<div class="sblock">Quick check</div><h1>Answers</h1></div></div><div class="akcols">']
    for s, pred in keys:
        rows = "".join(f'<div class="akr"><span class="akn">{k}</span><pre>{html.escape(a)}</pre></div>' for k, (c, a) in enumerate(pred, 1))
        ak.append(f'<div class="aks"><h3>{s["n"]} · {inline(s["title"])}</h3>{rows}</div>')
    ak.append("</div></section>")

    toc = "".join(
        f'<a class="tocr" href="#s{s["n"]}" style="--acc:{ACCENTS[(s["n"] - 1) % len(ACCENTS)]}"><span class="tn">{s["n"]:02d}</span>'
        f'<span class="tt">{inline(s["title"])}<small>{inline(s["block"])}</small></span><span class="tp">{{p{s["n"]}}}</span></a>'
        for s in sessions)
    toc += ('<a class="tocr extra" href="#cheat"><span class="tn">★</span><span class="tt">Cheat sheet</span><span class="tp">{pcheat}</span></a>'
            '<a class="tocr extra" href="#answers"><span class="tn">✓</span><span class="tt">Answers</span><span class="tp">{panswers}</span></a>')

    intro = f"""
<section class="intro">
<div class="shead small"><div><div class="sblock">{CFG["intro_eyebrow"]}</div><h1>How to use this book</h1></div></div>
<p class="lead">One short chapter for every session. Read it after class, try the examples, and you'll remember everything you learnt.</p>
<div class="howgrid">
<div class="how"><div class="hi">1</div><b>Type the code</b><p>Don't just read it: type every example into PyCharm and change it. The dark box shows what it prints.</p></div>
<div class="how"><div class="hi">2</div><b>Look for the boxes</b><p><span class="tag tip">Tip</span> something useful · <span class="tag warn">Watch out</span> a common mistake</p></div>
<div class="how"><div class="hi">3</div><b>Your turn</b><p>The green box has the tasks of the session. Try them yourself before you look at any solution.</p></div>
<div class="how"><div class="hi">4</div><b>Quick check</b><p>Guess what the code prints, write it down, then check the answers at the back.</p></div>
</div>
<h2 class="toch">Contents</h2>
<div class="toc">{toc}</div>
</section>"""

    css = (HERE.parent / "book433" / "book.css").read_text(encoding="utf-8") + (HERE / "extra.css").read_text(encoding="utf-8") + FMT.get_style_defs(".code")
    doc = (f'<!DOCTYPE html><html><head><meta charset="utf-8"><title>{CFG["book"]}</title><style>{css}</style></head>'
           f'<body class="b431">{intro}{"".join(parts)}{cheat}{"".join(ak)}</body></html>')
    cover_code = code_html(CFG["cover_code"])
    cover = f"""<!DOCTYPE html><html><head><meta charset="utf-8"><style>{css}</style></head><body class="coverbody">
<div class="cover"><div class="cv-top"><div class="cv-logo">py</div><div>{CFG["book"]}</div></div>
<div class="cv-mid"><div class="cv-eyebrow">{CFG["eyebrow"]}</div><h1>{CFG["cover_title"]}</h1>
<p>{CFG["cover_lead"]}</p></div>
<div class="cv-dots">{''.join(f'<i style="background:{c}"></i>' for c in ACCENTS)}</div>
<div class="cv-code"><pre>{cover_code}</pre></div>
<div class="cv-bot"><div><b>Prepared by Eng. Mohamed Ghazy</b><br>Senior Trainer</div><div class="cv-bars"><i></i><i></i><i></i><i></i></div></div></div></body></html>"""
    (WORK / "body.html").write_text(doc, encoding="utf-8")
    (WORK / "cover.html").write_text(cover, encoding="utf-8")
    return sessions


def to_pdf():
    from playwright.sync_api import sync_playwright
    from pypdf import PdfReader, PdfWriter
    footer = ('<div style="width:100%;font-family:Inter,sans-serif;font-size:8px;color:#8a93a3;padding:0 14mm;display:flex;justify-content:space-between">'
              f'<span>{CFG["book"]} · Eng. Mohamed Ghazy</span><span class="pageNumber"></span></div>')
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page()
        body_html = (WORK / "body.html").read_text(encoding="utf-8")

        def render(text, path):
            (WORK / "tmp.html").write_text(text, encoding="utf-8")
            pg.goto((WORK / "tmp.html").as_uri())
            pg.evaluate("document.fonts.ready.then(() => true)")
            pg.wait_for_timeout(300)
            pg.pdf(path=str(path), format="A4", print_background=True, display_header_footer=True,
                   header_template="<span></span>", footer_template=footer,
                   margin={"top": "13mm", "bottom": "14mm", "left": "14mm", "right": "14mm"})

        body_pdf = WORK / "body.pdf"
        final, nums = body_html, {}
        for _ in range(4):
            render(final, body_pdf)
            found = {}
            for k, page in enumerate(PdfReader(str(body_pdf)).pages):
                flat = (page.extract_text() or "").replace(" ", "").replace("\n", "")
                for m in re.findall(r"MARK(S\d+|CHEAT|ANS)X", flat):
                    found.setdefault({"CHEAT": "pcheat", "ANS": "panswers"}.get(m, "p" + m[1:]), k + 1)
            if found == nums:
                break
            nums = found
            final = body_html
            for k, v in nums.items():
                final = final.replace("{" + k + "}", str(v))
        pg.goto((WORK / "cover.html").as_uri())
        pg.wait_for_timeout(300)
        cover_pdf = WORK / "cover.pdf"
        pg.pdf(path=str(cover_pdf), format="A4", print_background=True, margin={"top": "0", "bottom": "0", "left": "0", "right": "0"})
        b.close()
    w = PdfWriter()
    w.append(str(cover_pdf))
    w.append(str(body_pdf))
    w.add_metadata({"/Title": CFG["pdf_title"], "/Author": "Eng. Mohamed Ghazy", "/Subject": CFG["subject"]})
    w.write(str(CFG["out"]))
    print("pages:", len(PdfReader(str(CFG["out"])).pages), "toc:", nums)


if __name__ == "__main__":
    build()
    for line in REPORT:
        print(line)
    to_pdf()
    print("written", CFG["out"], "work", WORK)
