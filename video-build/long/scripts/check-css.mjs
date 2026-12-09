import fs from "node:fs";
const p = "assets/css/style.css";
const s = fs.readFileSync(p, "utf8");
const idx = [];
for (let i = 0; i < s.length; i++) if (s.charCodeAt(i) === 0xfeff) idx.push(i);
console.log("length", s.length, "BOM positions", idx.slice(0, 5));
if (idx.length > 1) {
  const cleaned = s.replace(/\uFEFF/g, "");
  fs.writeFileSync(p, cleaned);
  console.log("removed extra BOMs, now", cleaned.length);
}
