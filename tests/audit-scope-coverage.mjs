/**
 * Yamlink Theme — Scope Coverage & Conflict Audit
 *
 * Two checks in one:
 *
 * 1. COVERAGE: For each token rule, can any of its scopes plausibly be reached?
 *    Cross-references scopes against known file-type extensions/grammars.
 *    Flags rules whose scopes don't match any known language.
 *
 * 2. CONFLICTS: For each rule, is it overridden by a broader rule that appears
 *    earlier in the array? Broader rules with the same scope prefix shadow later,
 *    more specific rules.
 *
 * Usage: node tests/audit-scope-coverage.mjs
 */

import { readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dir = dirname(fileURLToPath(import.meta.url));
const NIGHT = join(__dir, '..', 'themes', 'yamlink-night.json');

const data = JSON.parse(readFileSync(NIGHT, 'utf8'));
const rules = data.tokenColors;

// ─── SECTION 1: COVERAGE ─────────────────────────────────────────────────────

// Scope prefixes associated with each language/context
const LANG_SCOPE_PREFIXES = {
  'JavaScript':   ['source.js', 'source.ts', 'keyword.', 'entity.name.function', 'variable.', 'meta.'],
  'TypeScript':   ['source.ts', 'storage.modifier.abstract', 'entity.name.type.type-parameter', 'keyword.operator.optional', 'keyword.operator.nullish'],
  'CSS/SCSS':     ['source.css', 'source.scss', 'source.less', 'source.sass', 'support.type.property-name', 'entity.other.attribute-name', 'keyword.other.unit', 'variable.other.custom-property'],
  'HTML/JSX':     ['text.html', 'entity.name.tag', 'punctuation.definition.tag', 'meta.tag', 'meta.jsx'],
  'Markdown':     ['markup.', 'text.html.markdown', 'string.other.link', 'punctuation.definition.heading', 'punctuation.definition.list', 'meta.checkbox', 'meta.separator'],
  'YAML/Front':   ['source.yaml', 'entity.name.tag.yaml', 'support.type.property-name.yaml', 'meta.mapping'],
  'JSON':         ['source.json', 'support.type.property-name.json'],
  'TOML':         ['source.toml', 'support.type.property-name.toml', 'entity.name.table.toml'],
  'Python':       ['source.python', 'meta.function.decorator.python', 'variable.parameter.function.language.special'],
  'Rust':         ['source.rust', 'entity.name.type.rust', 'entity.name.enum.rust', 'entity.name.struct.rust', 'entity.name.trait.rust', 'support.macro.rust', 'storage.modifier.lifetime.rust'],
  'Shell/Bash':   ['source.shell', 'variable.other.normal.shell', 'support.function.builtin.shell', 'keyword.operator.pipe.shell', 'storage.type.function.shell'],
  'Dockerfile':   ['source.dockerfile', 'keyword.other.special-method.dockerfile', 'entity.name.image.dockerfile'],
  'Go':           ['source.go', 'support.function.builtin.go', 'entity.name.function.go'],
  'Elixir':       ['source.elixir', 'entity.name.module.elixir', 'keyword.operator.other.elixir', 'constant.language.symbol.elixir'],
  'Ruby':         ['source.ruby', 'constant.language.symbol.ruby'],
  'PHP':          ['source.php', 'constant.other.php', 'keyword.other.phpdoc'],
  'GraphQL':      ['source.graphql', 'support.type.graphql', 'entity.name.type.graphql', 'variable.graphql'],
  'INI/Config':   ['source.ini', 'entity.name.section.group-title.ini', 'keyword.other.definition.ini'],
  'Diff':         ['source.diff', 'markup.inserted', 'markup.deleted', 'markup.changed', 'meta.diff'],
  'Regex':        ['string.regexp', 'punctuation.definition.group', 'constant.other.character-class'],
  'Log/Token':    ['token.', 'log.', 'source.env'],
  'Vue/Svelte':   ['text.html.vue', 'meta.directive.vue', 'meta.tag.block.svelte'],
  'C/C++':        ['source.c', 'source.cpp', 'meta.preprocessor', 'keyword.control.directive'],
  'Java/Kotlin':  ['source.java', 'source.kotlin', 'storage.modifier.access'],
  'General':      ['comment', 'string', 'constant.numeric', 'constant.language', 'keyword', 'storage', 'entity.name', 'variable', 'support', 'invalid', 'punctuation'],
};

function scopeMatchesAnyLang(scope) {
  const allPrefixes = Object.values(LANG_SCOPE_PREFIXES).flat();
  return allPrefixes.some(prefix => scope.startsWith(prefix) || prefix.startsWith(scope.split('.')[0]));
}

console.log('\n=== SECTION 1: Token Rule Coverage ===\n');

let orphaned = 0;
for (const rule of rules) {
  const scopes = [rule.scope].flat().filter(Boolean);
  if (!scopes.length) continue;

  const matched = scopes.filter(s => scopeMatchesAnyLang(s));
  if (!matched.length) {
    console.log(`  ⚠ Possibly orphaned: "${rule.name}"`);
    console.log(`    Scopes: ${scopes.join(', ')}`);
    orphaned++;
  }
}

if (!orphaned) {
  console.log('  ✓ All token rules have scopes matching known languages.');
} else {
  console.log(`\n  ${orphaned} rule(s) with potentially unmatchable scopes.`);
}

// ─── SECTION 2: SCOPE CONFLICTS ──────────────────────────────────────────────
//
// TextMate scoring: a MORE specific scope always wins regardless of rule order.
// The only real conflict is when two rules have an IDENTICAL scope in their arrays
// (same specificity = order matters, first rule wins or last rule overrides).
// We flag exact duplicates across rules as "may override" warnings.

console.log('\n=== SECTION 2: Scope Conflict Detection (exact duplicates) ===\n');

// Build: scope → [ {ruleIdx, ruleName, color} ]
const scopeMap = new Map();
for (let i = 0; i < rules.length; i++) {
  const scopes = [rules[i].scope].flat().filter(Boolean);
  for (const s of scopes) {
    const entry = { idx: i, name: rules[i].name, fg: rules[i].settings?.foreground };
    scopeMap.set(s, (scopeMap.get(s) ?? []).concat(entry));
  }
}

let conflicts = 0;
for (const [scope, entries] of scopeMap) {
  if (entries.length > 1) {
    const colors = [...new Set(entries.map(e => e.fg?.toLowerCase()))].filter(Boolean);
    if (colors.length > 1) {
      console.log(`  ⚡ Duplicate scope "${scope}":`);
      for (const e of entries) {
        console.log(`     rule[${e.idx}] "${e.name}" → ${e.fg}`);
      }
      console.log('');
      conflicts++;
    }
  }
}

if (!conflicts) {
  console.log('  ✓ No exact scope duplicates with differing colors detected.');
}

// ─── SECTION 3: Yamlink Semantic Token Completeness ──────────────────────────

console.log('\n=== SECTION 3: Yamlink Semantic Token Completeness ===\n');

const REQUIRED_YAMLINK = [
  'yamlink.id',
  'yamlink.link',
  'yamlink.schema.key',
  'yamlink.tag',
  'yamlink.date',
  'yamlink.view.block',
  'yamlink.query.keyword',
  'yamlink.query.operator',
  'yamlink.graph.edge',
];

const sem = data.semanticTokenColors ?? {};
let missing = 0;
for (const token of REQUIRED_YAMLINK) {
  if (sem[token]) {
    const fg = sem[token]?.foreground ?? 'inherited';
    const fs = sem[token]?.fontStyle ?? '';
    console.log(`  ✓  ${token.padEnd(30)} ${fg}  ${fs}`);
  } else {
    console.log(`  ✗  ${token} — MISSING`);
    missing++;
  }
}
if (!missing) {
  console.log('\n  All 9 Yamlink semantic tokens defined. ✓');
} else {
  console.log(`\n  ${missing} Yamlink token(s) missing.`);
}

// ─── SECTION 4: Palette Hygiene ──────────────────────────────────────────────

console.log('\n=== SECTION 4: Palette Hygiene ===\n');

const palette = data.$colorPalette;
const usedHexInTokens = new Map(); // hex.toLowerCase() -> Set of rule names

for (const rule of rules) {
  const fg = rule.settings?.foreground?.toLowerCase().slice(0, 7);
  if (fg) usedHexInTokens.set(fg, (usedHexInTokens.get(fg) ?? new Set()).add(rule.name));
}
for (const [k, v] of Object.entries(sem)) {
  const fg = v?.foreground?.toLowerCase().slice(0, 7);
  if (fg) usedHexInTokens.set(fg, (usedHexInTokens.get(fg) ?? new Set()).add(`[sem] ${k}`));
}

const paletteHex = new Map();
for (const [k, v] of Object.entries(palette)) {
  if (k.startsWith('_comment')) continue;
  if (typeof v === 'string' && v.startsWith('#')) {
    paletteHex.set(v.toLowerCase().slice(0, 7), k);
  }
}

// Unused palette entries
let unusedPalette = 0;
for (const [hex, name] of paletteHex) {
  if (!usedHexInTokens.has(hex)) {
    console.log(`  ℹ Palette entry unused in token rules: ${name} (${hex})`);
    unusedPalette++;
  }
}

// Off-palette colors
let offPalette = 0;
for (const [hex, rules_set] of usedHexInTokens) {
  if (!paletteHex.has(hex)) {
    console.log(`  ⚠ Off-palette hex in rules: ${hex} (used by: ${[...rules_set].slice(0,2).join(', ')})`);
    offPalette++;
  }
}

// Duplicate hex in palette
const hexToNames = new Map();
for (const [k, v] of Object.entries(palette)) {
  if (k.startsWith('_comment')) continue;
  if (typeof v === 'string' && v.startsWith('#')) {
    const hex = v.toLowerCase().slice(0, 7);
    hexToNames.set(hex, (hexToNames.get(hex) ?? []).concat(k));
  }
}
let dupes = 0;
for (const [hex, names] of hexToNames) {
  if (names.length > 1) {
    console.log(`  ⚠ Duplicate palette hex: ${hex} used by ${names.join(', ')}`);
    dupes++;
  }
}

if (!unusedPalette && !offPalette && !dupes) {
  console.log('  ✓ Palette is clean: no unused entries, no off-palette colors, no duplicates.');
} else {
  if (unusedPalette) console.log(`\n  ${unusedPalette} palette entry/entries unused (may be intentional reservations).`);
  if (offPalette)    console.log(`  ${offPalette} off-palette hex value(s) — add to $colorPalette.`);
  if (dupes)         console.log(`  ${dupes} duplicate hex value(s) in palette — consider consolidating.`);
}

console.log('');
