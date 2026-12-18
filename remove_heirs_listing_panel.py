import re, subprocess

html_path = "index.html"
h = open(html_path, encoding="utf-8").read()

m = re.search(r'(?:<!--\s*Heirs Listing Panel\s*-->\s*)?<div class="panel" id="heirsListingPanel"[^>]*>.*?</div>\s*</div>', h, flags=re.S)
assert m, "HEIRS_LISTING_PANEL_BULUNAMADI"

h = h[:m.start()] + h[m.end():]
open(html_path, "w", encoding="utf-8").write(h)

js_path = "app.js"
s = open(js_path, encoding="utf-8").read()
s = re.sub(r'document\.querySelector\("#heirsListingPanel"\)\.hidden\s*=.*?;', '', s)
s = re.sub(r'document\.querySelector\("#totalHeirsCount"\)\.textContent\s*=.*?;', '', s)
s = re.sub(r'document\.querySelector\("#heirsTableBody"\)\.innerHTML\s*=.*?;', '', s)
open(js_path, "w", encoding="utf-8").write(s)

r = subprocess.run(["node", "--check", js_path], capture_output=True, text=True)
print("PANEL_KALDIRILDI | NODE_CHECK:", r.returncode)
