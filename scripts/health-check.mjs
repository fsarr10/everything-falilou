#!/usr/bin/env node
// Audit d'intégrité automatisé du skill EveryThing Falilou (liens, licences, zéro secret, métriques)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
let files = 0;
let bytes = 0;
let secretHits = [];

const SECRET_RE = /(sk-[A-Za-z0-9]{24,}|ghp_[A-Za-z0-9]{30,}|AKIA[0-9A-Z]{16}|AIza[0-9A-Za-z_-]{35})/;

function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name === ".git" || e.name === "node_modules") continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walk(full);
    else {
      files++;
      const st = fs.statSync(full);
      bytes += st.size;
      if (st.size < 250_000 && /\.(md|js|mjs|ts|sh|json|txt|html|css)$/i.test(e.name)) {
        const content = fs.readFileSync(full, "utf8");
        if (SECRET_RE.test(content)) secretHits.push(path.relative(root, full));
      }
    }
  }
}

walk(root);

const docsToCheck = ["SKILL.md", "references/INDEX.md", "licenses/SOURCES.md", "llms.txt"];
let totalRefs = 0;
let broken = [];

for (const doc of docsToCheck) {
  const full = path.join(root, doc);
  if (!fs.existsSync(full)) {
    broken.push(`${doc} (fichier manquant)`);
    continue;
  }
  const txt = fs.readFileSync(full, "utf8");
  const refs = [...new Set(txt.match(/(?:references|licenses|scripts)\/[A-Za-z0-9._/-]+/g) || [])];
  totalRefs += refs.length;
  for (const r of refs) {
    const clean = r.replace(/[.,;:)]+$/, "");
    if (!fs.existsSync(path.join(root, clean))) {
      broken.push(`${doc} -> ${clean}`);
    }
  }
}

const modulesCount = fs.readdirSync(path.join(root, "references/modules"), { withFileTypes: true })
  .filter((d) => d.isDirectory()).length;
const skillLines = fs.readFileSync(path.join(root, "SKILL.md"), "utf8").split("\n").length;

console.log(`EveryThing Falilou — Health Check`);
console.log(`- Fichiers : ${files} (${(bytes / 1024 / 1024).toFixed(2)} Mo)`);
console.log(`- Modules  : ${modulesCount}`);
console.log(`- SKILL.md : ${skillLines} lignes`);
console.log(`- Liens    : ${totalRefs} vérifiés, ${broken.length} cassé(s)`);
console.log(`- Secrets  : ${secretHits.length} détecté(s)`);

if (broken.length) {
  console.error("\nLiens cassés :\n" + broken.map((b) => "  - " + b).join("\n"));
  process.exit(1);
}
if (secretHits.length) {
  console.error("\nSecrets potentiels :\n" + secretHits.map((s) => "  - " + s).join("\n"));
  process.exit(1);
}
console.log("\nOK — Skill 100 % intègre et prêt.");
