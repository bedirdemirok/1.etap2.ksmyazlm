"""Export every worksheet in the owner workbook as browser-ready JSON."""

import json
import sys
import unicodedata
from datetime import date, datetime, time
from pathlib import Path

try:
    import openpyxl
except ImportError:
    print("openpyxl kütüphanesi gerekli. Yüklemek için: pip install openpyxl")
    sys.exit(1)

EXCEL_FILE = "hak sahibi listesi.xlsx"
OUTPUT_FILE = "excel_embedded_data.js"

FIELD_ALIASES = {
    "firstName": {
        "ad", "adi", "malikad", "malikadi", "adsoyad", "adsoyadi",
        "unvan", "name", "malikname",
    },
    "lastName": {"soyad", "soyadi", "maliksoyad", "maliksoyadi", "surname"},
    "fatherName": {"babaadi", "malikbabaadi", "fathername"},
    "identityNumber": {
        "tc", "tcno", "tckimlik", "tckimlikno", "tckimliknumarasi",
        "kimlik", "kimlikno", "maliktcno", "identitynumber",
    },
    "buildingCode": {
        "binakodu", "tasinmankodu", "tasinmazkodu", "ekodu", "ekod",
        "buildingcode",
    },
    "landArea": {
        "arsapayi", "tapudayazanalan", "tapudayazanalani", "yuzolcum",
        "landarea", "pay", "alan",
    },
    "participationNumber": {
        "istirakno", "istiraknumarasi", "katilimno", "katilimnumarasi",
        "participationnumber", "istirak",
    },
    "constructionArea": {
        "hisseyeduseninsaatalanim2", "hisseyeduseninsaatalani",
        "insaatalani", "yapialani", "constructionarea",
    },
    "structureStatus": {"yapidurumu", "yapidurum", "structurestatus"},
    "constructionPermit": {
        "ruhsat", "yapiruhsati", "kullanimizni", "constructionpermit",
    },
    "appraisalValue": {
        "deger", "takdirbedeli", "muhdesat", "appraisalvalue", "fiyat",
    },
    "cashSettlementAmount": {
        "nakitbedeli", "nakituzlasmabedeli", "uzlasmabedeli",
        "cashsettlementamount",
    },
    "blockNumber": {"ada", "adano", "block", "blocknumber", "blockno"},
    "parcelNumber": {"parsel", "parselno", "parcel", "parcelnumber"},
    "totalBlockArea": {
        "toplamadaalani", "toplamadaalanim2", "adaalani", "blockarea",
        "totalblockarea",
    },
}


def normalize_column_name(value):
    if value is None:
        return ""
    normalized = unicodedata.normalize("NFKD", str(value).strip().lower())
    normalized = "".join(char for char in normalized if not unicodedata.combining(char))
    normalized = normalized.replace("ı", "i")
    return "".join(char for char in normalized if char.isalnum())


NORMALIZED_ALIASES = {
    field: {normalize_column_name(alias) for alias in aliases}
    for field, aliases in FIELD_ALIASES.items()
}
KNOWN_HEADERS = set().union(*NORMALIZED_ALIASES.values())


def find_header_row(rows, max_scan=20):
    for row_index, row in enumerate(rows[:max_scan]):
        normalized = {
            normalize_column_name(value)
            for value in row
            if value is not None
        }
        if len(normalized & KNOWN_HEADERS) >= 3:
            return row_index, row
    return None, []


def build_column_map(headers):
    column_map = {}
    for index, header in enumerate(headers):
        normalized = normalize_column_name(header)
        for field, aliases in NORMALIZED_ALIASES.items():
            if normalized in aliases:
                column_map.setdefault(field, index)
                break
    return column_map


def serialize_cell(value):
    if isinstance(value, (datetime, date, time)):
        return value.isoformat()
    return value


def cell_text(value):
    if value is None:
        return ""
    if isinstance(value, float) and value.is_integer():
        return str(int(value))
    return str(value).strip()


def source_data_for_row(headers, row):
    source_data = {}
    for index, header in enumerate(headers):
        key = str(header).strip() if header is not None else ""
        if not key:
            key = f"Column {index + 1}"
        if key in source_data:
            key = f"{key} ({index + 1})"
        source_data[key] = serialize_cell(row[index] if index < len(row) else None)
    return source_data


def parse_excel_row_to_owner(row, headers, column_map, sheet_index, row_index):
    def get_cell(field):
        index = column_map.get(field)
        return row[index] if index is not None and index < len(row) else None

    first_name = cell_text(get_cell("firstName"))
    last_name = cell_text(get_cell("lastName"))
    full_name = " ".join(part for part in (first_name, last_name) if part)
    if not full_name:
        full_name = f"Sahibi {row_index}"

    building_code = cell_text(get_cell("buildingCode"))
    land_area = cell_text(get_cell("landArea"))
    construction_area = cell_text(get_cell("constructionArea"))
    participation_number = cell_text(get_cell("participationNumber"))
    cash_settlement = cell_text(get_cell("cashSettlementAmount"))
    ada = cell_text(get_cell("blockNumber"))
    parcel_number = cell_text(get_cell("parcelNumber"))
    total_area = cell_text(get_cell("totalBlockArea"))

    interest = {
        "buildingCode": building_code,
        "landArea": land_area,
        "constructionArea": construction_area,
        "participationNumber": participation_number,
        "cashSettlementAmount": cash_settlement,
        "ada": ada,
        "parcel": parcel_number,
        "totalArea": total_area,
    }
    interests = [interest] if any((
        building_code, land_area, construction_area, participation_number,
        cash_settlement,
    )) else []
    parcels = ([{
        "ada": ada,
        "parcel": parcel_number,
        "totalArea": total_area,
    }] if any((ada, parcel_number, total_area)) else [])

    return {
        "id": f"excel-{sheet_index}-{row_index}",
        "firstName": full_name,
        "lastName": "",
        "fatherName": cell_text(get_cell("fatherName")),
        "identityNumber": cell_text(get_cell("identityNumber")),
        "landArea": land_area,
        "constructionArea": construction_area,
        "buildingCode": building_code,
        "participationNumber": participation_number,
        "interests": interests,
        "structureStatus": cell_text(get_cell("structureStatus")) or "unknown",
        "constructionPermit": cell_text(get_cell("constructionPermit")) or "unknown",
        "appraisalValue": cell_text(get_cell("appraisalValue")),
        "parcels": parcels,
        "blockNumber": ada,
        "parcelNumber": parcel_number,
        "totalBlockArea": total_area,
        "deceased": False,
        "heirs": [],
        "source": "excel",
        "sourceSheet": "",
        "sourceRow": row_index,
        "sourceData": source_data_for_row(headers, row),
    }


def main():
    workbook_path = Path(EXCEL_FILE)
    try:
        workbook = openpyxl.load_workbook(
            workbook_path, data_only=True, read_only=True
        )
    except FileNotFoundError:
        print(f"Hata: '{EXCEL_FILE}' dosyasi bulunamadi.")
        sys.exit(1)
    except Exception as error:
        print(f"Hata: Excel dosyasi acilamadi: {error}")
        sys.exit(1)

    imported_owners = []
    print(f"Çalışma sayfaları: {', '.join(workbook.sheetnames)}")
    for sheet_index, worksheet in enumerate(workbook.worksheets, start=1):
        rows = list(worksheet.iter_rows(values_only=True))
        header_index, headers = find_header_row(rows)
        if header_index is None:
            print(f"Uyarı: '{worksheet.title}' sayfasında başlık satırı bulunamadı.")
            continue

        headers = list(headers)
        column_map = build_column_map(headers)
        recognized = [
            field for field in ("firstName", "identityNumber", "buildingCode", "landArea")
            if field in column_map
        ]
        if not recognized:
            print(f"Uyarı: '{worksheet.title}' sayfasında hak sahibi alanı tanınmadı.")
            continue

        print(f"\nSayfa: {worksheet.title}")
        print(f"Başlık satırı: {header_index + 1}")
        print("Sütun başlıkları: " + json.dumps(headers, ensure_ascii=False))

        sheet_owner_count = 0
        for row_index, row in enumerate(rows[header_index + 1:], start=header_index + 2):
            if not row or all(value is None or str(value).strip() == "" for value in row):
                continue
            owner = parse_excel_row_to_owner(
                row, headers, column_map, sheet_index, row_index
            )
            owner["sourceSheet"] = worksheet.title
            imported_owners.append(owner)
            sheet_owner_count += 1
        print(f"Aktarılan kayıt: {sheet_owner_count}")

    if not imported_owners:
        print("Hata: Aktarılabilir hak sahibi kaydı bulunamadı.")
        sys.exit(1)

    js_content = (
        "// Excel dosyasindan otomatik uretilen hak sahibi verileri\n"
        f"// Dosya: {EXCEL_FILE}\n"
        f"// Toplam kayit: {len(imported_owners)}\n"
        "window.EXCEL_EMBEDDED_OWNERS = "
        + json.dumps(imported_owners, ensure_ascii=False, indent=2)
        + ";\n"
    )
    Path(OUTPUT_FILE).write_text(js_content, encoding="utf-8")
    print(f"\nBaşarılı: {len(imported_owners)} kayıt '{OUTPUT_FILE}' dosyasına yazıldı.")


if __name__ == "__main__":
    main()
