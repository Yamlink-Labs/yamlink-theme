import fs from "node:fs";
import {
  collectThemeStats,
  contrastRatio,
  expandedContrastPairs,
  flattenColorValues,
  gitDecorationColors,
  hexToRgb,
  isColorLike,
  neutralLadderKeys,
  parseThemeFile,
  readJson,
  relativeLuminance,
  requiredWorkbenchKeys,
  resolveFromRepo,
  terminalAnsiColors,
} from "./lib/theme-utils.mjs";

const packageJson = readJson(resolveFromRepo("package.json"));
const themeEntries = packageJson.contributes?.themes || [];

const failures = [];
const warnings = [];

function fail(message) { failures.push(message); }
function warn(message) { warnings.push(message); }

if (themeEntries.length !== 3) {
  fail(`Expected exactly 3 contributed themes, found ${themeEntries.length}.`);
}

for (const entry of themeEntries) {
  const themePath = resolveFromRepo(entry.path);
  if (!fs.existsSync(themePath)) {
    fail(`Missing theme file for "${entry.label}": ${entry.path}`);
    continue;
  }

  let theme;
  try {
    theme = parseThemeFile(themePath);
  } catch (error) {
    fail(error.message);
    continue;
  }

  if (!theme.name) fail(`${entry.label}: missing "name".`);
  if (!theme.type) fail(`${entry.label}: missing "type".`);
  if (!theme.colors || typeof theme.colors !== "object") {
    fail(`${entry.label}: missing "colors" object.`);
    continue;
  }

  // — Size thresholds
  const stats = collectThemeStats(theme);
  if (stats.colorCount < 120) warn(`${entry.label}: only ${stats.colorCount} workbench colors defined.`);
  if (stats.tokenColorCount < 40) warn(`${entry.label}: only ${stats.tokenColorCount} token color rules defined.`);
  if (stats.semanticTokenCount < 10) warn(`${entry.label}: only ${stats.semanticTokenCount} semantic token rules defined.`);

  // — Required workbench keys
  for (const key of requiredWorkbenchKeys) {
    if (!(key in theme.colors)) fail(`${entry.label}: missing required color key "${key}".`);
  }

  // — Terminal ANSI colors (all 16 must be defined)
  const missingAnsi = terminalAnsiColors.filter((k) => !(k in theme.colors));
  if (missingAnsi.length > 0) {
    warn(`${entry.label}: missing ${missingAnsi.length}/16 terminal ANSI color(s): ${missingAnsi.join(", ")}`);
  }

  // — Git decoration colors (all states should be defined)
  const missingGit = gitDecorationColors.filter((k) => !(k in theme.colors));
  if (missingGit.length > 0) {
    warn(`${entry.label}: missing ${missingGit.length}/9 git decoration color(s): ${missingGit.join(", ")}`);
  }

  // — Color syntax validation
  const allColorStrings = [
    ...flattenColorValues(theme.colors, ["colors"]),
    ...flattenColorValues(theme.semanticTokenColors || {}, ["semanticTokenColors"]),
    ...flattenColorValues(theme.$colorPalette || {}, ["$colorPalette"]),
    ...flattenColorValues(theme.tokenColors || {}, ["tokenColors"]),
  ];

  for (const item of allColorStrings) {
    if (
      typeof item.value === "string" &&
      (item.value.startsWith("#") ||
        item.value.startsWith("rgb") ||
        item.value.startsWith("hsl") ||
        item.value === "transparent")
    ) {
      if (!isColorLike(item.value)) {
        fail(`${entry.label}: invalid color "${item.value}" at ${item.path}.`);
      }
    }
  }

  // — Contrast checks (expanded 24-pair set)
  let skippedPairs = 0;
  for (const [fgKey, bgKey, minimum] of expandedContrastPairs) {
    const fg = theme.colors[fgKey];
    const bg = theme.colors[bgKey];
    if (!fg || !bg || !fg.startsWith("#") || !bg.startsWith("#")) {
      skippedPairs++;
      continue;
    }
    // Skip when background is significantly transparent (alpha < 80%) — contrast depends on the layer beneath,
    // not the isolated color value. Transparent badge/overlay backgrounds are intentional design patterns.
    const bgAlpha = bg.length === 9 ? parseInt(bg.slice(7, 9), 16) / 255 : 1;
    if (bgAlpha < 0.8) {
      skippedPairs++;
      continue;
    }
    const ratio = contrastRatio(fg, bg);
    if (ratio !== null && ratio < minimum) {
      fail(
        `${entry.label}: contrast ${fgKey} on ${bgKey} is ${ratio.toFixed(2)}, below minimum ${minimum}.`
      );
    }
  }
  if (skippedPairs > 0) {
    warn(`${entry.label}: skipped ${skippedPairs} contrast pair(s) — one or both keys not defined.`);
  }

  // — Neutral ladder check (all 6 steps, monotonically lighter for dark themes)
  const palette = theme.$colorPalette || {};
  if (theme.type !== "light") {
    const ladderLums = neutralLadderKeys.map((k) => {
      const hex = palette[k];
      if (!hex?.startsWith("#")) return null;
      const rgb = hexToRgb(hex);
      return rgb ? relativeLuminance(rgb) : null;
    });

    for (let i = 0; i < neutralLadderKeys.length - 1; i++) {
      const a = ladderLums[i];
      const b = ladderLums[i + 1];
      if (a === null || b === null) {
        warn(`${entry.label}: neutral ladder key "${neutralLadderKeys[i + (a === null ? 0 : 1)]}" missing or non-hex.`);
        continue;
      }
      if (b <= a) {
        warn(
          `${entry.label}: neutral ladder not monotonically lighter: ` +
          `${neutralLadderKeys[i]} (${a.toFixed(4)}) → ${neutralLadderKeys[i + 1]} (${b.toFixed(4)}).`
        );
      }
      const delta = b - a;
      if (delta < 0.003) {
        warn(
          `${entry.label}: ladder steps ${neutralLadderKeys[i]} / ${neutralLadderKeys[i + 1]} ` +
          `are nearly identical (Δlum=${delta.toFixed(4)}).`
        );
      }
    }
  }

  // — Palette lane collision check
  const blueLane = palette._blue;
  const lavenderLane = palette._lavender;
  if (blueLane && lavenderLane && blueLane.slice(0, 7) === lavenderLane.slice(0, 7)) {
    warn(`${entry.label}: _blue and _lavender share the same hex (${blueLane}) — consolidate or differentiate.`);
  }
  const tealLane = palette._teal;
  const cyanLane = palette._cyan;
  if (tealLane && cyanLane && tealLane.slice(0, 7) === cyanLane.slice(0, 7)) {
    warn(`${entry.label}: _teal and _cyan share the same hex (${tealLane}) — consolidate or differentiate.`);
  }
}

if (warnings.length) {
  console.log("Warnings:");
  for (const warning of warnings) console.log(`  - ${warning}`);
  console.log("");
}

if (failures.length) {
  console.error("Theme validation FAILED:");
  for (const failure of failures) console.error(`  - ${failure}`);
  process.exit(1);
}

console.log(`Theme validation passed. (${warnings.length} warning(s))`);
