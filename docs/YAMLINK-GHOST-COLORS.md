# Yamlink Ghost — Authoritative Color Reference

**Mood:** "Content fades. Connections remain." Prose and general code syntax recede to near-gray. Only Yamlink structural tokens receive color — and even those are tonal whispers, not saturated hues.

Ghost replaces Dusk as the third variant alongside Night and Dawn. It is philosophically different from both: a knowledge-work skin designed for contexts where structure matters more than syntax, and where the act of reading should feel quieter than the act of editing.

This document is the design target for `themes/yamlink-ghost.json`. It is authoritative once the theme file is built.

---

## Design Philosophy

Ghost does **not** share the saturated 4-hue system of Night and Dawn. Instead it uses a **tonal palette**: each semantic role gets a blend of its Night source hue at 20% strength mixed into the body gray (`#7a7a7a`) at 80% strength.

The result is a system of six near-gray tones that whisper semantic structure instead of announcing it.

**What gets color in Ghost:**
- Yamlink structural tokens: wikilinks, `id`, `type`, `date`, `tags`, `!view`
- Headings (achromatic cascade only — no hue)

**What does not get color in Ghost:**
- Body prose
- General code syntax (TS, SQL, CSS, etc.) — tonal treatment, not full hues
- Owner and other generic metadata fields — plain body text, no tonal

---

## Background Stack

Ultra-dark, achromatic, ultra-tight borders.

| Surface | Hex | Role |
|---|---|---|
| Editor background | `#0d0d0d` | Main content surface |
| Shell / panel base | `#111111` | Activity bar, sidebars, panels |
| Elevated (widgets, menus) | `#171717` | Floating surfaces |
| Borders | `#1f1f1f` | All dividers and structural edges |

---

## Body Text

| Role | Hex | Notes |
|---|---|---|
| Body text (prose, general code) | `#7a7a7a` | WCAG 4.5:1 compliant on `#0d0d0d` |
| Comments | `#555555` | Recedes further than body |
| Line numbers / faint chrome | `#383838` | Ghost-level recede |
| Primary chrome text (labels, tabs) | `#9a9a9a` | Slightly brighter than body |

**Note:** Body text was bumped from `#707070` to `#7a7a7a` to ensure WCAG 4.5:1 compliance on the `#0d0d0d` editor background.

---

## Heading Cascade (Achromatic)

No hue on headings. Ghost expresses document hierarchy through lightness only.

| Level | Hex |
|---|---|
| Heading 1 | `#d9d9d9` |
| Heading 2 | `#bfbfbf` |
| Heading 3 | `#9c9c9c` |
| Heading 4–6 | Body text `#7a7a7a` |

---

## Wikilinks — The One Bright Signal

Wikilinks are the single unambiguous bright element in Ghost. They do not use Mint — they use near-white to stand out from the tonal system entirely.

| Token | Hex | Notes |
|---|---|---|
| `[[wikilinks]]` / `yamlink.link` | `#f5f7fa` | Near-white — the ONE vivid signal |
| Backlinks | `#f5f7fa` | Same treatment as wikilinks |

---

## Tonal Palette — Yamlink Structural Tokens

Each tone is a blend: **20% Night source hue + 80% body gray `#7a7a7a`**.

| Role | Token | Tonal Hex | Source Hue |
|---|---|---|---|
| All frontmatter keys | `yamlink.schema.key`, `entity.name.tag.yaml` | `#908474` | Night Amber `#E7A85A` |
| Note identity / tags | `yamlink.id`, `yamlink.tag` | `#898192` | Night Lavender `#C49BF0` |
| Type / schema fields | `yamlink.schema.type`, `type:` value | `#758B88` | Night Teal `#5ECFBE` (80% blend) |
| Date fields | `yamlink.date`, `date:` value | `#958778` | Night Keyword `#FFB86C` (warmest) |
| `!view` query blocks | `yamlink.view.block`, `yamlink.query.*` | `#71938E` | Night Teal (70% blend — slightly stronger) |
| Done / status fields | `done:`, `status:` values | `#8D9C8C` | Night Mint `#C5FFBF` (75% blend) |

**Blend formula:** `round(source × 0.20 + #7a7a7a × 0.80)` per channel.

---

## Code Syntax — Tonal Treatment

General code syntax (TypeScript, SQL, CSS, etc.) receives a similar tonal treatment — not full Night colors, not plain body gray. Specific values to be finalized during Ghost JSON construction.

Guiding principle: code should be readable but not compete with Yamlink structural tokens. Keywords get a faint warm tint; strings get a faint cool tint; comments fully recede.

---

## Rules and Constraints

- Ghost must look nothing like Night. The tonal system is the only shared DNA.
- Owner and other generic metadata fields → plain body text (`#7a7a7a`), no tonal
- No colored headings — achromatic only
- Wikilinks are the only element that breaks the tonal system
- Run `npm run validate` after building the JSON — the near-dark surface requires special attention to ensure all contrast checks pass

---

## Ghost Quality Gates

Before any Ghost change ships, verify:

- wikilinks immediately stand out as the one bright signal
- all other token colors feel like whispers, not shouts
- prose is comfortable to read for extended periods on the deep background
- no element except wikilinks competes for brightness
- WCAG 4.5:1 minimum on all critical surfaces (run `npm run validate`)
- Ghost looks nothing like Night — the tonal system must be immediately distinguishable
