import subprocess

p = "app.js"
s = open(p, encoding="utf-8").read()

lock_block = """  const isStaffFinalized = Boolean(existingPreference?.staffFinalized);
  const isLockedForOwner = isStaffFinalized && activeSession?.role === "owner";
  const staffFinalizedNote = isStaffFinalized
    ? `<p class="preference-rule-note"><strong>Personel tarafından kesinleştirildi:</strong> Değiştirme ve iptal yetkisi yalnızca personelde bulunmaktadır${isLockedForOwner ? "; hak sahibi tarafından değişiklik yapılamaz." : "."}</p>`
    : "";
"""

assert lock_block.strip() in s, "lock_block_BULUNAMADI"
s = s.replace(lock_block, "", 1)

anchor = "  const housingButton = allocation.allocations.length && canSoloHousing && !isReadOnlySharedPreference && !sharedGroupPreference"
assert anchor in s, "anchor_BULUNAMADI"
s = s.replace(anchor, lock_block + anchor, 1)

open(p, "w", encoding="utf-8").write(s)

r = subprocess.run(["node", "--check", p], capture_output=True, text=True)
print("IS_LOCKED_FOR_OWNER_SIRASI_DUZELTILDI | NODE_CHECK:", r.returncode)
if r.stderr:
    print(r.stderr)
