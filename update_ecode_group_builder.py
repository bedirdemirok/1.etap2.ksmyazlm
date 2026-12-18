import subprocess

p = "app.js"
s = open(p, encoding="utf-8").read()

old_candidates = """  const candidates = subject.groupOwners.filter((owner) => !selectedIds.has(owner.id));"""

new_candidates = """  const subjectECodes = new Set((subject.rows || []).map((r) => String(r.buildingCode || "").trim()).filter((b) => b.startsWith("E")));
  const candidates = subject.groupOwners.filter((owner) => {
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

old_heading = """    <div class="preference-group-builder-heading"><strong>Birlikte tercih edecek hak sahipleri</strong>"""
new_heading = """    <div class="preference-group-builder-heading"><strong>Birlikte tercih edecek hak sahipleri (${selectedIds.size} kişi seçili)</strong>"""

assert old_candidates in s, "OLD_CANDIDATES_BULUNAMADI"
assert old_heading in s, "OLD_HEADING_BULUNAMADI"

s = s.replace(old_candidates, new_candidates, 1).replace(old_heading, new_heading, 1)
open(p, "w", encoding="utf-8").write(s)

r = subprocess.run(["node", "--check", p], capture_output=True, text=True)
print("E_KODU_BIRLIKTE_TERCIH_GUNCELLENDI | NODE_CHECK:", r.returncode)
if r.stderr:
    print(r.stderr)
