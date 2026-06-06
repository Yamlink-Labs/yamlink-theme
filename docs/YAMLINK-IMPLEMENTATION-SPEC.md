# Yamlink Theme System Implementation Spec

## Purpose

This document converts the Yamlink theme direction into an implementation plan.
It is grounded in the actual Yamlink extension at `C:\Users\javie\Downloads\yamlink`, not just in general theme theory.

For the concrete editor, shell, widget, terminal, and webview ownership rules, see:

- [YAMLINK-EDITOR-SHELL-SPEC.md](C:/Users/javie/Downloads/yamlink-apollo/docs/YAMLINK-EDITOR-SHELL-SPEC.md)
- [YAMLINK-BRANDING-SURFACE-SPEC.md](C:/Users/javie/Downloads/yamlink-apollo/docs/YAMLINK-BRANDING-SURFACE-SPEC.md)

The goal is to make the Yamlink themes:

- unmistakably Yamlink
- tightly aligned with the Yamlink extension product
- consistent across `Yamlink Night`, `Yamlink Dusk`, and `Yamlink Dawn`
- ready for a later semantic-token-powered Markdown experience

## Product Reality Check

The extension already exposes the right domain model:

- canonical `id:` fields
- `[[wikilinks]]` and backlinks
- frontmatter parsing and field editing
- schema nodes and schema registries
- `!view` blocks and query-driven panels
- graph views and graph-derived status
- Markdown-first workflows
- diagnostics, hovers, code actions, codelens, and custom decorations

The extension does **not** currently register a custom semantic token provider.
That means the implementation must happen in two layers:

1. Theme-first branding now, using TextMate scopes, existing Markdown/YAML scopes, and UI colors.
2. Extension semantic token support next, so Yamlink-specific concepts become first-class visual tokens.

## Brand Thesis

Yamlink is not just a general coding theme pack.
Yamlink is the visual language for:

- structured Markdown
- linked notes
- frontmatter schemas
- note identities
- query/view blocks
- graph-aware knowledge work

That must be visible in the themes.

## The Yamlink 4-Hue Core

These are the fixed semantic anchors across the family.
Only lighting and saturation change by variant.

### 1. Mint = Connection

Use for:

- strings
- wikilinks
- backlinks
- graph edges
- inline code
- inserted diffs
- successful/positive states

Meaning:

- living data
- relations
- active connections

### 2. Pink = Logic & Flow

Use for:

- keywords
- control flow
- operators with real visual emphasis
- spread/rest
- active execution cues
- danger-adjacent accents

Meaning:

- motion
- execution
- language flow

Note:
Pink can live near errors, but must not replace clear accessibility rules for error severity.

### 3. Lavender = Identity & Definition

Use for:

- declarations
- variable definitions
- type names
- class names
- canonical IDs
- graph nodes
- note identity surfaces

Meaning:

- ontology
- naming
- identity

### 4. Amber = Structure & Parameters

Use for:

- parameters
- frontmatter keys
- YAML keys
- metadata
- schema fields
- warnings

Meaning:

- structure
- schema
- metadata

## Secondary Utility Hues

Blue and teal may still exist, but they are not the brand center.

Rules:

- blue must not become the emotional center of any Yamlink theme
- teal/cyan may support view/query/UI focus surfaces
- secondary hues must never overpower the 4-hue core

## Theme Family Lighting Models

All three themes share the same semantic roles.
They differ by lighting, contrast, and saturation.

### Yamlink Night

Mood:

- electric
- sharp
- focused
- high-contrast

Rules:

- darkest neutral ladder
- highest contrast of the family
- most saturated accents
- chrome must stay controlled even when code is vivid

### Yamlink Dusk

Mood:

- atmospheric
- smoky
- reflective
- mid-contrast

Rules:

- blended dark ladder
- more muted accents than Night
- more immersive shell than Night
- must not read as a generic blue-dark theme
- must not be “Night but softer”

### Yamlink Dawn

Mood:

- crisp
- editorial
- analytical
- clean

Rules:

- neutral light ladder
- no pastel/candy treatment
- no plum/pink shell wash
- accents are restrained, ink-like versions of the 4 core hues
- text should be charcoal/slate, not pure black

## Neutral Ladder Rules

Every theme must define these six steps:

- deepest
- base
- elevated
- hover
- active
- highlight

Rules:

- adjacent steps should differ by roughly 8-12% luminance
- editor, sidebar, panel, tabs, widgets, menus, terminal, notebook, and peek must all use this ladder consistently
- Dawn currently needs more elevation separation than it has now
- Night and Dusk must diverge more clearly in value behavior, not just accent tuning

## Saturation Model

Each core hue should have three practical intensity levels:

- `S1`: shell/UI use
- `S2`: normal code token use
- `S3`: semantic-highlight use for Yamlink-specific tokens

Rules:

- shell accents use `S1`
- syntax defaults use `S2`
- Yamlink-specific semantic concepts use `S3`

This keeps the same hue meaningful at different levels of emphasis.

## Yamlink Semantic Token Architecture

This is the long-term moat.

These token types should be added to the Yamlink extension.

### Core custom token types

- `yamlink.id`
- `yamlink.link`
- `yamlink.schema.key`
- `yamlink.schema.type`
- `yamlink.view.block`
- `yamlink.view.column`
- `yamlink.graph.edge`
- `yamlink.graph.node`
- `yamlink.metadata`

### Fixed color roles

- `yamlink.id` -> Lavender
- `yamlink.link` -> Mint
- `yamlink.schema.key` -> Amber
- `yamlink.schema.type` -> Lavender or Pink depending on whether it is type identity or control-like query syntax
- `yamlink.view.block` -> Pink with support from teal/cyan in UI surfaces
- `yamlink.view.column` -> Amber or teal depending on whether it reads as schema or table/view structure
- `yamlink.graph.edge` -> Mint
- `yamlink.graph.node` -> Lavender
- `yamlink.metadata` -> Amber

### Practical mapping decision

Use this rule to avoid ambiguity:

- things that represent **identity** -> Lavender
- things that represent **connections** -> Mint
- things that represent **schema or fields** -> Amber
- things that represent **query execution or block behavior** -> Pink

## Extension Implementation Plan

### Phase 1: Theme-First Branding

No extension API changes required yet.

Implement immediately in the themes:

- Mint becomes the unmistakable color for links, inline code, inserted diffs, and connection-like Markdown elements
- Lavender becomes the unmistakable color for declarations, type names, and any current ID-like scopes we can target
- Amber becomes the color for YAML/frontmatter keys, parameters, and schema-like structure
- Pink stays the execution/control-flow hue

Also implement:

- Markdown heading hierarchy with real heading text coverage
- Markdown table key/value distinction
- YAML/frontmatter hierarchy improvements
- `!view` block and code-fence targeting using existing scopes as far as possible
- stronger visual treatment for inline code, block fences, blockquotes, and list bullets

### Phase 2: Extension Semantic Tokens

Add a `DocumentSemanticTokensProvider` for Markdown documents in the Yamlink extension.

The provider should classify:

- `id:` field values
- `[[wikilinks]]`
- frontmatter keys
- schema node definitions
- `type:` values where they indicate note/schema identity
- `!view` keyword lines
- view column names and query clauses where practical

Initial token legend:

- token types:
  - `yamlink.id`
  - `yamlink.link`
  - `yamlink.schema.key`
  - `yamlink.schema.type`
  - `yamlink.view.block`
  - `yamlink.view.column`
  - `yamlink.graph.edge`
  - `yamlink.graph.node`
  - `yamlink.metadata`

Fallback rule:

- if custom token types are too risky for first rollout, use standard semantic types first and map them through `semanticTokenColors`
- then graduate to custom types once provider stability is confirmed

### Phase 3: Theme Semantic Integration

Once the provider exists, each theme must define `semanticTokenColors` for Yamlink tokens.

Example mapping direction:

```json
{
  "yamlink.id": { "foreground": "<lavender-s3>" },
  "yamlink.link": { "foreground": "<mint-s3>", "fontStyle": "underline" },
  "yamlink.schema.key": { "foreground": "<amber-s3>" },
  "yamlink.schema.type": { "foreground": "<lavender-s2>" },
  "yamlink.view.block": { "foreground": "<pink-s3>", "fontStyle": "bold" },
  "yamlink.view.column": { "foreground": "<amber-s2>" },
  "yamlink.graph.edge": { "foreground": "<mint-s2>" },
  "yamlink.graph.node": { "foreground": "<lavender-s2>" },
  "yamlink.metadata": { "foreground": "<amber-s2>" }
}
```

### Phase 4: Yamlink UI Surfaces

The extension uses custom UI and webviews.
The theme family should define a recognizable Yamlink UI language for:

- graph panel
- note report
- calendar panel
- view panel
- status bar interactions
- query/code action affordances

Theme-side targets:

- `statusBarItem.*`
- `activityBar*`
- `panel*`
- `editorWidget*`
- `peekView*`
- `list*`
- `textLink.*`
- `badge.*`
- `button.*`

Extension-side targets later:

- expose webview CSS variables matching Yamlink core hues
- consume VS Code theme variables when possible
- give graph edges, graph nodes, and view panel affordances Yamlink-branded colors

## Markdown and Structured Markdown Rules

This is where Yamlink should beat generic editor themes.

### Headings

Use predictable laddering from the core hues.

Recommended:

- Heading 1 -> Mint
- Heading 2 -> Amber
- Heading 3 -> Lavender
- Heading 4-6 -> muted charcoal/slate or a quieter support ladder

Rules:

- heading text must carry the color, not only heading punctuation
- setext headings must be covered too

### Inline code

Use Mint.

Reason:

- inline code in Yamlink is often ID-like, query-like, or data-like

### Code fences

Rules:

- fence markers -> Mint or muted Mint
- language labels -> Lavender

### Lists

Rules:

- bullets can use Pink as the flow marker
- list body text stays neutral

### Blockquotes

Rules:

- quoted body remains readable
- quote edge/punctuation can use muted Lavender

### Tables

Rules:

- table structural punctuation should not dominate
- key-like/header cells should lean Amber
- value-like cells can lean Mint or neutral text depending on density

### Frontmatter

Rules:

- keys -> Amber
- canonical IDs -> Lavender
- linked values -> Mint
- type-like values -> Lavender
- purely scalar values remain neutral unless they belong to a meaningful Yamlink category

## Concrete Theme Mapping Rules

These rules should be applied across all three theme files.

### Mint

Use for:

- strings
- inline code
- links where appropriate
- inserted diffs
- success states
- Yamlink connections

### Pink

Use for:

- keywords
- logical operators
- flow markers
- `!view` activation emphasis
- high-attention interaction accents

### Lavender

Use for:

- declarations
- classes
- types
- IDs
- graph nodes

### Amber

Use for:

- parameters
- object keys when they are schema-like
- YAML/frontmatter keys
- warnings
- metadata

## What Must Change In The Current Theme Pack

### Global

- stop letting support blue feel like a primary brand hue
- make the 4-hue system the visible grammar of the pack
- ensure headings, tables, frontmatter, code fences, and structured Markdown show the Yamlink identity

### Night

- keep it as the sharp flagship
- make the 4-hue system more obvious in Markdown and Yamlink-specific surfaces

### Dusk

- stop behaving like a premium generic dark theme
- reduce blue-tech familiarity
- make its editorial/immersive mood clearer through Markdown, view blocks, and structure surfaces

### Dawn

- increase neutral ladder separation
- preserve neutrality without becoming washed out
- keep accents crisp and restrained, not pastel

## Acceptance Criteria

The implementation is working when:

- a Yamlink Markdown document looks recognizably Yamlink before the user even sees extension branding
- `id:` fields, links, schema keys, and view/query structures feel intentionally differentiated
- all three themes share the same semantic grammar
- Night, Dusk, and Dawn feel like siblings with different lighting, not unrelated themes
- Dusk no longer reads as a generic dark-pro derivative
- Dawn no longer feels flat or washed out
- the extension can later emit Yamlink-specific semantic tokens without requiring a full theme redesign

## Immediate Build Order

### Step 1

Retune the three existing themes around the 4-hue system:

- Mint = connection
- Pink = flow
- Lavender = identity
- Amber = structure

### Step 2

Apply Markdown and frontmatter enhancements:

- headings
- lists
- blockquotes
- inline code
- code fences
- table distinctions
- YAML/frontmatter key/value behavior

### Step 3

Add Yamlink token support planning to the extension:

- token legend
- provider design
- document classification rules

### Step 4

Theme the extension-specific UI surfaces with the same semantic system.

### Step 5

Build a dedicated Yamlink showcase fixture from the actual extension syntax:

- `id:`
- `type:`
- relation fields
- schema nodes
- `!view` queries
- backlinks
- graph-facing Markdown
- tables
- headings

## Non-Goals

This spec does not recommend:

- turning Yamlink into a blue-led theme family
- reducing the pack to one gimmick color
- using pastel light-theme styling
- changing semantic meaning between variants
- making Dusk a novelty inversion theme

## Final Position

Yamlink should be known for this:

It is the theme family that makes structured Markdown, linked notes, IDs, schema, and query-driven knowledge work feel native inside VS Code.
