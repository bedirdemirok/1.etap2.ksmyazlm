import subprocess

p = "app.js"
s = open(p, encoding="utf-8").read()

old_click = """preferenceSearchResults.addEventListener("click", (event) => {
  const ownerButton = event.target.closest("[data-preference-owner-id]");
  if (!ownerButton) return;
  const owner = owners.find((item) => item.id === ownerButton.dataset.preferenceOwnerId);
  if (!owner) return;
  selectedPreferenceOwnerId = owner.id;
  preferenceGroupSelections = new Map();
  preferenceGroupPickerOpen = new Set();
  preferenceFeedback.hidden = true;
  preferenceSearchResults.hidden = true;
  renderSelectedPreferenceOwner(owner);
  selectedPreferenceOwner.scrollIntoView({ behavior: "smooth", block: "start" });
});"""

new_click = """preferenceSearchResults.addEventListener("click", (event) => {
  const ownerButton = event.target.closest("[data-preference-owner-id]");
  if (!ownerButton) return;
  const targetId = String(ownerButton.dataset.preferenceOwnerId || "");
  const owner = owners.find((item) => String(item.id) === targetId);
  if (!owner || !selectedPreferenceOwner) return;
  selectedPreferenceOwnerId = owner.id;
  preferenceGroupSelections = new Map();
  preferenceGroupPickerOpen = new Set();
  if (preferenceFeedback) preferenceFeedback.hidden = true;
  preferenceSearchResults.hidden = true;
  selectedPreferenceOwner.hidden = false;
  try {
    renderSelectedPreferenceOwner(owner);
  } catch (err) {
    console.error("renderSelectedPreferenceOwner hatası:", err);
    selectedPreferenceOwner.innerHTML = `<p class="search-result-message">Seçim yüklenirken hata oluştu: ${escapeHTML(err?.message || String(err))}</p>`;
  }
  selectedPreferenceOwner.hidden = false;
  selectedPreferenceOwner.scrollIntoView({ behavior: "smooth", block: "start" });
});"""

assert old_click in s, "OLD_CLICK_BLOCK_BULUNAMADI"
s = s.replace(old_click, new_click, 1)
open(p, "w", encoding="utf-8").write(s)

r = subprocess.run(["node", "--check", p], capture_output=True, text=True)
print("ARAMA_SECIM_DUZELTILDI | NODE_CHECK:", r.returncode)
if r.stderr:
    print(r.stderr)
