# Yamlink Dawn — Authoritative Color Reference

**Mood:** Crisp, neutral, analytical. The light variant with editorial discipline — neutral grays instead of sugary creams. Ink weight over pastel softness.

**Current Dawn direction:** stronger role separation in Yamlink-heavy Markdown. Wikilinks should read darker than frontmatter values, tags should not disappear into generic support hues, and dates need a firmer accent than the earlier warm-brown treatment.

This document is the single source of truth for every color in Yamlink Dawn. Values here govern the theme JSON, test expectations, and any future tooling.

---

## Semantic 4-Hue System

The core grammar. Hue meanings are identical to Night and Ghost — only lightness/saturation shift for the light surface.

| Role | Name | Hex | Semantic meaning |
|---|---|---|---|
| Connection | `mint` | `#007A65` | Base connection family for strings, backlinks, living data, and positive/connected states |
| Structure / Schema | `pink` | `#C41961` | Object keys, frontmatter keys, schema markers, structural emphasis |
| Identity / Definition | `lavender` | `#5A3F99` | Types, classes, function names, note IDs, declarations |
| Logic / Flow | `amber` | `#75470C` | Heading 1, `!view` blocks, query keywords, warnings, find match |

### Mint — Connection (`#007A65`)

- Strings (all languages)
- JSON values
- YAML / frontmatter values, using the inkier Dawn value mint `#2B7268`
- Graph edges (`yamlink.graph.edge`)
- Diff inserted text
- Terminal ANSI Green
- Git added / untracked
- Diff editor inserted backgrounds (low opacity)
- Debug: string values

**Dawn note:** wikilinks should not share the same value as frontmatter content. Dawn keeps connection semantics in the mint family, but gives wikilinks a deeper inked value `#003A30` so links remain structurally distinct inside note-heavy Markdown.

### Pink — Structure / Schema (`#C41961`)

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

### Lavender — Identity / Definition (`#5A3F99`)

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

### Amber — Logic / Flow (`#75470C`)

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
| Support / Navigation / UI focus | `teal` | `#1E6661` |
| Warm accent / Heading 6 | `orange` | `#6F402D` |

### Teal — Support and Navigation (`#1E6661`)

- Markdown inline code
- Interpolation and template expressions
- Escape characters
- CSS property names and custom properties
- YAML anchors / aliases
- Shell builtins
- Rust macros, C/C++ preprocessor
- Editor cursor, active tab border, progress bar
- Editor info/hint squiggles and overview ruler
- Autocomplete widget highlight, hover widget highlight
- Debug: start, continue, step, restart icons
- Testing: run action, passed icon
- Radio / settings: active state

### Lavender Accent Roles

Dawn now uses a tighter lavender family for Yamlink identity-adjacent surfaces that were getting lost in teal:

- `yamlink.tag` semantic token: `#563AA8`
- Yamlink tag chrome / pills: border `#8A70DF`
- `yamlink.date` semantic token: `#6F49C4`

This keeps tags and dates visibly separate from frontmatter values while still feeling native to the Dawn palette.

### Orange — Warm Accent (`#6F402D`)

Used sparingly:
- Markdown heading 6

Orange remains available as a warm editorial accent, but it is no longer the preferred Dawn date color because it did not contrast strongly enough against the light neutral substrate.

---

## Extended Palette

Satellite hues that live in `$colorPalette` and serve specific roles.

| Name | Hex | Role |
|---|---|---|
| `keyword` | `#5F3B0B` | Keywords, control flow, operators, Dockerfile instructions, warnings |
| `number` | `#94533A` | Numbers, booleans, constants, CSS property values |
| `lavender-dim` | `#8A6BE0` | Storage modifiers (`var`/`const`/`let`), SCSS at-rules, access modifiers |
| `soft-pink` | `#CC2070` | Language variables (`this`/`self`/`cls`), CSS units, error UI surfaces |
| `pink-dark` | `#8E2E55` | HTML/JSX tag angle brackets, unverified breakpoint icons |
| `teal-bright` | `#2A8579` | Regexp string body, terminal bright ANSI Cyan |
| `pink-hot` | `#BB2060` | Custom / unrecognized HTML tags, JSX component tags |
| `error` | `#D6455D` | Invalid tokens, error squiggles, ANSI Red, debug stop, testing failed |

**Dawn-only reserved entries** (currently unused in token rules):

| Name | Hex | Status |
|---|---|---|
| `cyan` | `#2E706B` | Reserved — not yet assigned to any scope |
| `pink-light` | `#E0558A` | Reserved — not yet assigned to any scope |

These should either be assigned a role or removed from the palette before the next significant version.

---

## Neutral Ladder — Background Stack

Six steps from deepest chrome to brightest inline highlight. Dawn runs light — deepest is the darkest neutral, base is the main content surface.

| Step | Hex | Primary uses |
|---|---|---|
| `bg-deepest` | `#E8EDF2` | Activity bar, title bar, status bar, input/dropdown backgrounds, debug toolbar |
| `bg-base` | `#F2F5F8` | Editor, terminal, panels, minimap, breadcrumb picker |
| `bg-elevated` | `#EEF4FA` | Widgets, menus, tooltips, floating popups, bracket match background |
| `bg-hover` | `#E5EFF9` | List hover, drag-drop targets, sticky scroll hover, secondary button |
| `bg-active` | `#DDE4EB` | Tree indent guides, list selection, menu selection, widget borders |
| `bg-highlight` | `#D2DAE3` | Inline chat region highlight, bracket pair guide steps 4–6 |

**Dawn off-ladder note:** Dawn does not insert extra tab bar / sidebar interpolated steps the way Night does — it uses the ladder steps directly for those surfaces.

---

## Text Hierarchy

Dawn must never drift into cream, pastel, or café styling. Text values use cool neutral grays with adequate ink weight.

| Role | Hex |
|---|---|
| Primary (editor text) | `#151A1F` |
| Secondary (sidebar, labels, status bar) | `#202933` |
| Muted (comments, breadcrumbs, code lens) | `#36414D` |
| Faint (line numbers, indent guides, ghost text) | `#55616E` |

---

## Border Hierarchy

| Role | Name | Hex |
|---|---|---|
| Group separators, title bar | `border-deep` | `#C6CFD8` |
| Input, dropdown | `border-base` | `#D0D8E0` |
| Panel dividers | `border-light` | `#DDE4EA` |

---

## Dawn Quality Gates

Before any Dawn change ships, verify:

- no cream, shell, café, or pastel wash in any surface
- no dark left rail that breaks surface uniformity (benches stay in the same family as the editor)
- type contrast pops clearly against the neutral substrate
- accent colors feel like ink, not candy
- WCAG 4.5:1 minimum contrast on all critical surfaces (run `npm run validate`)
