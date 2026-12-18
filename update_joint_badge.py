import subprocess

p = "app.js"
s = open(p, encoding="utf-8").read()

old_warn = """    const hasParticipationNo = Boolean(String(unit.participationNumber || "").trim());
    const participationWarning = hasParticipationNo
      ? '<div class="participation-warning"><strong>İştirakli arsa uyarısı</strong><p>İştirak bozdurup müşterek durumuna geçmesi gerekmektedir.</p></div>'
      : '<div class="participation-warning"><strong>Müşterek</strong><p>İştirak numarası bulunmuyor; müşterek durumda değerlendirilir.</p></div>';"""

new_warn = """    const hasParticipationNo = Boolean(String(unit.participationNumber || "").trim());
    const participationWarning = hasParticipationNo
      ? '<div class="participation-warning"><strong>İştirakli arsa uyarısı</strong><p>İştirak bozdurup müşterek durumuna geçmesi gerekmektedir.</p></div>'
      : "";
    const jointBadge = !hasParticipationNo
      ? '<span class="entitlement-status" style="margin-left:6px;">Müşterek</span>'
      : "";"""

old_heading = """      <div class="cash-only-card-heading"><div><strong>${escapeHTML(propertyLabel)}</strong><span>${escapeHTML(participationLabel)} · ${unit.memberCount} hak sahibi</span></div><span class="entitlement-status${statusClass}">${statusLabel}</span></div>"""

new_heading = """      <div class="cash-only-card-heading"><div><strong>${escapeHTML(propertyLabel)}</strong><span>${escapeHTML(participationLabel)} · ${unit.memberCount} hak sahibi</span></div><div><span class="entitlement-status${statusClass}">${statusLabel}</span>${jointBadge}</div></div>"""

assert old_warn in s, "OLD_WARN_BULUNAMADI"
assert old_heading in s, "OLD_HEADING_BULUNAMADI"

s = s.replace(old_warn, new_warn, 1).replace(old_heading, new_heading, 1)
open(p, "w", encoding="utf-8").write(s)

r = subprocess.run(["node", "--check", p], capture_output=True, text=True)
print("MUSTEREK_ROZET_EKLENDI | NODE_CHECK:", r.returncode)
if r.stderr:
    print(r.stderr)
