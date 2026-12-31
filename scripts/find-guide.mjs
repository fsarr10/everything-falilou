#!/usr/bin/env node
// Moteur de recherche instantané zéro dépendance pour EveryThing Falilou (< 30 ms)
// Usage : node scripts/find-guide.mjs "3d scroll awwwards"
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const query = process.argv.slice(2).join(" ").trim();

if (!query) {
  console.log('Usage: node scripts/find-guide.mjs "<mots-clés>"');
  process.exit(0);
}

const terms = query
  .toLowerCase()
  .normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "")
  .split(/[^a-z0-9]+/)
  .filter((t) => t.length >= 2);

const results = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || entry.name === "node_modules") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
    } else if (entry.name.endsWith(".md")) {
      const rel = path.relative(root, full);
      const raw = fs.readFileSync(full, "utf8").slice(0, 6000);
      const normPath = rel.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      const normText = raw.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      let score = 0;
      for (const t of terms) {
        if (normPath.includes(t)) score += 8;
        const hits = normText.split(t).length - 1;
        score += Math.min(hits, 6) * 2;
      }
      if (rel.endsWith("guide.md")) score *= 1.35;
      if (score > 0) {
        const titleLine = (raw.match(/^#\s+(.+)$/m) || [null, rel])[1].trim();
        results.push({ score: Math.round(score * 10) / 10, rel, title: titleLine });
      }
    }
  }
}

walk(path.join(root, "references"));
results.sort((a, b) => b.score - a.score);

const top = results.slice(0, 6);
if (top.length === 0) {
  console.log(`Aucun guide trouvé pour "${query}". Consulte references/INDEX.md.`);
} else {
  console.log(`Top ${top.length} guides pour "${query}" :\n`);
  for (const r of top) {
    console.log(`- [${r.score}] ${r.rel} — ${r.title}`);
  }
}
