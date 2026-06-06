# Yamlink Theme Testing Process

## Purpose

This document defines the local quality process for the Yamlink theme family before GitHub CI exists.

The goal is simple:

- make Yamlink thorough
- make Yamlink testable
- make Yamlink reviewable
- make Yamlink release discipline feel like a product system, not a taste exercise

Tokyo Night is the benchmark for rigor and completeness.
It is not the visual template for Yamlink.

## Quality Stack

The Yamlink testing process has four layers.

### 1. Structural validation

Run:

```bash
npm run validate
```

This checks:

- contributed theme files exist
- theme files parse successfully
- required workbench keys exist
- colors are syntactically valid
- contrast checks on key foreground/background pairs
- rough completeness floor for workbench, token, and semantic token coverage

### 2. Benchmark audit

Run:

```bash
npm run benchmark
```

This compares Yamlink themes against Tokyo Night-style coverage categories.

It does not ask Yamlink to look like Tokyo Night.
It asks Yamlink to be as serious about shell and editor coverage.

### 3. Quality report generation

Run:

```bash
npm run quality
```

This regenerates:

- [YAMLINK-QUALITY-REPORT.md](C:/Users/javie/Downloads/yamlink-apollo/docs/YAMLINK-QUALITY-REPORT.md)

The report captures:

- per-theme totals
- contrast checks
- workbench coverage categories
- fixture matrix
- manual review gates

### 4. Visual review

Run the Extension Development Host and review the fixture set in all three themes.

Core files:

- [yamlink-note.md](C:/Users/javie/Downloads/yamlink-apollo/tests/fixtures/yamlink-note.md)
- [sample.tsx](C:/Users/javie/Downloads/yamlink-apollo/tests/fixtures/sample.tsx)
- [sample.json](C:/Users/javie/Downloads/yamlink-apollo/tests/fixtures/sample.json)
- [sample.yaml](C:/Users/javie/Downloads/yamlink-apollo/tests/fixtures/sample.yaml)
- [sample.css](C:/Users/javie/Downloads/yamlink-apollo/tests/fixtures/sample.css)
- [sample.diff](C:/Users/javie/Downloads/yamlink-apollo/tests/fixtures/sample.diff)
- [sample.log](C:/Users/javie/Downloads/yamlink-apollo/tests/fixtures/sample.log)
- [THEME-SHOWCASE.md](C:/Users/javie/Downloads/yamlink-apollo/sample/THEME-SHOWCASE.md)

## Manual Review Checklist

Review each of these in `Yamlink Night`, `Yamlink Dusk`, and `Yamlink Dawn`:

- Explorer
- activity bar
- title bar
- tab strip
- active tab
- inactive tabs
- breadcrumbs
- editor line highlight
- selections and selection matches
- hover widget
- suggest widget
- quick pick
- panel
- status bar
- terminal
- diff
- search highlights
- markdown headings
- frontmatter keys and values
- YAML keys and values
- object keys and object properties
- inline code
- links and wikilinks
- Yamlink `!view` blocks

## Yamlink-Specific Gates

Yamlink is not only a coding theme family.
It must be strongest in structured Markdown and linked-note workflows.

Before release, verify:

- `id:` fields read as identity
- wikilinks and backlinks feel alive
- frontmatter keys read as structure
- type-like values read as identity or logic intentionally
- `!view` blocks feel distinct
- graph/query-adjacent syntax feels Yamlink-native

## Dawn Gate

Dawn must pass these extra checks:

- no cream, shell, café, or pastel wash
- no dark left rail that breaks surface uniformity
- benches remain in the same family as the editor
- type contrast pops clearly against the neutral substrate
- accent colors feel like ink, not candy

## Dusk Gate

Dusk must pass these extra checks:

- clearly different mood from Night
- not just Night softened
- no generic blue-tech dark theme feeling

## Night Gate

Night must pass these extra checks:

- sharp and flagship
- neutral-warm substrate
- no red or plum cast in the shell
- clear selection states in menus and lists

## Release Sequence

Before every release:

1. Run `npm run validate`
2. Run `npm run benchmark`
3. Run `npm run quality`
4. Review all fixtures in all three themes
5. Review Yamlink extension surfaces against the active theme
6. Capture approved screenshots
7. Only then publish or tag

## Future CI

Once the repo is on GitHub, these exact scripts should move into CI.

Nothing here is throwaway work.
This local process is the future CI process in waiting.
