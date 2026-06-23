# Changelog

All notable changes to the Yamlink Theme Family are documented here.

The format is inspired by Keep a Changelog, with a lightweight semantic-versioning approach that fits an actively evolving theme family.

## [0.0.3] - 2026-06-23

### Fixed

- Republished to resolve Marketplace packaging issue where 0.0.2 contents were not correctly served.

## [0.0.2] - 2026-06-22

### Added

- `Yamlink Daywalker`, a reverse-Ghost light variant: near-black ink on a pale mineral surface, with wikilinks as the single hardest anchor — the light-side counterpart to Ghost's near-white link pop.

### Fixed

- `Yamlink Daywalker`: corrected three Ghost-inherited dark panel values that would have rendered as near-black surfaces in a light environment — inline chat background/border/region highlight, test peek border and header, and SCM graph hover label.

### Changed

- `Yamlink Daywalker`: replaced inherited dark workbench leftovers with a coherent light surface ladder across quick input, command palette, hover cards, notifications, menus, peek views, widgets, and search-related surfaces.
- `Yamlink Daywalker`: retuned search and find styling toward border-led emphasis instead of heavy fill so matches remain visible without breaking the calmer reading experience.
- `Yamlink Daywalker`: strengthened wikilinks so they read as navigation anchors rather than generic inline text.
- `Yamlink Daywalker`: separated frontmatter roles more clearly, with darker wikilinks, quieter plain values, and a distinct date lane.
- `Yamlink Daywalker`: retuned badge and activity badge styling so status signals feel branded and coherent with the Daywalker palette.
- Gallery banner updated to `#111111` to align with the theme family's near-black brand tone.


## [0.0.1] - 2026-06-05

First public alpha release.

### Added

- `Yamlink Night`, the flagship dark variant with a stronger semantic palette on warm dark surfaces.
- `Yamlink Ghost`, an ultra-dark tonal variant where most syntax recedes and links/connections stay primary.
- `Yamlink Dawn`, the light editorial variant built for frontmatter-heavy Markdown and linked-note workflows.
- Yamlink-specific semantic token support for linked-note structure, including `yamlink.link`, `yamlink.id`, `yamlink.tag`, `yamlink.date`, `yamlink.schema.key`, `yamlink.view.block`, `yamlink.query.keyword`, `yamlink.query.operator`, and `yamlink.graph.edge`.
- Broad VS Code workbench coverage, terminal colors, git decoration coverage, and test scripts for validation and audit workflows.

### Notes

- `0.0.1` is a public alpha intended for real workflow testing, not a frozen visual system.
- The main goal of the first public release is to establish the family, packaging, testing discipline, and Yamlink-first visual direction.
- Expect visual refinement, documentation updates, and semantic retuning across future `0.0.x` releases.
