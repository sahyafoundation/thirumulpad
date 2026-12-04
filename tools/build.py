"""Build the bilingual site into dist/.

    python tools/build.py            -> dist/ (English at /, Malayalam at /ml/)

Content lives in src/content/en.json and src/content/ml.json, page layout in
src/templates/*.html, and images, styles and scripts in public/. The GitHub
Actions workflow runs this script and deploys dist/ to GitHub Pages.
"""
import html, json, os, re, shutil

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC, PUBLIC, DIST = (os.path.join(ROOT, p) for p in ("src", "public", "dist"))


def esc(s):
    return html.escape(str(s), quote=True)


def blocks(C):
    w = C["works"]
    out = {}
    out["chips"] = "".join(f"<li>{c}</li>" for c in C["hero_chips"])
    out["life"] = "\n".join(f"        <p>{p}</p>" for p in C["life_paras"])
    out["facts"] = "\n".join(f"          <div><dt>{k}</dt><dd>{v}</dd></div>" for k, v in C["facts"])
    KEY = ' class="key"'
    out["timeline"] = "\n".join(
        f'      <li{KEY if key else ""}><span class="yr">{yr}</span><div class="ev"><b>{t}</b><span>{d}</span></div></li>'
        for yr, key, t, d in C["timeline"])
    out["facets"] = "\n".join(
        f'      <div class="facet"><span class="n">{i:02d}</span><h3>{t}</h3><p>{d}</p></div>'
        for i, (t, d) in enumerate(C["facets"], 1))
    out["works_stats"] = "".join(f'<div class="stat"><b>{n}</b><span>{l}</span></div>' for n, l in C["works_stats"])
    out["n_major"] = str(len(w["major"]))
    li = []
    for y, t, d, p in w["major"]:
        li.append(f'<li data-cat="major"><span class="y">{y}</span><div><span class="t">{esc(t)}</span><span class="d">{esc(d)}</span><span class="pub">{esc(p)}</span></div></li>')
    for i, (y, t, d) in enumerate(w["ashtanga"], 1):
        li.append(f'<li data-cat="ashtanga" hidden><span class="y">{y}</span><div><span class="t">{C["vol"]} {i} · {esc(t)}</span><span class="d">{esc(d)}</span><span class="pub">{esc(C["ashtanga_pub"])}</span></div></li>')
    for t, d in w["minor"]:
        li.append(f'<li data-cat="minor" hidden><span class="y">—</span><div><span class="t">{esc(t)}</span><span class="d">{esc(d)}</span></div></li>')
    for y, t, d, p in w["edited"]:
        li.append(f'<li data-cat="edited" hidden><span class="y">{y}</span><div><span class="t">{esc(t)}</span><span class="d">{esc(d)}</span><span class="pub">{esc(p)}</span></div></li>')
    out["works"] = "\n".join(li)
    out["prizes"] = "".join(
        f'<div class="prize{" first" if r == 1 else ""}" title="{esc(s)}, {y}: {C["prize_word_" + str(r)]}"><b>{str(y)[2:]}</b><small>{esc(s)}</small><i>{C["prize_" + str(r)]}</i></div>'
        for s, y, r in C["prizes"])
    out["awards"] = "\n".join(
        f'      <div class="award{" big" if big else ""}"><span class="yr">{y}</span><h3>{t}</h3><p>{d}</p></div>'
        for big, y, t, d in C["awards"])
    out["honours"] = "\n".join(
        f'        <li><span>{y}</span><div><b>{esc(t)}</b><br><span>{esc(o)}</span></div></li>' for y, t, o in C["honours"])
    def skt(sk):
        return f'<p class="sk" lang="sa">{sk}</p>' if sk else ""
    out["sayings"] = "\n".join(
        f'      <div class="saying">{skt(sk)}<blockquote>{q}</blockquote><span class="src">{src}</span></div>'
        for sk, q, src in C["sayings"])
    out["qa"] = "\n".join(f"      <details><summary>{q}</summary><p>{a}</p></details>" for q, a in C["qa"])
    return out


def render(tpl, C):
    B = blocks(C)
    tpl = re.sub(r"\{\{@(\w+)\}\}", lambda m: B[m.group(1)], tpl)

    def val(m):
        v = C[m.group(1)]
        return v if isinstance(v, str) else str(v)
    return re.sub(r"\{\{(\w+)\}\}", val, tpl)


def main():
    if os.path.isdir(DIST):
        shutil.rmtree(DIST)
    shutil.copytree(PUBLIC, DIST)
    for lang, sub in (("en", ""), ("ml", "ml")):
        C = json.load(open(os.path.join(SRC, "content", f"{lang}.json"), encoding="utf-8"))
        out_dir = os.path.join(DIST, sub)
        os.makedirs(out_dir, exist_ok=True)
        for page in ("index.html", "archive.html"):
            tpl = open(os.path.join(SRC, "templates", page), encoding="utf-8").read()
            page_html = render(tpl, C)
            left = re.findall(r"\{\{[@\w]+\}\}", page_html)
            if left:
                raise SystemExit(f"Unfilled placeholders in {lang}/{page}: {sorted(set(left))}")
            open(os.path.join(out_dir, page), "w", encoding="utf-8").write(page_html)
    open(os.path.join(DIST, ".nojekyll"), "w").close()
    print("Built", DIST)


if __name__ == "__main__":
    main()
