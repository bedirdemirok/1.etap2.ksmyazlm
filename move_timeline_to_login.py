import subprocess

p = "index.html"
s = open(p, encoding="utf-8").read()

timeline_panel = """            <article class="panel progress-panel">
              <div class="panel-heading">
                <div><div class="panel-eyebrow">PROJE TAKVİMİ</div><h3>Dönüşüm süreci</h3></div>
                <span class="status-chip"><i></i> Devam ediyor</span>
              </div>
              <div class="timeline">
                <div class="timeline-item completed"><span class="timeline-marker"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3.5 8 3 3 6-6"/></svg></span><div><strong>Bilgilendirme ve ön hazırlık</strong><small>Tamamlandı · Örnek aşama</small></div><span class="timeline-date">2025</span></div>
                <div class="timeline-item current"><span class="timeline-marker"><span></span></span><div><strong>Hak sahipliği tespit çalışması</strong><small>Devam ediyor · Örnek aşama</small></div><span class="timeline-date">Sıradaki</span></div>
                <div class="timeline-item"><span class="timeline-marker"></span><div><strong>Uzlaşma görüşmeleri</strong><small>Henüz başlamadı</small></div><span class="timeline-date">—</span></div>
                <div class="timeline-item"><span class="timeline-marker"></span><div><strong>Uygulama ve teslim</strong><small>Takvim daha sonra duyurulacak</small></div><span class="timeline-date">—</span></div>
              </div>
            </article>"""

updates_panel = """            <article class="panel updates-panel">
              <div class="panel-heading">
                <div><div class="panel-eyebrow">BİLGİLENDİRME</div><h3>Son duyurular</h3></div>
                <button class="plain-arrow" data-navigate="updates" aria-label="Tüm duyuruları gör">→</button>
              </div>
              <div class="update-item"><span class="update-icon green"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4.5h14v15H5z"/><path d="M8 9h8M8 13h8M8 17h5"/></svg></span><div><strong>Hak sahipliği bilgi paneli taslağı</strong><p>Bu alan resmi proje duyuruları için kullanılacaktır.</p><small>Örnek · 12 Haziran 2025</small></div><span class="new-label">YENİ</span></div>
              <div class="update-item"><span class="update-icon lavender"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7.5h16v12H4a2 2 0 0 1-2-2v-12a2 2 0 0 1 2-2h14v4"/><path d="M16 13h4M7 12h.01"/></svg></span><div><strong>Uzlaşma süreci hakkında</strong><p>Koşullar netleştiğinde burada paylaşılacaktır.</p><small>Bilgilendirme · Taslak</small></div></div>
            </article>"""

old_lower_grid = f"""          <div class="lower-grid">
{timeline_panel}
{updates_panel}
          </div>"""

new_lower_grid = """"""

login_close_anchor = """      </section>
      <section class="login-announcements" aria-labelledby="loginAnnouncementsTitle">"""

login_with_timeline = f"""      </section>
      <section class="login-timeline-panel" aria-label="Proje takvimi">
{timeline_panel}
      </section>
      <section class="login-announcements" aria-labelledby="loginAnnouncementsTitle">"""

assert old_lower_grid in s, "old_lower_grid_BULUNAMADI"
assert login_close_anchor in s, "login_close_anchor_BULUNAMADI"

s = s.replace(old_lower_grid, new_lower_grid, 1).replace(login_close_anchor, login_with_timeline, 1)
open(p, "w", encoding="utf-8").write(s)

r = subprocess.run(["node", "--check", "app.js"], capture_output=True, text=True)
print("GIRIS_TAKVIM_VE_ANASAYFA_TEMIZLENDI | NODE_CHECK:", r.returncode)
if r.stderr:
    print(r.stderr)
