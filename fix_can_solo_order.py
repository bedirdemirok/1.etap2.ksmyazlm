import subprocess

p = "app.js"
s = open(p, encoding="utf-8").read()

target = """  const soloIneligibleNote = subject.mode === "individual" && !canSoloHousing"""
decl = """  const canSoloHousing = subject.mode === "group" || landRight >= minimumIndividualEntitlement;\n"""

assert decl.strip() in s, "DECL_BULUNAMADI"
assert target in s, "TARGET_BULUNAMADI"

# Eski yerinden kaldırıp soloIneligibleNote satırının hemen üstüne ekle
s = s.replace(decl, "", 1)
s = s.replace(target, decl + target, 1)

open(p, "w", encoding="utf-8").write(s)

r = subprocess.run(["node", "--check", p], capture_output=True, text=True)
print("CAN_SOLO_HOUSING_SIRALAMASI_DUZELTILDI | NODE_CHECK:", r.returncode)
if r.stderr:
    print(r.stderr)
