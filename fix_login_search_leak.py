import re, subprocess

p = "index.html"
h = open(p, encoding="utf-8").read()

# Duyurular bölümünden sonra gelen ve giriş ekranı içine taşan "İsme göre hak sahibi ara" / "Hak sahibi seçilmedi" bloğunu kaldır
h = re.sub(
    r'(</section>\s*</div>\s*</section>)[\s\S]*?(?=<div class="app-shell"|<section class="view")',
    r'\1\n\n  ',
    h,
    count=1,
    flags=re.S,
)

open(p, "w", encoding="utf-8").write(h)
r = subprocess.run(["node", "--check", "app.js"], capture_output=True, text=True)
print("GIRIS_ARAMA_TEMIZ | NODE_CHECK:", r.returncode)
if r.stderr:
    print(r.stderr)
