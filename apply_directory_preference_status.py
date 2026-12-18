import subprocess

p = "app.js"
s = open(p, encoding="utf-8").read()

old_block = """  matches.forEach((m) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "secondary-button";
    btn.dataset.selectDirectoryOwner = m.id;
    const codeInfo = m.buildingCode ? ` · ${m.buildingCode}` : "";
    btn.textContent = `${m.firstName} ${m.lastName}${codeInfo}`;
    resultsBox.append(btn);
  });"""

new_block = """  const directoryEligibility = typeof getSettlementEligibility === "function" ? getSettlementEligibility() : null;
  matches.forEach((m) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "secondary-button";
    btn.dataset.selectDirectoryOwner = m.id;
    btn.style.display = "inline-flex";
    btn.style.alignItems = "center";
    btn.style.gap = "8px";
    btn.style.flexWrap = "wrap";
    const codeInfo = m.buildingCode ? ` · ${m.buildingCode}` : "";
    const nameSpan = document.createElement("span");
    nameSpan.textContent = `${m.firstName} ${m.lastName}${codeInfo}`;
    btn.append(nameSpan);

    const badgeSpan = document.createElement("span");
    const rowKeys = new Set(
      (directoryEligibility?.interestRows || [])
        .filter((row) => row.owner.id === m.id)
        .map((row) => row.key)
    );
    const prefs = (typeof storedPreferences !== "undefined" ? storedPreferences : []).filter((pref) =>
      pref.createdByOwnerId === m.id || (pref.memberKeys || []).some((key) => rowKeys.has(key))
    );
    badgeSpan.style.padding = "2px 8px";
    badgeSpan.style.borderRadius = "999px";
    badgeSpan.style.fontSize = "11px";
    badgeSpan.style.fontWeight = "600";
    if (!prefs.length) {
      badgeSpan.style.background = "#fef9c3";
      badgeSpan.style.border = "1px solid #fde047";
      badgeSpan.style.color = "#713f12";
      badgeSpan.textContent = "Henüz tercih yapmadı";
    } else {
      const typesText = prefs.map((pref) => {
        const kind = pref.type === "cash" ? "Nakit uzlaşması" : "Konut tercihi";
        const mode = pref.mode === "group" ? "Ortak" : "Tek başına";
        const detail = pref.type !== "cash" && pref.housingType ? ` · ${pref.housingType}` : "";
        return `${kind} (${mode}${detail})`;
      }).join(" — ");
      badgeSpan.style.background = "#dcfce7";
      badgeSpan.style.border = "1px solid #86efac";
      badgeSpan.style.color = "#14532d";
      badgeSpan.textContent = `Tercih yapıldı: ${typesText}`;
    }
    btn.append(badgeSpan);
    resultsBox.append(btn);
  });"""

old_chosen_block = """const chosen = selectedDirectoryOwnerId
? owners.find((o) => o.id === selectedDirectoryOwnerId)
: null;
if (chosen) {
selectedBar.hidden = false;
selectedText.textContent = `Seçili hak sahibi: ${chosen.firstName} ${chosen.lastName}`;
} else {
selectedDirectoryOwnerId = null;
selectedBar.hidden = true;
selectedText.textContent = "";
}"""

new_chosen_block = """const chosen = selectedDirectoryOwnerId
? owners.find((o) => o.id === selectedDirectoryOwnerId)
: null;
if (chosen) {
selectedBar.hidden = false;
const dirElig = typeof getSettlementEligibility === "function" ? getSettlementEligibility() : null;
const selRowKeys = new Set(
  (dirElig?.interestRows || [])
    .filter((row) => row.owner.id === chosen.id)
    .map((row) => row.key)
);
const selPrefs = (typeof storedPreferences !== "undefined" ? storedPreferences : []).filter((pref) =>
  pref.createdByOwnerId === chosen.id || (pref.memberKeys || []).some((key) => selRowKeys.has(key))
);
selectedText.replaceChildren();
const titleNode = document.createElement("span");
titleNode.textContent = `Seçili hak sahibi: ${chosen.firstName} ${chosen.lastName} `;
const statusPill = document.createElement("span");
statusPill.style.display = "inline-flex";
statusPill.style.alignItems = "center";
statusPill.style.padding = "2px 9px";
statusPill.style.borderRadius = "999px";
statusPill.style.fontSize = "12px";
statusPill.style.fontWeight = "600";
if (!selPrefs.length) {
  statusPill.style.background = "#fef9c3";
  statusPill.style.border = "1px solid #fde047";
  statusPill.style.color = "#713f12";
  statusPill.textContent = "Henüz tercih yapmadı";
} else {
  const typesText = selPrefs.map((pref) => {
    const kind = pref.type === "cash" ? "Nakit uzlaşması" : "Konut tercihi";
    const mode = pref.mode === "group" ? "Ortak" : "Tek başına";
    const detail = pref.type !== "cash" && pref.housingType ? ` · ${pref.housingType}` : "";
    return `${kind} (${mode}${detail})`;
  }).join(" — ");
  statusPill.style.background = "#dcfce7";
  statusPill.style.border = "1px solid #86efac";
  statusPill.style.color = "#14532d";
  statusPill.textContent = `Tercih yapıldı: ${typesText}`;
}
selectedText.append(titleNode, statusPill);
} else {
selectedDirectoryOwnerId = null;
selectedBar.hidden = true;
selectedText.textContent = "";
}"""

assert old_block in s, "old_block_BULUNAMADI"
assert old_chosen_block in s, "old_chosen_block_BULUNAMADI"

s = s.replace(old_block, new_block, 1).replace(old_chosen_block, new_chosen_block, 1)
open(p, "w", encoding="utf-8").write(s)

r = subprocess.run(["node", "--check", p], capture_output=True, text=True)
print("HAK_SAHIPLERI_ARAMA_DURUM_OK | NODE_CHECK:", r.returncode)
if r.stderr:
    print(r.stderr)
