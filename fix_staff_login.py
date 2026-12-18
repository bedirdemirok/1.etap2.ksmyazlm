import re, subprocess

html_path = "index.html"
h = open(html_path, encoding="utf-8").read()

# Giriş panelinin ve butonların hidden/disabled durumlarını güvenli hale getir
h = re.sub(r'(<button[^>]*id=["\']showStaffLogin["\'][^>]*)\s+disabled\b', r'\1', h)
h = re.sub(r'(<button[^>]*id=["\']showOwnerLogin["\'][^>]*)\s+disabled\b', r'\1', h)

open(html_path, "w", encoding="utf-8").write(h)

js_path = "app.js"
s = open(js_path, encoding="utf-8").read()

# Dosya sonuna #showStaffLogin ve #showOwnerLogin için garantili fallback bağlayıcı ekle
s = re.sub(r'\n// === LOGIN_STAFF_FIX_START ===[\s\S]*?// === LOGIN_STAFF_FIX_END ===\n?', '\n', s)

fix_block = """
// === LOGIN_STAFF_FIX_START ===
if (!window.__loginRoleButtonsFixBound) {
  window.__loginRoleButtonsFixBound = true;
  document.addEventListener("click", (event) => {
    const staffBtn = event.target.closest("#showStaffLogin");
    const ownerBtn = event.target.closest("#showOwnerLogin");
    const backBtn = event.target.closest("#backToLoginChoices");
    const panel = document.querySelector("#loginFormPanel");
    const staffForm = document.querySelector("#staffLoginForm");
    const ownerForm = document.querySelector("#ownerLoginForm");

    if (staffBtn && panel && staffForm) {
      setTimeout(() => {
        panel.hidden = false;
        panel.removeAttribute("hidden");
        staffForm.hidden = false;
        staffForm.removeAttribute("hidden");
        if (ownerForm) ownerForm.hidden = true;
        const firstInput = staffForm.querySelector("input");
        if (firstInput) firstInput.focus();
      }, 0);
    } else if (ownerBtn && panel && ownerForm) {
      setTimeout(() => {
        panel.hidden = false;
        panel.removeAttribute("hidden");
        ownerForm.hidden = false;
        ownerForm.removeAttribute("hidden");
        if (staffForm) staffForm.hidden = true;
        const firstInput = ownerForm.querySelector("input");
        if (firstInput) firstInput.focus();
      }, 0);
    } else if (backBtn && panel) {
      setTimeout(() => {
        panel.hidden = true;
        if (staffForm) staffForm.hidden = true;
        if (ownerForm) ownerForm.hidden = true;
      }, 0);
    }
  });
}
// === LOGIN_STAFF_FIX_END ===
"""

s = s + "\n" + fix_block
open(js_path, "w", encoding="utf-8").write(s)

r = subprocess.run(["node", "--check", js_path], capture_output=True, text=True)
print("LOGIN_FIX_OK | NODE_CHECK:", r.returncode)
if r.stderr:
    print(r.stderr)
