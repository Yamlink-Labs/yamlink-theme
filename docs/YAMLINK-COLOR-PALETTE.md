# Yamlink Color Palette Reference

This document is the authoritative hex-value record for every named color in the Yamlink theme family.
It bridges the semantic system defined in `YAMLINK-IMPLEMENTATION-SPEC.md` and `YAMLINK-THEME-PRODUCT.md`
with the actual values shipped in the three theme JSON files.

---

## Core 4-Hue System

These are the fixed semantic anchors. Meaning never changes across variants — only lightness and saturation shift.

| Role | Palette name | Night | Dusk | Dawn |
|---|---|---|---|---|
| Connection | `mint` | `#C5FFBF` | `#B5F5EC` | `#007A65` |
| Flow / Logic | `pink` | `#FF429F` | `#F07BB0` | `#C41961` |
| Identity / Definition | `lavender` | `#C49BF0` | `#C0ADEB` | `#5A3F99` |
| Structure / Schema | `amber` | `#E7A85A` | `#D3A164` | `#75470C` |

### Mint — Connection

Saturated green-mint. Signals living data, links, and inserted/positive states.

Used for:
- Strings (all languages)
- JSON values
- YAML / frontmatter values
- Markdown links
- Diff inserted text
- `yamlink.link` and `yamlink.graph.edge` semantic tokens
- Terminal ANSI Green
- Git added / untracked
- Diff editor inserted backgrounds (at low opacity)
- Debug expressions: string values

### Pink — Flow / Logic

Hot magenta-pink. Signals execution, emphasis, and key structural markers.

Used for:
- Spread and rest operators (bold)
- Object literal keys
- JSON keys (levels 0–1)
- YAML / frontmatter keys (**see spec note below**)
- Markdown heading 2
- Table headers
- Diff deleted text
- Shell pipe and redirect operators
- INI section headers
- TOML keys and table headers
- `yamlink.schema.key` semantic token (**see spec note below**)
- `parameter.declaration` and `property.declaration` semantic tokens
- Terminal ANSI Magenta
- Activity bar badge, extension badge
- Log error, debug breakpoint foreground
- Diff / merge editor removed backgrounds (at low opacity)

### Lavender — Identity / Definition

Soft violet. Signals naming, ontology, and structural declarations.

Used for:
- Types, classes, namespaces
- Function definitions and calls
- Object properties
- Variable declarations
- HTML tags and attributes
- CSS class / ID selectors and pseudo-selectors
- TypeScript type parameters, access modifiers
- GraphQL types
- Shell variables
- Markdown heading 3
- `yamlink.id` semantic token
- Terminal ANSI Blue
- Activity bar foreground, status bar remote item, button background

### Amber — Structure / Parameters

Warm ochre-orange. Signals metadata, schema fields, and warnings.

Used for:
- Markdown heading 1
- `yamlink.view.block` semantic token (bold)
- `yamlink.query.keyword` and `yamlink.query.operator` semantic tokens
- Editor warnings (squiggles, overview ruler)
- Testing icon: queued state
- Status bar debugging background
- Editor find match border
- List highlight foreground
- Debug pause icon
- `editorLightBulb.foreground`

---

## Secondary Utility Hues

These hues support the 4-hue core. They must never overpower it.

| Role | Palette name | Night | Dusk | Dawn |
|---|---|---|---|---|
| Support / Navigation / UI focus | `teal` | `#5ECFBE` | `#5DD8CA` | `#1E6661` |
| Warm accent / Date / Heading 6 | `orange` | `#E67D61` | `#D88C70` | `#6F402D` |

### Teal — Support and Navigation

Cyan-teal. The shell focus and UI utility hue. Must never displace mint as the connection hue.

Used for:
- Markdown inline code (in lieu of Mint — **see spec note below**)
- Interpolation and template expressions
- Escape characters
- CSS property names and custom properties
- YAML anchors / aliases
- Shell builtins
- Rust macros, C/C++ preprocessor
- `yamlink.tag` semantic token
- Editor cursor
- Active tab border
- Progress bar
- Editor info/hint squiggles and overview ruler
- Autocomplete widget highlight
- Hover widget highlight
- Debug: start, continue, step, restart icons
- Testing: run action, passed icon
- Radio / settings: active state

### Orange — Warm Accent

Used sparingly. Primarily for Yamlink date fields and Markdown heading 6.

Used for:
- `yamlink.date` semantic token
- Markdown heading 6

---

## Extended Palette — Satellite Hues

These hues exist in `$colorPalette` and are actively used in token rules and UI colors,
but are not formally defined in the spec. Each entry below documents what it currently does
and what formal role it should be given.

| Palette name | Night | Dusk | Dawn | Current function |
|---|---|---|---|---|
| `keyword` | `#FFB86C` | `#E8BC7B` | `#5F3B0B` | Keywords, operators, warnings, Dockerfile instructions |
| `number` | `#FF8C69` | `#E59B7A` | `#94533A` | Numbers, booleans, constants, CSS property values |
| `lavender-dim` | `#9D7CD8` | `#A88BD6` | `#8A6BE0` | Storage modifiers, SCSS at-rules, access modifiers |
| `soft-pink` | `#FF6B8A` | `#E58FA8` | `#CC2070` | Language variables (this/self), CSS units, error UI |
| `pink-dark` | `#B03070` | `#AA5490` | `#8E2E55` | HTML tag punctuation, unverified breakpoints |
| `teal-bright` | `#B4F0E8` | `#B9E5DE` | `#2A8579` | Regexp strings |
| `pink-hot` | `#E85580` | `#E07090` | `#BB2060` | Custom / unrecognized HTML tags |
| `error` | `#FF4A6A` | `#F05070` | `#D6455D` | Errors, invalid tokens, ANSI Red |

### `keyword` — the real "flow" workhorse

Despite the spec mapping Pink to keywords and control flow, the themes use `_keyword` (a warm orange)
for `keyword`, `keyword.control`, logical operators, and warnings. This means `_keyword` is
functionally playing the "flow/logic" role from the spec at the warm-orange end of the spectrum,
while Pink (`#FF429F`) handles structural markers and emphasis. Treat this as a deliberate
split of the spec's "Pink = flow" intent into two intensities:

- `keyword` = calm, warm flow (keywords, operators, warnings)
- `pink` = sharp, hot emphasis (object keys, schema markers, deletions)

### `number` — constant / literal hue

A warm coral-orange distinct from `keyword`. Signals literal values: numerics, booleans,
CSS property values, Python format placeholders.

### `lavender-dim` — modifier / secondary identity

A desaturated, darker version of `lavender`. Used for storage modifiers (`var`, `const`, `let`),
SCSS at-rule keywords, and TypeScript / C++ access modifiers. Communicates "meta/modifier" at
lower emphasis than the full lavender identity hue.

### `soft-pink` — language variables and UI errors

A lighter, warmer pink. Used for language-reference variables (`this`, `self`, `cls`), CSS units,
regexp group punctuation, and error UI surfaces (list error foreground, debug console error,
bright ANSI Red). Distinct from `error` because it is not a severity indicator in code —
it is more of a "language-special / UI danger-adjacent" signal.

### `pink-dark` — structural punctuation

A dark magenta. Used only for HTML/JSX tag angle brackets (`<` `>`) and unverified breakpoint icons.
Quieter than `pink` but same hue family — it recedes without going neutral.

### `teal-bright` — regex highlight

A very light teal. Used only for regexp string body and terminal bright ANSI Cyan. Lighter
variant of `teal` for contexts where full teal would dominate.

### `pink-hot` — component / unrecognized tag emphasis

A vibrant hot pink between `pink` and `soft-pink`. Used for custom/unrecognized HTML tags and
JSX component tags — a signal that this tag is non-standard without using error red.

### `error` — severity red

Pure error signal. Used for invalid tokens, editor error squiggles, ANSI Red, debug stop icon,
testing failed icon. Functionally separate from `pink` even though they share a hue family.

---

## Neutral Ladder and Background Usage

The six-step neutral scale. Every surface, chrome, and text value in the workbench derives from this.

| Step | Night | Dusk | Dawn |
|---|---|---|---|
| `bg-deepest` | `#0F1011` | `#0A1211` | `#E8EDF2` |
| `bg-base` | `#151617` | `#141D1C` | `#F2F5F8` |
| `bg-elevated` | `#1C1D1F` | `#1A2624` | `#EEF4FA` |
| `bg-hover` | `#222427` | `#21302E` | `#E5EFF9` |
| `bg-active` | `#2B2D31` | `#293B39` | `#DDE4EB` |
| `bg-highlight` | `#35383D` | `#334947` | `#D2DAE3` |

### `bg-deepest` — Chrome frames

The outermost shell layer. Used wherever the background should recede behind everything else.

Used for:
- `activityBar.background`
- `titleBar.activeBackground` / `titleBar.inactiveBackground`
- `statusBar.background` / `statusBar.noFolderBackground`
- `panelSectionHeader.background`
- `input.background` / `dropdown.background` / `dropdown.listBackground`
- `debugToolBar.background` / `debugExceptionWidget.background`
- `debugView.stateLabelBackground`
- `notebook.editorBackground`
- `notificationCenterHeader.background` / `notifications.background`
- `chat.slashCommandBackground` / `inlineChatInput.background`
- `peekViewTitle.background`

### `bg-base` — Main content areas

The primary working surface. Editor, terminal, and panels all sit here.

Used for:
- `editor.background` / `editorPane.background` / `editorGutter.background`
- `terminal.background` / `terminalCursor.background` / `editorCursor.background`
- `panel.background` / `panelTitle.activeBorder` (transparent against base)
- `peekViewResult.background`
- `breadcrumbPicker.background`
- `minimap.background`
- `sideBarStickyScroll.background`
- `multiDiffEditor.headerBackground`
- `commandCenter.background`
- `quickInputTitle.background`
- `editorFold.background` (at low opacity)

### `bg-elevated` — Floating surfaces

Widgets, menus, tooltips, and popups that float above the base layer.

Used for:
- `editorWidget.background` / `editorMarkerNavigation.background`
- `menu.background`
- `walkThrough.embeddedEditorBackground`
- `textBlockQuote.background` / `textCodeBlock.background`
- `editorBracketMatch.background`
- `checkbox.background` / `radio.inactiveBackground`
- `settings.dropdownBackground` / `settings.numberInputBackground` / `settings.textInputBackground`
- `quickInput.background`
- `inlineChat.background`
- `notebook.cellStatusBarItemHoverBackground`
- `tab.unfocusedHoverBackground`
- `statusBarItem.hoverBackground` / `statusBarItem.prominentBackground`
- `peekView.border` (Night uses `#31353A` = between bg-active and bg-highlight)

### `bg-hover` — Hover and drop states

The lightest interactive feedback layer. Applied on pointer hover and drag-drop targets.

Used for:
- `list.hoverBackground`
- `list.dropBackground` / `sideBar.dropBackground` / `editorGroup.dropBackground`
- `editorStickyScrollHover.background`
- `button.secondaryBackground`
- `toolbar.activeBackground` / `toolbar.hoverBackground`

### `bg-active` — Selections and structural guides

The selected/active state for lists, trees, and persistent structural chrome.

Used for:
- `tree.indentGuidesStroke`
- `list.focusBackground` / `list.activeSelectionBackground`
- `menubar.selectionBackground` / `menu.selectionBackground`
- `commandCenter.border`
- `diffEditor.diagonalFill`
- `tab.lastPinnedBorder`
- `widget.border` / `testing.peekBorder`
- `settings.*Border` inputs
- `editorBracketMatch.border` (Dusk uses `_text-faint`)

### `bg-highlight` — Focused inline state

The brightest neutral step. Used only where an element needs maximum neutral contrast within the shell.

Used for:
- `inlineChat.regionHighlight`
- `editorBracketPairGuide.background*` series (steps 4–6 in the sequence)

---

### Off-ladder interpolated values

Each theme uses a handful of values that fall *between* official ladder steps for specific surfaces.
These are not in `$colorPalette` but appear in the `colors` section. They exist to add micro-separation
in areas that would otherwise look flat.

| Surface area | Night | Dusk | Dawn |
|---|---|---|---|
| Tab bar background (`editorGroupHeader.tabsBackground`) | `#131517` | `#101918` | *(uses bg-deepest)* |
| Inactive tabs (`tab.inactiveBackground`) | `#131517` | `#101918` | *(uses bg-deepest)* |
| Sidebar body (`sideBar.background`) | `#141618` | `#121B1A` | *(uses bg-base)* |
| Sidebar section headers / breadcrumbs | `#1A1C1F` | `#1A2624` (= bg-elevated) | *(uses bg-elevated)* |
| Active tab (`tab.activeBackground`) | `#1C1F22` | `#1C2826` | *(uses bg-elevated)* |
| Suggest / hover widget (`editorSuggestWidget.background`) | `#202226` | `#1E2D2B` | *(uses bg-elevated)* |
| Peek editor (`peekViewEditor.background`) | `#202226` | `#1E2D2B` | *(uses bg-elevated)* |
| Line highlight (`editor.lineHighlightBackground`) | `#202226` | `#242B32` | *(uses bg-elevated)* |
| Inactive list selection | `#252A2F` | `#2A3138` | *(uses bg-hover)* |

The Night and Dusk variants insert a visible step between `bg-deepest` and `bg-base` specifically
for the tab bar and sidebar, giving those surfaces a distinct register without adding a formal
seventh ladder step.

---

### Text hierarchy

| Role | Night | Dusk | Dawn |
|---|---|---|---|
| Primary (editor text) | `#E6E8EB` | `#DFF4F0` | `#151A1F` |
| Secondary (sidebar, labels, status bar) | `#9EA3AA` | `#8FB8B3` | `#202933` |
| Muted (comments, breadcrumbs, code lens) | `#666B72` | `#6B9490` | `#36414D` |
| Faint (line numbers, indent guides, ghost text) | `#40454C` | `#3C5553` | `#55616E` |

### Border hierarchy

| Role | Night | Dusk | Dawn |
|---|---|---|---|
| Deep (`border-deep` — group separators, title bar) | `#0B0C0D` | `#080E0D` | `#C6CFD8` |
| Base (`border-base` — input, dropdown) | `#121416` | `#101918` | `#D0D8E0` |
| Light (`border-light` — panel dividers) | `#222427` | `#21302E` | `#DDE4EA` |

---

## Spec vs. Implementation Discrepancies

These are places where the themes diverge from the stated spec. They are not necessarily wrong —
but they need a deliberate resolution, not silent drift.

### 1. YAML / frontmatter keys use Pink, not Amber

**Spec says:** `YAML/frontmatter keys → Amber`

**Theme does:** YAML/frontmatter keys → `#FF429F` (Pink)

This applies to `entity.name.tag.yaml`, `support.type.property-name.yaml`, and related scopes.
It also applies to `yamlink.schema.key`, which the spec maps to Amber but the theme maps to Pink.

Resolution options:
- **Accept Pink** for keys as intentional: keys are structural emphasis markers, Pink's hot character draws the eye. Update the spec to say "schema keys = Pink".
- **Move to Amber**: aligns the spec, makes frontmatter look more like metadata/structure, reduces the load on Pink.

### 2. Keywords use `_keyword` (warm orange), not Pink

**Spec says:** `Pink = keywords, control flow, operators`

**Theme does:** keywords → `#FFB86C` (`_keyword`), a warm amber-orange distinct from Pink

Pink (`#FF429F`) is used for spread/rest, shell pipes, object keys, and markers — not plain keywords.

Resolution: formalize the split. Define `keyword` as "calm flow" and `pink` as "sharp structural emphasis". Update the spec to reflect this two-tier approach.

### 3. Markdown inline code uses Teal, not Mint

**Spec says:** `Inline code → Mint (Mint signals data/connection, inline code is often ID-like)`

**Theme does:** `markup.inline.raw.markdown` → `#5ECFBE` (Teal)

Resolution: either move inline code back to Mint per spec, or formally assign Teal the role of "inline/interactive code" and Mint the role of "link/string data".

### 4. Markdown heading 1 uses Amber, not Mint

**Spec says:** `Heading 1 → Mint`

**Theme does:** Heading 1 → `#E7A85A` (Amber), Heading 2 → `#FF429F` (Pink), Heading 3 → `#C49BF0` (Lavender)

The heading ladder in the spec was Mint → Amber → Lavender. The themes run Amber → Pink → Lavender.
Mint is absent from the heading ladder entirely.

Resolution: either adopt the Amber-first ladder and update the spec, or cycle in Mint for heading 1 as specified.

---

## Dawn-only palette entries

Dawn has two additional palette entries not present in Night or Dusk:

| Name | Value | Current usage |
|---|---|---|
| `cyan` | `#2E706B` | Not used in token rules — appears to be a reserved entry |
| `pink-light` | `#E0558A` | Not used in token rules — appears to be a reserved entry |

These should either be assigned a role and used, or removed from the palette.
