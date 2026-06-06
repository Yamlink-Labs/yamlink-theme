import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

export const repoRoot = process.cwd();

export function readText(filePath) {
  return fs.readFileSync(filePath, "utf8");
}

export function resolveFromRepo(...parts) {
  return path.join(repoRoot, ...parts);
}

export function parseThemeFile(filePath) {
  const source = readText(filePath).replace(/^\uFEFF/, "");
  const wrapped = `(${source})`;
  try {
    return vm.runInNewContext(wrapped, Object.create(null), {
      timeout: 1000,
      filename: filePath,
    });
  } catch (error) {
    throw new Error(`Failed to parse theme file ${filePath}: ${error.message}`);
  }
}

export function readJson(filePath) {
  return JSON.parse(readText(filePath));
}

export function flattenColorValues(value, trail = []) {
  const entries = [];
  if (typeof value === "string") {
    entries.push({ path: trail.join("."), value });
    return entries;
  }
  if (Array.isArray(value)) {
    value.forEach((item, index) => {
      entries.push(...flattenColorValues(item, [...trail, String(index)]));
    });
    return entries;
  }
  if (value && typeof value === "object") {
    for (const [key, child] of Object.entries(value)) {
      entries.push(...flattenColorValues(child, [...trail, key]));
    }
  }
  return entries;
}

export function isColorLike(value) {
  return (
    typeof value === "string" &&
    (/^#([0-9a-fA-F]{3,8})$/.test(value) ||
      /^rgba?\(/.test(value) ||
      /^hsla?\(/.test(value) ||
      value === "transparent")
  );
}

export function hexToRgb(hex) {
  const normalized = hex.replace("#", "");
  if (![3, 4, 6, 8].includes(normalized.length)) return null;
  const expanded =
    normalized.length <= 4
      ? normalized
          .split("")
          .map((ch) => ch + ch)
          .join("")
      : normalized;
  const [r, g, b, a = "ff"] = expanded.match(/../g);
  return {
    r: parseInt(r, 16),
    g: parseInt(g, 16),
    b: parseInt(b, 16),
    a: parseInt(a, 16) / 255,
  };
}

export function relativeLuminance({ r, g, b }) {
  const convert = (value) => {
    const channel = value / 255;
    return channel <= 0.03928
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4;
  };
  const [R, G, B] = [convert(r), convert(g), convert(b)];
  return 0.2126 * R + 0.7152 * G + 0.0722 * B;
}

export function contrastRatio(foreground, background) {
  const fg = hexToRgb(foreground);
  const bg = hexToRgb(background);
  if (!fg || !bg) return null;
  const l1 = relativeLuminance(fg);
  const l2 = relativeLuminance(bg);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export function collectThemeStats(theme) {
  return {
    colorCount: Object.keys(theme.colors || {}).length,
    tokenColorCount: Array.isArray(theme.tokenColors) ? theme.tokenColors.length : 0,
    semanticTokenCount: Object.keys(theme.semanticTokenColors || {}).length,
    paletteCount: Object.keys(theme.$colorPalette || {}).length,
  };
}

export const requiredWorkbenchKeys = [
  "foreground",
  "editor.background",
  "editor.foreground",
  "sideBar.background",
  "sideBar.foreground",
  "activityBar.background",
  "tab.activeBackground",
  "tab.inactiveBackground",
  "tab.activeBorder",
  "panel.background",
  "statusBar.background",
  "menu.background",
  "menu.selectionBackground",
  "list.activeSelectionBackground",
  "editor.selectionBackground",
  "editor.lineHighlightBackground",
  "editorSuggestWidget.background",
  "editorHoverWidget.background",
  "terminal.background",
  "terminal.foreground",
  "diffEditor.insertedTextBackground",
  "diffEditor.removedTextBackground",
];

export const benchmarkColorPrefixes = [
  "activityBar",
  "badge",
  "breadcrumb",
  "button",
  "chat",
  "diffEditor",
  "editor",
  "editorBracket",
  "editorCursor",
  "editorGroup",
  "editorHoverWidget",
  "editorIndentGuide",
  "editorLineNumber",
  "editorSuggestWidget",
  "input",
  "list",
  "menu",
  "menubar",
  "minimap",
  "notebook",
  "panel",
  "peekView",
  "quickInput",
  "scrollbar",
  "sideBar",
  "statusBar",
  "tab",
  "terminal",
  "textLink",
  "titleBar",
];

export const contrastPairs = [
  ["foreground", "editor.background", 4.5],
  ["editor.foreground", "editor.background", 4.5],
  ["sideBar.foreground", "sideBar.background", 4.5],
  ["tab.activeForeground", "tab.activeBackground", 4.5],
  ["tab.inactiveForeground", "tab.inactiveBackground", 3.0],
  ["menu.foreground", "menu.background", 4.5],
  ["menu.selectionForeground", "menu.selectionBackground", 4.5],
  ["list.activeSelectionForeground", "list.activeSelectionBackground", 4.5],
  ["terminal.foreground", "terminal.background", 4.5],
  ["statusBar.foreground", "statusBar.background", 4.5],
];

export function summarizePrefixCoverage(colors) {
  const coverage = {};
  for (const prefix of benchmarkColorPrefixes) {
    coverage[prefix] = Object.keys(colors).filter(
      (key) => key === prefix || key.startsWith(`${prefix}.`)
    ).length;
  }
  return coverage;
}

// ─── Terminal & Git ───────────────────────────────────────────────────────────

export const terminalAnsiColors = [
  "terminal.ansiBlack",       "terminal.ansiRed",           "terminal.ansiGreen",        "terminal.ansiYellow",
  "terminal.ansiBlue",        "terminal.ansiMagenta",       "terminal.ansiCyan",         "terminal.ansiWhite",
  "terminal.ansiBrightBlack", "terminal.ansiBrightRed",     "terminal.ansiBrightGreen",  "terminal.ansiBrightYellow",
  "terminal.ansiBrightBlue",  "terminal.ansiBrightMagenta", "terminal.ansiBrightCyan",   "terminal.ansiBrightWhite",
];

export const gitDecorationColors = [
  "gitDecoration.addedResourceForeground",
  "gitDecoration.modifiedResourceForeground",
  "gitDecoration.deletedResourceForeground",
  "gitDecoration.renamedResourceForeground",
  "gitDecoration.untrackedResourceForeground",
  "gitDecoration.ignoredResourceForeground",
  "gitDecoration.conflictingResourceForeground",
  "gitDecoration.stageDeletedResourceForeground",
  "gitDecoration.stageModifiedResourceForeground",
];

// ─── Neutral Ladder ───────────────────────────────────────────────────────────

export const neutralLadderKeys = [
  "_bg-deepest", "_bg-base", "_bg-elevated",
  "_bg-hover",   "_bg-active", "_bg-highlight",
];

// ─── Expanded Contrast Pairs ──────────────────────────────────────────────────

export const expandedContrastPairs = [
  // Core editor
  ["foreground",                         "editor.background",                  4.5],
  ["editor.foreground",                  "editor.background",                  4.5],
  // Sidebar
  ["sideBar.foreground",                 "sideBar.background",                 4.5],
  // Tabs
  ["tab.activeForeground",               "tab.activeBackground",               4.5],
  ["tab.inactiveForeground",             "tab.inactiveBackground",             3.0],
  // Menu
  ["menu.foreground",                    "menu.background",                    4.5],
  ["menu.selectionForeground",           "menu.selectionBackground",           4.5],
  // List
  ["list.activeSelectionForeground",     "list.activeSelectionBackground",     4.5],
  ["list.inactiveSelectionForeground",   "list.inactiveSelectionBackground",   3.0],
  // Terminal
  ["terminal.foreground",                "terminal.background",                4.5],
  // Status bar
  ["statusBar.foreground",               "statusBar.background",               4.5],
  // Input
  ["input.foreground",                   "input.background",                   4.5],
  // Activity bar
  ["activityBar.foreground",             "activityBar.background",             3.0],
  ["activityBar.inactiveForeground",     "activityBar.background",             3.0],
  // Quick pick
  ["quickInput.foreground",              "quickInput.background",              4.5],
  // Widgets
  ["editorWidget.foreground",            "editorWidget.background",            4.5],
  ["editorSuggestWidget.foreground",     "editorSuggestWidget.background",     4.5],
  ["editorHoverWidget.foreground",       "editorHoverWidget.background",       4.5],
  // Badge
  ["badge.foreground",                   "badge.background",                   3.0],
  // Button
  ["button.foreground",                  "button.background",                  4.5],
  // Notifications
  ["notifications.foreground",           "notifications.background",           4.5],
  // Title bar
  ["titleBar.activeForeground",          "titleBar.activeBackground",          3.0],
  // Breadcrumb
  ["breadcrumb.foreground",              "breadcrumb.background",              3.0],
  // Peek view
  ["peekViewResult.fileForeground",      "peekViewResult.background",          3.0],
];

// ─── Language Scope Coverage Sets ────────────────────────────────────────────

export const languageScopes = {
  markdown: [
    "markup.heading.1.markdown",
    "markup.heading.2.markdown",
    "markup.heading.3.markdown",
    "markup.heading.4.markdown",
    "markup.inline.raw.markdown",
    "markup.fenced_code.block.markdown",
    "variable.language.fenced.markdown",
    "markup.bold",
    "markup.italic",
    "markup.underline.link",
    "markup.quote",
    "punctuation.definition.list_item.markdown",
    "markup.table",
    "markup.table.header",
    "meta.separator",
  ],
  yaml: [
    "entity.name.tag.yaml",
    "support.type.property-name.yaml",
    "string.unquoted.plain.out.yaml",
    "string.quoted.single.yaml",
    "punctuation.definition.block.sequence.item.yaml",
  ],
  json: [
    "support.type.property-name.json",
    "string.quoted.double.json",
    "constant.language.json",
    "constant.numeric.json",
  ],
  css: [
    "support.type.property-name",
    "entity.other.attribute-name.class",
    "entity.other.attribute-name.pseudo-class",
    "entity.name.tag.css",
    "support.constant.property-value",
    "keyword.other.unit",
    "entity.other.attribute-name.id",
  ],
  html: [
    "entity.name.tag",
    "entity.other.attribute-name",
    "punctuation.definition.tag",
  ],
  javascript: [
    "entity.name.function",
    "storage.type",
    "keyword.control",
    "keyword.operator.logical",
    "punctuation.definition.template-expression",
    "keyword.operator.spread",
  ],
  typescript: [
    "entity.name.type",
    "support.type.primitive",
    "entity.name.type.interface",
  ],
  python: [
    "variable.parameter.function.language.special.self.python",
    "meta.function.decorator.python",
    "meta.function-call.generic.python",
    "constant.character.format.placeholder.other.python",
  ],
  diff: [
    "markup.inserted.diff",
    "markup.deleted.diff",
    "markup.changed",
    "meta.diff.header.from-file",
  ],
};

// ─── Token Rule Utilities ─────────────────────────────────────────────────────

export function extractTokenRules(theme) {
  return (theme.tokenColors || []).map((rule) => ({
    name: rule.name || "",
    scopes: Array.isArray(rule.scope)
      ? rule.scope
      : rule.scope
      ? [rule.scope]
      : [],
    foreground: rule.settings?.foreground || null,
    fontStyle: rule.settings?.fontStyle ?? null,
  }));
}

/** Returns the last matching rule's color (VS Code last-wins behavior). */
export function findScopeColor(rules, targetScope) {
  let result = null;
  for (const rule of rules) {
    if (!rule.foreground) continue;
    const matched = rule.scopes.some(
      (s) =>
        targetScope === s ||
        targetScope.startsWith(s + ".") ||
        targetScope.startsWith(s + " ")
    );
    if (matched) result = { foreground: rule.foreground, ruleName: rule.name };
  }
  return result;
}

/** True if two hex colors share the same base hue ignoring alpha. */
export function colorMatchesPalette(hex, paletteHex) {
  if (!hex || !paletteHex) return false;
  return hex.slice(0, 7).toUpperCase() === paletteHex.slice(0, 7).toUpperCase();
}

/** Builds a reverse index: base-hex → palette key name. */
export function buildPaletteIndex(palette) {
  const index = {};
  for (const [key, value] of Object.entries(palette || {})) {
    if (key.startsWith("_") && key !== "_comment" && typeof value === "string") {
      index[value.slice(0, 7).toUpperCase()] = key;
    }
  }
  return index;
}

/** True if any rule targets the scope, regardless of whether it sets a foreground color. */
export function scopeIsCovered(rules, targetScope) {
  return rules.some((rule) =>
    rule.scopes.some(
      (s) =>
        targetScope === s ||
        targetScope.startsWith(s + ".") ||
        targetScope.startsWith(s + " ")
    )
  );
}

/** Checks how many scopes in scopeList are covered (by foreground color or font style). */
export function checkLanguageCoverage(rules, scopeList) {
  const covered = [];
  const missing = [];
  for (const scope of scopeList) {
    if (scopeIsCovered(rules, scope)) covered.push(scope);
    else missing.push(scope);
  }
  return { covered, missing };
}

