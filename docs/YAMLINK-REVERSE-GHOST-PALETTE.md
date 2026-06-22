# Yamlink Reverse Ghost — Palette Proposal

This document defines a first palette proposal for a new Yamlink family variant that inverts Ghost's logic.

Ghost says: content fades, connections remain.

Reverse Ghost should say: the page recedes, connections anchor.

It is not a cream nostalgia theme. It should feel pale, mineral, reflective, and high-legibility without drifting into sepia or cafe warmth.

---

## Direction

- light, but not bright-white
- restrained, but not washed out
- warm-neutral, but not creamy-yellow
- strongest signal belongs to wikilinks
- everything else should support linked-note reading before decorative color

The goal is a "bright black" reading experience: dark ink on a pale mineral substrate, with wikilinks acting as the single hardest anchor.

---

## Proposed Surface Ladder

| Role | Hex | Notes |
|---|---|---|
| `bg-deepest` | `#DDDCD6` | chrome, rails, title zones |
| `bg-base` | `#F3F1EB` | main editor surface; pale bone, not yellow cream |
| `bg-elevated` | `#F7F5F0` | widgets, menus, hovers |
| `bg-hover` | `#ECE8DF` | hover / list movement |
| `bg-active` | `#E3DED4` | selected rows, active list states |
| `bg-highlight` | `#D8D1C5` | brackets, soft inline region accents |

This keeps the page warmer than Dawn, but still dry and mineral.

---

## Proposed Ink Ladder

| Role | Hex | Notes |
|---|---|---|
| `text-primary` | `#202224` | bright black; default reading ink |
| `text-secondary` | `#35383C` | labels, secondary UI copy |
| `text-muted` | `#575C61` | comments, breadcrumbs, receding code |
| `text-faint` | `#787E84` | line numbers, ghost text, minor chrome |

`text-primary` should feel like softened carbon, not pure black.

---

## Core Semantic Anchors

| Role | Hex | Intent |
|---|---|---|
| Wikilinks / connection anchor | `#1F2326` | the strongest signal in the theme; "bright black" |
| Structure / schema | `#7F5E6F` | quiet mauve-ash, enough separation from body text |
| Identity / definition | `#5E627A` | smoky lavender-slate |
| Logic / flow | `#7A6754` | dry amber-brown, restrained |
| Frontmatter values | `#556B67` | subdued mineral green, clearly softer than wikilinks |
| Tags | `#66606E` | identity-adjacent, but quieter than ids |
| Dates | `#74645C` | warm gray-brown; visible, not glowing |

Important rule: wikilinks should be darker and firmer than frontmatter values. That is the reverse-Ghost equivalent of Ghost's near-white link pop.

---

## What To Avoid

- yellow cream backgrounds
- sepia or book-page nostalgia
- pure black links on pale paper
- colorful light-theme candy accents
- making the new variant feel like "Dawn but warmer"

If Dawn is crisp editorial daylight, Reverse Ghost should feel like a quiet archive table under soft ambient light.

---

## First Implementation Heuristic

When this theme is built, apply these constraints first:

- start from the surface ladder above, not from Dawn
- keep default code syntax more muted than Dawn
- make wikilinks the firmest contrast point in Yamlink notes
- keep frontmatter keys and values visibly separate from each other and from wikilinks
- do not let badges, pills, or active chrome become brighter than link anchors

If the first prototype looks creamy, friendly, or literary, it is too warm.
If it looks like a normal light theme with dark links, it is too generic.
If it feels quiet, mineral, and connection-led, it is on track.
