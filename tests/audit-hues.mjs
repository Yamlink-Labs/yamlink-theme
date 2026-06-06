/**
 * Audits semantic hue mapping in Yamlink Night (the canonical hue reference).
 *
 * Reports:
 *   1. How many token rules use each named palette lane.
 *   2. Off-palette colors — hex values used in token rules with no palette name.
 *   3. Whether specific scopes match their expected lane from the spec.
 *
 * Deviations are surfaced as design decisions to review, not hard failures.
 */

import {
  buildPaletteIndex,
  colorMatchesPalette,
  extractTokenRules,
  findScopeColor,
  parseThemeFile,
  resolveFromRepo,
} from "./lib/theme-utils.mjs";

const nightTheme = parseThemeFile(resolveFromRepo("themes", "yamlink-night.json"));
const palette = nightTheme.$colorPalette || {};
const paletteIndex = buildPaletteIndex(palette);
const tokenRules = extractTokenRules(nightTheme);

// ─── 1. Palette map ───────────────────────────────────────────────────────────

console.log("=== $colorPalette (Yamlink Night) ===");
console.log("");
for (const [key, value] of Object.entries(palette)) {
  if (key === "_comment" || typeof value !== "string") continue;
  const isDuplicate = Object.entries(palette).some(
    ([k, v]) => k !== key && k !== "_comment" && typeof v === "string" &&
    v.slice(0, 7).toUpperCase() === value.slice(0, 7).toUpperCase()
  );
  const flag = isDuplicate ? "  ← duplicate hex" : "";
  console.log(`  ${key.padEnd(22)} ${value}${flag}`);
}
console.log("");

// ─── 2. Lane usage in token rules ────────────────────────────────────────────

const laneCounts = {};
const offPaletteMap = {};

for (const rule of tokenRules) {
  if (!rule.foreground) continue;
  const baseHex = rule.foreground.slice(0, 7).toUpperCase();
  const paletteName = paletteIndex[baseHex];
  if (paletteName) {
    laneCounts[paletteName] = (laneCounts[paletteName] || 0) + 1;
  } else {
    if (!offPaletteMap[baseHex]) offPaletteMap[baseHex] = [];
    offPaletteMap[baseHex].push(rule.name || "(unnamed)");
  }
}

console.log("=== Lane usage in token rules ===");
console.log("");
for (const [lane, count] of Object.entries(laneCounts).sort((a, b) => b[1] - a[1])) {
  console.log(`  ${lane.padEnd(22)} ${count} rule(s)`);
}
console.log("");

const offPaletteEntries = Object.entries(offPaletteMap);
if (offPaletteEntries.length === 0) {
  console.log("All token rules use named palette colors. ✓");
} else {
  console.log(`=== Off-palette colors (${offPaletteEntries.length} unique hex values) ===`);
  console.log("");
  console.log("These are hardcoded in token rules without a palette name.");
  console.log("Consider naming them in $colorPalette for consistency and drift prevention.");
  console.log("");
  for (const [hex, ruleNames] of offPaletteEntries.sort()) {
    console.log(`  ${hex}  used in: ${ruleNames.join(", ")}`);
  }
}
console.log("");

// ─── 3. Spec expectations ─────────────────────────────────────────────────────

// Per YAMLINK-IMPLEMENTATION-SPEC.md semantic lane assignments.
// Entries marked "(theme choice)" deviate from spec — surfaced for review.
const expectations = [
  // Mint lane: connection, strings, links, inline code, inserted diffs
  { scope: "string",                     expectHex: palette._mint,     label: "strings → Mint" },
  { scope: "markup.inline.raw.markdown", expectHex: palette._mint,     label: "inline code → Mint" },
  { scope: "markup.underline.link",      expectHex: palette._mint,     label: "links → Mint" },
  { scope: "markup.inserted.diff",       expectHex: palette._mint,     label: "inserted diff → Mint" },
  { scope: "markup.heading.1.markdown",  expectHex: palette._mint,     label: "H1 → Mint" },
  // Lavender lane: identity, types, declarations
  { scope: "storage.type",              expectHex: palette._lavender,  label: "storage.type → Lavender" },
  { scope: "markup.heading.3.markdown", expectHex: palette._lavender,  label: "H3 → Lavender" },
  // Amber lane: structure, parameters, YAML keys (per spec)
  { scope: "markup.heading.2.markdown", expectHex: palette._amber,     label: "H2 → Amber (spec says Amber; theme may differ)" },
  { scope: "entity.name.tag.yaml",      expectHex: palette._amber,     label: "YAML keys → Amber (spec says Amber; theme may differ)" },
  // Pink lane: logic, keywords, spread/rest
  { scope: "keyword.operator.spread",   expectHex: palette._pink,      label: "spread operator → Pink" },
  { scope: "markup.deleted.diff",       expectHex: palette._pink,      label: "deleted diff → Pink" },
  // Teal lane: interpolation, CSS properties
  { scope: "support.type.property-name",expectHex: palette._teal,      label: "CSS properties → Teal" },
  { scope: "punctuation.section.embedded", expectHex: palette._teal,   label: "template interpolation → Teal" },
];

console.log("=== Spec expectation check ===");
console.log("");

let passed = 0;
let deviations = 0;

for (const { scope, expectHex, label } of expectations) {
  const result = findScopeColor(tokenRules, scope);
  if (!result) {
    console.log(`  ?  MISSING    ${label}`);
    console.log(`               scope "${scope}" not found in any token rule`);
    deviations++;
    continue;
  }
  const matches = colorMatchesPalette(result.foreground, expectHex);
  if (matches) {
    console.log(`  ✓  ok         ${label}`);
    passed++;
  } else {
    const actualName = paletteIndex[result.foreground.slice(0, 7).toUpperCase()] || "off-palette";
    const expectName = expectHex
      ? paletteIndex[expectHex.slice(0, 7).toUpperCase()] || expectHex
      : "(undefined)";
    console.log(`  !  DEVIATION  ${label}`);
    console.log(`               actual=${result.foreground} (${actualName})  expected=${expectHex ?? "?"} (${expectName})`);
    console.log(`               rule: "${result.ruleName}"`);
    deviations++;
  }
}

console.log("");
console.log(`${passed}/${expectations.length} expectations met, ${deviations} deviation(s) to review.`);
console.log("Deviations are not failures — they surface intentional design choices vs. the spec.");
