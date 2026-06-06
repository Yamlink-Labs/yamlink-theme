# Changelog

All notable changes to the Yamlink theme family should be documented in this file.

The format is based on Keep a Changelog and uses a lightweight semantic-versioning mindset suitable for an actively refined theme family.

## [0.0.2] - 2026-06-06

### Fixed

- Color swatches in README now render correctly on the VS Code Marketplace and GitHub (replaced place-hold.it with shields.io)

## [0.0.1] - 2026-06-05

First public alpha release.

### Added

- `Yamlink Night` — flagship dark variant. Vivid 4-hue semantic system on a neutral-warm dark substrate.
- `Yamlink Ghost` — tonal dark variant. "Content fades. Connections remain." Token colors are 20% Night source + 80% body gray — same semantic DNA as Night, whispered instead of spoken. `[[wikilinks]]` break the tonal system intentionally: near-white `#f5f7fa` is the single bright signal. Replaces the earlier Dusk concept.
- `Yamlink Dawn` — light variant with editorial discipline. Neutral cool grays, no pastel wash.
- Semantic hue grammar locked across all variants: Mint = connection, Pink = structure, Lavender = identity, Amber = logic.
- Yamlink-specific semantic token support: `yamlink.link`, `yamlink.id`, `yamlink.tag`, `yamlink.date`, `yamlink.schema.key`, `yamlink.view.block`, `yamlink.query.keyword`, `yamlink.query.operator`, `yamlink.graph.edge`.
- Full workbench coverage: 472 color keys per variant, 16 ANSI terminal colors, 9 git decoration states.
- WCAG 4.5:1 contrast compliance across all critical surfaces.
- Internal quality harness: validation, benchmark, hue audit, variant parity audit, shell coherence audit, quality report.

### Notes

- `0.0.1` is a public alpha. The family is broad enough to use seriously today. Visual decisions continue to be refined against real Yamlink workflows.
- Ghost's tonal palette is a strict derivation of Night — same hue family per role, blended 20% Night + 80% body gray. The axiom is: toned-down Night, not a separate palette.
- The intent of this release is to establish the product, repo structure, review standards, packaging boundaries, and testing discipline for future refinement.
- Expect meaningful visual, semantic, and documentation changes across future `0.0.x` releases.
