import subprocess

p = "app.js"
s = open(p, encoding="utf-8").read()

# 1) Personel oturumunda savePreference sonrası kesinleştirme otomatik değil, butonla yapılır;
# hak sahibi kaydında staffFinalized: false olarak açık bırakılır.
old_post_save = """    const savedPref = storedPreferences.find((item) => item.id === saveButton.dataset.preferenceKey);
    if (savedPref && activeSession?.role !== "owner") {
      savedPref.staffFinalized = true;
      savedPref.finalizedByRole = "staff";
      savedPref.finalizedAt = new Date().toISOString();
      if (typeof persistPreferences === "function") persistPreferences();
    }"""

new_post_save = """    const savedPref = storedPreferences.find((item) => item.id === saveButton.dataset.preferenceKey);
    if (savedPref && typeof savedPref.staffFinalized !== "boolean") {
      savedPref.staffFinalized = false;
      if (typeof persistPreferences === "function") persistPreferences();
    }"""

assert old_post_save in s, "old_post_save_BULUNAMADI"
s = s.replace(old_post_save, new_post_save, 1)

# 2) Personel kesinleştirme butonu + tıklama işleyicisi
old_actions_render = """    ${staffFinalizedNote}<div class="preference-choice-actions">${housingButton}${cashButton}${cancelButton}</div>"""
new_actions_render = """    ${staffFinalizedNote}<div class="preference-choice-actions">${housingButton}${cashButton}${cancelButton}${(existingPreference && activeSession?.role !== "owner" && !isStaffFinalized) ? `<button class="primary-button" type="button" data-finalize-preference="${escapeHTML(subject.id)}">Tercihi kesinleştir</button>` : ""}</div>"""

assert old_actions_render in s, "old_actions_render_BULUNAMADI"
s = s.replace(old_actions_render, new_actions_render, 1)

old_cancel_click = """  const cancelButton = event.target.closest("[data-cancel-preference]");"""
new_cancel_click = """  const finalizeButton = event.target.closest("[data-finalize-preference]");
  if (finalizeButton) {
    if (activeSession?.role === "owner") return;
    const prefToFinalize = storedPreferences.find((item) => item.id === finalizeButton.dataset.finalizePreference);
    if (prefToFinalize) {
      prefToFinalize.staffFinalized = true;
      prefToFinalize.finalizedByRole = "staff";
      prefToFinalize.finalizedAt = new Date().toISOString();
      if (typeof persistPreferences === "function") persistPreferences();
      showPreferenceFeedback("Tercih personel tarafından kesinleştirildi; değiştirme ve iptal yetkisi yalnızca personelde.", false);
      renderPreferenceResults();
      const selectedOwner = owners.find((o) => o.id === selectedPreferenceOwnerId);
      if (selectedOwner) renderSelectedPreferenceOwner(selectedOwner);
    }
    return;
  }
  const cancelButton = event.target.closest("[data-cancel-preference]");"""

assert old_cancel_click in s, "old_cancel_click_BULUNAMADI"
s = s.replace(old_cancel_click, new_cancel_click, 1)

# 3) Personel aramasında tercih yapmış hak sahibine yeşil "Tercih yapıldı" bildirimi
old_search_badge = """    const hasPref = hasOwnerPreference(owner, eligibility, analysis);"""
new_search_badge = """    const hasPref = hasOwnerPreference(owner, eligibility, analysis);
    const staffPreferenceDoneBadge = (activeSession?.role !== "owner" && hasPref)
      ? '<span class="mini-tag" style="background:#dcfce7;color:#166534;border-color:#86efac;">Tercih yapıldı</span>'
      : "";"""

if old_search_badge in s:
    s = s.replace(old_search_badge, new_search_badge, 1)

open(p, "w", encoding="utf-8").write(s)

r = subprocess.run(["node", "--check", p], capture_output=True, text=True)
print("PERSONEL_KESINLESTIRME_VE_YESIL_BILDIRIM_OK | NODE_CHECK:", r.returncode)
if r.stderr:
    print(r.stderr)
