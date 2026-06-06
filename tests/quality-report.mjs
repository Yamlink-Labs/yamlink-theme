import fs from "node:fs";
import path from "node:path";
import {
  collectThemeStats,
  contrastPairs,
  contrastRatio,
  parseThemeFile,
  readJson,
  resolveFromRepo,
  summarizePrefixCoverage,
} from "./lib/theme-utils.mjs";

const packageJson = readJson(resolveFromRepo("package.json"));
const themeEntries = packageJson.contributes?.themes || [];
const fixtureDir = resolveFromRepo("tests", "fixtures");
const fixtureFiles = fs.readdirSync(fixtureDir).sort();

const reportLines = [];
reportLines.push("# Yamlink Theme Quality Report");
reportLines.push("");
reportLines.push(`Generated: ${new Date().toISOString()}`);
reportLines.push("");
reportLines.push("## Themes");
reportLines.push("");

for (const entry of themeEntries) {
  const theme = parseThemeFile(resolveFromRepo(entry.path));
  const stats = collectThemeStats(theme);
  const coverage = summarizePrefixCoverage(theme.colors || {});
  reportLines.push(`### ${entry.label}`);
  reportLines.push("");
  reportLines.push(`- Type: \`${theme.type}\``);
  reportLines.push(`- Workbench colors: \`${stats.colorCount}\``);
  reportLines.push(`- Token color rules: \`${stats.tokenColorCount}\``);
  reportLines.push(`- Semantic token rules: \`${stats.semanticTokenCount}\``);
  reportLines.push(`- Palette entries: \`${stats.paletteCount}\``);
  reportLines.push("- Contrast checks:");
  for (const [fgKey, bgKey, minimum] of contrastPairs) {
    const fg = theme.colors?.[fgKey];
    const bg = theme.colors?.[bgKey];
    const ratio =
      fg?.startsWith("#") && bg?.startsWith("#")
        ? contrastRatio(fg, bg)?.toFixed(2)
        : "n/a";
    reportLines.push(`  - ${fgKey} on ${bgKey}: ${ratio} (target ${minimum})`);
  }
  reportLines.push("- Workbench surface coverage:");
  for (const [prefix, count] of Object.entries(coverage)) {
    if (count > 0) {
      reportLines.push(`  - ${prefix}: ${count}`);
    }
  }
  reportLines.push("");
}

reportLines.push("## Fixture Matrix");
reportLines.push("");
for (const file of fixtureFiles) {
  reportLines.push(`- ${file}`);
}
reportLines.push("");
reportLines.push("## Manual Review Gates");
reportLines.push("");
reportLines.push("- Verify all three themes in Extension Development Host.");
reportLines.push("- Review Markdown, YAML, JSON, TSX, CSS, diff, and terminal fixtures.");
reportLines.push("- Review Yamlink note fixture for frontmatter, wikilinks, headings, and !view blocks.");
reportLines.push("- Compare Explorer, tabs, panel, status bar, quick pick, suggest widget, hover, diff, and terminal.");
reportLines.push("- Confirm Git state colors are consistent across Explorer, tabs, and diff surfaces.");
reportLines.push("- Confirm Dawn has clear bench separation without pastel or shell tint.");
reportLines.push("- Confirm Ghost tonal system: only wikilinks should break the near-gray palette.");
reportLines.push("- Confirm Night stays sharp without red/plum drift in base surfaces.");
reportLines.push("");
reportLines.push("## Release Standard");
reportLines.push("");
reportLines.push("- `npm run validate` passes.");
reportLines.push("- `npm run benchmark` reviewed against Tokyo Night benchmark categories.");
reportLines.push("- `npm run quality` refreshed.");
reportLines.push("- Visual screenshots approved for Night, Ghost, Dawn.");
reportLines.push("- Yamlink extension webviews checked against the active theme.");

const outputPath = resolveFromRepo("docs", "YAMLINK-QUALITY-REPORT.md");
fs.writeFileSync(outputPath, reportLines.join("\n"));
console.log(`Wrote quality report: ${path.relative(process.cwd(), outputPath)}`);
