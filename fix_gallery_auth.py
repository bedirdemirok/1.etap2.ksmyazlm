p = "app.js"
s = open(p, encoding="utf-8").read()

helper = """function isStaffGalleryAllowed() {
  try {
    const raw = sessionStorage.getItem(demoSessionStorageKey);
    return Boolean(raw && JSON.parse(raw)?.role === "staff");
  } catch {
    return false;
  }
}

function updateProjectGalleryPermissions() {
  const canManage = isStaffGalleryAllowed();
  const actions = document.querySelector(".project-gallery-actions");
  const note = document.querySelector(".project-gallery-note");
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

function renderProjectGallery(images) {"""

assert "function renderProjectGallery(images) {" in s, "renderProjectGallery bulunamadi"
s = s.replace("function renderProjectGallery(images) {", helper, 1)

s = s.replace(
    'emptyState.textContent = "Henüz proje görseli eklenmedi. Görselleri yükle düğmesini kullanabilirsiniz.";',
    'emptyState.textContent = isStaffGalleryAllowed() ? "Henüz proje görseli eklenmedi. Görselleri yükle düğmesini kullanabilirsiniz." : "Henüz proje görseli eklenmedi.";',
    1
)

s = s.replace(
    "    footer.append(name, removeButton);",
    "    if (isStaffGalleryAllowed()) footer.append(name, removeButton); else footer.append(name);",
    1
)

s = s.replace(
    "async function loadProjectGallery() {\n  try {",
    "async function loadProjectGallery() {\n  updateProjectGalleryPermissions();\n  try {",
    1
)

s = s.replace(
    "projectImageInput.addEventListener(\"change\", async () => {",
    "projectImageInput.addEventListener(\"change\", async () => {\n  if (!isStaffGalleryAllowed()) { projectImageInput.value = \"\"; return; }",
    1
)

s = s.replace(
    "projectGallery.addEventListener(\"click\", async (event) => {",
    "projectGallery.addEventListener(\"click\", async (event) => {\n  if (!isStaffGalleryAllowed()) return;",
    1
)

s = s.replace(
    "function applyDemoSession(session) {",
    "function applyDemoSession(session) {\n  setTimeout(updateProjectGalleryPermissions, 0);",
    1
)

open(p, "w", encoding="utf-8").write(s)
print("GALERI_YETKISI_GUNCELLENDI")
