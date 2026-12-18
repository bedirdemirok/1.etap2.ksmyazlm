import re, subprocess

html_path = "index.html"
h = open(html_path, encoding="utf-8").read()

# 1) Önce tüm tc-assignment buton ve view bloklarını temizle
h = re.sub(r'\s*<button[^>]*data-view=["\']tc-assignment["\'][^>]*>[\s\S]*?</button>', '', h, flags=re.S)
h = re.sub(r'\s*<section[^>]*id=["\']view-tc-assignment["\'][^>]*>[\s\S]*?</section>', '', h, flags=re.S)

# 2) Menüde tek satırda veya çok satırda yer alan fazla "TC tanımlama" butonlarını temizle (Ana sayfa / Hak sahipleri dışındakileri bozmadan)
h = re.sub(r'\s*<button\b[^>]*>\s*(?:<span[^>]*>.*?</span>\s*)?TC tanımlama\s*</button>', '', h, flags=re.S)

# 3) Mevcut bir nav-link butonunu bul ve birebir aynı yapıda tek bir TC tanımlama butonu üret
m_nav = re.search(r'(<button[^>]*class=["\'][^"\']*nav-link[^"\']*["\'][^>]*data-view=["\']owners["\'][^>]*>[\s\S]*?</button>)', h)
if not m_nav:
    m_nav = re.search(r'(<button[^>]*class=["\'][^"\']*nav-link[^"\']*["\'][^>]*>[\s\S]*?</button>)', h)
assert m_nav, "NAV_LINK_BULUNAMADI"

orig_nav = m_nav.group(1)
tc_nav = re.sub(r'data-view=["\'][^"\']+["\']', 'data-view="tc-assignment"', orig_nav)
tc_nav = tc_nav.replace(' active', '')
if 'data-staff-only=' not in tc_nav:
    tc_nav = tc_nav.replace('<button', '<button data-staff-only="true"', 1)

# Buton içindeki görünen metni "TC tanımlama" yap (iç içe span varsa en içteki metni değiştir)
if re.search(r'>\s*[^<]+</button>', tc_nav):
    tc_nav = re.sub(r'>\s*[^<]+</button>', '>TC tanımlama</button>', tc_nav)
else:
    tc_nav = re.sub(r'>([^<>]+)(</(?:span|strong|b)>)(\s*</button>)$', r'>TC tanımlama\2\3', tc_nav)

h = h[:m_nav.end()] + "\n        " + tc_nav.strip() + h[m_nav.end():]

# 4) view-tc-assignment ekranını ekle
view_html = """
        <section class="view inner-view" id="view-tc-assignment" hidden>
          <div class="view-header">
            <div>
              <div class="panel-eyebrow">PERSONEL İŞLEMİ · TC TANIMLAMA</div>
              <h2>TC tanımlama</h2>
              <p class="view-subtitle">TC kimlik numarası tanımlanmamış hak sahiplerine 11 haneli TC numarası ekleyin; kayıt sonrası hak sahibi giriş yapıp tercih oluşturabilir.</p>
            </div>
          </div>
          <section class="panel missing-tc-panel" id="missingTcPanel">
            <div class="panel-heading">
              <div><div class="panel-eyebrow">PERSONEL İŞLEMİ · TC TANIMLAMA</div><h3>TC kimlik numarası olmayan hak sahipleri</h3></div>
              <span class="mini-tag" id="missingTcCount">0 kişi</span>
            </div>
            <p class="panel-note">TC kimlik numarası tanımlanmayan hak sahipleri sisteme TC ile giriş yapamaz. Aşağıdan 11 haneli TC numarasını girip kaydettiğinizde ilgili hak sahibi giriş yapıp tercihini oluşturabilir.</p>
            <div id="missingTcList" aria-live="polite" style="display:grid;gap:10px;margin-top:10px;"></div>
          </section>
        </section>"""

m_owners = re.search(r'(<section[^>]*id=["\']view-owners["\'][^>]*>[\s\S]*?</section>)', h)
if m_owners:
    h = h[:m_owners.end()] + view_html + h[m_owners.end():]
else:
    h = h.replace("</main>", view_html + "\n      </main>", 1)

open(html_path, "w", encoding="utf-8").write(h)

# 5) app.js sözdizimini kontrol et
r = subprocess.run(["node", "--check", "app.js"], capture_output=True, text=True)
print("MENU_TEMIZ_VE_TEKLENDI | NODE_CHECK:", r.returncode)
if r.stderr:
    print(r.stderr)
