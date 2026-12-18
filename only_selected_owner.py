import re

html_path = "index.html"
h = open(html_path, encoding="utf-8").read()
h = h.replace(
    '<button class="secondary-button" id="clearSelectedOwnerDirectoryBtn" type="button">Tüm kayıtları göster</button>',
    '<button class="secondary-button" id="clearSelectedOwnerDirectoryBtn" type="button">Seçimi temizle</button>',
    1
)
open(html_path, "w", encoding="utf-8").write(h)

js_path = "app.js"
s = open(js_path, encoding="utf-8").read()

m = re.search(
    r"function renderOwners\(\)\s*\{\s*document\.querySelector\(\"#ownerCount\"\)\.textContent\s*=\s*`\$\{owners\.length\} kayıt`;\s*updateOwnerDirectorySearchUI\(\);",
    s
)
assert m, "RENDER_OWNERS_BASI_BULUNAMADI"

m_map = re.search(r"ownerList\.innerHTML\s*=\s*(?:owners|visibleOwners)\.map\(\(owner\)\s*=>", s[m.end():])
assert m_map, "OWNER_LIST_MAP_BULUNAMADI"

map_start = m.end() + m_map.start()
replacement_head = """
  if (!selectedDirectoryOwnerId) {
    ownerList.innerHTML = '<div class="empty-owners panel"><span class="empty-owners-icon">⌕</span><h3>Hak sahibi seçilmedi</h3><p>Yukarıdaki arama kutusuna ad veya soyad yazıp listeden bir hak sahibi seçin.</p></div>';
    return;
  }

  const visibleOwners = owners.filter((o) => o.id === selectedDirectoryOwnerId);

  if (!visibleOwners.length) {
    selectedDirectoryOwnerId = null;
    ownerList.innerHTML = '<div class="empty-owners panel"><span class="empty-owners-icon">⌕</span><h3>Hak sahibi seçilmedi</h3><p>Yukarıdaki arama kutusuna ad veya soyad yazıp listeden bir hak sahibi seçin.</p></div>';
    return;
  }

  ownerList.innerHTML = visibleOwners.map((owner) =>"""

s = s[:map_start] + re.sub(
    r"ownerList\.innerHTML\s*=\s*(?:owners|visibleOwners)\.map\(\(owner\)\s*=>",
    replacement_head.strip(),
    s[map_start:],
    count=1
)

open(js_path, "w", encoding="utf-8").write(s)
print("Yalnızca_SEÇİLEN_HAK_SAHİBİ_GÖRÜNÜR_YAPILDI")
