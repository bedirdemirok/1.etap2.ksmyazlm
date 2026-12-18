import re, subprocess

# 1) index.html -> id="ownerList" satırının hemen öncesine TC'si olmayan hak sahipleri panelini ekle
html_path = "index.html"
h = open(html_path, encoding="utf-8").read()

panel_html = """          <section class="panel missing-tc-panel" id="missingTcPanel" style="margin-bottom:14px;">
            <div class="panel-heading">
              <div><div class="panel-eyebrow">PERSONEL İŞLEMİ · TC TANIMLAMA</div><h3>TC kimlik numarası olmayan hak sahipleri</h3></div>
              <span class="mini-tag" id="missingTcCount">0 kişi</span>
            </div>
            <p class="panel-note">TC kimlik numarası tanımlanmayan hak sahipleri sisteme TC ile giriş yapamaz. Aşağıdan 11 haneli TC numarasını girip kaydettiğinizde ilgili hak sahibi giriş yapıp tercihini oluşturabilir.</p>
            <div id="missingTcList" aria-live="polite" style="display:grid;gap:10px;margin-top:10px;"></div>
          </section>
"""

m_html = re.search(r'<div[^>]*id=["\']ownerList["\'][^>]*>.*?</div>', h, flags=re.S)
assert m_html, "ownerList_HTML_BULUNAMADI"
if 'id="missingTcPanel"' not in h:
    h = h[:m_html.start()] + panel_html + h[m_html.start():]
    open(html_path, "w", encoding="utf-8").write(h)

# 2) app.js -> renderMissingTcPanel ve TC kaydetme olayı
js_path = "app.js"
s = open(js_path, encoding="utf-8").read()

anchor = "function renderOwners() {"
assert anchor in s, "renderOwners_BULUNAMADI"

helper_code = """function getOwnerSaveFn() {
  if (typeof saveOwners === "function") return saveOwners;
  if (typeof persistOwners === "function") return persistOwners;
  return null;
}

function renderMissingTcPanel() {
  const panel = document.querySelector("#missingTcPanel");
  const listEl = document.querySelector("#missingTcList");
  const countEl = document.querySelector("#missingTcCount");
  if (!panel || !listEl || !countEl) return;

  const isStaff = typeof activeSession !== "undefined" && activeSession?.role !== "owner";
  panel.hidden = !isStaff;
  if (!isStaff) return;

  const missingOwners = (Array.isArray(owners) ? owners : []).filter((o) => {
    const tc = String(o.identityNumber || "").replace(/\\D/g, "");
    return tc.length !== 11;
  });
  countEl.textContent = `${missingOwners.length} kişi`;

  if (!missingOwners.length) {
    listEl.innerHTML = '<p class="search-result-message">TC kimlik numarası eksik hak sahibi bulunmuyor.</p>';
    return;
  }

  listEl.innerHTML = missingOwners.slice(0, 30).map((o) => {
    const fullName = `${o.firstName || ""} ${o.lastName || ""}`.trim() || "İsimsiz hak sahibi";
    const codeInfo = o.buildingCode ? ` · ${escapeHTML(o.buildingCode)}` : "";
    const currentTc = String(o.identityNumber || "").replace(/\\D/g, "");
    return `<div class="panel" style="padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;" data-missing-tc-row="${escapeHTML(o.id)}">
      <div>
        <strong>${escapeHTML(fullName)}</strong><small>${codeInfo}</small>
        <div style="font-size:12px;opacity:0.8;">Mevcut TC: ${currentTc ? escapeHTML(currentTc) : "Tanımlanmamış"}</div>
      </div>
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
        <input type="text" inputmode="numeric" maxlength="11" pattern="[0-9]{11}" placeholder="11 haneli TC no" value="${escapeHTML(currentTc)}" data-tc-input="${escapeHTML(o.id)}" style="width:160px;padding:6px 10px;border-radius:8px;border:1px solid rgba(15,23,42,0.2);">
        <button class="primary-button" type="button" data-save-owner-tc="${escapeHTML(o.id)}">TC kaydet</button>
      </div>
    </div>`;
  }).join("") + (missingOwners.length > 30
    ? `<p class="search-result-message">${missingOwners.length - 30} kayıt daha var; yeni TC kaydettikçe liste güncellenir.</p>`
    : "");
}

if (!window.__missingTcSaveBound) {
  window.__missingTcSaveBound = true;
  document.addEventListener("click", (event) => {
    const saveBtn = event.target.closest("[data-save-owner-tc]");
    if (!saveBtn) return;
    if (typeof activeSession !== "undefined" && activeSession?.role === "owner") return;
    const ownerId = saveBtn.dataset.saveOwnerTc;
    const input = document.querySelector(`[data-tc-input="${CSS.escape(ownerId)}"]`);
    if (!input) return;
    const cleanTc = String(input.value || "").replace(/\\D/g, "");
    if (cleanTc.length !== 11) {
      input.focus();
      if (typeof showOwnerFeedback === "function") {
        showOwnerFeedback("Lütfen 11 haneli geçerli bir TC kimlik numarası girin.", true);
      }
      return;
    }
    const targetOwner = owners.find((o) => String(o.id) === String(ownerId));
    if (!targetOwner) return;
    targetOwner.identityNumber = cleanTc;
    const saver = getOwnerSaveFn();
    if (saver) saver();
    if (typeof showOwnerFeedback === "function") {
      showOwnerFeedback(`${targetOwner.firstName} ${targetOwner.lastName || ""} için TC (${cleanTc}) kaydedildi; hak sahibi artık bu TC ile giriş yapabilir.`, false);
    }
    if (typeof renderOwners === "function") renderOwners();
  });
}

"""

if "function renderMissingTcPanel()" not in s:
    s = s.replace(anchor, helper_code + anchor, 1)
if "renderMissingTcPanel();" not in s:
    s = s.replace(anchor + "\n", anchor + "\n  renderMissingTcPanel();\n", 1)

open(js_path, "w", encoding="utf-8").write(s)

r = subprocess.run(["node", "--check", js_path], capture_output=True, text=True)
print("TC_TANIMLAMA_PANEL_EKLENDI | NODE_CHECK:", r.returncode)
if r.stderr:
    print(r.stderr)
