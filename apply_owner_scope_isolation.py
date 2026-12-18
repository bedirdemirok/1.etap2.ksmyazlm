import subprocess

p = "app.js"
s = open(p, encoding="utf-8").read()

old_accessible = """function getAccessibleOwnerIds(ownerId) {
  const owner = owners.find((candidate) => candidate.id === ownerId);
  if (!owner) return new Set();
  const ownerInterests = getOwnerInterests(owner);
  const ownerParcelKeys = getOwnerParcelKeys(owner);
  const accessibleIds = new Set([owner.id]);
  owners.forEach((candidate) => {
    if (candidate.id === owner.id) return;
    const candidateParcelKeys = getOwnerParcelKeys(candidate);
    const sharesParcel = [...candidateParcelKeys].some((parcelKey) => ownerParcelKeys.has(parcelKey));
    const sharesAccessGroup = sharesParcel || getOwnerInterests(candidate).some((candidateInterest) =>
      ownerInterests.some((ownerInterest) => {
        const ownerCode = String(ownerInterest.buildingCode || "").trim().toUpperCase();
        const candidateCode = String(candidateInterest.buildingCode || "").trim().toUpperCase();
        return Boolean(ownerCode && ownerCode === candidateCode);
      })
    );
    if (sharesAccessGroup) accessibleIds.add(candidate.id);
  });
  return accessibleIds;
}"""

new_accessible = """function getAccessibleOwnerIds(ownerId) {
  const owner = owners.find((candidate) => candidate.id === ownerId);
  if (!owner) return new Set();
  const accessibleIds = new Set([owner.id]);
  if (activeSession?.role === "owner") {
    const ownerECodes = new Set(
      getOwnerInterests(owner)
        .map((item) => String(item.buildingCode || "").trim().toUpperCase())
        .filter((code) => code.startsWith("E"))
    );
    if (!ownerECodes.size) return accessibleIds;
    owners.forEach((candidate) => {
      if (candidate.id === owner.id) return;
      const sharesECode = getOwnerInterests(candidate).some((candidateInterest) => {
        const code = String(candidateInterest.buildingCode || "").trim().toUpperCase();
        return code.startsWith("E") && ownerECodes.has(code);
      });
      if (sharesECode) accessibleIds.add(candidate.id);
    });
    return accessibleIds;
  }
  const ownerInterests = getOwnerInterests(owner);
  const ownerParcelKeys = getOwnerParcelKeys(owner);
  owners.forEach((candidate) => {
    if (candidate.id === owner.id) return;
    const candidateParcelKeys = getOwnerParcelKeys(candidate);
    const sharesParcel = [...candidateParcelKeys].some((parcelKey) => ownerParcelKeys.has(parcelKey));
    const sharesAccessGroup = sharesParcel || getOwnerInterests(candidate).some((candidateInterest) =>
      ownerInterests.some((ownerInterest) => {
        const ownerCode = String(ownerInterest.buildingCode || "").trim().toUpperCase();
        const candidateCode = String(candidateInterest.buildingCode || "").trim().toUpperCase();
        return Boolean(ownerCode && ownerCode === candidateCode);
      })
    );
    if (sharesAccessGroup) accessibleIds.add(candidate.id);
  });
  return accessibleIds;
}"""

old_save_guard = """  if (!subject || !subject.rows.length) {
    showPreferenceFeedback("Tercih hesabı güncel hak sahibi kayıtlarıyla eşleşmedi. Sayfayı yenileyip tekrar deneyin.", true);
    return;
  }"""

new_save_guard = """  if (!subject || !subject.rows.length) {
    showPreferenceFeedback("Tercih hesabı güncel hak sahibi kayıtlarıyla eşleşmedi. Sayfayı yenileyip tekrar deneyin.", true);
    return;
  }
  if (activeSession?.role === "owner") {
    const currentOwnerId = activeSession.ownerId;
    if (subject.mode === "group") {
      const groupECodes = [...new Set(
        subject.rows
          .map((row) => String(row.buildingCode || "").trim().toUpperCase())
          .filter((code) => code.startsWith("E"))
      )];
      const ownerInSubject = subject.rows.some((row) => row.owner.id === currentOwnerId);
      if (!ownerInSubject || groupECodes.length !== 1) {
        showPreferenceFeedback("Hak sahipleri yalnızca kendi kayıtları veya aynı E kodlu yapıdaki ortak tercihleri için işlem yapabilir.", true);
        return;
      }
    } else {
      const onlyOwnRows = subject.rows.every((row) => row.owner.id === currentOwnerId);
      if (!onlyOwnRows) {
        showPreferenceFeedback("Başka bir hak sahibi adına tercih kaydı yapılamaz.", true);
        return;
      }
    }
  }"""

old_cancel_guard = """  if (activeSession?.role === "owner" && preference.createdByOwnerId !== activeSession.ownerId) {
    showPreferenceFeedback("Bu ortak tercih kaydını yalnızca oluşturan hak sahibi iptal edebilir.", true);
    return;
  }"""

new_cancel_guard = """  if (activeSession?.role === "owner" && preference.staffFinalized) {
    showPreferenceFeedback("Bu tercih personel tarafından kesinleştirilmiştir; hak sahibi iptal edemez.", true);
    return;
  }
  if (activeSession?.role === "owner" && preference.createdByOwnerId !== activeSession.ownerId) {
    showPreferenceFeedback("Bu ortak tercih kaydını yalnızca oluşturan hak sahibi iptal edebilir.", true);
    return;
  }"""

assert old_accessible in s, "old_accessible_BULUNAMADI"
assert old_save_guard in s, "old_save_guard_BULUNAMADI"
assert old_cancel_guard in s, "old_cancel_guard_BULUNAMADI"

s = (
    s.replace(old_accessible, new_accessible, 1)
     .replace(old_save_guard, new_save_guard, 1)
     .replace(old_cancel_guard, new_cancel_guard, 1)
)

open(p, "w", encoding="utf-8").write(s)

r = subprocess.run(["node", "--check", p], capture_output=True, text=True)
print("HAK_SAHIBI_IZOLASYONU_EKLENDI | NODE_CHECK:", r.returncode)
if r.stderr:
    print(r.stderr)
