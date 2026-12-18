import subprocess

p = "app.js"
s = open(p, encoding="utf-8").read()

target = "    const previousOwners = owners.slice();\n    const nonExcelOwners = owners.filter((o) => o.source !== \"excel\");"
replacement = """    const previousOwners = owners.slice();
    try {
      const backupBlob = new Blob([JSON.stringify(previousOwners, null, 2)], { type: "application/json" });
      const backupUrl = URL.createObjectURL(backupBlob);
      const a = document.createElement("a");
      a.href = backupUrl;
      a.download = `hak_sahipleri_yedek_${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(backupUrl), 1000);
    } catch (_) {}
    const nonExcelOwners = owners.filter((o) => o.source !== "excel");"""

if target in s and "hak_sahipleri_yedek_" not in s:
    s = s.replace(target, replacement, 1)
    open(p, "w", encoding="utf-8").write(s)

r = subprocess.run(["node", "--check", p], capture_output=True, text=True)
print("YEDEK_EKLENDI | NODE_CHECK:", r.returncode)
