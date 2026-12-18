import re

# 1. index.html guncelle
html_path = "index.html"
h = open(html_path, encoding="utf-8").read()

old_heirs_sec = """              <section class="heirs-section" id="heirsSection" hidden>
            <div class="heirs-heading"><div><h4>İntikal edecek kişiler</h4><p>Bir veya daha fazla mirasçı ekleyebilirsiniz. Pay alanı isteğe bağlıdır.</p></div><button class="secondary-button" id="addHeirButton" type="button">+ Kişi ekle</button></div>
            <div class="heir-list" id="heirList"></div>
          </section>"""

m_heirs = re.search(r'<section class="heirs-section" id="heirsSection"[^>]*>.*?</section>', h, flags=re.S)
assert m_heirs, "HEIRS_SECTION_BULUNAMADI"

new_heirs_sec = """<section class="heirs-section" id="heirsSection" hidden>
            <div class="heirs-heading">
              <div>
                <h4>İntikal edecek kişiler (Mirasçılar)</h4>
                <p>Mirasçıların toplam arsa m² değeri hak sahibinin toplam arsa m² değerine eşit olmalıdır.</p>
              </div>
              <button class="secondary-button" id="addHeirButton" type="button">+ Mirasçı ekle</button>
            </div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin:10px 0;">
              <label class="form-field">
                <span>Mirasçıların ortak iştirak numarası</span>
                <input id="heirCommonParticipationNumber" name="heirCommonParticipationNumber" type="number" min="1" step="1" placeholder="Örn: 104">
              </label>
              <div id="heirAreaBalanceNote" style="align-self:end;font-size:13px;padding:8px 10px;border-radius:8px;background:rgba(15,23,42,0.04);"></div>
            </div>
            <div class="heir-list" id="heirList"></div>
          </section>"""

h = h[:m_heirs.start()] + new_heirs_sec + h[m_heirs.end():]

search_bar_html = """<div class="panel" id="ownerDirectorySearchPanel" style="margin-bottom:14px;">
        <label class="form-field" for="ownerDirectorySearchInput" style="margin-bottom:0;">
          <span>İsme göre hak sahibi ara</span>
          <input id="ownerDirectorySearchInput" type="search" autocomplete="off" placeholder="Hak sahibi adı veya soyadı yazın...">
        </label>
        <div id="ownerDirectorySearchResults" style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;" hidden></div>
        <div id="ownerDirectorySelectedBar" style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:10px;padding-top:10px;border-top:1px solid rgba(15,23,42,0.08);" hidden>
          <span id="ownerDirectorySelectedText"></span>
          <button class="secondary-button" id="clearSelectedOwnerDirectoryBtn" type="button">Tüm kayıtları göster</button>
        </div>
      </div>
      <div class="owner-list" id="ownerList" aria-live="polite"></div>"""

assert '<div class="owner-list" id="ownerList" aria-live="polite"></div>' in h, "OWNER_LIST_BULUNAMADI"
h = h.replace('<div class="owner-list" id="ownerList" aria-live="polite"></div>', search_bar_html, 1)

open(html_path, "w", encoding="utf-8").write(h)

# 2. app.js guncelle
js_path = "app.js"
s = open(js_path, encoding="utf-8").read()

old_render_start = "function renderOwners() {"
old_render_end = "function createHoldingRow(interest) {"
i1 = s.find(old_render_start)
i2 = s.find(old_render_end, i1)
assert i1 != -1 and i2 != -1, "RENDER_OWNERS_ARALIGI_BULUNAMADI"

new_render_owners = """let selectedDirectoryOwnerId = null;

function normalizeTurkishSearch(text) {
return String(text || "")
.toLocaleLowerCase("tr")
.replaceAll("ı", "i")
.replaceAll("İ", "i")
.replaceAll("ğ", "g")
.replaceAll("ü", "u")
.replaceAll("ş", "s")
.replaceAll("ö", "o")
.replaceAll("ç", "c")
.trim();
}

function updateOwnerDirectorySearchUI() {
const searchInput = document.querySelector("#ownerDirectorySearchInput");
const resultsBox = document.querySelector("#ownerDirectorySearchResults");
const selectedBar = document.querySelector("#ownerDirectorySelectedBar");
const selectedText = document.querySelector("#ownerDirectorySelectedText");
if (!searchInput || !resultsBox || !selectedBar || !selectedText) return;

const q = normalizeTurkishSearch(searchInput.value);
if (q) {
const matches = owners.filter((o) =>
  normalizeTurkishSearch(`${o.firstName || ""} ${o.lastName || ""}`).includes(q)
).slice(0, 12);
resultsBox.hidden = false;
resultsBox.replaceChildren();
if (!matches.length) {
  const empty = document.createElement("span");
  empty.style.fontSize = "13px";
  empty.textContent = "Eşleşen hak sahibi bulunamadı.";
  resultsBox.append(empty);
} else {
  matches.forEach((m) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "secondary-button";
    btn.dataset.selectDirectoryOwner = m.id;
    const codeInfo = m.buildingCode ? ` · ${m.buildingCode}` : "";
    btn.textContent = `${m.firstName} ${m.lastName}${codeInfo}`;
    resultsBox.append(btn);
  });
}
} else {
resultsBox.hidden = true;
resultsBox.replaceChildren();
}

const chosen = selectedDirectoryOwnerId
? owners.find((o) => o.id === selectedDirectoryOwnerId)
: null;
if (chosen) {
selectedBar.hidden = false;
selectedText.textContent = `Seçili hak sahibi: ${chosen.firstName} ${chosen.lastName}`;
} else {
selectedDirectoryOwnerId = null;
selectedBar.hidden = true;
selectedText.textContent = "";
}
}

function renderOwners() {
document.querySelector("#ownerCount").textContent = `${owners.length} kayıt`;
updateOwnerDirectorySearchUI();

const visibleOwners = selectedDirectoryOwnerId
? owners.filter((o) => o.id === selectedDirectoryOwnerId)
: owners;

if (!visibleOwners.length) {
ownerList.innerHTML = '<div class="empty-owners panel"><span class="empty-owners-icon">+</span><h3>Henüz hak sahibi kaydı yok</h3><p>Yeni bir kayıt oluşturmak için “Hak sahibi ekle” düğmesini kullanın.</p></div>';
return;
}

ownerList.innerHTML = visibleOwners.map((owner) => {
const identityNumber = String(owner.identityNumber || "").trim();
const parcels = getOwnerParcels(owner);
const interests = getOwnerInterests(owner);
const totalLandArea = getOwnerLandArea(owner);
const participationWarningMarkup = renderAcodeParticipationWarning(owner);
const holdingsMarkup = interests.length
  ? `<div class="owner-parcels"><strong>Arsa payları ve taşınmaz bilgileri</strong><ul>${interests.map((interest, index) => {
    const parcel = parcels.length === 1
      ? parcels[0]
      : parcels.length === interests.length
        ? parcels[index]
        : null;
    const location = [
      parcel?.ada && `Ada ${parcel.ada}`,
      parcel?.parcel && `Parsel ${parcel.parcel}`
    ].filter(Boolean).map(escapeHTML).join(" / ");
    const propertyCode = interest.buildingCode
      ? `Bina kodu: ${escapeHTML(interest.buildingCode)}`
      : "Bina kodu belirtilmemiş";
    const participation = interest.participationNumber
      ? ` · İştirak no: ${escapeHTML(interest.participationNumber)}`
      : "";
    const area = interest.landArea
      ? `${escapeHTML(formatArea(interest.landArea))} m²`
      : "Belirtilmemiş";
    const totalArea = parcel?.totalArea
      ? ` · Toplam ada alanı: ${escapeHTML(formatArea(parcel.totalArea))} m²`
      : "";
    return `<li><span>${propertyCode}${participation}<br>${location || "Ada / parsel belirtilmemiş"}${totalArea}</span><strong>Arsa payı: ${area}</strong></li>`;
  }).join("")}</ul></div>`
  : "";

return `<article class="owner-card panel">
  <div class="owner-card-top">
    <div><h3>${escapeHTML(owner.firstName)} ${escapeHTML(owner.lastName)}</h3>${owner.fatherName ? `<p class="owner-father-name">Baba adı: ${escapeHTML(owner.fatherName)}</p>` : ""}<span class="owner-status${owner.deceased ? " deceased" : ""}">${owner.deceased ? "Vefat etti" : "Aktif hak sahibi"}</span></div>
    <button class="secondary-button edit-owner-button" type="button" data-owner-id="${escapeHTML(owner.id)}">Düzenle</button>
  </div>
  ${participationWarningMarkup}
  <div class="owner-details">
    <div><span>TC kimlik numarası</span><strong>${identityNumber ? escapeHTML(identityNumber) : "Belirtilmemiş"}</strong></div>
    <div><span>Arsa payı toplamı</span><strong>${escapeHTML(formatArea(totalLandArea))} m²</strong></div>
    ${getOwnerConstructionArea(owner) ? `<div><span>Hisseye düşen inşaat alanı</span><strong>${escapeHTML(formatArea(getOwnerConstructionArea(owner)))} m²</strong></div>` : ""}
  </div>
  ${holdingsMarkup}
</article>`;
}).join("");
}

"""

s = s[:i1] + new_render_owners + s[i2:]

old_submit_start = "ownerForm.addEventListener(\"submit\", (event) => {"
old_submit_end = "loadCalculationSettings();"
s1 = s.find(old_submit_start)
s2 = s.find(old_submit_end, s1)
assert s1 != -1 and s2 != -1, "SUBMIT_BLOKU_BULUNAMADI"

new_submit_block = """function extractInheritedEaCode(owner, interests) {
const candidates = [
owner?.buildingCode || "",
...(interests || []).map((i) => i.buildingCode || "")
].join(" ");
const match = candidates.match(/\\b([EA])\\b/i) || candidates.match(/([EA])[-_\\s]?\\d*/i);
if (!match) return "";
return match[1].toUpperCase();
}

function updateHeirAreaBalanceNote() {
const noteEl = document.querySelector("#heirAreaBalanceNote");
if (!noteEl) return;
if (!deceasedInput.checked) {
noteEl.textContent = "";
return;
}
const holdingAreas = [...holdingList.querySelectorAll('[name="holdingLandArea"]')].map((el) => Number(el.value) || 0);
const targetArea = roundedArea(holdingAreas.reduce((a, b) => a + b, 0));
const heirAreas = [...heirList.querySelectorAll('[name="heirLandArea"]')].map((el) => Number(el.value) || 0);
const heirSum = roundedArea(heirAreas.reduce((a, b) => a + b, 0));
const diff = roundedArea(heirSum - targetArea);
const ok = Math.abs(diff) <= 0.02;
noteEl.style.color = ok ? "#15803d" : "#b91c1c";
noteEl.textContent = `Mirasçı toplamı: ${formatArea(heirSum)} m² / Hak sahibi arsa payı: ${formatArea(targetArea)} m²` + (ok ? " (Eşit)" : ` (Fark: ${formatArea(diff)} m²)`);
}

document.addEventListener("input", (event) => {
if (event.target && event.target.id === "ownerDirectorySearchInput") {
updateOwnerDirectorySearchUI();
} else if (event.target && (event.target.name === "heirLandArea" || event.target.name === "holdingLandArea")) {
updateHeirAreaBalanceNote();
}
});

document.addEventListener("click", (event) => {
const pickBtn = event.target.closest("[data-select-directory-owner]");
if (pickBtn) {
selectedDirectoryOwnerId = pickBtn.dataset.selectDirectoryOwner;
const searchInput = document.querySelector("#ownerDirectorySearchInput");
const resultsBox = document.querySelector("#ownerDirectorySearchResults");
if (searchInput) searchInput.value = "";
if (resultsBox) {
  resultsBox.hidden = true;
  resultsBox.replaceChildren();
}
renderOwners();
return;
}
if (event.target.closest("#clearSelectedOwnerDirectoryBtn")) {
selectedDirectoryOwnerId = null;
renderOwners();
}
});

deceasedInput.addEventListener("change", () => {
heirsSection.hidden = !deceasedInput.checked;
if (deceasedInput.checked && !heirList.children.length) createHeirRow({});
updateHeirAreaBalanceNote();
});

ownerForm.addEventListener("submit", (event) => {
event.preventDefault();
if (!storageReady) return;

const formData = new FormData(ownerForm);
const deceased = deceasedInput.checked;
const parcels = [...parcelList.querySelectorAll(".parcel-row")].map((row) => ({
ada: row.querySelector('[name="parcelAda"]').value.trim(),
parcel: row.querySelector('[name="parcelNumber"]').value.trim(),
totalArea: row.querySelector('[name="parcelTotalArea"]').value
})).filter((parcel) => parcel.ada || parcel.parcel || parcel.totalArea);

const interests = [...holdingList.querySelectorAll(".holding-row")].map((row) => ({
buildingCode: row.querySelector('[name="holdingBuildingCode"]').value.trim(),
landArea: row.querySelector('[name="holdingLandArea"]').value,
participationNumber: normalizeParticipationNumber(row.querySelector('[name="holdingParticipationNumber"]').value),
constructionArea: row.querySelector('[name="holdingConstructionArea"]').value,
cashSettlementAmount: row.querySelector('[name="holdingCashSettlementAmount"]').value
}));

const landArea = roundedArea(interests.reduce((sum, interest) => sum + (Number(interest.landArea) || 0), 0));
const constructionArea = interests.reduce((sum, interest) => sum + (Number(interest.constructionArea) || 0), 0);
const existingId = String(formData.get("ownerId") || "").trim();
const previousOwner = existingId ? owners.find((item) => item.id === existingId) : null;

if (deceased) {
const rawHeirRows = [...heirList.querySelectorAll(".heir-row")];
if (!rawHeirRows.length) {
  showOwnerFeedback("Ölü seçeneği işaretlendiğinde en az bir mirasçı eklemelisiniz.", true);
  return;
}
const heirEntries = rawHeirRows.map((row) => ({
  firstName: row.querySelector('[name="heirFirstName"]').value.trim(),
  lastName: row.querySelector('[name="heirLastName"]').value.trim(),
  identityNumber: row.querySelector('[name="heirIdentityNumber"]').value.trim(),
  landArea: roundedArea(Number(row.querySelector('[name="heirLandArea"]').value) || 0)
}));

const heirSum = roundedArea(heirEntries.reduce((sum, hItem) => sum + hItem.landArea, 0));
if (Math.abs(heirSum - landArea) > 0.02) {
  showOwnerFeedback(
    `Mirasçıların toplam arsa m² değeri (${formatArea(heirSum)} m²), hak sahibinin toplam arsa m² değerine (${formatArea(landArea)} m²) eşit olmalıdır.`,
    true
  );
  return;
}

const commonParticipation = normalizeParticipationNumber(
  formData.get("heirCommonParticipationNumber") || (interests[0]?.participationNumber || "")
);
const eaCode = extractInheritedEaCode(previousOwner, interests);

const replacementHeirOwners = heirEntries.map((heir, idx) => {
  const ratio = landArea > 0 ? heir.landArea / landArea : 1 / heirEntries.length;
  const heirInterests = (interests.length ? interests : [{
    buildingCode: eaCode || "",
    landArea: String(heir.landArea),
    participationNumber: commonParticipation,
    constructionArea: "",
    cashSettlementAmount: ""
  }]).map((intr) => {
    const baseIntrArea = Number(intr.landArea) || 0;
    const scaledArea = interests.length === 1
      ? heir.landArea
      : roundedArea(baseIntrArea * ratio);
    let codeVal = String(intr.buildingCode || "").trim();
    if (eaCode && !codeVal.toUpperCase().includes(eaCode)) {
      codeVal = codeVal ? `${eaCode} - ${codeVal}` : eaCode;
    }
    return {
      ...intr,
      buildingCode: codeVal,
      landArea: String(scaledArea),
      participationNumber: commonParticipation || intr.participationNumber || "",
      constructionArea: intr.constructionArea
        ? String(roundedArea((Number(intr.constructionArea) || 0) * ratio))
        : ""
    };
  });

  const inheritedBuildingCodes = [
    ...new Set(heirInterests.map((i) => i.buildingCode).filter(Boolean))
  ];
  if (eaCode && !inheritedBuildingCodes.some((c) => c.toUpperCase().includes(eaCode))) {
    inheritedBuildingCodes.unshift(eaCode);
  }

  return {
    id: `${Date.now()}-heir-${idx}-${Math.random().toString(36).slice(2, 7)}`,
    firstName: heir.firstName,
    lastName: heir.lastName,
    fatherName: formData.get("fatherName").trim(),
    identityNumber: heir.identityNumber,
    landArea: String(heir.landArea),
    constructionArea: constructionArea ? String(roundedArea(constructionArea * ratio)) : "",
    buildingCode: inheritedBuildingCodes.join(", "),
    participationNumber: commonParticipation,
    interests: heirInterests,
    structureStatus: formData.get("structureStatus"),
    constructionPermit: formData.get("constructionPermit"),
    appraisalValue: formData.get("appraisalValue")
      ? String(roundedArea((Number(formData.get("appraisalValue")) || 0) * ratio))
      : "",
    parcels,
    deceased: false,
    heirs: []
  };
});

const snapshot = [...owners];
const existingIndex = previousOwner ? owners.findIndex((item) => item.id === previousOwner.id) : -1;
if (existingIndex >= 0) {
  owners.splice(existingIndex, 1, ...replacementHeirOwners);
} else {
  owners.push(...replacementHeirOwners);
}

if (!persistOwners()) {
  owners.length = 0;
  owners.push(...snapshot);
  return;
}

selectedDirectoryOwnerId = replacementHeirOwners[0]?.id || null;
renderOwners();
renderEntitlementResults();
closeOwnerForm();
showOwnerFeedback(`${replacementHeirOwners.length} mirasçı kaydı oluşturuldu ve hak sahipliği devredildi.`, false);
return;
}

const buildingCodes = [...new Set(interests.map((interest) => interest.buildingCode).filter(Boolean))];
const owner = {
id: existingId || `${Date.now()}-${Math.random().toString(36).slice(2)}`,
firstName: formData.get("firstName").trim(),
lastName: formData.get("lastName").trim(),
fatherName: formData.get("fatherName").trim(),
identityNumber: formData.get("identityNumber").trim(),
landArea: String(landArea),
constructionArea: constructionArea ? String(roundedArea(constructionArea)) : "",
buildingCode: buildingCodes.join(", "),
participationNumber: interests.length === 1 ? interests[0].participationNumber : "",
interests,
structureStatus: formData.get("structureStatus"),
constructionPermit: formData.get("constructionPermit"),
appraisalValue: formData.get("appraisalValue"),
parcels,
deceased: false,
heirs: []
};
const existingIndex = owners.findIndex((item) => item.id === owner.id);
if (existingIndex < 0) owners.push(owner);
else owners[existingIndex] = owner;

if (!persistOwners()) {
if (existingIndex < 0) owners.pop();
else loadOwners();
return;
}

renderOwners();
renderEntitlementResults();
closeOwnerForm();
showOwnerFeedback(existingIndex < 0 ? "Hak sahibi kaydı eklendi." : "Hak sahibi bilgileri güncellendi.", false);
});

"""

s = s[:s1] + new_submit_block + s[s2:]
open(js_path, "w", encoding="utf-8").write(s)
print("HAK_SAHIBI_ARAMA_VE_MIRAS_DEVRİ_EKLENDI")
