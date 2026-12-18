import json, re, openpyxl

EXCEL_FILE = "1. ETAP 2. KISIM İCMAL ÇALIŞMASI 17.06.2026.xlsx"
SHEET_NAME = "MUVAFAKATNAME DURUM"
APP_JS = "app.js"

def to_num(val):
    if val is None or val == "":
        return 0.0
    if isinstance(val, (int, float)):
        return round(float(val), 4)
    s = str(val).strip().replace(" ", "")
    if "," in s and "." in s:
        s = s.replace(".", "").replace(",", ".")
    elif "," in s:
        s = s.replace(",", ".")
    try:
        return round(float(s), 4)
    except ValueError:
        return 0.0

def to_str(val):
    if val is None:
        return ""
    if isinstance(val, float) and val.is_integer():
        return str(int(val))
    return str(val).strip()

wb = openpyxl.load_workbook(EXCEL_FILE, data_only=True)
ws = wb[SHEET_NAME]
rows = list(ws.iter_rows(values_only=True))

headers = [to_str(h) or f"COL_{i}" for i, h in enumerate(rows[2])]
records = []

for idx, r in enumerate(rows[3:], start=4):
    if not r or not any(to_str(v) != "" for v in r):
        continue
    d = {headers[i]: (r[i] if i < len(r) else None) for i in range(len(headers))}

    first_name = to_str(d.get("Malik Ad")) or f"Sahibi {idx}"
    last_name = to_str(d.get("Malik Soyad"))
    father_name = to_str(d.get("Malik Baba Adı"))
    tc_no = to_str(d.get("Malik T.C No"))
    bina_kodu = to_str(d.get("Bina Kodu"))
    ada_no = to_str(d.get("Ada"))
    parsel_no = to_str(d.get("Parsel"))
    istirak_no = to_str(d.get("İştirak No"))
    total_ada_area = to_num(d.get("Ada Alanı"))

    land_area = to_num(
        d.get("Hisseye Dusen Gerçek Alan (Pay Paydaya Göre Sağlaması Yapılabilir)")
        or d.get("Hisseye Düşen Gerçek Alan (Pay Paydaya Göre Sağlaması Yapılabilir)")
        or d.get("Tapuda Yazan Alan")
    )
    const_area = to_num(
        d.get("HİSSEYE DÜŞEN İNŞAAT ALANI M²")
        or d.get("Hisseye Düşen İnşaat Alanı M²")
    )

    interest = {
        "buildingCode": bina_kodu,
        "landArea": land_area,
        "constructionArea": const_area,
        "participationNumber": istirak_no,
        "cashSettlementAmount": ""
    }
    interests = [interest] if (bina_kodu or land_area or const_area or istirak_no) else []
    parcels = [{"ada": ada_no, "parcel": parsel_no, "totalArea": total_ada_area or land_area}] if (ada_no or parsel_no or land_area) else []

    records.append({
        "id": f"excel-{idx}",
        "firstName": first_name,
        "lastName": last_name,
        "fatherName": father_name,
        "identityNumber": tc_no,
        "landArea": land_area,
        "constructionArea": const_area,
        "buildingCode": bina_kodu,
        "participationNumber": istirak_no,
        "interests": interests,
        "structureStatus": "unknown",
        "constructionPermit": "unknown",
        "appraisalValue": "",
        "parcels": parcels,
        "deceased": False,
        "heirs": [],
        "source": "excel"
    })

js_array = json.dumps(records, ensure_ascii=False, indent=2)

with open(APP_JS, "r", encoding="utf-8") as f:
    content = f.read()

pattern = r"(const\s+EXCEL_EMBEDDED_OWNERS\s*=\s*)\[[\s\S]*?\];"
new_content = re.sub(pattern, lambda m: f"{m.group(1)}{js_array};", content, count=1)

with open(APP_JS, "w", encoding="utf-8") as f:
    f.write(new_content)

print(f"TAMAM: {len(records)} kayit | {records[0]['firstName']} {records[0]['lastName']} | landArea={records[0]['landArea']}")
