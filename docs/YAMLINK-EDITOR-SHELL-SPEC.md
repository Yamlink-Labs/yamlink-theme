# Yamlink Editor And Shell Implementation Spec

## Purpose

This document defines the concrete implementation rules for Yamlink's editor, shell, and extension UI styling.

It exists to stop three recurring failures:

- treating the VS Code workbench shell and Yamlink webviews as the same surface
- making visual changes without fixed semantic roles
- shipping themes that color code well enough but do not feel unmistakably Yamlink

This spec is the build contract for:

- `Yamlink Night`
- `Yamlink Dusk`
- `Yamlink Dawn`

## Ownership Split

There are two separate styling systems in play.

### 1. VS Code theme JSON owns the workbench and Monaco editor

This includes:

- activity bar
- side bar
- title bar
- tabs
- editor background
- selection
- line highlight
- cursor
- indent guides
- bracket guides
- suggest widget
- hover widget
- peek view
- panels
- menus
- terminal
- notebook shell
- diff and search highlights
- status bar

This layer is implemented in:

- `themes/yamlink-night.json`
- `themes/yamlink-apollo-dusk.json` (being replaced by Ghost)
- `themes/yamlink-dawn.json`

### 2. Yamlink extension code owns Yamlink webviews and custom panels

This includes:

- the `!view` result panels
- table chrome
- table tabs
- toolbar pills and buttons
- search field inside the view panel
- table header rows
- body rows
- relation pills
- empty states
- live status bar inside the panel

This layer is implemented in the Yamlink project, especially:

- [viewPanel.js](C:/Users/javie/Downloads/yamlink/src/features/viewPanel.js)

The current table styling is not primarily a theme problem.
It is a Yamlink webview problem.
The theme can influence it only when the webview CSS uses `--vscode-*` tokens consistently.

## Brand Goal

The Yamlink family must feel like a single product system built for structured Markdown and linked data, not like three generic themes with a shared accent color.

The shell must stay disciplined.
The editor must carry identity.
The Yamlink extension surfaces must visibly reinforce that identity.

## The Yamlink 4-Hue Semantic System

These four hues are the non-negotiable semantic anchors across all themes.
Only luminance and saturation change by variant.

### Mint = Connection

Use for:

- strings
- wikilinks
- backlinks
- graph edges
- inline code
- inserted diffs
- success states
- linked entities inside Yamlink views

### Amber = Logic And Flow

Use for:

- keywords
- operators with emphasis
- control flow
- executable query commands
- active procedural language
- error-adjacent emphasis when pink would be too structural

### Lavender = Identity And Definition

Use for:

- declarations
- type names
- class names
- canonical IDs
- schema node identity
- heading emphasis where Yamlink wants a strong authored feel

### Pink = Structure And Parameters

Use for:

- YAML keys
- frontmatter keys
- parameters
- metadata labels
- object keys
- warning-adjacent structured emphasis

## Hard Rules

### Rule 1: No blue lane

Blue must not function as an independent fifth semantic family.

If a token is currently blue, it must be reassigned into one of:

- mint
- lavender
- amber
- pink

Teal can exist as a support accent only if it behaves as a bridge between mint and shell focus, not as a separate syntax system.

### Rule 2: Backgrounds cannot carry accent hue

Night cannot drift red.
Dusk cannot drift plum.
Dawn cannot drift cream, shell, beige, or pastel café tones.

Base surfaces must remain neutral and disciplined.
Accent hues belong on state, focus, syntax, and Yamlink semantics, not on the substrate.

### Rule 3: Headings color the text, not just the punctuation

Markdown heading scopes must style the full heading text, not only `#`.

### Rule 4: Structure must read as structure

Object keys, YAML keys, frontmatter keys, parameters, and metadata labels should visually belong to the same structural family.

### Rule 5: Linked data must feel alive

Wikilinks, backlinks, IDs, relation pills, inserted diffs, and positive states should clearly feel part of the same system.

## Lighting Models

The same semantic hue roles apply across all themes.
What changes is the lighting model.

### Yamlink Night

Night is:

- high contrast
- sharp
- deep neutral-warm charcoal
- electric in accents, not in backgrounds

Night should feel focused, technical, and modern.

### Yamlink Dusk

Dusk is:

- atmospheric
- smokier
- lower contrast than Night
- visibly different in mood, not just softer

Dusk should feel cinematic and reflective.
It must not read as "Night with the contrast turned down."

### Yamlink Dawn

Dawn is:

- neutral light gray
- editorial
- crisp
- slightly darker than stock bright themes
- never creamy
- never pastel

Dawn should feel like ink on paper, not dessert packaging.

## Workbench Surface Contract

Every theme must implement a complete neutral ladder across the shell.

### Required neutral ladder

Each theme must define a visible separation between:

- deepest
- base
- elevated
- hover
- active
- highlight

The difference must be obvious enough that:

- tabs are readable against the title and editor shell
- menus have distinct hover and selection states
- activity bar, side bar, editor, panel, and status bar do not collapse into one flat wash
- light theme elevation is visible without looking tinted

### Shell areas that must stay in the same family

The following surfaces must read as one coherent system within each theme:

- title bar
- tab strip
- active tab
- inactive tab
- activity bar
- side bar
- side bar sections
- panel
- status bar
- breadcrumbs
- editor widgets
- menus
- suggest widget
- hover widget
- terminal
- peek view
- notebook containers

If one of these drifts warmer, colder, lighter, or more saturated than the rest without a reason, the theme is off-system.

## Monaco Editor Branding Layer

These are the editor interactions where Yamlink should become recognizable.

### 1. Selection

Selection must be unmistakable and branded.

Implementation keys:

- `editor.selectionBackground`
- `editor.selectionForeground`
- `editor.inactiveSelectionBackground`

Direction:

- use a Yamlink-tinted neutral selection, not default OS-feeling blue
- keep text readable inside the selection
- selection should feel intentional in all three themes

### 2. Selection matches

Selection matches should support the main selection, not overpower it.

Implementation keys:

- `editor.selectionHighlightBackground`
- `editor.selectionHighlightBorder`
- `editor.wordHighlightBackground`
- `editor.wordHighlightBorder`
- `editor.wordHighlightStrongBackground`
- `editor.wordHighlightStrongBorder`

Direction:

- `editor.selectionHighlightBorder` is part of the Yamlink signature
- use it to add a visible frame around secondary matches
- do not rely on it as the only selection identity

### 3. Current line

The active line should feel like a focus shelf, not a noisy stripe.

Implementation keys:

- `editor.lineHighlightBackground`
- `editor.lineHighlightBorder`

Direction:

- Dawn: neutral warm-gray shelf
- Dusk: smoky shelf
- Night: deep graphite shelf

### 4. Cursor

The cursor should be a signature accent, not a default leftover.

Implementation keys:

- `editorCursor.foreground`
- `terminalCursor.foreground`
- `terminalCursor.background`

Direction:

- use a Yamlink signature accent that stays visible on all surfaces
- keep terminal cursor aligned with editor identity

### 5. Indent guides

Indent guides should reinforce structure without becoming visual fog.

Implementation keys:

- `editorIndentGuide.background1`
- `editorIndentGuide.background2`
- `editorIndentGuide.background3`
- `editorIndentGuide.background4`
- `editorIndentGuide.background5`
- `editorIndentGuide.background6`
- `editorIndentGuide.activeBackground1`
- `editorIndentGuide.activeBackground2`
- `editorIndentGuide.activeBackground3`
- `editorIndentGuide.activeBackground4`
- `editorIndentGuide.activeBackground5`
- `editorIndentGuide.activeBackground6`

Direction:

- inactive guides stay neutral and restrained
- active guides may borrow a faint Yamlink tint
- they should support structured Markdown and YAML, not distract from it

### 6. Brackets and bracket guides

Bracket identity is a major opportunity for the Yamlink four-hue system.

Implementation keys:

- `editorBracketHighlight.foreground1`
- `editorBracketHighlight.foreground2`
- `editorBracketHighlight.foreground3`
- `editorBracketHighlight.foreground4`
- `editorBracketHighlight.foreground5`
- `editorBracketHighlight.foreground6`
- `editorBracketHighlight.unexpectedBracket.foreground`
- `editorBracketPairGuide.background1`
- `editorBracketPairGuide.background2`
- `editorBracketPairGuide.background3`
- `editorBracketPairGuide.background4`
- `editorBracketPairGuide.background5`
- `editorBracketPairGuide.background6`
- `editorBracketPairGuide.activeBackground1`
- `editorBracketPairGuide.activeBackground2`
- `editorBracketPairGuide.activeBackground3`
- `editorBracketPairGuide.activeBackground4`
- `editorBracketPairGuide.activeBackground5`
- `editorBracketPairGuide.activeBackground6`

Direction:

- rotate through the Yamlink hue system
- keep active bracket guides brighter than inactive guides
- avoid rainbow toy-box styling

## Widget Branding Layer

These widgets are major branding moments and must be treated as such.

### Suggest widget

Implementation keys:

- `editorSuggestWidget.background`
- `editorSuggestWidget.border`
- `editorSuggestWidget.foreground`
- `editorSuggestWidget.selectedBackground`
- `editorSuggestWidget.selectedForeground`
- `editorSuggestWidget.highlightForeground`

Direction:

- selected row must have strong enough contrast to be unmistakable
- highlighted match text should use a Yamlink accent

### Hover widget

Implementation keys:

- `editorHoverWidget.background`
- `editorHoverWidget.border`
- `editorHoverWidget.foreground`

Direction:

- use elevated surface values from the shell ladder
- avoid detached popover coloring

### Peek view

Implementation keys:

- `peekView.border`
- `peekViewEditor.background`
- `peekViewEditor.matchHighlightBackground`
- `peekViewResult.background`
- `peekViewResult.selectionBackground`
- `peekViewResult.matchHighlightBackground`
- `peekViewTitle.background`

Direction:

- peek must look unmistakably Yamlink, not default VS Code
- match highlights should align with the core accent strategy

## Navigation And Shell Interaction Layer

### Tabs

Implementation keys:

- `tab.activeBackground`
- `tab.inactiveBackground`
- `tab.activeForeground`
- `tab.inactiveForeground`
- `tab.hoverBackground`
- `tab.hoverForeground`
- `tab.activeBorder`
- `tab.activeModifiedBorder`
- `tab.inactiveModifiedBorder`

Direction:

- active tab border is a Yamlink signature moment
- modified indicators must remain visible but restrained

### Menus and lists

Implementation keys:

- `menu.background`
- `menu.foreground`
- `menu.selectionBackground`
- `menu.selectionForeground`
- `menu.border`
- `menubar.selectionBackground`
- `menubar.selectionForeground`
- `list.activeSelectionBackground`
- `list.activeSelectionForeground`
- `list.inactiveSelectionBackground`
- `list.hoverBackground`
- `list.focusBackground`

Direction:

- selected row contrast must always be obvious
- Night especially must not have low-contrast selection states

### Status bar and panel

Implementation keys:

- `statusBar.background`
- `statusBar.foreground`
- `statusBar.border`
- `statusBarItem.hoverBackground`
- `statusBarItem.activeBackground`
- `panel.background`
- `panel.border`
- `panelTitle.activeForeground`
- `panelTitle.inactiveForeground`

Direction:

- these elements must belong to the same surface family as the editor shell
- remote, warning, and active states may use accent color deliberately

## Terminal Branding Layer

The terminal is one of the most visible places where a theme proves whether it is a complete product.

Implementation keys:

- `terminal.background`
- `terminal.foreground`
- `terminal.border`
- `terminal.ansiBlack`
- `terminal.ansiRed`
- `terminal.ansiGreen`
- `terminal.ansiYellow`
- `terminal.ansiBlue`
- `terminal.ansiMagenta`
- `terminal.ansiCyan`
- `terminal.ansiWhite`
- bright ANSI variants

Direction:

- the ANSI set must harmonize with the Yamlink four-hue system
- avoid default blue dominance
- Night terminal should feel deep and controlled
- Dawn terminal must stay neutral and crisp, never creamy

## Notebook And Chat Surfaces

These areas should not be left as defaults.

Implementation keys:

- `notebook.editorBackground`
- `notebook.cellEditorBackground`
- `notebook.cellBorderColor`
- `notebook.cellStatusBarItemHoverBackground`
- `chat.requestBorder`
- `chat.slashCommandBackground`
- `inlineChat.foreground`
- `inlineChatInput.background`

Direction:

- use the same neutral ladder as the rest of the shell
- keep embedded experiences within theme family

## Markdown And Structured Content Requirements

Yamlink must be strongest in Markdown, frontmatter, YAML, JSON, and query blocks.

### Markdown

Must clearly differentiate:

- heading text
- heading punctuation
- emphasis
- strong
- links
- wikilinks
- inline code
- blockquotes
- list markers
- code fences
- language identifiers
- table separators

### YAML and frontmatter

Must clearly differentiate:

- keys
- values
- strings
- booleans
- dates
- numbers
- lists
- anchors and aliases if present

### JSON and object structures

Must clearly differentiate:

- object keys
- object property access
- strings
- numbers
- booleans
- punctuation
- nested structural depth

## Yamlink Semantic Token Plan

These tokens should be added inside the Yamlink extension in the next implementation phase.

### Planned tokens

- `yamlink.id`
- `yamlink.link`
- `yamlink.schema.key`
- `yamlink.schema.type`
- `yamlink.view.block`
- `yamlink.view.column`
- `yamlink.graph.edge`
- `yamlink.graph.node`
- `yamlink.metadata`

### Fixed color intent

- `yamlink.id` -> lavender
- `yamlink.link` -> mint
- `yamlink.schema.key` -> pink
- `yamlink.schema.type` -> amber
- `yamlink.view.block` -> amber or support teal, depending on final parser coverage
- `yamlink.view.column` -> mint-leaning support accent
- `yamlink.graph.edge` -> mint
- `yamlink.graph.node` -> lavender
- `yamlink.metadata` -> pink

## Yamlink Webview Contract

Yamlink webviews must stop hardcoding off-system colors.

### Current problem

The current view panel CSS in [viewPanel.js](C:/Users/javie/Downloads/yamlink/src/features/viewPanel.js) still hardcodes many values such as:

- `#111318`
- `#1a1a1a`
- `#1e2126`
- `#30363d`
- `#4fc4a0`
- `#6eb3f0`
- `#e5a96a`

That means the panel can feel disconnected from the selected Yamlink theme.

### Required fix

Webview CSS should primarily consume VS Code theme variables where possible:

- `--vscode-editor-background`
- `--vscode-editor-foreground`
- `--vscode-sideBar-background`
- `--vscode-sideBar-foreground`
- `--vscode-panel-border`
- `--vscode-input-background`
- `--vscode-input-foreground`
- `--vscode-input-border`
- `--vscode-tab-activeForeground`
- `--vscode-tab-inactiveForeground`
- `--vscode-list-hoverBackground`
- `--vscode-list-activeSelectionBackground`
- `--vscode-list-activeSelectionForeground`
- `--vscode-textLink-foreground`
- `--vscode-focusBorder`

Where Yamlink needs custom panel semantics, it should define a small layer of local variables derived from the VS Code tokens rather than hardcoding unrelated values.

## Acceptance Criteria

### Night

- editor and shell feel sharp and neutral-warm
- no visible red or plum cast in core surfaces
- menu and list selection contrast is clearly visible

### Dusk

- clearly distinct from Night in mood
- lower contrast and more atmospheric
- still recognizably part of the same family

### Dawn

- neutral light gray shell
- no cream, no shell beige, no pastel café impression
- slightly darker and more editorial than stock bright themes
- clear elevation between base, elevated, hover, and active surfaces

### Family-wide

- no accidental blue fifth lane
- headings color the actual heading text
- Markdown, YAML, JSON, and linked-note structures are first-class citizens
- editor widgets, shell, and terminal all feel intentionally branded
- Yamlink webviews inherit and reinforce the active theme rather than fighting it

## Immediate Implementation Order

### Phase 1: Theme JSON cleanup

- finish shell coverage for all workbench surfaces
- tighten Dawn neutrals and reduce residual brightness
- ensure menu, list, suggest, and hover selection contrast is strong
- align editor interaction colors with the Yamlink identity

### Phase 2: Webview refactor in Yamlink

- replace hardcoded view panel colors with `--vscode-*` variables
- rebuild table tabs, toolbar, pills, headers, and rows on top of the active theme
- give relation pills and editable cells Yamlink semantic styling

### Phase 3: Semantic token integration

- register Yamlink semantic tokens in the extension
- bind those tokens to the Yamlink color system in all three themes

### Phase 4: Documentation and screenshots

- update theme README
- add side-by-side screenshots for Night, Dusk, Dawn
- show Markdown, YAML, JSON, table, query panel, terminal, and diff examples
