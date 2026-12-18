import subprocess

p = "app.js"
s = open(p, encoding="utf-8").read()

old_func = """function renderPreferenceSearchResults(matches) {
  preferenceSearchResults.hidden = false;
  if (!matches.length) {
    preferenceSearchResults.innerHTML = '<p class="search-result-message">Bu bilgilerle eşleşen hak sahibi bulunamadı.</p>';
    return;
  }

  const eligibility = getSettlementEligibility();
  const analysis = getPreferenceAnalysis(eligibility);
  const sortedMatches = matches
    .slice()
    .sort((left, right) => `${left.firstName} ${left.lastName}`.localeCompare(`${right.firstName} ${right.lastName}`, "tr"));
  const visibleMatches = sortedMatches.slice(0, 25);
  const resultsMarkup = visibleMatches.map((owner) => {
    const identityNumber = owner.identityNumber || "";
    const maskedIdentity = identityNumber ? `TC ••••••••${escapeHTML(identityNumber.slice(-3))}` : "TC belirtilmemiş";
    return `<button class="owner-search-result" type="button" data-preference-owner-id="${escapeHTML(owner.id)}">
      <span><strong>${escapeHTML(owner.firstName)} ${escapeHTML(owner.lastName)}</strong><small>${maskedIdentity}</small>${renderPreferenceOwnerStatus(owner, eligibility, analysis)}</span>
      <span class="search-result-select">Seç →</span>
    </button>`;
  }).join("");"""

new_func = """function getOwnerPreferenceSummaryBadges(owner, eligibility) {
  const ownerRowKeys = new Set(
    (eligibility?.interestRows || [])
      .filter((row) => row.owner.id === owner.id)
      .map((row) => row.key)
  );
  const prefs = (typeof storedPreferences !== "undefined" ? storedPreferences : []).filter((pref) =>
    pref.createdByOwnerId === owner.id || (pref.memberKeys || []).some((key) => ownerRowKeys.has(key))
  );
  if (!prefs.length) {
    return `<span style="display:inline-flex;align-items:center;margin-top:6px;padding:3px 9px;border-radius:999px;font-size:12px;font-weight:600;background:#fef9c3;border:1px solid #fde047;color:#713f12;">Henüz tercih yapmadı</span>`;
  }
  const labels = prefs.map((pref) => {
    const kind = pref.type === "cash" ? "Nakit uzlaşması" : "Konut tercihi";
    const mode = pref.mode === "group" ? "Ortak" : "Tek başına";
    const detail = pref.type !== "cash" && pref.housingType ? ` · ${escapeHTML(pref.housingType)}` : "";
    return `${kind} (${mode}${detail})`;
  });
  return `<span style="display:inline-flex;align-items:center;margin-top:6px;padding:3px 9px;border-radius:999px;font-size:12px;font-weight:600;background:#dcfce7;border:1px solid #86efac;color:#14532d;">Tercih yapıldı: ${labels.join(" — ")}</span>`;
}

function renderPreferenceSearchResults(matches) {
  preferenceSearchResults.hidden = false;
  if (!matches.length) {
    preferenceSearchResults.innerHTML = '<p class="search-result-message">Bu bilgilerle eşleşen hak sahibi bulunamadı.</p>';
    return;
  }

  const eligibility = getSettlementEligibility();
  const analysis = getPreferenceAnalysis(eligibility);
  const sortedMatches = matches
    .slice()
    .sort((left, right) => `${left.firstName} ${left.lastName}`.localeCompare(`${right.firstName} ${right.lastName}`, "tr"));
  const visibleMatches = sortedMatches.slice(0, 25);
  const resultsMarkup = visibleMatches.map((owner) => {
    const identityNumber = owner.identityNumber || "";
    const maskedIdentity = identityNumber ? `TC ••••••••${escapeHTML(identityNumber.slice(-3))}` : "TC belirtilmemiş";
    const statusBadge = getOwnerPreferenceSummaryBadges(owner, eligibility);
    return `<button class="owner-search-result" type="button" data-preference-owner-id="${escapeHTML(owner.id)}">
      <span><strong>${escapeHTML(owner.firstName)} ${escapeHTML(owner.lastName)}</strong><small>${maskedIdentity}</small>${statusBadge}${renderPreferenceOwnerStatus(owner, eligibility, analysis)}</span>
      <span class="search-result-select">Seç →</span>
    </button>`;
  }).join("");"""

assert old_func in s, "old_func_BULUNAMADI"
s = s.replace(old_func, new_func, 1)
open(p, "w", encoding="utf-8").write(s)

r = subprocess.run(["node", "--check", p], capture_output=True, text=True)
print("ARAMA_SONUCLARI_YESIL_SARI_BILDIRIM_OK | NODE_CHECK:", r.returncode)
if r.stderr:
    print(r.stderr)
