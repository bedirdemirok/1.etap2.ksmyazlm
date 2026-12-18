import re

html_path = "index.html"
h = open(html_path, encoding="utf-8").read()

m = re.search(
    r'<div class="housing-grid">.*?<article class="housing-card">.*?105,69.*?</article>.*?<article class="housing-card">.*?146,15.*?</article>\s*</div>',
    h,
    flags=re.S,
)
assert m, "HOUSING_GRID_BULUNAMADI"

new_grid = """<div class="housing-grid">
  <article class="housing-card">
    <span class="housing-type">2+1</span>
    <div><strong>105,69 <small>m² brüt</small></strong><span>Planlanan konut tipi</span></div>
    <span class="housing-count">144 <small>adet</small></span>
    <div class="floor-plan-box" data-plan-type="2+1" style="grid-column:1/-1;margin-top:12px;padding-top:12px;border-top:1px solid rgba(15,23,42,0.08);width:100%;">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
        <strong>2+1 Kat Planı</strong>
        <label class="primary-button floor-plan-upload-label" for="floorPlanInput_2_1" hidden style="cursor:pointer;"><span>＋</span> 2+1 Planı Yükle</label>
        <input type="file" id="floorPlanInput_2_1" class="floor-plan-input" data-plan-type="2+1" accept="image/*" multiple hidden />
      </div>
      <div class="floor-plan-list" data-plan-list="2+1" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:10px;"></div>
    </div>
  </article>
  <article class="housing-card">
    <span class="housing-type three-room">3+1</span>
    <div><strong>146,15 <small>m² brüt</small></strong><span>Planlanan konut tipi</span></div>
    <span class="housing-count">156 <small>adet</small></span>
    <div class="floor-plan-box" data-plan-type="3+1" style="grid-column:1/-1;margin-top:12px;padding-top:12px;border-top:1px solid rgba(15,23,42,0.08);width:100%;">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
        <strong>3+1 Kat Planı</strong>
        <label class="primary-button floor-plan-upload-label" for="floorPlanInput_3_1" hidden style="cursor:pointer;"><span>＋</span> 3+1 Planı Yükle</label>
        <input type="file" id="floorPlanInput_3_1" class="floor-plan-input" data-plan-type="3+1" accept="image/*" multiple hidden />
      </div>
      <div class="floor-plan-list" data-plan-list="3+1" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:10px;"></div>
    </div>
  </article>
</div>"""

h = h[:m.start()] + new_grid + h[m.end():]
open(html_path, "w", encoding="utf-8").write(h)

js_path = "app.js"
s = open(js_path, encoding="utf-8").read()

old_db = """    const request = window.indexedDB.open(projectGalleryDatabaseName, 1);
request.onupgradeneeded = () => {
  if (!request.result.objectStoreNames.contains("images")) {
    request.result.createObjectStore("images", { keyPath: "id" });
  }
};"""

new_db = """    const request = window.indexedDB.open(projectGalleryDatabaseName, 2);
request.onupgradeneeded = () => {
  if (!request.result.objectStoreNames.contains("images")) {
    request.result.createObjectStore("images", { keyPath: "id" });
  }
  if (!request.result.objectStoreNames.contains("floorPlans")) {
    request.result.createObjectStore("floorPlans", { keyPath: "id" });
  }
};"""

if old_db in s:
    s = s.replace(old_db, new_db, 1)

if "function loadFloorPlans()" not in s:
    floor_plan_code = """
let floorPlanObjectUrls = [];

function getFloorPlansByType(planType) {
return openProjectGalleryDatabase().then((database) => new Promise((resolve, reject) => {
const tx = database.transaction("floorPlans", "readonly");
const req = tx.objectStore("floorPlans").getAll();
req.onsuccess = () => resolve((req.result || []).filter((item) => item.planType === planType));
req.onerror = () => reject(req.error || new Error("Kat planlari okunamadi."));
}));
}

function saveFloorPlanItem(record) {
return openProjectGalleryDatabase().then((database) => new Promise((resolve, reject) => {
const tx = database.transaction("floorPlans", "readwrite");
tx.objectStore("floorPlans").put(record);
tx.oncomplete = () => resolve();
tx.onerror = () => reject(tx.error || new Error("Kat plani kaydedilemedi."));
}));
}

function deleteFloorPlanItem(id) {
return openProjectGalleryDatabase().then((database) => new Promise((resolve, reject) => {
const tx = database.transaction("floorPlans", "readwrite");
tx.objectStore("floorPlans").delete(id);
tx.oncomplete = () => resolve();
tx.onerror = () => reject(tx.error || new Error("Kat plani silinemedi."));
}));
}

function renderFloorPlanType(planType, items) {
const canManage = isStaffGalleryAllowed();
const label = document.querySelector(`label[for="${planType === "2+1" ? "floorPlanInput_2_1" : "floorPlanInput_3_1"}"]`);
if (label) {
label.hidden = !canManage;
label.style.display = canManage ? "inline-flex" : "none";
}
const list = document.querySelector(`.floor-plan-list[data-plan-list="${planType}"]`);
if (!list) return;
list.replaceChildren();
if (!items.length) {
const empty = document.createElement("p");
empty.style.cssText = "margin:0;font-size:12px;opacity:0.75;";
empty.textContent = canManage
  ? `${planType} kat plani henuz eklenmedi. Yukle butonunu kullanabilirsiniz.`
  : `${planType} kat plani henuz eklenmedi.`;
list.append(empty);
return;
}
items.forEach((item) => {
const card = document.createElement("div");
card.style.cssText = "border:1px solid rgba(15,23,42,0.12);border-radius:8px;padding:6px;background:#fff;display:flex;flex-direction:column;gap:6px;";
const img = document.createElement("img");
const blob = item.blob instanceof Blob ? item.blob : new Blob([item.blob], { type: item.type || "image/png" });
const url = URL.createObjectURL(blob);
floorPlanObjectUrls.push(url);
img.src = url;
img.alt = item.name || `${planType} kat plani`;
img.style.cssText = "width:100%;height:110px;object-fit:cover;border-radius:6px;display:block;";
const title = document.createElement("span");
title.textContent = item.name || `${planType} kat plani`;
title.style.cssText = "font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;";
card.append(img, title);
if (canManage) {
  const delBtn = document.createElement("button");
  delBtn.type = "button";
  delBtn.className = "project-image-remove";
  delBtn.textContent = "Kaldir";
  delBtn.dataset.removeFloorPlan = item.id;
  delBtn.dataset.planType = planType;
  card.append(delBtn);
}
list.append(card);
});
}

async function loadFloorPlans() {
floorPlanObjectUrls.forEach((u) => URL.revokeObjectURL(u));
floorPlanObjectUrls = [];
for (const planType of ["2+1", "3+1"]) {
try {
  renderFloorPlanType(planType, await getFloorPlansByType(planType));
} catch {
  renderFloorPlanType(planType, []);
}
}
}

document.querySelectorAll(".floor-plan-input").forEach((input) => {
input.addEventListener("change", async () => {
if (!isStaffGalleryAllowed()) { input.value = ""; return; }
const planType = input.dataset.planType;
const files = [...input.files].filter((f) => f.type.startsWith("image/"));
for (const file of files) {
  await saveFloorPlanItem({
    id: `${planType}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    planType,
    name: file.name,
    type: file.type,
    blob: file
  });
}
input.value = "";
await loadFloorPlans();
});
});

document.addEventListener("click", async (event) => {
const btn = event.target.closest("[data-remove-floor-plan]");
if (!btn) return;
if (!isStaffGalleryAllowed()) return;
await deleteFloorPlanItem(btn.dataset.removeFloorPlan);
await loadFloorPlans();
});

const _origUpdatePerms = typeof updateProjectGalleryPermissions === "function" ? updateProjectGalleryPermissions : null;
if (_origUpdatePerms) {
const _wrappedPerms = function() {
_origUpdatePerms();
loadFloorPlans();
};
updateProjectGalleryPermissions = _wrappedPerms;
}
setTimeout(loadFloorPlans, 100);
"""
    s = s + "\n" + floor_plan_code

open(js_path, "w", encoding="utf-8").write(s)
print("KAT_PLANLARI_EKLENDI")
