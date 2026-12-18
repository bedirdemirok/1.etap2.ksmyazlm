import re

p = "index.html"
html = open(p, encoding="utf-8").read()

m = re.search(r"<h2>Örnek uzlaşma</h2>", html)
assert m, "ORNEK_UZLASMA_BULUNAMADI"

start = html.rfind("<", 0, m.start())
prev_open = html.rfind("<div", 0, start)
if prev_open != -1 and "stat" not in html[prev_open:start]:
    start = prev_open

end_marker = "project-gallery-layout"
end_pos = html.find(end_marker, m.end())
assert end_pos != -1, "GALERI_SINIRI_BULUNAMADI"
end_div = html.rfind("<div", m.end(), end_pos)
assert end_div != -1, "KAPATMA_DIV_BULUNAMADI"

new_html = html[:start] + html[end_div:]
open(p, "w", encoding="utf-8").write(new_html)
print("ORNEK_UZLASMA_KALDIRILDI | silinen karakter:", len(html) - len(new_html))
