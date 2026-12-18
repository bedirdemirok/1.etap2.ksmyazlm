import re, subprocess

p = "app.js"
s = open(p, encoding="utf-8").read()

start_token = "function renderSettlementEligibility(eligibility) {"
end_token = "\nfunction renderCashOnlyPage(eligibility) {"

assert start_token in s and end_token in s, "RENDER_SETTLEMENT_SINIRLARI_BULUNAMADI"

i0 = s.index(start_token)
i1 = s.index(end_token, i0)

replacement = """function renderSettlementEligibility(eligibility) {
  if (!window.__settlementFilterState) {
    window.__settlementFilterState = {
      statusMode: "all", // "all" | "with_istirak" | "without_istirak"
      query: "",
      selectedKey: ""
    };
  }
  const st = window.__settlementFilterState;

  const ownersByProperty = new Map();
  eligibility.interestRows.forEach((row) => {
    if (!row.buildingCode.startsWith("E")) return;
    if (!ownersByProperty.has(row.buildingCode)) ownersByProperty.set(row.buildingCode, new Set());
    ownersByProperty.get(row.buildingCode).add(row.owner.id);
  });

  const qNorm = (st.query || "").trim().toLocaleLowerCase("tr-TR");
  const candidateUnits = eligibility.units.filter((unit) => {
    const code = String(unit.buildingCode || "").trim();
    if (!code.toUpperCase().startsWith("E")) return false;
    const hasIstirak = Boolean(String(unit.participationNumber || "").trim());
    if (st.statusMode === "with_istirak" && !hasIstirak) return false;
    if (st.statusMode === "without_istirak" && hasIstirak) return false;
    if (qNorm) {
      const codeMatch = code.toLocaleLowerCase("tr-TR").includes(qNorm);
      const istMatch = String(unit.participationNumber || "").toLocaleLowerCase("tr-TR").includes(qNorm);
      if (!codeMatch && !istMatch) return false;
    }
    return true;
  });

  const hasSearchOrFilter = st.statusMode !== "all" || qNorm.length > 0;
  const optionItems = candidateUnits.slice(0, 60).map((unit, idx) => {
    const istText = unit.participationNumber ? `İştirak no ${unit.participationNumber}` : "İştirak no yok";
    const key = `${unit.buildingCode}__${unit.participationNumber || "NONE"}__${idx}`;
    const ownerNames = [...new Map(unit.members.map((m) => [m.owner.id, `${m.owner.firstName} ${m.owner.lastName}`.trim()])).values()].join(", ");
    return `<button type="button" class="secondary-button settlement-pick-btn${st.selectedKey === key ? " active" : ""}" data-settlement-key="${escapeHTML(key)}" data-building-code="${escapeHTML(unit.buildingCode)}" data-istirak="${escapeHTML(unit.participationNumber || "")}">
      <strong>${escapeHTML(unit.buildingCode)}</strong> · ${escapeHTML(istText)} · ${unit.memberCount} kişi
      <small style="display:block;opacity:.8;">${escapeHTML(ownerNames)}</small>
    </button>`;
  }).join("");

  const searchPickerMarkup = hasSearchOrFilter
    ? (optionItems
        ? `<div class="settlement-search-results" style="display:flex;flex-direction:column;gap:8px;margin-top:10px;">${optionItems}</div>`
        : '<p class="settlement-empty" style="margin-top:10px;">Seçilen duruma ve E koduna uygun kayıt bulunamadı.</p>')
    : '<p class="settlement-empty" style="margin-top:10px;">Önce iştirak durumunu seçin veya E kodu yazıp arayın; sonuç seçildiğinde hak sahipleri görünür.</p>';

  const chosenUnit = st.selectedKey
    ? candidateUnits.find((unit, idx) => `${unit.buildingCode}__${unit.participationNumber || "NONE"}__${idx}` === st.selectedKey)
    : null;

  let selectedOwnersMarkup = "";
  if (chosenUnit) {
    const byOwner = new Map();
    chosenUnit.members.forEach((m) => {
      const cur = byOwner.get(m.owner.id) || { owner: m.owner, area: 0 };
      cur.area += Number(m.landArea) || 0;
      byOwner.set(m.owner.id, cur);
    });
    const rowsHtml = [...byOwner.values()].map(({ owner, area }) => {
      const fullName = `${owner.firstName || ""} ${owner.lastName || ""}`.trim();
      const tc = owner.identityNumber ? ` · TC: ${escapeHTML(owner.identityNumber)}` : "";
      const ist = chosenUnit.participationNumber ? `İştirak no ${escapeHTML(chosenUnit.participationNumber)}` : "İştirak numarası yok";
      return `<article class="settlement-group-card">
        <div class="settlement-group-heading"><strong>${escapeHTML(fullName)}</strong><span>${formatArea(area)} m² tapu payı</span></div>
        <p>${escapeHTML(chosenUnit.buildingCode)} · ${ist}${tc}</p>
        <span class="entitlement-status${chosenUnit.canChooseHousing ? "" : " ineligible"}">${getChoiceLabel(chosenUnit)}</span>
      </article>`;
    }).join("");
    selectedOwnersMarkup = `<div style="margin-top:14px;">
      <h4>Seçilen durumdaki hak sahipleri (${chosenUnit.buildingCode} · ${chosenUnit.participationNumber ? `İştirak no ${escapeHTML(chosenUnit.participationNumber)}` : "İştirak numarası yok"})</h4>
      <div class="settlement-group-list">${rowsHtml}</div>
    </div>`;
  }

  settlementEligibilityPanel.innerHTML = `<div class="panel-heading">
    <div><div class="panel-eyebrow">İŞTİRAK VE E KODU ARAMA</div><h3>İştirak ve hak sahibi sorgulama</h3></div>
  </div>
  <p class="settlement-rule-summary">Liste varsayılan olarak kapalıdır. İştirak numarası olanları veya olmayanları seçin, E koduna göre arayın ve listeden seçtiğiniz kaydın hak sahiplerini görüntüleyin.</p>
  <div style="display:flex;gap:8px;flex-wrap:wrap;margin:10px 0;">
    <button type="button" class="${st.statusMode === "with_istirak" ? "primary-button" : "secondary-button"}" data-istirak-mode="with_istirak">İştirak numarası olanlar</button>
    <button type="button" class="${st.statusMode === "without_istirak" ? "primary-button" : "secondary-button"}" data-istirak-mode="without_istirak">İştirak numarası olmayanlar</button>
    <button type="button" class="secondary-button" data-istirak-mode="all">Sıfırla</button>
  </div>
  <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
    <input id="settlementECodeSearchInput" type="search" autocomplete="off" placeholder="E kodu ara (ör. E136, E403)" value="${escapeHTML(st.query)}" style="flex:1;min-width:200px;padding:8px 10px;">
    <button type="button" class="primary-button" id="settlementECodeSearchBtn">E koduna göre ara</button>
  </div>
  ${searchPickerMarkup}
  ${selectedOwnersMarkup}`;
}

if (!window.__settlementFilterListenersBound) {
  window.__settlementFilterListenersBound = true;
  document.addEventListener("click", (ev) => {
    const modeBtn = ev.target.closest("[data-istirak-mode]");
    if (modeBtn) {
      if (!window.__settlementFilterState) window.__settlementFilterState = { statusMode: "all", query: "", selectedKey: "" };
      const nextMode = modeBtn.getAttribute("data-istirak-mode");
      window.__settlementFilterState.statusMode = nextMode === "all" ? "all" : nextMode;
      if (nextMode === "all") {
        window.__settlementFilterState.query = "";
      }
      window.__settlementFilterState.selectedKey = "";
      if (typeof renderEntitlementResults === "function") renderEntitlementResults();
      return;
    }

    if (ev.target.closest("#settlementECodeSearchBtn")) {
      const inp = document.querySelector("#settlementECodeSearchInput");
      if (!window.__settlementFilterState) window.__settlementFilterState = { statusMode: "all", query: "", selectedKey: "" };
      window.__settlementFilterState.query = inp ? inp.value.trim() : "";
      window.__settlementFilterState.selectedKey = "";
      if (typeof renderEntitlementResults === "function") renderEntitlementResults();
      return;
    }

    const pickBtn = ev.target.closest("[data-settlement-key]");
    if (pickBtn) {
      if (!window.__settlementFilterState) window.__settlementFilterState = { statusMode: "all", query: "", selectedKey: "" };
      window.__settlementFilterState.selectedKey = pickBtn.getAttribute("data-settlement-key") || "";
      if (typeof renderEntitlementResults === "function") renderEntitlementResults();
    }
  });

  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Enter" && ev.target && ev.target.id === "settlementECodeSearchInput") {
      ev.preventDefault();
      if (!window.__settlementFilterState) window.__settlementFilterState = { statusMode: "all", query: "", selectedKey: "" };
      window.__settlementFilterState.query = ev.target.value.trim();
      window.__settlementFilterState.selectedKey = "";
      if (typeof renderEntitlementResults === "function") renderEntitlementResults();
    }
  });
}
"""

s = s[:i0] + replacement.strip() + "\n" + s[i1:]
open(p, "w", encoding="utf-8").write(s)

r = subprocess.run(["node", "--check", p], capture_output=True, text=True)
print("UZLASMA_FILTRE_EKLENDI | NODE_CHECK:", r.returncode)
if r.stderr:
    print(r.stderr)
