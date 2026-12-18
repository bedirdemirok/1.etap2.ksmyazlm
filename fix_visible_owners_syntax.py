import subprocess

p = "app.js"
lines = open(p, encoding="utf-8").read().splitlines()

for idx in range(30095, min(30145, len(lines))):
    print(f"BEFORE {idx+1}: {lines[idx]}")

filtered = []
for idx, line in enumerate(lines):
    if 30105 <= idx <= 30135 and "const visibleOwners = owners.filter" in line:
        print(f"REMOVED {idx+1}: {line}")
        continue
    filtered.append(line)

open(p, "w", encoding="utf-8").write("\n".join(filtered) + "\n")

r = subprocess.run(["node", "--check", p], capture_output=True, text=True)
print("NODE_CHECK_EXIT:", r.returncode)
print(r.stderr.strip() if r.stderr.strip() else "SYNTAX_OK")
