# Yamlink Theme Product Document

## Purpose

This document defines the Yamlink theme family as a product, not just a set of JSON files.
Its job is to lock the identity, constraints, and evaluation criteria for every future theme pass.

The family currently contains:

- `Yamlink Night`
- `Yamlink Dusk`
- `Yamlink Dawn`

All future edits should preserve semantic consistency across the family while allowing each theme to have a distinct mood.

## Product Principles

### 1. Yamlink is a system

Yamlink themes must be built as a full visual system:

- surface hierarchy
- readable text hierarchy
- semantic syntax roles
- state colors for diagnostics, git, diff, search, and focus
- shell cohesion across editor, sidebar, tabs, panels, widgets, menus, terminal, and peek views

No major surface should feel like an isolated color pick.

### 2. Chrome should support code, not compete with it

The shell should be quiet and controlled.
The code should carry the expressive energy.

This means:

- backgrounds must be cohesive and restrained
- active chrome can be distinctive, but only in deliberate focal areas
- selections, find results, diagnostics, and git states should stand out without making the shell noisy

### 3. Semantic roles stay stable across the family

Across Night, Dusk, and Dawn, the same color families should roughly mean the same thing:

- pink: control-flow, emphasis, danger-adjacent accent
- teal/cyan: support, object/property, navigation, shell focus accent
- amber/orange: parameters, warnings, constants, warm highlights
- blue: information, function-adjacent clarity, structured focus
- lavender: declarations, types, meta constructs
- mint/green: inserted, success, positive states

Variants may rebalance intensity, but they should not randomize meaning.

### 4. Distinct siblings, not cloned variants

Each Yamlink theme must offer a real reason to exist.

- `Night` is the flagship sharp dark theme
- `Dusk` is the atmospheric dark sibling
- `Dawn` is the neutral light sibling

No sibling should feel like a simple brightness shift of another.

## Theme Deep Dive

## Yamlink Night

### Role

The flagship theme.
This is the most universal and default Yamlink experience.

### Emotional target

- sharp
- composed
- modern
- technical
- high-confidence

### Surface direction

- warm-charcoal neutral dark
- low hue in backgrounds
- strong separation between base, elevated, and hover surfaces
- crisp shell edges without looking harsh

### Shell behavior

- editor and terminal should feel focused and clean
- panels and sidebars should recede slightly behind code
- active borders and key highlights can carry the brand accent more strongly than the passive shell

### Best for

- daily driving
- code-heavy sessions
- users who want clarity first and personality second

### Failure modes to avoid

- visible red cast in backgrounds
- purple/plum shell drift
- over-saturated chrome
- too much similarity to commodity dark themes

## Yamlink Dusk

### Role

The atmospheric dark sibling.
This is not "Night but softer."
It is the immersive, moodier Yamlink option.

### Emotional target

- cinematic
- smoky
- lower-contrast
- immersive
- late-session friendly

### Surface direction

- smoke-dark / blue-gray noir shell
- blended surfaces with softer transitions
- less separation than Night, but still enough structure to remain professional
- cooler shell accent behavior than Night, without becoming a generic navy theme

### Shell behavior

- shell focus should lean cyan/teal/amber rather than hot pink
- active chrome should feel atmospheric, not loud
- widgets, menus, peek views, and terminal should feel wrapped in the same environment
- contrast should be lower than Night, but readability must stay high

### Best for

- long evening sessions
- users who want a more immersive mood
- people who like visual atmosphere without novelty-theme chaos

### Failure modes to avoid

- becoming just a softer Night
- drifting into plum or muddy purple
- becoming too flat and low-contrast
- looking like a generic blue-dark theme

## Yamlink Dawn

### Role

The light sibling.
This theme proves the Yamlink family works in daylight conditions, not only in dark mode.

### Emotional target

- clear
- editorial
- calm
- neutral
- professional

### Surface direction

- neutral light gray
- slightly warm text, but no shell/pink/plum cast
- soft but readable separation between editor, sidebar, panels, widgets, and menus

### Shell behavior

- containers should remain clearly light in all views
- terminal must belong to the same light family
- accents should provide identity without making the theme feel candy-colored

### Best for

- daytime use
- docs-heavy workflows
- markdown, JSON, and UI work

### Failure modes to avoid

- dark leftover blocks
- pink or plum shell tint
- cold blue-white sterility
- weak contrast that makes the editor feel washed out

## Family Rules

### Surface hierarchy

Every theme must define and preserve:

- deepest frame/background
- editor base
- elevated containers
- hover surfaces
- active surfaces
- highlighted or selection-adjacent surfaces

These layers must remain visually ordered and easy to understand.

### Text hierarchy

Each theme must maintain:

- primary text: readable in editor and active shell
- secondary text: readable in sidebars, titles, terminals, and labels
- muted text: useful but quiet
- faint text: only for low-priority references like inactive line numbers or weak separators

Muted text must never become unreadable.

### Accent discipline

Strong accents should be reserved for:

- active tab border
- selection/focus
- find matches
- diagnostics
- git states
- shell badges and important interactive states

Base surfaces should not inherit accent hues.

### Syntax discipline

The syntax layer should remain recognizably Yamlink across all variants.

The family should keep:

- clear keyword contrast
- readable string contrast
- strong function and type distinction
- stable object/property behavior
- readable markdown and JSON nesting

## Evaluation Rubric

When reviewing a Yamlink theme, check:

### Surface cohesion

- Do editor, sidebar, panels, menus, widgets, tabs, peek, and terminal belong to one family?

### Distinct identity

- Does this theme feel meaningfully different from its siblings?

### Syntax trust

- Are the major token classes easy to distinguish in TS/TSX, JSON, YAML, Markdown, CSS, Python, and diff views?

### Chrome restraint

- Is the shell present and branded without distracting from code?

### Long-session comfort

- Is the contrast durable over time?
- Are comments, line numbers, and inactive elements quiet but still usable?

### Yamlink uniqueness

- Does it feel like Yamlink, not just another Tokyo/Catppuccin/Darcula derivative?

## Working Rules For Future Passes

- Do not redesign all three themes at once unless the entire family logic is changing.
- When tuning one theme, compare it against the other two before finalizing.
- Do not introduce a background hue drift unless it is part of that theme's documented identity.
- Any new sibling theme must have a written role, emotional target, surface direction, and failure modes before implementation.
- The `sample/THEME-SHOWCASE.md` fixture should be used during every visual review pass.
