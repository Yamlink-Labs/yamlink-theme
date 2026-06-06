# Yamlink Night — Authoritative Color Reference

**Mood:** Sharp, deep, focused. The flagship dark variant. Neutral-warm substrate with vivid semantic accents.

This document is the single source of truth for every color in Yamlink Night. Values here govern the theme JSON, test expectations, and any future tooling.

---

## Semantic 4-Hue System

The core grammar. Hue meanings are fixed — only lightness/saturation shift by variant.

| Role | Name | Hex | Semantic meaning |
|---|---|---|---|
| Connection | `mint` | `#C5FFBF` | Links, strings, backlinks, living data, positive/connected states |
| Structure / Schema | `pink` | `#FF429F` | Object keys, frontmatter keys, schema markers, structural emphasis |
| Identity / Definition | `lavender` | `#C49BF0` | Types, classes, function names, note IDs, declarations |
| Logic / Flow | `amber` | `#E7A85A` | Heading 1, `!view` blocks, query keywords, warnings, find match |

### Mint — Connection (`#C5FFBF`)

- Strings (all languages)
- JSON values
- YAML / frontmatter values
- Markdown links and wikilinks (`yamlink.link`, `yamlink.graph.edge`)
- Diff inserted text
- Terminal ANSI Green
- Git added / untracked
- Diff editor inserted backgrounds (low opacity)
- Debug: string values

### Pink — Structure / Schema (`#FF429F`)

- Object literal keys
- JSON keys (levels 0–1)
- YAML / frontmatter keys
- Spread and rest operators (bold)
- Markdown heading 2, table headers
- Diff deleted text
- Shell pipe and redirect operators
- INI section headers, TOML keys and table headers
- `yamlink.schema.key` semantic token
- `parameter.declaration`, `property.declaration` semantic tokens
- Terminal ANSI Magenta
- Activity bar badge, extension badge
- Log error, debug breakpoint foreground
- Diff / merge editor removed backgrounds (low opacity)

### Lavender — Identity / Definition (`#C49BF0`)

- Types, classes, namespaces
- Function definitions and calls
- Object properties
- Variable declarations
- HTML tags and attributes
- CSS class / ID selectors and pseudo-selectors
- TypeScript type parameters, access modifiers
- GraphQL types, shell variables
- Markdown heading 3
- `yamlink.id` semantic token
- Terminal ANSI Blue
- Activity bar foreground, status bar remote item, button background

### Amber — Logic / Flow (`#E7A85A`)

- Markdown heading 1
- `yamlink.view.block` semantic token (bold)
- `yamlink.query.keyword`, `yamlink.query.operator` semantic tokens
- Editor warnings (squiggles, overview ruler)
- Testing icon: queued state
- Status bar debugging background
- Editor find match border
- List highlight foreground
- Debug pause icon, `editorLightBulb.foreground`

---

## Secondary Hues

Support the 4-hue core. Must never overpower it.

| Role | Name | Hex |
|---|---|---|
| Support / Navigation / UI focus | `teal` | `#5ECFBE` |
| Warm accent / Date / Heading 6 | `orange` | `#E67D61` |

### Teal — Support and Navigation (`#5ECFBE`)

- Markdown inline code
- Interpolation and template expressions
- Escape characters
- CSS property names and custom properties
- YAML anchors / aliases
- Shell builtins
- Rust macros, C/C++ preprocessor
- `yamlink.tag` semantic token
- Editor cursor, active tab border, progress bar
- Editor info/hint squiggles and overview ruler
- Autocomplete widget highlight, hover widget highlight
- Debug: start, continue, step, restart icons
- Testing: run action, passed icon
- Radio / settings: active state

### Orange — Warm Accent (`#E67D61`)

Used sparingly:
- `yamlink.date` semantic token
- Markdown heading 6

---

## Extended Palette

Satellite hues that live in `$colorPalette` and serve specific roles.

| Name | Hex | Role |
|---|---|---|
| `keyword` | `#FFB86C` | Keywords, control flow, operators, Dockerfile instructions, warnings |
| `number` | `#FF8C69` | Numbers, booleans, constants, CSS property values |
| `lavender-dim` | `#9D7CD8` | Storage modifiers (`var`/`const`/`let`), SCSS at-rules, access modifiers |
| `soft-pink` | `#FF6B8A` | Language variables (`this`/`self`/`cls`), CSS units, error UI surfaces |
| `pink-dark` | `#B03070` | HTML/JSX tag angle brackets, unverified breakpoint icons |
| `teal-bright` | `#B4F0E8` | Regexp string body, terminal bright ANSI Cyan |
| `pink-hot` | `#E85580` | Custom / unrecognized HTML tags, JSX component tags |
| `error` | `#FF4A6A` | Invalid tokens, error squiggles, ANSI Red, debug stop, testing failed |

**Note on `keyword` vs `pink`:** The spec nominally maps "flow/logic" to Pink, but Night uses a deliberate two-tier split:
- `keyword` (`#FFB86C`) = calm, warm flow (keywords, operators)
- `pink` (`#FF429F`) = sharp structural emphasis (object keys, schema markers, deletions)

---

## Neutral Ladder — Background Stack

Six steps from deepest chrome to brightest inline highlight.

| Step | Hex | Primary uses |
|---|---|---|
| `bg-deepest` | `#0F1011` | Activity bar, title bar, status bar, input/dropdown backgrounds, debug toolbar |
| `bg-base` | `#151617` | Editor, terminal, panels, minimap, breadcrumb picker |
| `bg-elevated` | `#1C1D1F` | Widgets, menus, tooltips, floating popups, bracket match background |
| `bg-hover` | `#222427` | List hover, drag-drop targets, sticky scroll hover, secondary button |
| `bg-active` | `#2B2D31` | Tree indent guides, list selection, menu selection, widget borders |
| `bg-highlight` | `#35383D` | Inline chat region highlight, bracket pair guide steps 4–6 |

### Off-Ladder Interpolated Values

Micro-separation values used in specific surfaces (not in `$colorPalette`):

| Surface | Hex |
|---|---|
| Tab bar (`editorGroupHeader.tabsBackground`) | `#131517` |
| Inactive tabs (`tab.inactiveBackground`) | `#131517` |
| Sidebar body (`sideBar.background`) | `#141618` |
| Sidebar section headers / breadcrumbs | `#1A1C1F` |
| Active tab (`tab.activeBackground`) | `#1C1F22` |
| Suggest widget / peek editor | `#202226` |
| Line highlight (`editor.lineHighlightBackground`) | `#202226` |
| Inactive list selection | `#252A2F` |

---

## Text Hierarchy

| Role | Hex |
|---|---|
| Primary (editor text) | `#E6E8EB` |
| Secondary (sidebar, labels, status bar) | `#9EA3AA` |
| Muted (comments, breadcrumbs, code lens) | `#666B72` |
| Faint (line numbers, indent guides, ghost text) | `#40454C` |

---

## Border Hierarchy

| Role | Name | Hex |
|---|---|---|
| Group separators, title bar | `border-deep` | `#0B0C0D` |
| Input, dropdown | `border-base` | `#121416` |
| Panel dividers | `border-light` | `#222427` |
