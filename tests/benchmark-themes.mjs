import path from "node:path";
import {
  benchmarkColorPrefixes,
  checkLanguageCoverage,
  collectThemeStats,
  extractTokenRules,
  languageScopes,
  parseThemeFile,
  resolveFromRepo,
  summarizePrefixCoverage,
} from "./lib/theme-utils.mjs";

const exampleDir = resolveFromRepo("example");

const referenceThemes = [
  { label: "Tokyo Night",       file: "tokyo-night-color-theme.json",       type: "dark"  },
  { label: "Tokyo Night Light", file: "tokyo-night-light-color-theme.json", type: "light" },
  { label: "Nord",              file: "nord-color-theme.json",              type: "dark"  },
  { label: "One Dark Pro",      file: "one dark pro.json",                  type: "dark"  },
];

const yamlinkThemes = [
  { label: "Yamlink Night", path: "themes/yamlink-night.json",        type: "dark"  },
  { label: "Yamlink Ghost", path: "themes/yamlink-ghost.json",        type: "dark"  },
  { label: "Yamlink Dawn",  path: "themes/yamlink-dawn.json",         type: "light" },
];

// ─── Load reference themes ────────────────────────────────────────────────────

const refs = [];
for (const ref of referenceThemes) {
  try {
    const theme = parseThemeFile(path.join(exampleDir, ref.file));
    const stats = collectThemeStats(theme);
    const coverage = summarizePrefixCoverage(theme.colors || {});
    const tokenRules = extractTokenRules(theme);
    refs.push({ ...ref, stats, coverage, tokenRules });
  } catch (e) {
    console.warn(`Warning: could not load ${ref.label} — ${e.message}`);
  }
}

const darkRefs  = refs.filter((r) => r.type === "dark");
const lightRefs = refs.filter((r) => r.type === "light");

console.log("=== Reference Themes ===");
console.log("");
for (const ref of refs) {
  const s = ref.stats;
  console.log(
    `  ${ref.label.padEnd(20)} colors=${String(s.colorCount).padStart(3)}, ` +
    `tokenColors=${String(s.tokenColorCount).padStart(4)}, ` +
    `semanticTokens=${String(s.semanticTokenCount).padStart(2)}`
  );
}
console.log("");

// ─── Benchmark each Yamlink theme ────────────────────────────────────────────

for (const entry of yamlinkThemes) {
  const theme = parseThemeFile(resolveFromRepo(entry.path));
  const stats = collectThemeStats(theme);
  const coverage = summarizePrefixCoverage(theme.colors || {});
  const tokenRules = extractTokenRules(theme);
  const matchingRefs = entry.type === "dark" ? darkRefs : lightRefs;

  console.log(`=== ${entry.label} ===`);
  console.log(
    `  colors=${stats.colorCount}, tokenColors=${stats.tokenColorCount}, ` +
    `semanticTokens=${stats.semanticTokenCount}, palette=${stats.paletteCount}`
  );
  console.log("");

  // — Workbench prefix coverage vs best of matching-type references
  console.log(`  Workbench prefix coverage (best of ${entry.type} references):`);
  let prefixGaps = 0;
  for (const prefix of benchmarkColorPrefixes) {
    const ours = coverage[prefix] ?? 0;
    const best = Math.max(0, ...matchingRefs.map((r) => r.coverage[prefix] ?? 0));
    if (ours === 0 && best === 0) continue;
    const status = ours >= best ? "ok " : "gap";
    if (status === "gap") prefixGaps++;
    const refBreakdown = matchingRefs
      .map((r) => `${r.label.split(" ").pop()}=${r.coverage[prefix] ?? 0}`)
      .join(", ");
    console.log(
      `    ${prefix.padEnd(24)} ours=${String(ours).padStart(3)}  best=${String(best).padStart(3)}  ${status}  (${refBreakdown})`
    );
  }
  console.log(`  → ${prefixGaps} prefix gap(s).`);
  console.log("");

  // — Language scope coverage
  console.log("  Language scope coverage:");
  let totalCovered = 0;
  let totalScopes = 0;
  let langGaps = 0;
  for (const [lang, scopeList] of Object.entries(languageScopes)) {
    const { covered, missing } = checkLanguageCoverage(tokenRules, scopeList);
    totalCovered += covered.length;
    totalScopes += scopeList.length;
    const pct = Math.round((covered.length / scopeList.length) * 100);
    const status = missing.length === 0 ? "✓" : "gap";
    if (status === "gap") langGaps++;
    console.log(`    ${lang.padEnd(14)} ${String(covered.length).padStart(2)}/${scopeList.length}  ${String(pct).padStart(3)}%  ${status}`);
    for (const s of missing) console.log(`      missing: ${s}`);
  }
  console.log(`  → ${totalCovered}/${totalScopes} key scopes covered. ${langGaps} language(s) with gaps.`);
  console.log("");
}
