import json, re, subprocess
from collections import defaultdict

s = open("app.js", encoding="utf-8", errors="ignore").read()
m = re.search(r"const\s+(?:defaultOwners|initialOwners|embeddedOwners|SEED_OWNERS)\s*=\s*(\[\s*\{.*?\}\s*\]);", s, flags=re.S)
if not m:
    m = re.search(r"(\[\s*\{\s*\"?id\"?\s*:.*?\"?deceased\"?\s*:.*?\}\s*\])", s, flags=re.S)

owners = []
if m:
    js_expr = f"process.stdout.write(JSON.stringify({m.group(1)}));"
    r = subprocess.run(["node", "-e", js_expr], capture_output=True, text=True, encoding="utf-8")
    if r.returncode == 0 and r.stdout.strip():
        owners = json.loads(r.stdout)

print(f"Okunan kayit sayisi: {len(owners)}")
ada_stats = defaultdict(lambda: {"owner_sum": 0.0, "ada_totals": set(), "count": 0})

for o in owners:
    parcels = o.get("parcels") or []
    interests = o.get("interests") or []
    if interests and parcels:
        for idx, intr in enumerate(interests):
            p = parcels[0] if len(parcels) == 1 else (parcels[idx] if idx < len(parcels) else {})
            ada = str(p.get("ada") or "Belirtilmemis").strip() or "Belirtilmemis"
            area = float(intr.get("landArea") or 0)
            ada_stats[ada]["owner_sum"] += area
            ada_stats[ada]["count"] += 1
            if p.get("totalArea") not in (None, ""):
                ada_stats[ada]["ada_totals"].add(round(float(p["totalArea"]), 2))
    elif parcels:
        ada = str(parcels[0].get("ada") or "Belirtilmemis").strip() or "Belirtilmemis"
        area = float(o.get("landArea") or 0)
        ada_stats[ada]["owner_sum"] += area
        ada_stats[ada]["count"] += 1
        if parcels[0].get("totalArea") not in (None, ""):
            ada_stats[ada]["ada_totals"].add(round(float(parcels[0]["totalArea"]), 2))

print("\nADA BAZLI ALAN KONTROLU:")
print("-" * 78)
for ada, st in sorted(ada_stats.items()):
    owner_sum = round(st["owner_sum"], 2)
    ada_list = sorted(st["ada_totals"])
    if ada_list:
        target = ada_list[0]
        diff = round(owner_sum - target, 2)
        durum = "SAGLIYOR" if abs(diff) <= 0.05 else f"FARK VAR ({diff:+.2f} m2)"
        print(f"Ada {ada:<10} | Kayit: {st['count']:<4} | Hak Sahibi Toplami: {owner_sum:>10.2f} m2 | Ada Alani: {target:>10.2f} m2 | {durum}")
    else:
        print(f"Ada {ada:<10} | Kayit: {st['count']:<4} | Hak Sahibi Toplami: {owner_sum:>10.2f} m2 | Ada Alani: Girilmemis")
