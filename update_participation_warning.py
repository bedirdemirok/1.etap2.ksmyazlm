import subprocess

p = "app.js"
s = open(p, encoding="utf-8").read()

old_block = """    const participationWarning = unit.buildingCode.startsWith("A")
      ? '<div class="participation-warning"><strong>İştirakli arsa uyarısı</strong><p>İştirak bozdurup müşterek durumuna geçmesi gerekmektedir.</p></div>'
      : "";"""

new_block = """    const hasParticipationNo = Boolean(String(unit.participationNumber || "").trim());
    const participationWarning = hasParticipationNo
      ? '<div class="participation-warning"><strong>İştirakli arsa uyarısı</strong><p>İştirak bozdurup müşterek durumuna geçmesi gerekmektedir.</p></div>'
      : '<div class="participation-warning"><strong>Müşterek</strong><p>İştirak numarası bulunmuyor; müşterek durumda değerlendirilir.</p></div>';"""

assert old_block in s, "PARTICIPATION_WARNING_BLOKU_BULUNAMADI"
s = s.replace(old_block, new_block, 1)
open(p, "w", encoding="utf-8").write(s)

r = subprocess.run(["node", "--check", p], capture_output=True, text=True)
print("ISTIRAK_UYARI_GUNCELLENDI | NODE_CHECK:", r.returncode)
if r.stderr:
    print(r.stderr)
