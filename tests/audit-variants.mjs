/**
 * Audits cross-variant consistency across Night, Ghost, and Dawn.
 *
 * All three variants should define:
 *   - Identical workbench color key sets (same keys, different values)
 *   - Identical token color scope sets (same scopes, different colors)
 *   - Identical semantic token key sets
 *
 * Divergence means one variant has a feature (color, scope) that siblings lack.
 */

import {
  collectThemeStats,
  extractTokenRules,
  gitDecorationColors,
  parseThemeFile,
  resolveFromRepo,
  terminalAnsiColors,
} from "./lib/theme-utils.mjs";

const themeFiles = [
  { label: "Yamlink Night", path: "themes/yamlink-night.json",       expectedType: "dark"  },
  { label: "Yamlink Ghost", path: "themes/yamlink-ghost.json",        expectedType: "dark"  },
  { label: "Yamlink Dawn",  path: "themes/yamlink-dawn.json",        expectedType: "light" },
];

const variants = themeFiles.map(({ label, path: p, expectedType }) => {
  const theme = parseThemeFile(resolveFromRepo(p));
  const stats = collectThemeStats(theme);
  const colorKeys = new Set(Object.keys(theme.colors || {}));
  const rules = extractTokenRules(theme);
  const scopeStrings = new Set(rules.flatMap((r) => r.scopes));
  const semanticKeys = new Set(Object.keys(theme.semanticTokenColors || {}));
  return { label, theme, stats, colorKeys, rules, scopeStrings, semanticKeys, expectedType };
});

const [night, ghost, dawn] = variants;
let totalIssues = 0;

// ─── Stats summary ────────────────────────────────────────────────────────────

console.log("=== Variant Stats ===");
console.log("");
for (const v of variants) {
  const typeOk = v.theme.type === v.expectedType;
  console.log(
    `  ${v.label.padEnd(16)} ` +
    `colors=${v.stats.colorCount}, tokens=${v.stats.tokenColorCount}, ` +
    `semantic=${v.stats.semanticTokenCount}  ` +
    `type="${v.theme.type}" ${typeOk ? "✓" : `! expected "${v.expectedType}"`}`
  );
  if (!typeOk) totalIssues++;
}
console.log("");

// ─── Workbench color key divergence ──────────────────────────────────────────

console.log("=== Workbench color key divergence ===");
console.log("");

const allWbKeys = new Set([...night.colorKeys, ...ghost.colorKeys, ...dawn.colorKeys]);
let wbIssues = 0;

for (const key of [...allWbKeys].sort()) {
  const inNight = night.colorKeys.has(key);
  const inGhost = ghost.colorKeys.has(key);
  const inDawn  = dawn.colorKeys.has(key);
  if (!(inNight && inGhost && inDawn)) {
    const who = [inNight && "Night", inGhost && "Ghost", inDawn && "Dawn"].filter(Boolean).join(", ");
    console.log(`  ! "${key}" only in: ${who}`);
    wbIssues++;
  }
}
if (wbIssues === 0) {
  console.log("  ✓ All variants define identical workbench color keys.");
} else {
  console.log(`  → ${wbIssues} key(s) missing from at least one variant.`);
}
totalIssues += wbIssues;
console.log("");

// ─── Token color scope divergence ────────────────────────────────────────────

console.log("=== Token color scope divergence ===");
console.log("");

const allScopes = new Set([...night.scopeStrings, ...ghost.scopeStrings, ...dawn.scopeStrings]);
let scopeIssues = 0;

for (const scope of [...allScopes].sort()) {
  const inNight = night.scopeStrings.has(scope);
  const inGhost = ghost.scopeStrings.has(scope);
  const inDawn  = dawn.scopeStrings.has(scope);
  if (!(inNight && inGhost && inDawn)) {
    const who = [inNight && "Night", inGhost && "Ghost", inDawn && "Dawn"].filter(Boolean).join(", ");
    console.log(`  ! "${scope}" only in: ${who}`);
    scopeIssues++;
  }
}
if (scopeIssues === 0) {
  console.log("  ✓ All variants define identical token color scopes.");
} else {
  console.log(`  → ${scopeIssues} scope(s) missing from at least one variant.`);
}
totalIssues += scopeIssues;
console.log("");

// ─── Semantic token key divergence ───────────────────────────────────────────

console.log("=== Semantic token key divergence ===");
console.log("");

const allSemKeys = new Set([...night.semanticKeys, ...ghost.semanticKeys, ...dawn.semanticKeys]);
let semIssues = 0;

for (const key of [...allSemKeys].sort()) {
  const inNight = night.semanticKeys.has(key);
  const inGhost = ghost.semanticKeys.has(key);
  const inDawn  = dawn.semanticKeys.has(key);
  if (!(inNight && inGhost && inDawn)) {
    const who = [inNight && "Night", inGhost && "Ghost", inDawn && "Dawn"].filter(Boolean).join(", ");
    console.log(`  ! "${key}" only in: ${who}`);
    semIssues++;
  }
}
if (semIssues === 0) {
  console.log("  ✓ All variants define identical semantic token keys.");
} else {
  console.log(`  → ${semIssues} key(s) missing from at least one variant.`);
}
totalIssues += semIssues;
console.log("");

// ─── Terminal ANSI coverage per variant ──────────────────────────────────────

console.log("=== Terminal ANSI coverage per variant ===");
console.log("");
for (const v of variants) {
  const missing = terminalAnsiColors.filter((k) => !v.colorKeys.has(k));
  if (missing.length === 0) {
    console.log(`  ✓ ${v.label}: all 16 ANSI colors defined.`);
  } else {
    console.log(`  ! ${v.label}: missing ${missing.length}/16 — ${missing.join(", ")}`);
    totalIssues += missing.length;
  }
}
console.log("");

// ─── Git decoration coverage per variant ─────────────────────────────────────

console.log("=== Git decoration coverage per variant ===");
console.log("");
for (const v of variants) {
  const missing = gitDecorationColors.filter((k) => !v.colorKeys.has(k));
  if (missing.length === 0) {
    console.log(`  ✓ ${v.label}: all ${gitDecorationColors.length} git decoration colors defined.`);
  } else {
    console.log(`  ! ${v.label}: missing ${missing.length}/${gitDecorationColors.length} — ${missing.join(", ")}`);
    totalIssues += missing.length;
  }
}
console.log("");

// ─── Summary ──────────────────────────────────────────────────────────────────

if (totalIssues === 0) {
  console.log("✓ All three variants are structurally consistent.");
} else {
  console.log(`${totalIssues} consistency issue(s) found across variants.`);
}
