"""Copy the Google Drive links from tools/drive-links.csv into assets/archive-data.js.

1. Open tools/drive-links.csv in Excel / LibreOffice / Google Sheets.
2. Paste each PDF's Drive share link (Anyone with the link -> Viewer) in the "Drive link" column.
3. Save as CSV (same name), then run:   python tools/apply_drive_links.py
4. Commit and push (GitHub Actions rebuilds the site). The archive viewer shows "Read the PDF" for every item with a link.
"""
import csv, json, os
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
data_path = os.path.join(root, "public", "assets", "archive-data.js")
raw = open(data_path, encoding="utf-8").read()
data = json.loads(raw.split("=", 1)[1].strip().rstrip(";"))
links = {}
with open(os.path.join(root, "tools", "drive-links.csv"), encoding="utf-8-sig", newline="") as f:
    for r in csv.DictReader(f):
        url = (r.get("Drive link") or "").strip()
        if url.startswith("https://"):
            links[r["Master ID"].strip()] = url
n = 0
for d in data:
    url = links.get(d["id"], "")
    pdf, folder = ("", url) if "/folders/" in url else (url, "")
    if (pdf, folder) != (d.get("drive", ""), d.get("folder", "")):
        d["drive"], d["folder"] = pdf, folder; n += 1
open(data_path, "w", encoding="utf-8").write("window.ARCHIVE=" + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";\n")
print(f"{len(links)} items have Drive links ({n} changed).")
