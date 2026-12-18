import subprocess

p = "app.js"
s = open(p, encoding="utf-8").read()

old_participation_block = """  const participationRows = (subject.rows || []).filter((row) => String(row.participationNumber || "").trim());
  if (participationRows.length) {
    const pNos = [...new Set(participationRows.map((row) => String(row.participationNumber || "").trim()))].join(", ");
    const bCodes = [...new Set(participationRows.map((row) => String(row.buildingCode || "").trim()).filter(Boolean))].join(", ");
    return `<article class="preference-choice-card">
      <div class="preference-choice-heading">
        <div><div class="panel-eyebrow">İŞTİRAK UYARISI</div><h3>${escapeHTML(subject.label || bCodes || "İştirakli taşınmaz")}</h3></div>
        <span class="mini-tag">Tercihe kapalı</span>
      </div>
      <p class="preference-rule-note"><strong>İştirak bozdurulmalıdır:</strong> Bu taşınmazda iştirak numarası (<strong>${escapeHTML(pNos)}</strong>) bulunduğundan iştirakli olarak tercih ekranı açılmaz. Öncelikle iştirakin bozdurulup müşterek duruma geçilmesi gerekir.</p>
    </article>`;
  }"""

new_participation_block = """  const participationRows = (subject.rows || []).filter((row) => String(row.participationNumber || "").trim());
  const participationDissolveWarning = participationRows.length
    ? `<p class="preference-rule-note"><strong>İştirak bozdurulmalıdır:</strong> İştirak no <strong>${escapeHTML([...new Set(participationRows.map((row) => String(row.participationNumber || "").trim()))].join(", "))}</strong> bulunan taşınmazda öncelikle iştirakin bozdurulup müşterek duruma geçilmesi gerekir.</p>`
    : "";"""

old_particip_note_concat = """  const participationNote = (aCodeParticipation
    ? '<p class="preference-rule-note">A kodlu iştirakli taşınmazda birlikte tercih öncesi iştirakin bozdurulup müşterek duruma geçilmesi gerekir.</p>'
    : "") + soloIneligibleNote;"""

new_particip_note_concat = """  const participationNote = participationDissolveWarning + (aCodeParticipation
    ? '<p class="preference-rule-note">A kodlu iştirakli taşınmazda birlikte tercih öncesi iştirakin bozdurulup müşterek duruma geçilmesi gerekir.</p>'
    : "") + soloIneligibleNote;"""

old_cand_filter = """  const candidates = subject.groupOwners.filter((owner) => {
    if (selectedIds.has(owner.id)) return false;
    const ownerGroupRows = (subject.groupRows || []).filter((r) => r.owner.id === owner.id);
    if (!ownerGroupRows.length) return false;
    const hasParticipation = ownerGroupRows.some((r) => String(r.participationNumber || "").trim());
    if (hasParticipation) return false;
    if (subjectECodes.size > 0) {
      return ownerGroupRows.some((r) => subjectECodes.has(String(r.buildingCode || "").trim()));
    }
    return false;
  });"""

new_cand_filter = """  const candidates = subject.groupOwners.filter((owner) => {
    if (selectedIds.has(owner.id)) return false;
    const ownerGroupRows = (subject.groupRows || []).filter((r) => r.owner.id === owner.id);
    if (!ownerGroupRows.length) return false;
    if (subjectECodes.size > 0) {
      return ownerGroupRows.some((r) => subjectECodes.has(String(r.buildingCode || "").trim()));
    }
    return false;
  });"""

assert old_participation_block in s, "OLD_PARTICIPATION_BLOCK_BULUNAMADI"
assert old_particip_note_concat in s, "OLD_PARTICIP_NOTE_CONCAT_BULUNAMADI"
assert old_cand_filter in s, "OLD_CAND_FILTER_BULUNAMADI"

s = (
    s.replace(old_participation_block, new_participation_block, 1)
     .replace(old_particip_note_concat, new_particip_note_concat, 1)
     .replace(old_cand_filter, new_cand_filter, 1)
)

open(p, "w", encoding="utf-8").write(s)

r = subprocess.run(["node", "--check", p], capture_output=True, text=True)
print("ISTIRAK_UYARI_NOTU_VE_EKODU_ACIK | NODE_CHECK:", r.returncode)
if r.stderr:
    print(r.stderr)
