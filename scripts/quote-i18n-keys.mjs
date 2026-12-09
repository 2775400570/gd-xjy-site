import fs from "node:fs";

const p = "src/content/productI18n.ts";
let s = fs.readFileSync(p, "utf8");
s = s.replace(/^(\s+)([^"'\s][^:\n]*): \{/gm, (m, sp, key) => {
  if (/^(ja|ko|de|es|zh|en)$/.test(key)) return m;
  if (/^[A-Za-z_$][\w$]*$/.test(key)) return m;
  return `${sp}"${key}": {`;
});
fs.writeFileSync(p, s);
