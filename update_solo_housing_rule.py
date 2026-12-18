import subprocess

p = "app.js"
s = open(p, encoding="utf-8").read()

old_housing_btn = """  const housingButton = allocation.allocations.length && !isReadOnlySharedPreference && !sharedGroupPreference
    ? `<button class="primary-button" type="button" data-save-preference data-preference-type="housing" data-preference-key="${escapeHTML(subject.id)}">${existingPreference?.type === "housing" ? "Konut tercihini güncelle" : "Konut tercihini kaydet"}</button>`
    : "";"""

new_housing_btn = """  const canSoloHousing = subject.mode === "group" || landRight >= minimumIndividualEntitlement;
  const housingButton = allocation.allocations.length && canSoloHousing && !isReadOnlySharedPreference && !sharedGroupPreference
    ? `<button class="primary-button" type="button" data-save-preference data-preference-type="housing" data-preference-key="${escapeHTML(subject.id)}">${existingPreference?.type === "housing" ? "Konut tercihini güncelle" : "Konut tercihini kaydet"}</button>`
    : "";"""

old_particip_note = """  const participationNote = aCodeParticipation
    ? '<p class="preference-rule-note">A kodlu iştirakli taşınmazda birlikte tercih öncesi iştirakin bozdurulup müşterek duruma geçilmesi gerekir.</p>'
    : "";"""

new_particip_note = """  const sameGroupPartners = subject.mode === "individual"
    ? (eligibility?.interestRows || []).filter((r) => {
        if (r.owner.id === subject.rows[0]?.owner.id) return false;
        const mainRow = subject.rows[0];
        if (!mainRow) return false;
        const sameE = mainRow.buildingCode.startsWith("E") && r.buildingCode === mainRow.buildingCode;
        const sameIstirak = Boolean(mainRow.participationNumber) && String(r.participationNumber || "") === String(mainRow.participationNumber || "") && r.buildingCode === mainRow.buildingCode;
        return sameE || sameIstirak;
      })
    : [];
  const partnerNames = [...new Map(sameGroupPartners.map((r) => [r.owner.id, `${r.owner.firstName || ""} ${r.owner.lastName || ""}`.trim()])).values()];
  const soloIneligibleNote = subject.mode === "individual" && !canSoloHousing
    ? `<p class="preference-rule-note"><strong>Tek başına konut tercihi yapılamaz:</strong> Mevcut arsa hakkınız (${formatArea(landRight)} m²) tek başına konut tercihi için yeterli değildir. ${partnerNames.length ? `Yalnızca aynı E kodlu yapıda veya aynı iştirak numarasında ortak olduğunuz hak sahipleriyle (${escapeHTML(partnerNames.join(", "))}) birleşerek tercih yapabilirsiniz.` : "Aynı E kodlu yapıda veya aynı iştirak numarasında ortak olduğunuz hak sahibi bulunmadığından tek başına konut tercihi açılmaz."} Farklı E kodlu veya farklı iştirak numaralı hak sahipleri birleşip tercih yapamaz.</p>`
    : "";
  const participationNote = (aCodeParticipation
    ? '<p class="preference-rule-note">A kodlu iştirakli taşınmazda birlikte tercih öncesi iştirakin bozdurulup müşterek duruma geçilmesi gerekir.</p>'
    : "") + soloIneligibleNote;"""

assert old_housing_btn in s, "OLD_HOUSING_BTN_BULUNAMADI"
assert old_particip_note in s, "OLD_PARTICIP_NOTE_BULUNAMADI"

s = s.replace(old_housing_btn, new_housing_btn, 1).replace(old_particip_note, new_particip_note, 1)
open(p, "w", encoding="utf-8").write(s)

r = subprocess.run(["node", "--check", p], capture_output=True, text=True)
print("TEK_BASINA_KISIT_EKLENDI | NODE_CHECK:", r.returncode)
if r.stderr:
    print(r.stderr)
