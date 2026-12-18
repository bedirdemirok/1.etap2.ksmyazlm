import re, subprocess

# 1) index.html -> #missingTcPanel'i #view-owners içinden al ve #view-tc-assignment sayfası ile menü butonu oluştur
html_path = "index.html"
h = open(html_path, encoding="utf-8").read()

panel_match = re.search(
    r'<section[^>]*id=["\']missingTcPanel["\'][^>]*>[\s\S]*?</section>\s*',
    h
)
assert panel_match, "missingTcPanel_BULUNAMADI"
panel_block = panel_match.group(0).strip()
h = h[:panel_match.start()] + h[panel_match.end():]

# Personel menüsü için ayrı nav butonu (Konut tercihi / Hak sahipleri civarına)
nav_btn_html = '            <button class="nav-item" type="button" data-view="tc-assignment" data-staff-only="true">TC tanımlama</button>\n'
if 'data-view="tc-assignment"' not in h:
    m_nav = re.search(r'(<button[^>]*data-view=["\']owners["\'][^>]*>.*?</button>)', h, flags=re.S)
    assert m_nav, "owners_NAV_BUTONU_BULUNAMADI"
    h = h[:m_nav.end()] + "\n" + nav_btn_html.rstrip() + h[m_nav.end():]

# Ayrı view bölümü (#view-tc-assignment)
view_html = f"""        <section class="view" id="view-tc-assignment" hidden>
          <div class="view-header">
            <div>
              <div class="panel-eyebrow">PERSONEL İŞLEMİ · TC TANIMLAMA</div>
              <h2>TC tanımlama</h2>
              <p class="view-subtitle">TC kimlik numarası tanımlanmamış hak sahiplerine 11 haneli TC numarası ekleyin; kayıt sonrası hak sahibi giriş yapıp tercih oluşturabilir.</p>
            </div>
          </div>
          {panel_block}
        </section>
"""

if 'id="view-tc-assignment"' not in h:
    m_view = re.search(r'(<section[^>]*class=["\'][^"\']*view[^"\']*["\'][^>]*id=["\']view-owners["\'][^>]*>[\s\S]*?</section>)', h)
    assert m_view, "view_owners_SECTION_BULUNAMADI"
    h = h[:m_view.end()] + "\n" + view_html.rstrip() + h[m_view.end():]

open(html_path, "w", encoding="utf-8").write(h)

# 2) app.js -> renderMissingTcPanel ve TC kaydetme geri bildirimi
js_path = "app.js"
s = open(js_path, encoding="utf-8").read()

old_render = """function renderMissingTcPanel() {
  const panel = document.querySelector("#missingTcPanel");
  const listEl = document.querySelector("#missingTcList");
  const countEl = document.querySelector("#missingTcCount");
  if (!panel || !listEl || !countEl) return;

  const isStaff = typeof activeSession !== "undefined" && activeSession?.role !== "owner";
  panel.hidden = !isStaff;
  if (!isStaff) return;"""

new_render = """function renderMissingTcPanel() {
  const panel = document.querySelector("#missingTcPanel");
  const listEl = document.querySelector("#missingTcList");
  const countEl = document.querySelector("#missingTcCount");
  if (!panel || !listEl || !countEl) return;

  const isStaff = typeof activeSession !== "undefined" && activeSession?.role !== "owner";
  panel.hidden = !isStaff;
  if (!isStaff) return;"""

if old_render in s:
    s = s.replace(old_render, new_render, 1)

# showView çağrıldığında tc-assignment görünümünde renderMissingTcPanel çalışsın
if "renderMissingTcPanel();" not in s:
    s = s.replace("function renderOwners() {", "function renderOwners() {\n  renderMissingTcPanel();", 1)

hook_snippet = """
if (!window.__tcAssignmentViewHookBound) {
  window.__tcAssignmentViewHookBound = true;
  document.addEventListener("click", (event) => {
    const navBtn = event.target.closest('[data-view="tc-assignment"]');
    if (navBtn && typeof renderMissingTcPanel === "function") {
      setTimeout(() => renderMissingTcPanel(), 0);
    }
  });
}
"""
if "__tcAssignmentViewHookBound" not in s:
    s = s + "\n" + hook_snippet

open(js_path, "w", encoding="utf-8").write(s)

r = subprocess.run(["node", "--check", js_path], capture_output=True, text=True)
print("TC_TANIMLAMA_AYRI_SAYFA_OK | NODE_CHECK:", r.returncode)
if r.stderr:
    print(r.stderr)
