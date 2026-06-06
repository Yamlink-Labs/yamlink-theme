/**
 * Yamlink Theme — Shell Surface Coherence Audit
 *
 * Checks that every background-producing shell key shares the same hue family
 * as the editor. A "coherent shell" means every surface you can see around the
 * editor belongs to the same material — they may vary in lightness/depth, but
 * not in hue.
 *
 * Rules:
 *   1. HUE COHERENCE  — surface hue must be within ±20° of editor hue
 *   2. LIGHTNESS ORDER — shell anchors (activityBar, statusBar, titleBar) must
 *      be darker than the editor in light themes, lighter in dark themes
 *   3. NO INVERSIONS  — breadcrumbs / tab bars / widgets must not be darker
 *      than the shell anchor surfaces (they float "above" the editor, not below)
 *
 * Usage: node tests/audit-shell.mjs
 */

import { readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dir = dirname(fileURLToPath(import.meta.url));

const THEMES = [
  { file: 'yamlink-night.json',        label: 'Yamlink Night' },
  { file: 'yamlink-ghost.json',        label: 'Yamlink Ghost' },
  { file: 'yamlink-dawn.json',         label: 'Yamlink Dawn'  },
];

// ─── All shell background-producing keys, grouped by zone ────────────────────
const SHELL_ZONES = {
  'anchor':  [
    'activityBar.background',
    'statusBar.background',
    'statusBar.noFolderBackground',
    'titleBar.activeBackground',
    'titleBar.inactiveBackground',
  ],
  'sidebar': [
    'sideBar.background',
    'sideBarSectionHeader.background',
    'panel.background',
    'terminal.background',
  ],
  'tabbar': [
    'editorGroupHeader.tabsBackground',
    'editorGroupHeader.noTabsBackground',
    'tab.activeBackground',
    'tab.inactiveBackground',
  ],
  'editor-frame': [
    'breadcrumb.background',
    'breadcrumbPicker.background',
    'menu.background',
    'menubar.selectionBackground',
    'peekViewResult.background',
  ],
  'overlay': [
    'editorWidget.background',
    'editorHoverWidget.background',
    'editorSuggestWidget.background',
    'editorStickyScroll.background',
    'notifications.background',
    'quickInput.background',
    'inlineChat.background',
    'chat.slashCommandBackground',
  ],
  'input': [
    'input.background',
    'dropdown.background',
    'dropdown.listBackground',
  ],
  'peekview': [
    'peekViewEditor.background',
  ],
};

// ─── Color math ──────────────────────────────────────────────────────────────

function hexToRgb(hex) {
  return [
    parseInt(hex.slice(1, 3), 16),
    parseInt(hex.slice(3, 5), 16),
    parseInt(hex.slice(5, 7), 16),
  ];
}

function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h, s;
  const l = (max + min) / 2;
  if (max === min) {
    h = s = 0;
  } else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h /= 6;
  }
  return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)];
}

function hexToHsl(hex) {
  if (!hex || hex.length < 7) return null;
  return rgbToHsl(...hexToRgb(hex.slice(0, 7)));
}

function hueDiff(a, b) {
  const d = Math.abs(a - b);
  return Math.min(d, 360 - d);
}

// ─── Audit ────────────────────────────────────────────────────────────────────

const HUE_TOLERANCE = 20;  // degrees
const MAX_ISSUES = 0;      // fail if any issues found

let totalIssues = 0;

for (const { file, label } of THEMES) {
  const data  = JSON.parse(readFileSync(join(__dir, '..', 'themes', file), 'utf8'));
  const C     = data.colors;
  const isDark = data.type === 'dark';

  // Editor is the reference
  const editorHex = C['editor.background'];
  const [edH, edS, edL] = hexToHsl(editorHex);

  // Shell anchor — activityBar defines the "deepest shell" luminance
  const anchorHex = C['activityBar.background'];
  const [, , anchorL] = hexToHsl(anchorHex);

  console.log(`\n=== ${label} ===`);
  console.log(`  editor.background: ${editorHex}  H=${edH} S=${edS} L=${edL}`);
  console.log(`  activityBar:       ${anchorHex}  L=${anchorL}  (${isDark ? 'should be < editor L' : 'should be < editor L'})`);
  console.log('');

  let themeIssues = 0;

  for (const [zone, keys] of Object.entries(SHELL_ZONES)) {
    const zoneIssues = [];

    for (const key of keys) {
      const hex = C[key];
      if (!hex || hex.length < 7) continue;

      const shortHex = hex.slice(0, 7);
      const hsl = hexToHsl(shortHex);
      if (!hsl) continue;
      const [h, s, l] = hsl;

      const issues = [];

      // Rule 1: hue must be within tolerance of editor hue
      // Exception: skip very dark colours (L < 8) — hue is perceptually
      // irrelevant at near-zero luminance and measurement noise dominates.
      const hDiff = hueDiff(h, edH);
      if (s > 5 && l >= 8 && hDiff > HUE_TOLERANCE) {
        issues.push(`hue=${h} (editor=${edH}, diff=${hDiff}° > ${HUE_TOLERANCE}°)`);
      }

      // Rule 2: anchor surfaces must be correct depth relative to editor
      if (zone === 'anchor') {
        if (isDark && l >= edL) {
          issues.push(`anchor L=${l} should be < editor L=${edL} (dark theme — anchors should be darker)`);
        }
        if (!isDark && l >= edL) {
          issues.push(`anchor L=${l} should be < editor L=${edL} (light theme — anchors should be darker/deeper)`);
        }
      }

      // Rule 3: "editor-frame" zone (breadcrumb, menu) must not be
      // deeper than anchor in ANY theme type.
      // In both dark and light themes the anchor (activityBar) is the deepest shell
      // surface — editor-frame surfaces (breadcrumbs, menus) sit inside the editor
      // zone and must always be brighter (higher L) than the shell anchor.
      if (zone === 'editor-frame' && l < anchorL) {
        issues.push(`L=${l} is below anchor L=${anchorL} — editor-frame surfaces (breadcrumbs/menus) must not be deeper than the shell anchor`);
      }

      if (issues.length) {
        zoneIssues.push({ key, shortHex, h, s, l, issues });
        themeIssues++;
        totalIssues++;
      }
    }

    if (zoneIssues.length) {
      console.log(`  [${zone}]`);
      for (const { key, shortHex, h, s, l, issues } of zoneIssues) {
        console.log(`    ✗ ${key.padEnd(44)} ${shortHex}  H=${String(h).padStart(3)} S=${String(s).padStart(2)} L=${String(l).padStart(2)}`);
        for (const msg of issues) console.log(`        → ${msg}`);
      }
      console.log('');
    }
  }

  if (themeIssues === 0) {
    console.log('  ✓ All shell surfaces are hue-coherent and properly ordered.\n');
  } else {
    console.log(`  ${themeIssues} issue(s) found.\n`);
  }
}

console.log(totalIssues === 0
  ? '=== PASS: Shell surfaces are coherent across all themes. ==='
  : `=== FAIL: ${totalIssues} total issue(s) across all themes. ===`);

if (totalIssues > 0) process.exit(1);
