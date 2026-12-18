import re, subprocess

p = "index.html"
h = open(p, encoding="utf-8").read()

m_start = re.search(r'(?:<!--\s*Heirs Listing Panel\s*-->\s*)?<div[^>]*id="heirsListingPanel"[^>]*>', h)
if m_start:
    m_end = re.search(r'<span[^>]*id="totalHeirsCount"[^>]*>.*?</span>\s*toplam hak sahibi\s*</div>\s*</div>', h[m_start.start():], flags=re.S)
    assert m_end, "HEIRS_LISTING_BITISI_BULUNAMADI"
    abs_end = m_start.start() + m_end.end()
    h = h[:m_start.start()] + h[abs_end:]
else:
    m_line = re.search(r'Sistemde kayıtlı tüm hak sahipleri', h)
    assert m_line, "KALAN_METIN_BULUNAMADI"
    start = h.rfind("<div", 0, m_line.start())
    end_marker = re.search(r'toplam hak sahibi\s*</div>\s*</div>', h[m_line.end():], flags=re.S)
    assert end_marker, "BITIS_DIV_BULUNAMADI"
    end = m_line.end() + end_marker.end()
    h = h[:start] + h[end:]

open(p, "w", encoding="utf-8").write(h)
print("KALAN_LISTE_KALDIRILDI")
