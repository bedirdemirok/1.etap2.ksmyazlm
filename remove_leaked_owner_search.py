import re, subprocess

p = "index.html"
h = open(p, encoding="utf-8").read()

# "İsme göre hak sahibi ara" veya "Hak sahibi seçilmedi" içeren dış <section> veya <div> bloğunu bul ve sil
patterns = [
    r'\s*<section\b[^>]*>[\s\S]*?(?:İsme göre hak sahibi ara|Hak sahibi seçilmedi)[\s\S]*?</section>',
    r'\s*<div\b[^>]*class=["\'][^"\']*(?:search|owner-search|picker|lookup)[^"\']*["\'][^>]*>[\s\S]*?(?:İsme göre hak sahibi ara|Hak sahibi seçilmedi)[\s\S]*?</div>',
]

removed = 0
for pat in patterns:
    h, n = re.subn(pat, '', h, flags=re.S)
    removed += n

# Eğer blok tek satırda veya farklı etiket içindeyse ilgili satırı/kısmı temizle
if removed == 0 and ("İsme göre hak sahibi ara" in h or "Hak sahibi seçilmedi" in h):
    h = re.sub(r'[^<>\n]*(?:İsme göre hak sahibi ara|Hak sahibi seçilmedi)[^<>\n]*', '', h)
    removed = 1

open(p, "w", encoding="utf-8").write(h)
r = subprocess.run(["node", "--check", "app.js"], capture_output=True, text=True)
print(f"TEMIZLENEN_BLOK: {removed} | NODE_CHECK: {r.returncode}")
if r.stderr:
    print(r.stderr)
