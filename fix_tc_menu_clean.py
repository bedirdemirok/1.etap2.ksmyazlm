import re, subprocess

html_path = "index.html"
h = open(html_path, encoding="utf-8").read()

# Giriş ve marka alanındaki bozuk "TC tan²mlama" metinlerini onar
h = h.replace('id="showStaffLogin" type="button">TC tan²mlama</button>', 'id="showStaffLogin" type="button">Personel girişi</button>')
h = h.replace('id="showOwnerLogin" type="button">TC tan²mlama</button>', 'id="showOwnerLogin" type="button">Hak sahibi girişi</button>')
h = h.replace('id="backToLoginChoices" type="button">TC tan²mlama</button>', 'id="backToLoginChoices" type="button">Giriş seçimine dön</button>')
h = h.replace('<button class="primary-button" type="submit">TC tan²mlama</button>', '<button class="primary-button" type="submit">Giriş yap</button>')
h = h.replace('</span>TC tan²mlama</a>', '</span></a>')

# Varsa önceki tc-assignment buton ve bölümünü temizle
h = re.sub(r'\s*<button[^>]*data-view=["\']tc-assignment["\'][^>]*>[\s\S]*?</button>', '', h, flags=re.S)
h = re.sub(r'\s*<section[^>]*id=["\']view-tc-assignment["\'][^>]*>[\s\S]*?</section>', '', h, flags=re.S)

# Mevcut nav-link buton yapısını bul (owners veya herhangi bir nav-link)
m_nav = re.search(r'(<button[^>]*class=["\'][^"\']*nav-link[^"\']*["\'][^>]*data-view=["\']owners["\'][^>]*>[\s\S]*?</button>)', h)
if not m_nav:
    m_nav = re.search(r'(<button[^>]*class=["\'][^"\']*nav-link[^"\']*["\'][^>]*>[\s\S]*?</button>)', h)
assert m_nav, "NAV_LINK_BULUNAMADI"

orig_nav = m_nav.group(1)
tc_nav = re.sub(r'data-view=["\'][^"\']+["\']', 'data-view="tc-assignment"', orig_nav)
if 'data-staff-only=' not in tc_nav:
    tc_nav = tc_nav.replace('<button', '<button data-staff-only="true"', 1)
if re.search(r'>\s*[^<]+</button>', tc_nav):
    tc_nav = re.sub(r'>\s*[^<]+</button>', '>TC tanımlama</button>', tc_nav)
else:
    tc_nav = re.sub(r'(</svg>)[\s\S]*?</button>', r'\1 TC tanımlama</button>', tc_nav)

h = h[:m_nav.end()] + "\n        " + tc_nav.strip() + h[m_nav.end():]

# view-tc-assignment bölümünü ekle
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

js_path = "app.js"
s = open(js_path, encoding="utf-8").read()
s = re.sub(r'\nif \(!window\.__tcAssignmentNavClickBound\)[\s\S]*?\}, true\);\n\}', '', s)

handler_code = """
if (!window.__tcAssignmentNavClickBound) {
  window.__tcAssignmentNavClickBound = true;
  document.addEventListener("click", (event) => {
    const btn = event.target.closest('.nav-link[data-view="tc-assignment"], [data-view="tc-assignment"]');
    if (!btn) return;
    event.preventDefault();
    event.stopPropagation();

    if (typeof activeSession !== "undefined" && activeSession?.role === "owner") return;

    document.querySelectorAll('[data-view]').forEach((item) => {
      const active = item === btn;
      item.classList.toggle("active", active);
      item.setAttribute("aria-current", active ? "page" : "false");
    });

    document.querySelectorAll('.view').forEach((viewEl) => {
      const isTarget = viewEl.id === "view-tc-assignment";
      viewEl.hidden = !isTarget;
      viewEl.classList.toggle("active", isTarget);
    });

    if (typeof renderMissingTcPanel === "function") {
      renderMissingTcPanel();
    }
  }, true);
}
"""
s = s + "\n" + handler_code
open(js_path, "w", encoding="utf-8").write(s)

r = subprocess.run(["node", "--check", js_path], capture_output=True, text=True)
print("ONARIM_VE_MENU_OK | NODE_CHECK:", r.returncode)
if r.stderr:
    print(r.stderr)
