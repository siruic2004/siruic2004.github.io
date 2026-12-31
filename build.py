"""python3 build.py           -> index.html（网站用，照片和简历是独立文件）
python3 build.py --single  -> preview.html（单个文件，方便发给别人预览）"""
import base64, json, pathlib, re, sys
s = pathlib.Path(__file__).parent / "src"
r = lambda n: (s / n).read_text("utf-8")
font = lambda n, f, w: "@font-face{font-family:%s;font-weight:%s;src:url(data:font/woff2;base64,%s)}" % (n, w, base64.b64encode((s / f).read_bytes()).decode())
def book(f):
    head, notes = f.read_text("utf-8").split("\n---\n", 1)
    meta = dict(l.split(":", 1) for l in head.splitlines() if ":" in l)
    return {**{k.strip(): v.strip() for k, v in meta.items()}, "notes": notes.strip()}
def both(f):
    z = f.parent / "zh" / f.name
    return {**book(f), **({"zh": book(z)} if z.exists() else {})}
pages = lambda d: json.dumps([both(f) for f in sorted((s / d).glob("*.md"))], ensure_ascii=False).replace("</", "<\\/")
out = (r("page.html").replace("/*FONTS*/", font("PS2P", "press-start-2p.woff2", "400") + font("FP", "fusion-pixel-zh.woff2", "400") + font("Nunito", "nunito.woff2", "200 1000"))
       .replace("/*CSS*/", r("style.css")).replace("/*JS*/", r("content.js") + f"const BOOKS={pages('books')};\nconst SONGS={pages('songs')};\n" + r("game.js")))
root = s.parent
def embed(m):
    f = root / m[1]
    if not f.exists():
        if "xxx" not in m[1]: print("找不到文件:", m[1])
        return m[0]
    if "--single" not in sys.argv: return m[0]
    kind = {".jpg": "image/jpeg", ".png": "image/png", ".pdf": "application/pdf"}[f.suffix]
    return '"data:%s;base64,%s"' % (kind, base64.b64encode(f.read_bytes()).decode())
out = re.sub(r'"((?:photos/[\w.-]+|resume)\.(?:jpg|png|pdf))"(?=[,\]}\s])', embed, out)
name = "preview.html" if "--single" in sys.argv else "index.html"
(root / name).write_text(out, "utf-8")
print(name, len(out) // 1024, "KB")
