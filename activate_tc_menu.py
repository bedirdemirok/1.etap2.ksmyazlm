import re, subprocess

html_path = "index.html"
h = open(html_path, encoding="utf-8").read()

# Varsa önceki tc-assignment butonunu kaldır
h = re.sub(r'\s*<button\b[^>]*data-view=["\']tc-assignment["\'][^>]*>[\s\S]*?</button>', '', h, flags=re.S)

# "Hak sahipleri" içeren butonu bul
m = re.search(r'(<button\b[^>]*>[\s\S]*?Hak sahipleri[\s\S]*?</button>)', h)
assert m, "HAK_SAHIPLERI_BUTONU_BULUNAMADI"

owners_btn = m.group(1)
tc_btn = re.sub(r'data-view=["\'][^"\']+["\']', 'data-view="tc-assignment"', owners_btn)
if 'data-view=' not in tc_btn:
    tc_btn = re.sub(r'^<button\b', '<button data-view="tc-assignment"', tc_btn)
tc_btn = tc_btn.replace(' active', '')

# Metin kısmını "TC tanımlama" yap (iç içe span varsa içindekini değiştir)
if re.search(r'>\s*[^<]+</button>', tc_btn):
    tc_btn = re.sub(r'>\s*[^<]+</button>', '>TC tanımlama</button>', tc_btn)
else:
    tc_btn = re.sub(r'>([^<>]+)(</(?:span|strong|b)>)(\s*</button>)$', r'>TC tanımlama\2\3', tc_btn)

h = h[:m.end()] + "\n        " + tc_btn.strip() + h[m.end():]
open(html_path, "w", encoding="utf-8").write(h)

js_path = "app.js"
s = open(js_path, encoding="utf-8").read()
s = re.sub(r'\n// === TC_MENU_VISIBLE_AND_OPEN ===[\s\S]*?// === END_TC_MENU_VISIBLE_AND_OPEN ===\n?', '\n', s)

hook = """
// === TC_MENU_VISIBLE_AND_OPEN ===
function syncTcAssignmentMenuAndView(openNow = false) {
  const tcBtn = document.querySelector('[data-view="tc-assignment"]');
  const tcView = document.querySelector('#view-tc-assignment');
  const isOwner = typeof activeSession !== "undefined" && activeSession?.role === "owner";
  if (tcBtn) {
    tcBtn.hidden = Boolean(isOwner);
    tcBtn.style.display = isOwner ? "none" : "";
  }
  if (openNow && !isOwner && tcView) {
    document.querySelectorAll('[data-view]').forEach((el) => {
      const active = el === tcBtn;
      el.classList.toggle("active", active);
      el.setAttribute("aria-current", active ? "page" : "false");
    });
    document.querySelectorAll('.view').forEach((v) => {
      const target = v.id === "view-tc-assignment";
      v.hidden = !target;
      v.classList.toggle("active", target);
    });
    if (typeof renderMissingTcPanel === "function") {
      renderMissingTcPanel();
    }
  }
}

if (!window.__tcAssignmentMenuHookBound) {
  window.__tcAssignmentMenuHookBound = true;
  document.addEventListener("click", (event) => {
    const btn = event.target.closest('[data-view="tc-assignment"]');
    if (btn) {
      event.preventDefault();
      event.stopPropagation();
      syncTcAssignmentMenuAndView(true);
    } else {
      setTimeout(() => syncTcAssignmentMenuAndView(false), 0);
    }
  }, true);
  setInterval(() => syncTcAssignmentMenuAndView(false), 500);
}
// === END_TC_MENU_VISIBLE_AND_OPEN ===
"""

s = s + "\n" + hook
open(js_path, "w", encoding="utf-8").write(s)

r = subprocess.run(["node", "--check", js_path], capture_output=True, text=True)
print("TC_MENU_AKTIF_OK | NODE_CHECK:", r.returncode)
if r.stderr:
    print(r.stderr)
