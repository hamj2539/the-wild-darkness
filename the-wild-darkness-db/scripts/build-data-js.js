// Bundles data/*.json into website/data.js as a plain global object, so the
// website works fully offline (file:// double-click) without fetch()/CORS
// issues on mobile browsers. Regenerate after any data/*.json change:
//   node scripts/build-data-js.js
const fs = require("fs");
const path = require("path");

const DATA_DIR = path.join(__dirname, "..", "data");
const OUT_FILE = path.join(__dirname, "..", "website", "data.js");

const FILES = [
  "characters.json", "totems.json", "magic.json", "recipes.json", "foods.json",
  "weapons.json", "armor.json", "accessories.json", "materials.json",
  "monsters.json", "bosses.json", "buildings.json", "maps.json", "quests.json",
  "items.json",
];

const obj = {};
for (const f of FILES) {
  const key = f.replace(".json", "");
  obj[key] = JSON.parse(fs.readFileSync(path.join(DATA_DIR, f), "utf-8"));
}

const banner =
  "// Auto-generated from data/*.json by scripts/build-data-js.js — do not edit by hand.\n" +
  "// Regenerate after any data/*.json change: node scripts/build-data-js.js\n";
const js = `${banner}window.WD_DATA = ${JSON.stringify(obj, null, 2)};\n`;

fs.writeFileSync(OUT_FILE, js, "utf-8");
console.log(
  "Wrote", OUT_FILE, "(",
  Object.keys(obj).map(k => `${k}:${obj[k].length}`).join(", "),
  ")"
);
