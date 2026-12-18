import subprocess

p = "app.js"
s = open(p, encoding="utf-8").read()

old_note = """  const groupNote = eCode
    ? `<p class="preference-rule-note">E kodlu yapıda uzlaşmanın tamamlanması için tüm hak sahiplerinin tercih kaydı tamamlanmalıdır.</p>`
    : "";"""

new_note = """  const soloEligibleNames = eCode
    ? members.filter((owner) => {
        const ownerLand = roundedArea(subject.rows.filter((r) => r.owner.id === owner.id).reduce((t, r) => t + (Number(r.landArea) || 0), 0));
        return roundedArea(ownerLand * calculationSettings.conversionRate) >= minimumIndividualEntitlement;
      }).map((owner) => `${owner.firstName || ""} ${owner.lastName || ""}`.trim())
    : [];
  const remainingMemberCount = eCode ? Math.max(0, members.length - soloEligibleNames.length) : 0;
  const eCodeCombinedInfo = eCode
    ? `<p class="preference-rule-note"><strong>Birleşik arsa payı (${escapeHTML(eCode)}):</strong> ${formatArea(landArea)} m² tapu payı → ${formatArea(landRight)} m² brüt hak (tek kişi gibi hesaplanır).</p>` +
      (soloEligibleNames.length
        ? `<p class="preference-rule-note">Tek başına tercih eşiğine (≥33,5 m²) ulaşan: <strong>${escapeHTML(soloEligibleNames.join(", "))}</strong>. ${remainingMemberCount > 0 ? `Bu kişi(ler) tek başına tercih yapıp kalan ${remainingMemberCount} hak sahibi birleşerek konut tercihi yapabilir.` : "Tüm seçili hak sahipleri tek başına tercih eşiğindedir; ister ayrı ister birleşerek tercih yapabilirler."}</p>`
        : "")
    : "";
  const groupNote = eCode
    ? `${eCodeCombinedInfo}<p class="preference-rule-note">E kodlu yapıda birlikte olan hak sahipleri arsa m² paylarını birleştirerek tek bir konut tercihi yapabilir; uzlaşmanın tamamlanması için tüm hak sahiplerinin tercih kaydı tamamlanmalıdır.</p>`
    : "";"""

assert old_note in s, "OLD_GROUP_NOTE_BULUNAMADI"
s = s.replace(old_note, new_note, 1)
open(p, "w", encoding="utf-8").write(s)

r = subprocess.run(["node", "--check", p], capture_output=True, text=True)
print("E_KODU_TERCIH_GUNCELLENDI | NODE_CHECK:", r.returncode)
if r.stderr:
    print(r.stderr)
