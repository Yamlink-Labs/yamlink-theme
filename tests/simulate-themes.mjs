/**
 * Yamlink Theme Visual Simulation
 * Generates an HTML reference card for all three theme variants.
 * Shows every token rule, semantic token, workbench color, and palette
 * as interactive swatches — the closest thing to running VS Code without VS Code.
 *
 * Usage: node tests/simulate-themes.mjs
 * Output: YAMLINK-THEME-SIMULATION.html
 */

import { readFileSync, writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dir = dirname(fileURLToPath(import.meta.url));
const root = join(__dir, '..');

function loadTheme(name) {
  return JSON.parse(readFileSync(join(root, 'themes', name), 'utf8'));
}

const THEMES = [
  { id: 'night', label: 'Yamlink Night', file: 'yamlink-night.json',       dark: true  },
  { id: 'ghost', label: 'Yamlink Ghost', file: 'yamlink-ghost.json',        dark: true  },
  { id: 'dawn',  label: 'Yamlink Dawn',  file: 'yamlink-dawn.json',        dark: false },
];

// ── Helpers ──────────────────────────────────────────────────────────────────

function hexToRgb(hex) {
  const h = hex.replace('#', '').slice(0, 6);
  const n = parseInt(h, 16);
  return [(n >> 16) & 0xff, (n >> 8) & 0xff, n & 0xff];
}

function luminance([r, g, b]) {
  const ch = v => { const s = v / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; };
  return 0.2126 * ch(r) + 0.7152 * ch(g) + 0.0722 * ch(b);
}

function contrastRatio(hex1, hex2) {
  const l1 = luminance(hexToRgb(hex1));
  const l2 = luminance(hexToRgb(hex2));
  const [hi, lo] = l1 > l2 ? [l1, l2] : [l2, l1];
  return (hi + 0.05) / (lo + 0.05);
}

function wcagBadge(ratio) {
  if (ratio >= 7)   return `<span class="badge aaa">AAA ${ratio.toFixed(1)}</span>`;
  if (ratio >= 4.5) return `<span class="badge aa">AA ${ratio.toFixed(1)}</span>`;
  if (ratio >= 3)   return `<span class="badge a">3:1 ${ratio.toFixed(1)}</span>`;
  return `<span class="badge fail">✗ ${ratio.toFixed(1)}</span>`;
}

function safe(hex) {
  return hex && /^#[0-9a-fA-F]{3,8}$/.test(hex) ? hex.slice(0, 7) : null;
}

function swatch(fg, bg, label, extra = '') {
  const safeF = safe(fg);
  const safeB = safe(bg);
  const style = [
    safeF ? `color:${safeF}` : '',
    safeB ? `background:${safeB}` : '',
  ].filter(Boolean).join(';');
  const ratio = safeF && safeB ? contrastRatio(safeF, safeB) : null;
  const badge = ratio ? wcagBadge(ratio) : '';
  return `<span class="swatch" style="${style}" title="${fg ?? '—'}">${label}</span>${badge}${extra}`;
}

function fontIcon(fontStyle) {
  const icons = [];
  if (fontStyle?.includes('bold'))          icons.push('<b>B</b>');
  if (fontStyle?.includes('italic'))        icons.push('<i>I</i>');
  if (fontStyle?.includes('underline'))     icons.push('<u>U</u>');
  if (fontStyle?.includes('strikethrough')) icons.push('<s>S</s>');
  return icons.length ? `<span class="font-icons">${icons.join('')}</span>` : '';
}

function groupRules(tokenColors) {
  const groups = {
    'Comments & Docs':     [],
    'Strings':             [],
    'Numbers & Constants': [],
    'Keywords':            [],
    'Operators':           [],
    'Functions':           [],
    'Types & Classes':     [],
    'Variables':           [],
    'CSS':                 [],
    'HTML / JSX':          [],
    'Markup (Markdown)':   [],
    'YAML / TOML / JSON':  [],
    'Diff':                [],
    'Regex':               [],
    'Language-Specific':   [],
    'Logging / Tokens':    [],
    'Other':               [],
  };

  const matchers = [
    ['Comments & Docs',     /comment|doc/i],
    ['Strings',             /string|symbol/i],
    ['Numbers & Constants', /number|boolean|constant/i],
    ['Keywords',            /keyword/i],
    ['Operators',           /operator|spread|rest|interpolation|template/i],
    ['Functions',           /function|method|support function/i],
    ['Types & Classes',     /type|class|namespace|inherit/i],
    ['Variables',           /variable|parameter/i],
    ['CSS',                 /css|scss|sass|less|stylus|postcss|pseudo|selector/i],
    ['HTML / JSX',          /html|tag|attribute|entity/i],
    ['Markup (Markdown)',   /markup|heading|bold|italic|list|blockquote|table|link|fenced|strikethrough|checkbox|callout|frontmatter/i],
    ['YAML / TOML / JSON',  /yaml|toml|json|frontmatter/i],
    ['Diff',                /diff|inserted|deleted|changed/i],
    ['Regex',               /regexp|regular expression/i],
    ['Language-Specific',   /python|rust|elixir|ruby|php|go|shell|dockerfile|graphql|ini|vue|svelte|c\+\+|elixir/i],
    ['Logging / Tokens',    /log|token.*info|token.*warn|token.*error|token.*debug|env|preprocessor/i],
  ];

  for (const rule of tokenColors) {
    const name = rule.name ?? '';
    let placed = false;
    for (const [group, re] of matchers) {
      if (re.test(name)) { groups[group].push(rule); placed = true; break; }
    }
    if (!placed) groups['Other'].push(rule);
  }
  return groups;
}

// ── HTML generation ───────────────────────────────────────────────────────────

function renderPalette(palette, editorBg) {
  const rows = Object.entries(palette)
    .filter(([k]) => !k.startsWith('_comment'))
    .map(([k, v]) => {
      const safeV = safe(v);
      if (!safeV) return '';
      const ratio = contrastRatio(safeV, editorBg);
      const bg = safeV;
      const textColor = luminance(hexToRgb(safeV)) > 0.3 ? '#111' : '#fff';
      return `<div class="pal-chip" style="background:${bg};color:${textColor}" title="${k}: ${v}  (contrast on editor: ${ratio.toFixed(2)}:1)">
        <span class="pal-name">${k}</span>
        <span class="pal-hex">${v}</span>
      </div>`;
    }).join('');
  return `<div class="palette-grid">${rows}</div>`;
}

function renderTokenGroup(groupName, rules, editorBg) {
  if (!rules.length) return '';
  const rows = rules.map(rule => {
    const fg = rule.settings?.foreground;
    const fs = rule.settings?.fontStyle ?? '';
    const safeFg = safe(fg);
    const text = safeFg ? `<span style="color:${safeFg};font-weight:${fs.includes('bold') ? 'bold' : 'normal'};font-style:${fs.includes('italic') ? 'italic' : 'normal'};text-decoration:${fs.includes('underline') ? 'underline' : fs.includes('strikethrough') ? 'line-through' : 'none'}">${rule.name ?? '(unnamed)'}</span>` : `<span>${rule.name ?? '(unnamed)'}</span>`;
    const colorCell = safeFg
      ? `<td class="color-cell"><span class="color-dot" style="background:${safeFg}"></span><code>${fg}</code> ${wcagBadge(contrastRatio(safeFg, editorBg))}</td>`
      : `<td class="color-cell dim">—</td>`;
    const fsCell = `<td>${fontIcon(fs)}</td>`;
    const scopes = [rule.scope].flat().filter(Boolean);
    const scopeCell = `<td class="scope-cell"><code>${scopes.join('<br>')}</code></td>`;
    return `<tr><td>${text}</td>${colorCell}${fsCell}${scopeCell}</tr>`;
  }).join('');
  return `
    <h3 class="group-header">${groupName}</h3>
    <table class="token-table">
      <thead><tr><th>Rule Name</th><th>Color</th><th>Style</th><th>Scopes</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>`;
}

function renderSemanticTokens(semanticTokenColors, editorBg) {
  const entries = Object.entries(semanticTokenColors);
  const yamlink = entries.filter(([k]) => k.startsWith('yamlink.'));
  const rest = entries.filter(([k]) => !k.startsWith('yamlink.'));

  function row(key, val) {
    const fg = val?.foreground;
    const safeFg = safe(fg);
    const fs = val?.fontStyle ?? '';
    const colorCell = safeFg
      ? `<td class="color-cell"><span class="color-dot" style="background:${safeFg}"></span><code>${fg}</code> ${wcagBadge(contrastRatio(safeFg, editorBg))}</td>`
      : `<td class="color-cell dim">—</td>`;
    return `<tr><td><code>${key}</code></td>${colorCell}<td>${fontIcon(fs)}</td></tr>`;
  }

  return `
    <h3 class="group-header yamlink-header">⬡ Yamlink Semantic Tokens</h3>
    <table class="token-table">
      <thead><tr><th>Token</th><th>Color</th><th>Style</th></tr></thead>
      <tbody>${yamlink.map(([k, v]) => row(k, v)).join('')}</tbody>
    </table>
    <h3 class="group-header">Language Server Semantic Tokens</h3>
    <table class="token-table">
      <thead><tr><th>Token</th><th>Color</th><th>Style</th></tr></thead>
      <tbody>${rest.map(([k, v]) => row(k, v)).join('')}</tbody>
    </table>`;
}

function renderWorkbench(colors, editorBg) {
  const categories = {
    'Editor':           /^editor\./,
    'Sidebar':          /^sideBar|^list\.|^tree\./,
    'Activity Bar':     /^activityBar/,
    'Tabs':             /^tab\./,
    'Status Bar':       /^statusBar/,
    'Terminal':         /^terminal\./,
    'Git Decorations':  /^gitDecoration/,
    'Input / Button':   /^input|^button|^checkbox|^dropdown/,
    'Menus':            /^menu/,
    'Breadcrumb':       /^breadcrumb/,
    'Minimap':          /^minimap/,
    'Diff':             /^diffEditor/,
    'Suggestions':      /^editorSuggest|^peekView|^quickInput/,
    'Notifications':    /^notification|^info|^warn|^error/,
    'Widgets':          /^widget|^hover|^editorHover/,
    'Title Bar':        /^titleBar/,
    'General':          /./,
  };

  let html = '';
  const covered = new Set();

  for (const [cat, re] of Object.entries(categories)) {
    const entries = Object.entries(colors)
      .filter(([k]) => re.test(k) && !covered.has(k));
    if (!entries.length) continue;
    entries.forEach(([k]) => covered.add(k));

    const chips = entries.map(([k, v]) => {
      const safeV = safe(v);
      if (!safeV) return `<div class="wb-chip dim" title="${k}"><span class="wb-key">${k}</span><span class="wb-val">${v}</span></div>`;
      const textColor = luminance(hexToRgb(safeV)) > 0.35 ? '#111' : '#eee';
      return `<div class="wb-chip" style="background:${safeV};color:${textColor}" title="${k}">
        <span class="wb-key">${k.replace(/\./g, '.<wbr>')}</span>
        <span class="wb-val">${v}</span>
      </div>`;
    }).join('');

    html += `<h3 class="group-header">${cat}</h3><div class="wb-grid">${chips}</div>`;
  }
  return html;
}

function buildThemeSection(t, data) {
  const editorBg = data.colors['editor.background'] ?? '#000';
  const editorFg = data.colors['editor.foreground'] ?? '#fff';
  const groups = groupRules(data.tokenColors);

  const tokenHtml = Object.entries(groups)
    .map(([gname, rules]) => renderTokenGroup(gname, rules, editorBg))
    .join('');

  return `
  <section class="theme-section ${t.dark ? 'dark' : 'light'}" id="${t.id}">
    <div class="theme-header" style="background:${editorBg};color:${editorFg}">
      <h2>${t.label}</h2>
      <div class="theme-meta">
        ${data.tokenColors.length} token rules ·
        ${Object.keys(data.semanticTokenColors ?? {}).length} semantic tokens ·
        ${Object.keys(data.colors).length} workbench keys ·
        ${Object.keys(data.$colorPalette).filter(k => !k.startsWith('_comment')).length} palette entries
      </div>
    </div>

    <div class="tabs">
      <button class="tab-btn active" onclick="switchTab(this,'tokens-${t.id}')">Token Rules</button>
      <button class="tab-btn" onclick="switchTab(this,'semantic-${t.id}')">Semantic Tokens</button>
      <button class="tab-btn" onclick="switchTab(this,'palette-${t.id}')">Palette</button>
      <button class="tab-btn" onclick="switchTab(this,'workbench-${t.id}')">Workbench</button>
    </div>

    <div class="tab-panel active" id="tokens-${t.id}">
      ${tokenHtml}
    </div>
    <div class="tab-panel" id="semantic-${t.id}">
      ${renderSemanticTokens(data.semanticTokenColors ?? {}, editorBg)}
    </div>
    <div class="tab-panel" id="palette-${t.id}">
      ${renderPalette(data.$colorPalette, editorBg)}
    </div>
    <div class="tab-panel" id="workbench-${t.id}">
      ${renderWorkbench(data.colors, editorBg)}
    </div>
  </section>`;
}

// ── Main ─────────────────────────────────────────────────────────────────────

const themeSections = THEMES.map(t => buildThemeSection(t, loadTheme(t.file))).join('\n');

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Yamlink — Theme Simulation</title>
<style>
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; font-size: 13px; background: #0e0f11; color: #d0d4da; }
  a { color: #7dbeab; }

  /* Nav */
  nav { position: sticky; top: 0; z-index: 100; background: #0e0f11; border-bottom: 1px solid #252830;
        display: flex; gap: 8px; padding: 10px 20px; }
  nav a { color: #aab5c0; text-decoration: none; padding: 4px 12px; border-radius: 4px; font-size: 12px; }
  nav a:hover { background: #1e2228; color: #fff; }
  .nav-title { font-weight: 600; color: #e0e4ea; margin-right: 16px; }

  /* Theme sections */
  .theme-section { border-bottom: 2px solid #252830; }
  .theme-header { padding: 24px 28px 20px; border-bottom: 1px solid rgba(255,255,255,0.08); }
  .theme-header h2 { font-size: 22px; font-weight: 600; margin-bottom: 6px; }
  .theme-meta { font-size: 11px; opacity: 0.6; }

  /* Tabs */
  .tabs { display: flex; gap: 4px; padding: 12px 20px 0; background: inherit; border-bottom: 1px solid rgba(255,255,255,0.08); }
  .theme-section.light .tabs { background: #f2f5f8; border-bottom-color: rgba(0,0,0,0.1); }
  .tab-btn { background: none; border: none; cursor: pointer; padding: 8px 16px; font-size: 12px; border-radius: 4px 4px 0 0; color: inherit; opacity: 0.5; }
  .tab-btn.active { opacity: 1; border-bottom: 2px solid currentColor; }
  .tab-panel { display: none; padding: 20px 24px; }
  .tab-panel.active { display: block; }

  /* Badge */
  .badge { font-size: 10px; font-weight: 700; padding: 1px 5px; border-radius: 3px; margin-left: 4px; }
  .badge.aaa { background: #1a4a2e; color: #6fe09b; }
  .badge.aa  { background: #1e3a4a; color: #6bbfe0; }
  .badge.a   { background: #3a3a1a; color: #d0c040; }
  .badge.fail{ background: #4a1a1a; color: #e06060; }

  /* Group header */
  .group-header { font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase;
                  opacity: 0.5; margin: 24px 0 8px; padding-bottom: 4px; border-bottom: 1px solid rgba(255,255,255,0.06); }
  .group-header.yamlink-header { color: #E7A85A; opacity: 1; }

  /* Token table */
  .token-table { width: 100%; border-collapse: collapse; font-size: 12px; margin-bottom: 8px; }
  .token-table th { text-align: left; padding: 4px 8px; opacity: 0.4; font-weight: 600; font-size: 10px; letter-spacing: 0.06em; text-transform: uppercase; }
  .token-table td { padding: 4px 8px; vertical-align: top; border-bottom: 1px solid rgba(255,255,255,0.04); }
  .theme-section.light .token-table td { border-bottom-color: rgba(0,0,0,0.05); }
  .token-table tr:hover td { background: rgba(255,255,255,0.03); }
  .theme-section.light .token-table tr:hover td { background: rgba(0,0,0,0.03); }
  .color-cell { white-space: nowrap; }
  .color-cell.dim { opacity: 0.3; }
  .color-dot { display: inline-block; width: 10px; height: 10px; border-radius: 50%; margin-right: 4px; vertical-align: middle; }
  .scope-cell code { font-family: 'SF Mono', Consolas, monospace; font-size: 10px; opacity: 0.6; }
  .font-icons { font-size: 10px; font-weight: 700; display: flex; gap: 3px; }

  /* Palette */
  .palette-grid { display: flex; flex-wrap: wrap; gap: 8px; padding: 8px 0; }
  .pal-chip { display: flex; flex-direction: column; padding: 8px 12px; border-radius: 6px; min-width: 130px; font-size: 11px; cursor: default; }
  .pal-name { font-weight: 600; margin-bottom: 2px; }
  .pal-hex { font-family: monospace; opacity: 0.8; }

  /* Workbench */
  .wb-grid { display: flex; flex-wrap: wrap; gap: 6px; padding: 8px 0 16px; }
  .wb-chip { display: flex; flex-direction: column; padding: 6px 10px; border-radius: 4px; font-size: 10px; min-width: 180px; max-width: 260px; word-break: break-word; cursor: default; }
  .wb-chip.dim { opacity: 0.4; border: 1px dashed #444; }
  .wb-key { font-family: monospace; font-size: 10px; word-break: break-all; margin-bottom: 2px; }
  .wb-val { font-weight: 600; }
  wbr::after { content: '​'; }
</style>
</head>
<body>

<nav>
  <span class="nav-title">Yamlink — Theme Simulation</span>
  ${THEMES.map(t => `<a href="#${t.id}">${t.label}</a>`).join('')}
</nav>

${themeSections}

<script>
function switchTab(btn, panelId) {
  const section = btn.closest('.theme-section');
  section.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  section.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById(panelId).classList.add('active');
}
</script>
</body>
</html>`;

const outPath = join(root, 'YAMLINK-THEME-SIMULATION.html');
writeFileSync(outPath, html, 'utf8');

const totalRules = THEMES.reduce((s, t) => {
  const d = loadTheme(t.file);
  return s + d.tokenColors.length;
}, 0);

console.log(`Simulation written to YAMLINK-THEME-SIMULATION.html`);
console.log(`Covers ${THEMES.length} themes, ${totalRules} token rules total`);
