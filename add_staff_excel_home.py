import re, subprocess

html_path = "index.html"
h = open(html_path, encoding="utf-8").read()

excel_panel_html = """
            <article class="panel staff-excel-panel" id="staffExcelPanel" hidden>
              <div class="panel-heading">
                <div><div class="panel-eyebrow">PERSONEL VERİ YÖNETİMİ</div><h3>Hak sahibi Excel listesi</h3></div>
                <div class="project-gallery-actions" style="display:flex;gap:8px;flex-wrap:wrap;">
                  <button class="secondary-button" id="downloadExcelTemplateBtn" type="button">Taslak Excel indir</button>
                  <input class="visually-hidden" type="file" id="staffExcelUploadInput" accept=".xlsx,.xls,.csv" aria-label="Yeni hak sahibi Excel dosyası seç">
                  <label class="primary-button" for="staffExcelUploadInput"><span>＋</span> Excel yükle</label>
                </div>
              </div>
              <p class="panel-note">Mevcut Excel listesini yenilemek için önce taslağı indirip doldurun, ardından <strong>Excel yükle</strong> ile sisteme aktarın.</p>
              <p class="panel-note" id="staffExcelStatusText" aria-live="polite">Aktif liste bekleniyor.</p>
            </article>
"""

if 'id="staffExcelPanel"' not in h:
    m_gal = re.search(r'(<article class="panel project-gallery-panel">.*?</article>)', h, flags=re.S)
    assert m_gal, "PROJECT_GALLERY_PANEL_BULUNAMADI"
    h = h[:m_gal.end()] + "\n" + excel_panel_html.strip() + h[m_gal.end():]
    open(html_path, "w", encoding="utf-8").write(h)

js_path = "app.js"
s = open(js_path, encoding="utf-8").read()

marker = "async function fetchAndImportExcelOwners()"
assert marker in s, "FETCH_AND_IMPORT_BULUNAMADI"

staff_excel_js = """
function isStaffSessionActive() {
  try {
    if (typeof currentRole !== "undefined" && currentRole === "staff") return true;
    if (typeof sessionRole !== "undefined" && sessionRole === "staff") return true;
    const lbl = (document.querySelector("#currentSessionLabel")?.textContent || "").toLowerCase();
    if (lbl.includes("personel")) return true;
  } catch (_) {}
  return false;
}

function updateStaffExcelPanelVisibility() {
  const panel = document.querySelector("#staffExcelPanel");
  const statusEl = document.querySelector("#staffExcelStatusText");
  if (!panel) return;
  const active = isStaffSessionActive();
  panel.hidden = !active;
  if (active && statusEl && typeof owners !== "undefined") {
    const excelCount = owners.filter((o) => o.source === "excel").length;
    statusEl.textContent = `Sistemde toplam ${owners.length} hak sahibi kaydı var (${excelCount} kayıt Excel kaynaklı).`;
  }
}

function downloadStaffExcelTemplate() {
  if (typeof XLSX === "undefined") {
    alert("Excel kütüphanesi (XLSX) yüklenemedi.");
    return;
  }
  const headers = [
    "Ad Soyad",
    "Soyad",
    "TC Kimlik No",
    "Baba Adı",
    "Ada",
    "Parsel",
    "Ada Alanı",
    "Tapuda Yazan Alan",
    "İştirak No",
    "Taşınmaz Kodu",
    "İnşaat Alanı",
    "Yapı Durumu",
    "Ruhsat",
    "Takdir Bedeli"
  ];
  const sampleRow = [
    "Örnek Ad",
    "Örnek Soyad",
    "12345678901",
    "Baba Adı",
    "6842",
    "1",
    "8895.06",
    "125.50",
    "101",
    "E-01",
    "100.00",
    "Mevcut",
    "Ruhsatlı",
    "0"
  ];
  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.aoa_to_sheet([headers, sampleRow]);
  XLSX.utils.book_append_sheet(wb, ws, "Hak Sahipleri");
  XLSX.writeFile(wb, "hak_sahibi_taslak.xlsx");
  const statusEl = document.querySelector("#staffExcelStatusText");
  if (statusEl) statusEl.textContent = "Taslak Excel dosyası (hak_sahibi_taslak.xlsx) indirildi.";
}

function parseUploadedWorkbookToOwners(arrayBuffer) {
  const wb = XLSX.read(arrayBuffer, { type: "array" });
  const preferred = wb.SheetNames.find((n) => String(n).trim().toUpperCase() === "MUVAFAKATNAME DURUM") || wb.SheetNames[0];
  const ws = wb.Sheets[preferred];
  const rows = XLSX.utils.sheet_to_json(ws, { header: 1 });
  if (!rows || rows.length < 2) {
    throw new Error("Excel sayfasında veri satırı bulunamadı.");
  }

  let headerRowIdx = 0;
  let bestMap = {};
  let bestScore = -1;
  for (let i = 0; i < Math.min(rows.length, 10); i++) {
    const r = rows[i];
    if (!Array.isArray(r)) continue;
    const map = buildExcelColumnMap(r);
    const score = Object.keys(map).length;
    if (score > bestScore) {
      bestScore = score;
      headerRowIdx = i;
      bestMap = map;
    }
  }

  const imported = [];
  for (let i = headerRowIdx + 1; i < rows.length; i++) {
    const row = rows[i];
    if (!Array.isArray(row) || row.every((c) => c === null || c === undefined || String(c).trim() === "")) continue;
    const parsed = parseExcelRowToOwner(row, bestMap, i - headerRowIdx);
    const fullAd = String(parsed.firstName || "").trim();
    if (!parsed.lastName && fullAd.includes(" ")) {
      const parts = fullAd.split(/\s+/);
      parsed.lastName = parts.pop();
      parsed.firstName = parts.join(" ");
    }
    imported.push(parsed);
  }
  return imported;
}

async function handleStaffExcelFileUpload(file) {
  const statusEl = document.querySelector("#staffExcelStatusText");
  if (!isStaffSessionActive()) {
    if (statusEl) statusEl.textContent = "Bu işlem yalnızca personel girişinde yapılabilir.";
    return;
  }
  if (!file || typeof XLSX === "undefined") return;
  try {
    const buf = await file.arrayBuffer();
    const imported = parseUploadedWorkbookToOwners(buf);
    if (!imported.length) {
      showExcelImportBanner("Yüklenen dosyada içe aktarılacak hak sahibi satırı bulunamadı.", true);
      return;
    }
    const previousOwners = owners.slice();
    const nonExcelOwners = owners.filter((o) => o.source !== "excel");
    owners = [...nonExcelOwners, ...imported];
    if (persistOwners()) {
      localStorage.setItem(excelImportKey, "true");
      if (typeof renderOwners === "function") renderOwners();
      if (typeof renderEntitlementResults === "function") renderEntitlementResults();
      updateStaffExcelPanelVisibility();
      showExcelImportBanner(`${imported.length} hak sahibi "${file.name}" dosyasından yüklendi.`, false, true);
      if (statusEl) statusEl.textContent = `"${file.name}" dosyasından ${imported.length} kayıt aktarıldı.`;
    } else {
      owners = previousOwners;
      showExcelImportBanner("Yüklenen Excel kayıtları kaydedilemedi (depolama alanı dolu).", true);
    }
  } catch (err) {
    console.error("Personel Excel yükleme hatası:", err);
    showExcelImportBanner("Excel dosyası okunamadı: " + (err && err.message ? err.message : "Geçersiz dosya"), true);
  }
}

document.addEventListener("click", (ev) => {
  if (ev.target.closest("#downloadExcelTemplateBtn")) {
    if (!isStaffSessionActive()) return;
    downloadStaffExcelTemplate();
  }
  if (ev.target.closest("#logoutButton")) {
    setTimeout(updateStaffExcelPanelVisibility, 50);
  }
});

document.addEventListener("change", async (ev) => {
  const input = ev.target.closest("#staffExcelUploadInput");
  if (!input) return;
  const file = input.files && input.files[0];
  input.value = "";
  if (file) {
    await handleStaffExcelFileUpload(file);
  }
});

setInterval(updateStaffExcelPanelVisibility, 400);
setTimeout(updateStaffExcelPanelVisibility, 150);
"""

if "downloadStaffExcelTemplate" not in s:
    idx = s.index(marker)
    s = s[:idx] + staff_excel_js.strip() + "\n\n" + s[idx:]
    open(js_path, "w", encoding="utf-8").write(s)

r = subprocess.run(["node", "--check", js_path], capture_output=True, text=True)
print("ANA_SAYFA_EXCEL_EKLENDI | NODE_CHECK:", r.returncode)
if r.stderr:
    print(r.stderr)
