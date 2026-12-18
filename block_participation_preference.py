import subprocess

p = "app.js"
s = open(p, encoding="utf-8").read()

# 1) getPreferenceGroupDefinitions içinde iştirakli grup oluşturmayı kaldır
old_p_group = """    if (pNo) {
      addRowToGroup(
        `group:p:${pNo}`,
        `İştirak no ${pNo}`,
        row
      );
    }"""

new_p_group = """    // İştirak numaralı paylar iştirak bozdurulmadan birlikte tercih grubu oluşturamaz."""

assert old_p_group in s, "OLD_P_GROUP_BULUNAMADI"
s = s.replace(old_p_group, new_p_group, 1)

# 2) renderPreferenceChoiceCard içinde iştirakli pay için tercih kartını/butonlarını uyarıya çevir
old_card_start = """function renderPreferenceChoiceCard(subject, eligibility, analysis) {
  const landArea = roundedArea(subject.rows.reduce((total, row) => total + row.landArea, 0));"""

new_card_start = """function renderPreferenceChoiceCard(subject, eligibility, analysis) {
  const participationRows = (subject.rows || []).filter((row) => String(row.participationNumber || "").trim());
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
  }
  const landArea = roundedArea(subject.rows.reduce((total, row) => total + row.landArea, 0));"""

assert old_card_start in s, "OLD_CARD_START_BULUNAMADI"
s = s.replace(old_card_start, new_card_start, 1)

open(p, "w", encoding="utf-8").write(s)

r = subprocess.run(["node", "--check", p], capture_output=True, text=True)
print("ISTIRAK_TERCIH_ENGELI_EKLENDI | NODE_CHECK:", r.returncode)
if r.stderr:
    print(r.stderr)
