import io, sys, json, builtins, keyword, contextlib, warnings
import os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from bank import Q

warnings.simplefilter("ignore")

def run(code, inputs=None):
    inputs = list(inputs or [])
    out = io.StringIO()
    def fake_input(prompt=""):
        out.write(str(prompt))
        return inputs.pop(0)
    try:
        compiled = compile(code, "<q>", "exec")
    except SyntaxError:
        return "<ERR:SyntaxError>"
    g = {"__name__": "__main__", "input": fake_input}
    err = ""
    with contextlib.redirect_stdout(out):
        try:
            exec(compiled, g)
        except BaseException as e:
            err = "<ERR:%s>" % type(e).__name__
    return out.getvalue() + err

def norm(s):
    return "\n".join(line.rstrip() for line in s.strip().split("\n"))

errors = []
def bad(i, msg):
    errors.append(f"#{i} (block {Q[i]['sec']}, {Q[i]['q'][:50]}): {msg}")

def fill(code, values):
    for k, v in enumerate(values):
        code = code.replace(f"[[{k+1}]]", v)
    return code

for i, x in enumerate(Q):
    t = x["type"]
    if t in ("single", "multi"):
        n = len(x["options"])
        ans = x["answer"] if t == "multi" else [x["answer"]]
        if any(a >= n for a in ans): bad(i, "answer index out of range")
        if t == "multi" and len(ans) != x.get("pick"): bad(i, "pick count mismatch")
    if "expect" in x and t in ("single", "text"):
        got = run(x["code"], x.get("inputs"))
        if norm(got) != norm(x["expect"]):
            bad(i, f"ran -> {got!r}, expected {x['expect']!r}")
        if t == "single" and "<ERR" not in x["expect"]:
            if norm(x["options"][x["answer"]]) != norm(x["expect"]):
                bad(i, f"option text {x['options'][x['answer']]!r} != output {x['expect']!r}")
    if "count" in x:
        got = run(x["code"])
        c = got.count(x["count"])
        if str(c) != x["options"][x["answer"]]:
            bad(i, f"counted {c}, option says {x['options'][x['answer']]}")
    if t == "gap":
        for k, alts in enumerate(x["gaps"]):
            for alt in alts:
                vals = [g[0] for g in x["gaps"]]
                vals[k] = alt
                got = run(fill(x["code"], vals))
                if norm(got) != norm(x["expect"]):
                    bad(i, f"gap {k+1}={alt!r} gives {got!r}")
        for wrong in x.get("bank", []):
            if wrong in x["gaps"][0]:
                continue
            got = run(fill(x["code"], [wrong]))
            if norm(got) == norm(x["expect"]):
                bad(i, f"distractor {wrong!r} ALSO gives the expected output")
    if t == "order":
        got = run("\n".join(x["items"]))
        if norm(got) != norm(x["expect"]):
            bad(i, f"order gives {got!r}")
    if t == "group":
        g = x["groups"]
        for text, gi in x["items"]:
            name = g[gi]
            if name in ("ValueError", "TypeError", "IndexError"):
                got = run(text)
                if got != f"<ERR:{name}>": bad(i, f"{text!r} -> {got!r}, expected {name}")
            elif name in ("LookupError", "ArithmeticError"):
                if not issubclass(getattr(builtins, text), getattr(builtins, name)): bad(i, f"{text} not a {name}")
            elif "keyword" in name.lower():
                if keyword.iskeyword(text) != (gi == 0): bad(i, f"keyword check {text}")
            elif "variable name" in name:
                ok = text.isidentifier() and not keyword.iskeyword(text)
                if ok != (gi == 0): bad(i, f"name check {text}")
            elif "runs" in name or "never" in name:
                header = text.replace("for i in ", "").rstrip(":")
                if (len(eval(header)) > 0) != (gi == 0): bad(i, f"range check {text}")

print(f"{len(Q)} questions checked")
for s in (1, 2, 3, 4):
    items = [x for x in Q if x["sec"] == s]
    types = {}
    for x in items: types[x["type"]] = types.get(x["type"], 0) + 1
    print(f"  block {s}: {len(items)} questions {types}")
if errors:
    print("PROBLEMS:")
    for e in errors: print("  " + e)
    sys.exit(1)

# ---------- export ----------
out = []
counters = {1: 0, 2: 0, 3: 0, 4: 0}
for x in Q:
    counters[x["sec"]] += 1
    item = {k: v for k, v in x.items() if k not in ("expect", "count", "inputs", "code_lines")}
    item["id"] = f"P{x['sec']}-{counters[x['sec']]:02d}"
    if x["type"] in ("gap", "order", "group", "multi"):
        item["diff"] = 3
    elif x.get("code"):
        item["diff"] = 2
    else:
        item["diff"] = 1
    out.append(item)

with open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "data", "pcep.js"), "w", encoding="utf-8") as f:
    f.write("// PCEP-30-02 practice bank - original questions, answers verified by running the code\n")
    f.write("window.PCEP_BANK = " + json.dumps(out, ensure_ascii=False, indent=1) + ";\n")
print("written", len(out))
