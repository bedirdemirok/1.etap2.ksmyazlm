import re, subprocess

html_path = "index.html"
h = open(html_path, encoding="utf-8").read()

# Hak sahipleri veya Konut tercihi metnini içeren buton/link satırını bul
m_btn = re.search(
    r'(<(?:button|a)\b[^>]*>[\s\S]*?(?:Hak sahipleri|Konut tercihi)[\s\S]*?</(?:button|a)>)',
    h,
    flags=re.I,
)
assert m_btn, "MENU_BUTONU_BULUNAMADI"

orig_btn = m_btn.group(1)
# Eski tc-assignment varsa temizle
h = re.sub(r'\s*<(?:button|a)\b[^>]*data-view=["\']tc-assignment["\'][^>]*>[\s\S]*?</(?:button|a)>', '', h, flags=re.S)
m_btn = re.search(
    r'(<(?:button|a)\b[^>]*>[\s\S]*?(?:Hak sahipleri|Konut tercihi)[\s\S]*?</(?:button|a)>)',
    h,
    flags=re.I,
)
orig_btn = m_btn.group(1)

# Kopya buton oluştur: aynı sınıf ve ikon yapısını koru, sadece hedef ve metni "TC tanımlama" yap
tc_btn = re.sub(r'data-view=["\'][^"\']+["\']', 'data-view="tc-assignment"', orig_btn)
if 'data-view=' not in tc_btn:
    tc_btn = re.sub(r'^<(button|a)\b', r'<\1 data-view="tc-assignment"', tc_btn, flags=re.I)

if re.search(r'>\s*[^<]+</(?:button|a)>', tc_btn):
    tc_btn = re.sub(r'>\s*[^<]+</(button|a)>', r'>TC tanımlama</\1>', tc_btn, flags=re.I)
else:
    tc_btn = re.sub(r'(</svg>)\s*([\s\S]*?)</(button|a)>', lambda m: f"{m.group(1)} TC tanımlama</{m.group(3)}>", tc_btn, flags=re.I)

# Satır içi tek satırda kalması için fazla boşlukları toparla
tc_btn = re.sub(r'\s+', ' ', tc_btn).strip()

# #missingTcPanel'i view-tc-assignment içine al, #view-owners içinde bırakma
panel_match = re.search(r'<section[^>]*id=["\']missingTcPanel["\'][^>]*>[\s\S]*?</section>\s*', h)
panel_block = panel_match.group(0).strip() if panel_match else """<section class="panel missing-tc-panel" id="missingTcPanel">
  <div class="panel-heading">
    <div><div class="panel-eyebrow">PERSONEL İŞLEMİ · TC TANIMLAMA</div><h3>TC kimlik numarası olmayan hak sahipleri</h3></div>
    <span class="mini-tag" id="missingTcCount">0 kişi</span>
  </div>
  <p class="panel-note">TC kimlik numarası tanımlanmayan hak sahipleri sisteme TC ile giriş yapamaz. Aşağıdan 11 haneli TC numarasını girip kaydettiğinizde ilgili hak sahibi giriş yapıp tercihini oluşturabilir.</p>
  <div id="missingTcList" aria-live="polite" style="display:grid;gap:10px;margin-top:10px;"></div>
</section>"""
if panel_match:
    h = h[:panel_match.start()] + h[panel_match.end():]

# Menüde yerine ekle
m_btn = re.search(
    r'(<(?:button|a)\b[^>]*>[\s\S]*?(?:Hak sahipleri|Konut tercihi)[\s\S]*?</(?:button|a)>)',
    h,
    flags=re.I,
)
h = h[:m_btn.end()] + "\n            " + tc_btn + h[m_btn.end():]

# view-tc-assignment bölümünü ekle
h = re.sub(r'\s*<section[^>]*id=["\']view-tc-assignment["\'][^>]*>[\s\S]*?</section>', '', h, flags=re.S)
view_section = f"""
        <section class="view" id="view-tc-assignment" hidden>
          <div class="view-header">
            <div>
              <div class="panel-eyebrow">PERSONEL İŞLEMİ · TC TANIMLAMA</div>
              <h2>TC tanımlama</h2>
              <p class="view-subtitle">TC kimlik numarası tanımlanmamış hak sahiplerine 11 haneli TC numarası ekleyin; kayıt sonrası hak sahibi giriş yapıp tercih oluşturabilir.</p>
            </div>
          </div>
          {panel_block}
        </section>"""

m_owners_view = re.search(r'(<section[^>]*id=["\']view-owners["\'][^>]*>[\s\S]*?</section>)', h)
if m_owners_view:
    h = h[:m_owners_view.end()] + view_section + h[m_owners_view.end():]
else:
    h = h.replace("</main>", view_section + "\n      </main>", 1)

open(html_path, "w", encoding="utf-8").write(h)

# 2) app.js -> data-view="tc-assignment" tıklandığında görünümü aç
js_path = "app.js"
s = open(js_path, encoding="utf-8").read()

handler_code = """
if (!window.__tcAssignmentNavClickBound) {
  window.__tcAssignmentNavClickBound = true;
  document.addEventListener("click", (event) => {
    const btn = event.target.closest('[data-view="tc-assignment"]');
    if (!btn) return;
    event.preventDefault();
    event.stopPropagation();

    if (typeof activeSession !== "undefined" && activeSession?.role === "owner") return;

    document.querySelectorAll('[data-view]').forEach((item) => {
      const active = item === btn;
      item.classList.toggle("active", active);
      item.setAttribute("aria-current", active ? "page" : "false");
    });

    document.querySelectorAll('.view, [id^="view-"]').forEach((viewEl) => {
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

if "__tcAssignmentNavClickBound" not in s:
    s = s + "\n" + handler_code

open(js_path, "w", encoding="utf-8").write(s)

r = subprocess.run(["node", "--check", js_path], capture_output=True, text=True)
print("TC_MENU_TAMAM | NODE_CHECK:", r.returncode)
if r.stderr:
    print(r.stderr)
