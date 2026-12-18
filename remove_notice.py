p = "index.html"
lines = open(p, encoding="utf-8").read().splitlines()
new_lines = [l for l in lines if 'class="notice-banner compact"' not in l and 'Taslak hesap:' not in l]
open(p, "w", encoding="utf-8").write("\n".join(new_lines) + "\n")
print("UYARI_KALDIRILDI | kalan satir:", len(new_lines))
