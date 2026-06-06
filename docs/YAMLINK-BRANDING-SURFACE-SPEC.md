# Yamlink Branding Surface Spec

## Purpose

This document defines how Yamlink branding should extend beyond syntax coloring and into Yamlink-owned product surfaces.

It exists to make sure the Yamlink theme family is not treated as:

- three isolated VS Code themes
- a generic theme pack with a nice palette
- an editor-only visual system

Instead, the Yamlink family must become the visual language of the Yamlink product.

That means the themes must eventually express:

- Yamlink semantics
- Yamlink workflows
- Yamlink structure
- Yamlink panels
- Yamlink graph surfaces
- Yamlink status surfaces
- Yamlink extension-owned UI

## Scope

This spec covers three layers:

1. Core Yamlink semantic tokens
2. Fallback editor scope ownership before full token support
3. Yamlink-owned product surfaces inside the extension

This document should be used together with:

- [YAMLINK-IMPLEMENTATION-SPEC.md](C:/Users/javie/Downloads/yamlink-apollo/docs/YAMLINK-IMPLEMENTATION-SPEC.md)
- [YAMLINK-EDITOR-SHELL-SPEC.md](C:/Users/javie/Downloads/yamlink-apollo/docs/YAMLINK-EDITOR-SHELL-SPEC.md)
- [YAMLINK-THEME-PRODUCT.md](C:/Users/javie/Downloads/yamlink-apollo/docs/YAMLINK-THEME-PRODUCT.md)

## Brand Principle

Yamlink is a structured Markdown product.

Its themes must visually reinforce:

- identity
- connection
- metadata
- queryability
- graph structure
- schema awareness
- vault intelligence

The product should look like it understands linked knowledge, not like a generic coding environment that happens to support Markdown.

## The Yamlink 4-Hue System

These hues stay semantically stable across Night, Dusk, and Dawn.
Only luminance, saturation, and contrast shift by variant.

### Mint = Connection

Meaning:

- links
- backlinks
- relation surfaces
- living data
- healthy connectivity
- successful graph-aware states

Use for:

- wikilinks
- relation pills
- graph edges
- connected-item counts
- successful indexing states
- live query relation emphasis

### Amber = Logic And Flow

Meaning:

- query execution
- commands
- operations
- attention
- actionable movement through data

Use for:

- query commands
- aggregate operators
- action buttons with primary query meaning
- temporal or processing emphasis
- warnings

### Lavender = Identity And Definition

Meaning:

- canonical identity
- definition
- type stability
- named structure

Use for:

- IDs
- node identity anchors
- graph node identity
- type emphasis
- selected identity-oriented states

### Pink = Structure And Parameters

Meaning:

- metadata
- schema fields
- field labels
- parameters
- structural definitions

Use for:

- frontmatter keys
- schema labels
- metadata panels
- field names
- note report field structure

## Core Yamlink Semantic Tokens

These tokens should become first-class semantic tokens inside the Yamlink extension.

### Required tokens

- `yamlink.id`
- `yamlink.link`
- `yamlink.backlink`
- `yamlink.schema.key`
- `yamlink.schema.type`
- `yamlink.metadata`
- `yamlink.view.block`
- `yamlink.view.column`
- `yamlink.query.command`
- `yamlink.query.keyword`
- `yamlink.query.field`
- `yamlink.query.operator`
- `yamlink.query.aggregate`
- `yamlink.graph.node`
- `yamlink.graph.edge`

### Color ownership

- `yamlink.id` -> lavender
- `yamlink.link` -> mint
- `yamlink.backlink` -> mint
- `yamlink.schema.key` -> pink
- `yamlink.schema.type` -> amber
- `yamlink.metadata` -> pink
- `yamlink.view.block` -> amber
- `yamlink.view.column` -> mint
- `yamlink.query.command` -> amber
- `yamlink.query.keyword` -> amber
- `yamlink.query.field` -> pink
- `yamlink.query.operator` -> amber or muted lavender depending on density
- `yamlink.query.aggregate` -> lavender
- `yamlink.graph.node` -> lavender
- `yamlink.graph.edge` -> mint

## Fallback Scope Ownership

Before all Yamlink semantic tokens are exposed by the extension, the themes should reinforce the same meanings through existing TextMate and semantic fallback scopes.

### Markdown fallback

Use Markdown scopes to reinforce:

- headings as authored structure
- wikilinks as connection
- inline code as active data fragments
- table headers as structure
- list markers as procedural flow
- blockquote treatment as secondary knowledge tone

### YAML and frontmatter fallback

Use YAML scopes to reinforce:

- keys as structure
- typed/meta fields as schema meaning
- ID-like values as identity
- linked values as connection where scope control allows

### Query fallback

Use query block scopes to approximate:

- commands
- fields
- operators
- aggregates
- view block framing

The fallback layer should not replace real Yamlink tokens.
It should make the themes feel Yamlink-aware until real token coverage lands.

## Yamlink Product Surfaces

These are extension-owned surfaces that should have explicit branding rules.

### Note Report

Purpose:

- communicate note identity
- expose structure
- show schema-aware organization
- reveal linked knowledge around the current note

Branding rules:

- identity anchors should lean lavender
- metadata labels should lean pink
- live links and related entities should lean mint
- query/action controls should lean amber

Should feel:

- structured
- intelligent
- specific to Yamlink

Should not feel:

- like a generic card inspector
- like a CMS sidebar

### Calendar

Purpose:

- express temporal knowledge
- organize notes through time
- connect chronology and metadata

Branding rules:

- use neutral shells first
- use amber for temporal/action emphasis
- use mint for linked active entries
- use pink for structural categorization
- use lavender sparingly for selected identity states

Should feel:

- calm
- legible
- product-aware

Should not feel:

- like a stock calendar library
- like a blue scheduling app

### Vault Graph

Purpose:

- visualize living structure
- make relationships feel real
- show the vault as a knowledge system

Branding rules:

- graph edges should lean mint
- node identity should lean lavender
- relation or action emphasis should use amber where appropriate
- metadata/type segmentation may use pink when needed
- do not introduce a separate blue graph lane

Should feel:

- alive
- intelligent
- unmistakably Yamlink

Should not feel:

- like a generic graph app
- like a rainbow node playground
- like default blue-heavy network visualization

### View Panels

Purpose:

- make structured Markdown queryable and actionable
- present note data as meaningful information

Branding rules:

- shells stay neutral and restrained
- relation pills lean mint
- schema labels and structural fields lean pink
- primary query actions lean amber
- selected or identity-oriented emphasis may lean lavender

Should feel:

- analytical
- product-specific
- crisp

Should not feel:

- like a generic database table
- like random pills on a theme-colored sheet

### Query Builder

Purpose:

- let users compose logic over their vault

Branding rules:

- command/action surfaces lean amber
- structural fields and parameter labels lean pink
- linked-value or relation-oriented suggestions lean mint
- definition-oriented type or identity anchors lean lavender

Should feel:

- powerful
- readable
- structured

Should not feel:

- like a form builder
- like generic command UI

### Vault Health / Diagnostics Panels

Purpose:

- summarize structural integrity
- reveal breakage, weakness, and confidence

Branding rules:

- healthy / connected states lean mint
- warnings lean amber
- errors lean pink-red where necessary
- identity or schema grouping should still preserve lavender/pink distinctions

Should feel:

- precise
- trustworthy
- operational

Should not feel:

- noisy
- alarmist by default

## Yamlink Status Bar Elements

Yamlink-owned status bar elements are a strong branding opportunity and should be treated deliberately.

### Candidate Yamlink status items

- vault indexed
- node count
- backlink count
- broken links count
- schema warning count
- active note ID
- current query/view state
- graph state
- diagnostics state

### Status color rules

- healthy indexed state -> mint-led
- active query/action state -> amber-led
- identity-oriented note context -> lavender-led
- schema/metadata emphasis -> pink-led
- warnings -> amber
- errors -> pink-red

### Status behavior rules

- default/status shell should still belong to the active theme
- only meaningful state should receive strong accent treatment
- not every Yamlink status should be loud
- the status bar should feel intentional, not carnival-like

## Yamlink Sidebar And Container Surfaces

If Yamlink owns activity bar, sidebar views, badges, or section headers, those are branding surfaces too.

### Apply branding to

- activity bar item state
- Yamlink sidebar container
- view badges
- section headers
- selected Yamlink view state

Rules:

- stay on-system with the active theme surface ladder
- active state can use stronger accent
- badges should reflect meaning rather than arbitrary alert color

## Empty States And Onboarding States

Yamlink empty states are product communication, not filler.

### Common empty states

- no results in view
- no nodes in graph
- no backlinks
- no note report data
- unindexed vault
- invalid query
- no graph block
- no relation data

### Empty state rules

- shells must stay in theme family
- copy should reinforce structure and possibility
- accent use should be restrained but meaningful
- do not fall back to generic app-style emptiness

Should feel:

- intelligent
- calm
- purposeful

## Lighting Models For Product Surfaces

The same surface should adapt differently across the family.

### Yamlink Night

Use:

- deep charcoal shells
- crisp contrast
- vivid accents only at points of importance

Night should make Yamlink feel:

- technical
- premium
- focused

### Yamlink Dusk

Use:

- smokier shells
- softer contrast
- more atmospheric card separation

Dusk should make Yamlink feel:

- reflective
- cinematic
- distinct from Night

### Yamlink Dawn

Use:

- neutral light-gray shells
- crisp editorial structure
- controlled accents with enough ink weight

Dawn should make Yamlink feel:

- analytical
- modern
- composed

Dawn must not drift into:

- cream
- pastel
- café styling
- generic productivity-app light mode

## Surface-Level Acceptance Criteria

### Note Report

- clearly separates identity, metadata, and links
- does not look like a generic inspector

### Calendar

- feels temporal and Yamlink-specific
- avoids generic blue calendar styling

### Vault Graph

- feels branded and graph-native
- no independent blue graph palette
- node labels and cards adapt correctly to Dawn

### View Panels

- relation pills, booleans, actions, and headers feel authored
- light mode does not rely on heavy dark pills

### Status Bar

- meaningful states are visible
- default state stays quiet

### Sidebar / Badges

- badges and selection states feel integrated with the theme family

## Implementation Guidance

When building Yamlink-owned surfaces:

- prefer semantic CSS variables over hardcoded colors
- derive local panel variables from `--vscode-*` tokens
- keep color meaning aligned with the 4-hue system
- do not invent a new hue family for one panel
- do not use accent hue as the base substrate

## Next-Step Deliverables

This spec should guide three future tasks:

1. Theme-side semantic mapping
2. Extension-side semantic token implementation
3. Panel/webview alignment for Yamlink-owned product UI

## Immediate Use

Use this document when:

- adding semantic token support to Yamlink
- styling Note Report
- styling Calendar
- styling Graph
- styling View panels
- styling Yamlink status bar items
- deciding which Yamlink UI surfaces should carry which accent family
