import glob, json, os, re

files = glob.glob("*.xlsx") + glob.glob("*.xls") + glob.glob("*.csv") + glob.glob("*.json")
print("Klasordeki veri dosyalari:", files)

s = open("app.js", encoding="utf-8", errors="ignore").read()
for kw in ["localStorage", "indexedDB", "parcels", "interests", "totalArea", "fetchAndImportExcelOwners"]:
    hits = [i+1 for i, l in enumerate(s.splitlines()) if kw in l]
    print(f"app.js '{kw}' gecen satir sayisi: {len(hits)} (ilk 5: {hits[:5]})")

for jf in glob.glob("*.json"):
    try:
        data = json.load(open(jf, encoding="utf-8"))
        if isinstance(data, list) and data and isinstance(data[0], dict):
            print(f"{jf} icinde {len(data)} kayit bulundu; ilk kayit anahtarlari: {list(data[0].keys())[:10]}")
    except Exception as e:
        print(f"{jf} okunamadi: {e}")
