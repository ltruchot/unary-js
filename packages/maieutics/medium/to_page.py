# Run from the repository root, after build.py: writes .local/maieutics-2-medium.html,
# the page to copy into a new Medium story.
import re, json, html, os
os.makedirs(".local", exist_ok=True)
src = open("packages/maieutics/article.md").read()
urls = json.load(open("packages/maieutics/medium/urls.json"))
order = json.load(open("packages/maieutics/medium/order.json"))["order"]
parts = re.split(r"(```js\n.*?```\n|(?:^\|[^\n]*\|\n)+)", src, flags=re.S | re.M)
out, bi = [], 0
def inline(t):
    t = html.escape(t, quote=False)
    t = re.sub(r"`([^`]+)`", r"<code>\1</code>", t)
    t = re.sub(r"\*\*([^*]+)\*\*", r"<strong>\1</strong>", t)
    t = re.sub(r"(?<![\w])_([^_]+)_(?![\w])", r"<em>\1</em>", t)
    t = re.sub(r"\[([^\]]+)\]\(([^)]+)\)", r'<a href="\2">\1</a>', t)
    return t
for p in parts:
    if not p: continue
    if p.startswith("```js") or p.startswith("|"):
        u = urls[order[bi]]; bi += 1
        out.append(f'<p class="gist">{u}</p>'); continue
    for block in re.split(r"\n\s*\n", p.strip()):
        lines = block.splitlines()
        if not lines: continue
        if lines[0].startswith("# "): out.append(f"<h1>{inline(lines[0][2:])}</h1>")
        elif lines[0].startswith("## "): out.append(f"<h3>{inline(lines[0][3:])}</h3>")
        elif lines[0].startswith("### "): out.append(f"<h4>{inline(lines[0][4:])}</h4>")
        elif lines[0].startswith(">"): out.append("<blockquote>" + inline(" ".join(l.lstrip("> ").strip() for l in lines)) + "</blockquote>")
        elif lines[0].startswith("- "):
            items, cur = [], []
            for l in lines:
                if l.startswith("- "):
                    if cur: items.append(" ".join(cur))
                    cur = [l[2:].strip()]
                else: cur.append(l.strip())
            items.append(" ".join(cur))
            out.append("<ul>" + "".join(f"<li>{inline(i)}</li>" for i in items) + "</ul>")
        else: out.append(f"<p>{inline(' '.join(l.strip() for l in lines))}</p>")
body = "\n".join(out)
page = f"""<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Maieutics 2/3 for Medium</title>
<style>body{{font-family:Georgia,serif;max-width:720px;margin:2em auto;padding:0 16px;line-height:1.6}}
.gist{{font-family:monospace;background:#eef;padding:4px}} .help{{font-family:sans-serif;background:#ffd;padding:8px;border:1px solid #cc9}}</style></head><body>
<div class="help">Copy from the title below to the end (click just before the title, Ctrl+Shift+End, Ctrl+C), paste in a new Medium story. Then turn each blue gist link into an embed: click at the end of its line, delete the last character and type it again, then press Enter (or paste the link alone on an empty line).</div>
{body}
</body></html>"""
open(".local/maieutics-2-medium.html", "w").write(page)
print(bi, "gists placed", len(out), "blocks")
