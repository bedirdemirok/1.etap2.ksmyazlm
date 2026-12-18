import re, subprocess

html_path = "index.html"
h = open(html_path, encoding="utf-8").read()

# 1) Daha önce araya sıkışan tek satırlı hatalı kabuk/buton bloklarını temizle
h = re.sub(
    r'\s*<button class="nav-link" data-view="tc-assignment">\s*<svg[^>]*>.*?</svg>\s*<span>Ana sayfa</span>TC tanımlama</button>\s*<button class="nav-link" data-view="tc-assignment">\s*<svg[^>]*>.*?</svg>\s*<span>Hak sahipleri</span>TC tanımlama</button>[\s\S]*?<nav class="main-nav" aria-label="Ana menü">',
    '\n      <nav class="main-nav" aria-label="Ana menü">',
    h,
    flags=re.S,
)

# 2) Bozuk "TC tanımlama" buton metinlerini aslına döndür
h = h.replace('id="showStaffLogin" type="button">TC tan\u0131mlama</button>', 'id="showStaffLogin" type="button">Personel giri\u015fi</button>')
h = h.replace('id="showOwnerLogin" type="button">TC tan\u0131mlama</button>', 'id="showOwnerLogin" type="button">Hak sahibi giri\u015fi</button>')
h = h.replace('id="backToLoginChoices" type="button">TC tan\u0131mlama</button>', 'id="backToLoginChoices" type="button">Giri\u015f se\u00e7imine d\u00f6n</button>')
h = h.replace('<button class="primary-button" type="submit">TC tan\u0131mlama</button>', '<button class="primary-button" type="submit">Giri\u015f yap</button>')
h = h.replace('</span>TC tan\u0131mlama</a>', '</span></a>')

# 3) <nav class="main-nav" ...> ... </nav> bloğunu tüm menü öğeleriyle + tek bir TC tanımlama butonuyla yeniden yaz
clean_nav = """<nav class="main-nav" aria-label="Ana men\u00fc">
        <button class="nav-link active" data-view="overview">
          <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="4" rx="1.5"/><rect x="13.5" y="11.5" width="7" height="9" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/></svg>
          <span>Ana sayfa</span>
        </button>
        <button class="nav-link" data-view="owners">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 5.5a3.5 3.5 0 0 1 0 6.8M18 14a5.5 5.5 0 0 1 3.5 5.2"/></svg>
          <span>Hak sahipleri</span>
        </button>
        <button class="nav-link" data-view="tc-assignment" data-staff-only="true">
          <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M7.5 10h3m-3 4h5m4.5-4.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm-2.5 5.5a3 3 0 0 1 5 0"/></svg>
          <span>TC tan\u0131mlama</span>
        </button>
        <button class="nav-link" data-view="settlement">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5h16M4 12h16M4 18.5h9"/><circle cx="17.5" cy="17.5" r="3.5"/></svg>
          <span>Uzla\u015fma hesab\u0131m</span>
        </button>
        <button class="nav-link" data-view="cash-only">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 6.5h17v11h-17z"/><path d="M7 10h.01M17 14h.01M12 9v6M10 10.5c0-.8.9-1.2 2-1.2s2 .4 2 1.2-.9 1.2-2 1.2-2 .4-2 1.2.9 1.2 2 1.2 2-.4 2-1.2"/></svg>
          <span>Nakit uzla\u015fmas\u0131</span>
        </button>
        <button class="nav-link" data-view="manual-calculator">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3.5h14v17H5z"/><path d="M8 7h8v3H8zM8 14h.01M12 14h.01M16 14h.01M8 17.5h.01M12 17.5h.01M16 17.5h.01"/></svg>
          <span>Konut hesaplama</span>
        </button>
        <button class="nav-link" data-view="preferences">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h14v16H5z"/><path d="m8 12 2.5 2.5L16 9"/></svg>
          <span>Konut tercihi</span>
        </button>
        <button class="nav-link" data-view="preference-results">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19.5h16M6.5 16V9M12 16V4.5M17.5 16v-4"/></svg>
          <span>Tercih sonu\u00e7lar\u0131</span>
        </button>
        <button class="nav-link" data-view="documents">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3.5h7l5 5v12H7a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2Z"/><path d="M14 3.5v5h5M9 13h7M9 17h7"/></svg>
          <span>Belgelerim</span><span class="nav-count">2</span>
        </button>
        <button class="nav-link" data-view="updates">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4"/></svg>
          <span>Proje duyurular\u0131</span><span class="nav-dot"></span>
        </button>
      </nav>"""

h, count = re.subn(
    r'<nav[^>]*class=["\'][^"\']*main-nav[^"\']*["\'][^>]*>[\s\S]*?</nav>',
    clean_nav,
    h,
    count=1,
)
assert count == 1, "MAIN_NAV_GUNCELLENEMEDI"

# 4) view-tc-assignment bölümünün tek ve eksiksiz olduğundan emin ol
h = re.sub(r'\s*<section[^>]*id=["\']view-tc-assignment["\'][^>]*>[\s\S]*?</section>', '', h, flags=re.S)
tc_view_html = """
        <section class="view inner-view" id="view-tc-assignment" hidden>
          <div class="view-header">
            <div>
              <div class="panel-eyebrow">PERSONEL \u0130\u015eLEM\u0130 \u00b7 TC TANIMLAMA</div>
              <h2>TC tan\u0131mlama</h2>
              <p class="view-subtitle">TC kimlik numaras\u0131 tan\u0131mlanmam\u0131\u015f hak sahiplerine 11 haneli TC numaras\u0131 ekleyin; kay\u0131t sonras\u0131 hak sahibi giri\u015f yap\u0131p tercih olu\u015fturabilir.</p>
            </div>
          </div>
          <section class="panel missing-tc-panel" id="missingTcPanel">
            <div class="panel-heading">
              <div><div class="panel-eyebrow">PERSONEL \u0130\u015eLEM\u0130 \u00b7 TC TANIMLAMA</div><h3>TC kimlik numaras\u0131 olmayan hak sahipleri</h3></div>
              <span class="mini-tag" id="missingTcCount">0 ki\u015fi</span>
            </div>
            <p class="panel-note">TC kimlik numaras\u0131 tan\u0131mlanmayan hak sahipleri sisteme TC ile giri\u015f yapamaz. A\u015fa\u0131dan 11 haneli TC numaras\u0131n\u0131 girip kaydetti\u011finizde ilgili hak sahibi giri\u015f yap\u0131p tercihini olu\u015fturabilir.</p>
            <div id="missingTcList" aria-live="polite" style="display:grid;gap:10px;margin-top:10px;"></div>
          </section>
        </section>"""

m_owners_view = re.search(r'(<section[^>]*id=["\']view-owners["\'][^>]*>[\s\S]*?</section>)', h)
if m_owners_view:
    h = h[:m_owners_view.end()] + tc_view_html + h[m_owners_view.end():]
else:
    h = h.replace("</main>", tc_view_html + "\n      </main>", 1)

open(html_path, "w", encoding="utf-8").write(h)

r = subprocess.run(["node", "--check", "app.js"], capture_output=True, text=True)
print("TUM_MENU_VE_TC_ONARILDI | NODE_CHECK:", r.returncode)
if r.stderr:
    print(r.stderr)
