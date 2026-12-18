import subprocess

p = "app.js"
s = open(p, encoding="utf-8").read()

old_block = """  eligibility.interestRows.forEach((row) => {
    const isECode = row.buildingCode.startsWith("E");
    const addParticipationGroup = () => {
      if (!row.buildingCode || !row.participationNumber) return;
      addRowToGroup(
        `group:p:${row.buildingCode}:${row.participationNumber}`,
        `${row.buildingCode} · iştirak no ${row.participationNumber}`,
        row
      );
    };

    if (!isECode) addParticipationGroup();
    if (row.buildingCode) {
      addRowToGroup(
        isECode ? `group:e:${row.buildingCode}` : `group:c:${row.buildingCode}`,
        isECode ? `${row.buildingCode} kodlu yapı` : `${row.buildingCode} bina kodu`,
        row
      );
    }
    if (isECode) addParticipationGroup();

    const parcel = getInterestParcel(row);
    const ada = String(parcel?.ada || "").trim().toUpperCase();
    const parcelNumber = String(parcel?.parcel || "").trim().toUpperCase();
    if (ada && parcelNumber) {
      addRowToGroup(
        `group:parcel:${encodeURIComponent(ada)}:${encodeURIComponent(parcelNumber)}`,
        `Ada ${ada} / Parsel ${parcelNumber}`,
        row
      );
    }
  });"""

new_block = """  eligibility.interestRows.forEach((row) => {
    const bCode = String(row.buildingCode || "").trim();
    const pNo = String(row.participationNumber || "").trim();
    const isECode = bCode.startsWith("E");

    if (isECode && bCode) {
      addRowToGroup(
        `group:e:${bCode}`,
        `${bCode} kodlu yapı`,
        row
      );
    }
    if (pNo) {
      addRowToGroup(
        `group:p:${pNo}`,
        `İştirak no ${pNo}`,
        row
      );
    }
  });"""

assert old_block in s, "OLD_GROUP_BLOCK_BULUNAMADI"
s = s.replace(old_block, new_block, 1)
open(p, "w", encoding="utf-8").write(s)

r = subprocess.run(["node", "--check", p], capture_output=True, text=True)
print("BIRLIKTE_TERCIH_FILTRESI_GUNCELLENDI | NODE_CHECK:", r.returncode)
if r.stderr:
    print(r.stderr)
