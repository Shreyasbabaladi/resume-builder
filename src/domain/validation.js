/**
 * Domain — validation against the field limits in the product spec.
 * Returns a (possibly empty) list of human-readable warnings; never throws.
 */

export function validate(r) {
  const w = [];
  const p = r.personal;
  if (p.name.length > 80) w.push("Name exceeds 80 chars");
  if (p.title.length > 100) w.push("Title exceeds 100 chars");
  if (p.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(p.email)) w.push("Email format looks invalid");
  if (p.phone && !/^[+\d][\d\s\-()]{6,}$/.test(p.phone)) w.push("Phone format looks invalid");
  const sLen = (r.summary || "").length;
  if (r.summary && (sLen < 300 || sLen > 500)) w.push(`Summary is ${sLen} chars (300–500 recommended)`);
  r.experience.forEach((e, i) => {
    if ((e.achievements || []).length > 8) w.push(`Experience ${i + 1}: more than 8 bullets`);
    (e.achievements || []).forEach((b, j) => { if (b.length > 180) w.push(`Exp ${i + 1} bullet ${j + 1} > 180 chars`); });
    if ((e.stack || []).length > 20) w.push(`Experience ${i + 1}: tech stack > 20 items`);
  });
  const totalSkills = Object.values(r.skills).reduce((s, a) => s + a.length, 0);
  if (totalSkills > 25) w.push(`More than 25 skills (${totalSkills})`);
  return w;
}
