# Run from the repository root: cuts every code block and table of article.md into
# medium/gists/, runs each code block with node and compares its output with its comments.
import re, json, subprocess, html, sys
src = open("packages/maieutics/article.md").read()
names = ["part-one-birds.js", "partial-is-identity.js", "share-is-the-starling.js", "atoms.md", "trios.md",
         "warble-later.js", "curiosities.js", "if-else-fake.js", "tern.js", "tern-is-lazy.js", "tern-pure.js", "birds.md"]
# split into segments: code, table, text
parts = re.split(r"(```js\n.*?```\n|(?:^\|[^\n]*\|\n)+)", src, flags=re.S | re.M)
segments = []
for p in parts:
    if not p: continue
    if p.startswith("```js"): segments.append(("js", p[6:-4]))
    elif p.startswith("|"): segments.append(("table", p))
    else: segments.append(("text", p))
blocks = [s for s in segments if s[0] != "text"]
print(len(blocks), "blocks:", [b[0] for b in blocks], file=sys.stderr)
# name by order of appearance
order = []
js_names = [n for n in names if n.endswith(".js")]
md_names = {"| part 1": "birds.md", "| parameters": "atoms.md", "| functions in a set": "trios.md"}
ji = 0
for kind, body in blocks:
    if kind == "js":
        order.append(js_names[ji]); ji += 1
    else:
        order.append(next(v for k, v in md_names.items() if body.startswith(k)))
header = "// Maieutics of computers 2/3\n// helpers\nconst log = (...a) => console.log(...a);\n\n"
for (kind, body), name in zip(blocks, order):
    path = f"packages/maieutics/medium/gists/maieutics-2-{name}"
    if kind == "js":
        open(path, "w").write(header + body)
        out = subprocess.run(["node", path], capture_output=True, text=True).stdout.splitlines()
        want = re.findall(r"^log\(.*\); // (.*)$", body, re.M)
        print(("ok  " if out == want else "BAD ") + name, out if out != want else "", file=sys.stderr)
    else:
        open(path, "w").write(body)
json.dump({"order": order}, open("packages/maieutics/medium/order.json", "w"))
