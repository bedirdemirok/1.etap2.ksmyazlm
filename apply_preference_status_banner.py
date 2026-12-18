import subprocess

p = "app.js"
s = open(p, encoding="utf-8").read()

old_anchor = """  const choiceCard = (subject) => renderPreferenceChoiceCard(subject, eligibility, analysis);

  selectedPreferenceOwner.innerHTML = `<div class="selected-owner-header">"""

new_anchor = """  const subjectIds = new Set([...individualSubjects, ...sharedSubjects].map((subj) => subj.id));
  const ownerRowKeys = new Set(ownerRows.map((row) => row.key));
  const matchingPrefs = storedPreferences.filter((pref) =>
    subjectIds.has(pref.id) || (pref.memberKeys || []).some((k) => ownerRowKeys.has(k))
  );
  const preferenceStatusBanner = matchingPrefs.length
    ? `<div class="preference-status-banner preference-status-done" role="status" style="margin:12px 0;padding:12px 14px;border-radius:10px;background:#dcfce7;border:1px solid #86efac;color:#14532d;">
        <strong>Tercih yapıldı:</strong> ${matchingPrefs.map((pref) => {
          const kindLabel = pref.type === "cash" ? "Nakit uzlaşması" : "Konut tercihi";
          const modeLabel = pref.mode === "group" ? "Ortak" : "Tek başına";
          const detail = pref.type === "cash"
            ? ""
            : (pref.housingType ? ` · ${escapeHTML(pref.housingType)}` : "");
          return `<span><strong>${kindLabel}</strong> (${modeLabel}${detail})</span>`;
        }).join(" — ")}
      </div>`
    : `<div class="preference-status-banner preference-status-pending" role="status" style="margin:12px 0;padding:12px 14px;border-radius:10px;background:#fef9c3;border:1px solid #fde047;color:#713f12;">
        <strong>Henüz tercih yapmadı:</strong> Bu hak sahibi için kayıtlı konut veya nakit uzlaşma tercihi bulunmuyor.
      </div>`;
  const choiceCard = (subject) => renderPreferenceChoiceCard(subject, eligibility, analysis);

  selectedPreferenceOwner.innerHTML = `<div class="selected-owner-header">"""

old_after_header = """  </div>
  ${acodeWarning}"""

new_after_header = """  </div>
  ${preferenceStatusBanner}
  ${acodeWarning}"""

assert old_anchor in s, "old_anchor_BULUNAMADI"
assert old_after_header in s, "old_after_header_BULUNAMADI"

s = s.replace(old_anchor, new_anchor, 1).replace(old_after_header, new_after_header, 1)
open(p, "w", encoding="utf-8").write(s)

r = subprocess.run(["node", "--check", p], capture_output=True, text=True)
print("TERCIH_DURUM_BANNER_EKLENDI | NODE_CHECK:", r.returncode)
if r.stderr:
    print(r.stderr)
