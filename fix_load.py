p = "app.js"
lines = open(p, encoding="utf-8").read().splitlines()
i = lines.index("function loadOwners() {")
lines[i+1:i+14] = [
    "  try {",
    "    if (Array.isArray(window.EXCEL_EMBEDDED_OWNERS) && window.EXCEL_EMBEDDED_OWNERS.length > 0) {",
    "      owners = window.EXCEL_EMBEDDED_OWNERS;",
    "    } else {",
    "      const storedOwners = localStorage.getItem(ownersStorageKey);",
    "      if (storedOwners) {",
    "        owners = JSON.parse(storedOwners);",
    '        if (!Array.isArray(owners)) throw new Error("Hak sahibi kayıtları okunamadı.");',
    "      }",
    "    }",
]
open(p, "w", encoding="utf-8").write("\n".join(lines) + "\n")
print("TAMAM_LOADOWNERS")
