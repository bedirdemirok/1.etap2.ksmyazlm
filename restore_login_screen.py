import re, subprocess

html_path = "index.html"
h = open(html_path, encoding="utf-8").read()

login_screen_html = """  <section class="login-screen" id="loginScreen" aria-label="Giriş ekranı">
    <div class="login-container">
      <div class="login-header">
        <h1>ESENTEPE YAZILIM</h1>
        <p class="login-subtitle">SİVAS BELEDİYESİ KENTSEL DÖNÜŞÜM MÜDÜRLÜĞÜ</p>
        <p class="login-project">ESENTEPE MAHALLESİ 1. ETAP 2. KISIM KENTSEL DÖNÜŞÜM PROJESİ</p>
      </div>
      <div class="login-card" id="loginCard">
        <h2>Giriş türünü seçin</h2>
        <div class="login-role-actions" id="loginRoleActions">
          <button class="primary-button login-role-button" id="showStaffLogin" type="button">Personel girişi</button>
          <button class="primary-button login-role-button" id="showOwnerLogin" type="button">Hak sahibi girişi</button>
        </div>
        <div class="login-form-panel" id="loginFormPanel" hidden>
          <button class="login-back-button" id="backToLoginChoices" type="button">Giriş seçimine dön</button>
          <form class="login-form" id="ownerLoginForm" hidden>
            <label class="form-field" for="ownerLoginIdentity"><span>Kullanıcı adı · TC kimlik numarası</span><input id="ownerLoginIdentity" name="username" type="text" inputmode="numeric" autocomplete="username" pattern="[0-9]{11}" maxlength="11" required></label>
            <label class="form-field" for="ownerLoginPassword"><span>Parola · TC kimlik numarası</span><input id="ownerLoginPassword" name="password" type="password" autocomplete="current-password" inputmode="numeric" pattern="[0-9]{11}" maxlength="11" required></label>
            <p class="login-feedback" id="ownerLoginFeedback" role="status" aria-live="polite" hidden></p>
            <button class="primary-button" type="submit">Giriş yap</button>
          </form>
          <form class="login-form" id="staffLoginForm" hidden>
            <label class="form-field" for="staffLoginUsername"><span>Kullanıcı adı</span><input id="staffLoginUsername" name="username" type="text" autocomplete="username" required></label>
            <label class="form-field" for="staffLoginPassword"><span>Parola</span><input id="staffLoginPassword" name="password" type="password" autocomplete="current-password" required></label>
            <p class="login-feedback" id="staffLoginFeedback" role="status" aria-live="polite" hidden></p>
            <button class="primary-button" type="submit">Giriş yap</button>
          </form>
        </div>
      </div>
      <section class="login-timeline-panel" aria-label="Proje takvimi">
        <article class="panel progress-panel">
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
        </article>
      </section>
      <section class="login-announcements" aria-labelledby="loginAnnouncementsTitle">
        <h2 id="loginAnnouncementsTitle">Duyurular</h2>
        <div class="login-announcement-list">
          <article><span>ÖRNEK DUYURU</span><h3>Hak sahibi bilgi paneli</h3><p>Proje sürecine ilişkin bilgilendirmeler bu alanda paylaşılacaktır.</p></article>
          <article><span>BİLGİLENDİRME</span><h3>Uzlaşma süreci</h3><p>Uzlaşma şartları ve takvim netleştikçe yeni duyurular yayımlanacaktır.</p></article>
        </div>
      </section>
    </div>
  </section>"""

# Varsa mevcut giriş ekranı bölümünü kaldır, yoksa <div class="app-shell" veya <main> öncesine yerleştir
h = re.sub(r'\s*<section\b[^>]*(?:id=["\']loginScreen["\']|class=["\'][^"\']*login-screen[^"\']*["\'])[^>]*>[\s\S]*?</section>\s*(?:</section>)?', '\n', h, flags=re.S)
# Giriş kartı/zaman çizelgesi/duyurular kalıntıları varsa temizle
h = re.sub(r'\s*<section\s+class="login-timeline-panel"[\s\S]*?</section>\s*<section\s+class="login-announcements"[\s\S]*?</section>\s*(?:</div>\s*</section>)?', '\n', h, flags=re.S)

m_shell = re.search(r'(\s*<div\s+class="app-shell")', h)
if m_shell:
    h = h[:m_shell.start()] + "\n" + login_screen_html + m_shell.group(1) + h[m_shell.end():]
else:
    h = re.sub(r'(<body[^>]*>)', r'\1\n' + login_screen_html, h, count=1)

open(html_path, "w", encoding="utf-8").write(h)

r = subprocess.run(["node", "--check", "app.js"], capture_output=True, text=True)
print("GIRIS_EKRANI_GERI_YUKLENDI | NODE_CHECK:", r.returncode)
if r.stderr:
    print(r.stderr)
