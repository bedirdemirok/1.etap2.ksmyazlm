html_path = "index.html"
h = open(html_path, encoding="utf-8").read()
old_btn = '<label class="primary-button" for="projectImageInput"><span>＋</span> Görselleri yükle</label>'
new_btn = '<label class="primary-button" for="projectImageInput" hidden><span>＋</span> Görselleri yükle</label>'
if old_btn in h:
    h = h.replace(old_btn, new_btn, 1)
    open(html_path, "w", encoding="utf-8").write(h)

js_path = "app.js"
s = open(js_path, encoding="utf-8").read()
target = "function updateProjectGalleryPermissions() {"
replacement = """function updateProjectGalleryPermissions() {
  const canManage = isStaffGalleryAllowed();
  const uploadLabel = document.querySelector('label[for="projectImageInput"]');
  const actions = document.querySelector(".project-gallery-actions");
  const note = document.querySelector(".project-gallery-note");
  if (uploadLabel) {
    uploadLabel.hidden = !canManage;
    uploadLabel.style.display = canManage ? "" : "none";
  }
  if (actions) actions.hidden = !canManage;
  if (projectImageInput) projectImageInput.disabled = !canManage;
  if (note) {
    note.textContent = canManage
      ? "Konut ve çevre düzenlemesi görsellerini buradan ekleyebilirsiniz. Görseller bu tarayıcıda saklanır; bir sunucuya otomatik yüklenmez."
      : "Proje görselleri yalnızca yetkili personel tarafından yüklenebilir.";
  }
  document.querySelectorAll(".project-image-remove").forEach((btn) => {
    btn.hidden = !canManage;
  });
}

function _unused_updateProjectGalleryPermissions() {"""
assert target in s, "updateProjectGalleryPermissions bulunamadi"
s = s.replace(target, replacement, 1)
open(js_path, "w", encoding="utf-8").write(s)
print("BUTON_HAK_SAHIBINE_KAPATILDI")
