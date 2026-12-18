import subprocess

p = "app.js"
s = open(p, encoding="utf-8").read()

old_cancel_btn = """  const cancelButton = existingPreference && !isReadOnlySharedPreference && !sharedGroupPreference
    ? `<button class="secondary-button preference-cancel-button" type="button" data-cancel-preference="${escapeHTML(subject.id)}">Tercihi iptal et</button>`
    : "";"""

new_cancel_btn = """  const isStaffFinalized = Boolean(existingPreference?.staffFinalized);
  const isLockedForOwner = isStaffFinalized && activeSession?.role === "owner";
  const staffFinalizedNote = isStaffFinalized
    ? `<p class="preference-rule-note"><strong>Personel tarafından kesinleştirildi:</strong> Değiştirme ve iptal yetkisi yalnızca personelde bulunmaktadır${isLockedForOwner ? "; hak sahibi tarafından değişiklik yapılamaz." : "."}</p>`
    : "";
  const cancelButton = existingPreference && !isReadOnlySharedPreference && !sharedGroupPreference && !isLockedForOwner
    ? `<button class="secondary-button preference-cancel-button" type="button" data-cancel-preference="${escapeHTML(subject.id)}">Tercihi iptal et</button>`
    : "";"""

old_housing_line = "  const housingButton = allocation.allocations.length && canSoloHousing && !isReadOnlySharedPreference && !sharedGroupPreference"
new_housing_line = "  const housingButton = allocation.allocations.length && canSoloHousing && !isReadOnlySharedPreference && !sharedGroupPreference && !isLockedForOwner"

old_cash_line = '  const cashButton = subject.mode === "individual" && !isReadOnlySharedPreference && !sharedGroupPreference'
new_cash_line = '  const cashButton = subject.mode === "individual" && !isReadOnlySharedPreference && !sharedGroupPreference && !isLockedForOwner'

old_actions_line = """    <div class="preference-choice-actions">${housingButton}${cashButton}${cancelButton}</div>"""
new_actions_line = """    ${staffFinalizedNote}<div class="preference-choice-actions">${housingButton}${cashButton}${cancelButton}</div>"""

assert old_cancel_btn in s, "old_cancel_btn_BULUNAMADI"
assert old_housing_line in s, "old_housing_line_BULUNAMADI"
assert old_cash_line in s, "old_cash_line_BULUNAMADI"
assert old_actions_line in s, "old_actions_line_BULUNAMADI"

s = (
    s.replace(old_cancel_btn, new_cancel_btn, 1)
     .replace(old_housing_line, new_housing_line, 1)
     .replace(old_cash_line, new_cash_line, 1)
     .replace(old_actions_line, new_actions_line, 1)
)

old_cancel_listener = """  const cancelButton = event.target.closest("[data-cancel-preference]");
  if (cancelButton) {
    cancelPreference(cancelButton.dataset.cancelPreference);
    return;
  }"""

new_cancel_listener = """  const cancelButton = event.target.closest("[data-cancel-preference]");
  if (cancelButton) {
    const targetPref = storedPreferences.find((item) => item.id === cancelButton.dataset.cancelPreference);
    if (targetPref?.staffFinalized && activeSession?.role === "owner") {
      if (preferenceFeedback) {
        preferenceFeedback.hidden = false;
        preferenceFeedback.textContent = "Bu tercih personel tarafından kesinleştirilmiştir; hak sahibi iptal edemez.";
      }
      return;
    }
    cancelPreference(cancelButton.dataset.cancelPreference);
    return;
  }"""

old_save_listener = """  const saveButton = event.target.closest("[data-save-preference]");
  if (saveButton) {
    const eligibility = getSettlementEligibility();
    savePreference(getPreferenceSubject(saveButton.dataset.preferenceKey), saveButton.dataset.preferenceType, eligibility);"""

new_save_listener = """  const saveButton = event.target.closest("[data-save-preference]");
  if (saveButton) {
    const existingPref = storedPreferences.find((item) => item.id === saveButton.dataset.preferenceKey);
    if (existingPref?.staffFinalized && activeSession?.role === "owner") {
      if (preferenceFeedback) {
        preferenceFeedback.hidden = false;
        preferenceFeedback.textContent = "Bu tercih personel tarafından kesinleştirilmiştir; hak sahibi değiştiremez.";
      }
      return;
    }
    const eligibility = getSettlementEligibility();
    savePreference(getPreferenceSubject(saveButton.dataset.preferenceKey), saveButton.dataset.preferenceType, eligibility);
    const savedPref = storedPreferences.find((item) => item.id === saveButton.dataset.preferenceKey);
    if (savedPref && activeSession?.role !== "owner") {
      savedPref.staffFinalized = true;
      savedPref.finalizedByRole = "staff";
      savedPref.finalizedAt = new Date().toISOString();
      if (typeof persistPreferences === "function") persistPreferences();
    }"""

assert old_cancel_listener in s, "old_cancel_listener_BULUNAMADI"
assert old_save_listener in s, "old_save_listener_BULUNAMADI"

s = s.replace(old_cancel_listener, new_cancel_listener, 1).replace(old_save_listener, new_save_listener, 1)

open(p, "w", encoding="utf-8").write(s)

r = subprocess.run(["node", "--check", p], capture_output=True, text=True)
print("PERSONEL_KESINLESTIRME_KILIDI_EKLENDI | NODE_CHECK:", r.returncode)
if r.stderr:
    print(r.stderr)
