// Black Friday Deal Finder 2026 — make.fun entrypoint (Node 22, standard library only).
//
// What it does:
//   1. Validates every deal in app/app.js (sale < usual, all fields present,
//      every link is an https URL), checks the site loads no external files,
//      and checks screenshots/ holds 3-4 real renders.
//   2. Copies app/ and screenshots/ beside this file to the output directory
//      and writes dossier.json with the kit's vendored buildDossier() from
//      vendor/makefun-frontend.ts (copied unchanged from the official kit).
//      The scorer requires dossier.json to be byte for byte what its own
//      copy of that file writes — do not hand-edit dossier.json.
//
// Run locally:   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// In the grader: the same program reads the repo root and writes /output
// (MAKEFUN_OUTPUT_DIR stands in for /output outside the container).

import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

type Deal = {
  name: string; cat: string; store: string;
  sale: number; usual: number; note: string; source: string; url: string;
};

// ---- 1. Validate the 30 deals in app/app.js ----
const appJs = readFileSync(join(here, "app", "app.js"), "utf8");
const m = appJs.match(/var DEALS = (\[[\s\S]*?\n\]);/);
if (!m) { console.error("FAIL: DEALS array not found in app/app.js"); process.exit(1); }
const DEALS = new Function("return " + m[1])() as Deal[];

const errors: string[] = [];
if (DEALS.length < 20) errors.push(`only ${DEALS.length} deals, need at least 20`);
const seen = new Set<string>();
for (const d of DEALS) {
  if (!d.name || !d.cat || !d.store || !d.note || !d.source) errors.push(`missing field: ${d.name}`);
  if (!(d.sale > 0 && d.usual > d.sale)) errors.push(`bad prices: ${d.name} sale=${d.sale} usual=${d.usual}`);
  if (!/^https:\/\//.test(d.url)) errors.push(`bad link: ${d.name} -> ${d.url}`);
  const key = d.store + "|" + d.name;
  if (seen.has(key)) errors.push(`duplicate: ${key}`);
  seen.add(key);
}
// No external files: the site must work offline from static files.
for (const f of ["app/index.html", "app/styles.css", "app/app.js"]) {
  const t = readFileSync(join(here, f), "utf8");
  const ext = t.match(/(src|href)\s*=\s*"https?:[^"]+"/g) ?? [];
  // Deal/source links are <a href> in HTML and url fields in JS — allowed.
  // External <script>/<link>/stylesheet loads are not.
  const bad = ext.filter((s) => /^(src|href)\s*=\s*"https?:[^"]+\.(css|js|png|jpg|webp|woff2?)"/.test(s));
  if (bad.length) errors.push(`${f} loads external files: ${bad.join(", ")}`);
  if (/fonts\.googleapis|cdn\.|unpkg|jsdelivr/.test(t)) errors.push(`${f} references a CDN`);
}
for (const f of ["app/index.html", "app/styles.css", "app/app.js", "README.md", "LICENSE", "vendor/makefun-frontend.ts"]) {
  if (!existsSync(join(here, f))) errors.push(`missing file: ${f}`);
}
// Screenshots: 3-4 real renders, each a PNG/JPEG within the kit's 256 KiB cap.
const shotsDir = join(here, "screenshots");
if (!existsSync(shotsDir)) errors.push("missing directory: screenshots/");
else {
  const shots = readdirSync(shotsDir).filter((n) => statSync(join(shotsDir, n)).isFile()).sort();
  if (shots.length < 3 || shots.length > 4) errors.push(`screenshots/ has ${shots.length} files, need 3 or 4`);
  for (const n of shots) {
    if (!/\.(png|jpe?g)$/i.test(n)) errors.push(`screenshots/${n}: not a PNG/JPEG`);
    if (statSync(join(shotsDir, n)).size > 262144) errors.push(`screenshots/${n}: over the 256 KiB cap`);
  }
}

if (errors.length) {
  console.error(`FAIL (${errors.length}):\n- ${errors.join("\n- ")}`);
  process.exit(1);
}

const avg = Math.round(DEALS.reduce((s, d) => s + (1 - d.sale / d.usual) * 100, 0) / DEALS.length);
const maxSave = Math.max(...DEALS.map((d) => d.usual - d.sale));
console.log(`OK: ${DEALS.length} deals, avg discount ${avg}%, biggest saving $${Math.round(maxSave)}`);
console.log(`Stores: ${[...new Set(DEALS.map((d) => d.store))].join(", ")}`);
console.log(`Categories: ${[...new Set(DEALS.map((d) => d.cat))].join(", ")}`);

// ---- 2. Hand in: copy app/ + screenshots/ to out/, write dossier.json ----
mkdirSync(out, { recursive: true });
// Only clear the subdirectories we write, never the output directory itself:
// in the grader /output is a mounted volume and removing it fails (EBUSY).
rmSync(join(out, "app"), { recursive: true, force: true });
rmSync(join(out, "screenshots"), { recursive: true, force: true });
cpSync(join(here, "app"), join(out, "app"), { recursive: true });
cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });

// The scorer's own caps (kit RULES.txt / starter main.ts): only
// text_max_bytes shapes the bytes; the others refuse an entry the scorer
// would refuse (more than 4 screenshots or one over 256 KiB; more than
// 993 files and directories in app/ or 16 MiB of app files).
writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);
console.log(`Wrote ${out}/ (app/ + screenshots/ + dossier.json)`);
