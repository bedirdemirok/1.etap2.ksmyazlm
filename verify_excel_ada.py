import glob, re
from collections import defaultdict

try:
    import openpyxl
except ImportError:
    import subprocess, sys
    subprocess.check_call([sys.executable, "-m", "pip", "install", "-q", "openpyxl"])
    import openpyxl

def norm(s):
    return re.sub(r"\s+", " ", str(s or "").strip().lower())

xlsx_files = [f for f in glob.glob("*.xlsx") if not f.startswith("~$")]
print("Bulunan .xlsx dosyalari:", xlsx_files)

for path in xlsx_files:
    print("\n" + "=" * 80)
    print("DOSYA:", path)
    wb = openpyxl.load_workbook(path, data_only=True)
    for sheet_name in wb.sheetnames:
        ws = wb[sheet_name]
        rows = list(ws.iter_rows(values_only=True))
        if not rows:
            continue
        # Baslik satirini bul (ilk 15 satir icinde 'ada' veya 'arsa' veya 'alan' gecen satir)
        hdr_idx = 0
        best_score = -1
        for i, r in enumerate(rows[:15]):
            joined = " ".join(norm(c) for c in r if c is not None)
            score = sum(k in joined for k in ["ada", "parsel", "arsa", "alan", "m²", "m2", "pay", "hisse", "hak sahibi", "ad soyad"])
            if score > best_score:
                best_score = score
                hdr_idx = i

        headers = [str(c).strip() if c is not None else f"Col_{j}" for j, c in enumerate(rows[hdr_idx])]
        n_headers = [norm(h) for h in headers]

        ada_cols = [j for j, h in enumerate(n_headers) if "ada" in h and "toplam" not in h]
        parsel_cols = [j for j, h in enumerate(n_headers) if "parsel" in h]
        ada_tot_cols = [j for j, h in enumerate(n_headers) if ("ada" in h and ("alan" in h or "m²" in h or "m2" in h or "toplam" in h))]
        area_cols = [j for j, h in enumerate(n_headers) if any(k in h for k in ["arsa", "pay", "alan", "m²", "m2", "hisse"]) and "ada" not in h]

        print(f"\nSayfa: '{sheet_name}' (Satir: {len(rows)}, Baslik Satiri: {hdr_idx+1})")
        print("  Ada sutunlari:", [(j, headers[j]) for j in ada_cols])
        print("  Parsel sutunlari:", [(j, headers[j]) for j in parsel_cols])
        print("  Alan/Pay sutunlari:", [(j, headers[j]) for j in area_cols[:6]])

        if not ada_cols or not area_cols:
            print("  -> Bu sayfada ada veya alan sutunu tespit edilemedi, atlandi.")
            continue

        ada_idx = ada_cols[0]
        area_idx = area_cols[0]
        tot_idx = ada_tot_cols[0] if ada_tot_cols else None

        stats = defaultdict(lambda: {"sum_area": 0.0, "tot_vals": set(), "rows": 0})
        for r in rows[hdr_idx+1:]:
            if not r:
                continue
            ada_val = str(r[ada_idx]).strip() if ada_idx < len(r) and r[ada_idx] is not None else ""
            if not ada_val or ada_val.lower() in ("none", "toplam", "genel toplam", "-"):
                continue
            raw_area = r[area_idx] if area_idx < len(r) else None
            if isinstance(raw_area, (int, float)):
                val = float(raw_area)
            else:
                s_num = str(raw_area or "").replace(" ", "").replace(".", "").replace(",", ".")
                try:
                    val = float(s_num)
                except ValueError:
                    val = 0.0
            stats[ada_val]["sum_area"] += val
            stats[ada_val]["rows"] += 1

            if tot_idx is not None and tot_idx < len(r) and r[tot_idx] is not None:
                raw_tot = r[tot_idx]
                if isinstance(raw_tot, (int, float)):
                    tval = float(raw_tot)
                else:
                    s_tot = str(raw_tot).replace(" ", "").replace(".", "").replace(",", ".")
                    try:
                        tval = float(s_tot)
                    except ValueError:
                        tval = None
                if tval and tval > 0 and abs(tval - val) > 0.01:
                    stats[ada_val]["tot_vals"].add(round(tval, 2))

        if stats:
            print(f"  {'Ada':<12} {'Satir':<6} {'Toplam Alan/Pay':<18} {'Ada Toplam Alani':<18} {'Durum'}")
            print("  " + "-" * 74)
            for ada_k, st in sorted(stats.items(), key=lambda x: str(x[0])):
                s_area = round(st["sum_area"], 2)
                if st["tot_vals"]:
                    target = sorted(st["tot_vals"])[0]
                    diff = round(s_area - target, 2)
                    durum = "SAGLIYOR" if abs(diff) <= 0.05 else f"FARK ({diff:+.2f})"
                    print(f"  {str(ada_k):<12} {st['rows']:<6} {s_area:<18.2f} {target:<18.2f} {durum}")
                else:
                    print(f"  {str(ada_k):<12} {st['rows']:<6} {s_area:<18.2f} {'-':<18} {'(Ada toplam sutunu yok/ayri)'}")
