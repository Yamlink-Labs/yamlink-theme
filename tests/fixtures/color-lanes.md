---
title: Color Lane Reference
id: color-lanes
tags: [reference, theme]
date: 2026-05-21
---

# Color Lane Reference

This file exists to show every color the theme uses, in context.
Open it in VS Code with the active Yamlink theme.

**Color palette (Night)**

| Lane | Hex | Semantic meaning |
|---|---|---|
| MINT | #C5FFBF | Connection — links, strings, new content |
| PINK | #FF429F | Structure — keys, operators, logic markers |
| LAVENDER | #C49BF0 | Identity — names, types, functions, tags |
| TEAL | #5ECFBE | Technical precision — CSS, escapes, regex, inline code |
| AMBER | #E7A85A | Query / warmth — H1, view blocks |
| KEYWORD | #FFB86C | Control — import, return, if, flow keywords |
| NUMBER | #FF8C69 | Numeric / constant values |
| SOFT-PINK | #FF6B8A | Self/this, units, H4 |
| LAVENDER-DIM | #9D7CD8 | Modifiers — var/const/let, abstract, readonly (italic) |
| MUTED | #666B72 | Comments, bullets, fences, strikethrough |
| SECONDARY | #9EA3AA | Punctuation, operators, HTML text |
| PRIMARY | #E6E8EB | Plain variables, parameters, prose text |

---

## AMBER — #E7A85A — H1, !view blocks

# This heading is amber — bold, warm, document title prominence

Yamlink view block (semantic token `yamlink.view.block`):

```yaml
!view
where: tags includes "inbox"
sort: date desc
limit: 20
```

---

## PINK — #FF429F — Structure markers, keys, operators

## This heading is PINK — H2

### Wait — H3 is LAVENDER below

Frontmatter keys are pink (YAML keys):

```yaml
title: My Note
tags: [concept, reference]
date: 2026-05-21
status: active
```

Object literal keys and JSON keys are pink:

```typescript
// PINK: object literal key
const config = {
  apiKey: "secret",       // "apiKey" = PINK key, "secret" = MINT string
  timeout: 5000,          // "timeout" = PINK key, 5000 = NUMBER
  retry: true,            // "retry" = PINK key, true = NUMBER (constant.language)
};

// PINK: spread/rest (bold)
const merged = { ...defaults, ...overrides };
function collect(...args: string[]) {}

// PINK: optional chaining / nullish operators
const name = user?.profile?.name ?? "anonymous";
const val = arr?.[0];
```

```json
{
  "name": "yamlink-themes",
  "version": "1.0.0",
  "nested": {
    "key": "value"
  }
}
```

JSON keys at level 0 and 1 are PINK. Level 2+ are LAVENDER.

Shell pipes and redirects are pink:
```bash
cat file.txt | grep "error" | sort > output.txt
ls && echo "done" || echo "failed"
```

Python self/cls are pink:
```python
class MyClass:
    def __init__(self, value):
        self.value = value      # self = PINK (soft-pink via language variable)

    @classmethod
    def from_string(cls, s):    # cls = PINK
        return cls(int(s))
```

Diff deleted lines are pink:
```diff
- old line removed
+ new line added
```

---

## LAVENDER — #C49BF0 — Identity: names, types, functions, tags

### This heading is LAVENDER — H3

Function definitions and calls are lavender:

```typescript
// LAVENDER: function name (entity.name.function)
function processNote(id: string): void {}

// LAVENDER: class name, interface name
class NoteGraph {
  private edges: Map<string, string[]>;
}

interface Frontmatter {
  title: string;
  tags: string[];
}

// LAVENDER: type alias
type NodeId = string;
type EdgeMap = Map<NodeId, NodeId[]>;

// LAVENDER: support.function (built-in functions like Array.from, Object.keys)
const keys = Object.keys(config);
const entries = Object.entries(config);
const flat = arr.flat();
const promise = Promise.resolve(42);

// LAVENDER: object property access (.property after dot)
const title = note.frontmatter.title;
console.log(note.id);

// LAVENDER: variable definition (left side of const/let for named things)
const NoteID = "abc";

// LAVENDER: enum member
enum Status { Active, Archived, Draft }

// LAVENDER: inherited class / extends
class SpecialNote extends NoteGraph {}

// LAVENDER: type parameter (generic T)
function identity<T>(value: T): T { return value; }

// LAVENDER: type annotation
function add(a: number, b: number): number { return a + b; }
```

HTML and JSX tags are lavender. Custom components are hot-pink (soft-pink):

```tsx
// LAVENDER: native HTML tags (div, span, p, input)
const Page = () => (
  <div className="page">
    <p>Hello world</p>
    <input type="text" placeholder="Search..." />
    <a href="/notes">Back</a>
  </div>
);

// LAVENDER: HTML attribute names (className, href, type, placeholder)
// SOFT-PINK / HOT-PINK: custom component names (MyComponent)
const View = () => <MyComponent title="Notes" onSelect={handleSelect} />;
```

CSS class selectors and IDs are lavender:

```css
/* LAVENDER: .class-name, #id */
.note-card {
  display: flex;                 /* TEAL: CSS property name */
  flex-direction: column;        /* NUMBER: property value constant */
  font-family: "Inter", sans-serif;  /* LAVENDER: font name */
}

#app-root {
  width: 100%;                   /* SOFT-PINK: unit (%) */
  background-color: var(--bg);   /* TEAL: CSS custom property */
}

/* LAVENDER: ::pseudo-element, :pseudo-class */
.note-card:hover {
  opacity: 0.8;
}

.note-card::before {
  content: "";
}
```

GraphQL types and fields are lavender:

```graphql
# LAVENDER: type name
type Note {
  # LAVENDER: field name
  id: ID!
  title: String!
  tags: [String!]!
}

# LAVENDER: operation name
query GetNote($id: ID!) {
  # LAVENDER: field access
  note(id: $id) {
    title
    tags
  }
}
```

Python decorators and type annotations are lavender:

```python
# LAVENDER: decorator
@dataclass
class Note:
    title: str        # LAVENDER: type annotation
    tags: list[str]
    date: date

# LAVENDER: function call (Python generic function call via meta.function-call.generic)
result = process_notes(notes)
filtered = [n for n in notes if filter(n)]
```

Go function names and builtins are lavender:

```go
// LAVENDER: entity.name.function.go (function name)
func ProcessNote(id string) error {
    // LAVENDER: support.function.builtin.go (len, make, append, etc.)
    notes := make([]Note, 0, len(ids))
    notes = append(notes, Note{ID: id})
    return nil
}
```

Markup separator (---) is lavender with transparency:

---

Code fence language labels are lavender (the word after the triple backtick):
The ``` typescript ``` above — "typescript" = LAVENDER bold.

Blockquotes: the `>` marker is lavender-dim (transparent), text is italic.

> This blockquote text is italic. The > punctuation is lavender.

Callout type labels are lavender bold:

> [!NOTE]
> This is a callout. "[!NOTE]" is LAVENDER bold.

Dockerfile image/stage names are lavender:

```dockerfile
FROM node:20-alpine AS builder   # KEYWORD: FROM, AS. LAVENDER: "builder" stage
WORKDIR /app                     # KEYWORD: WORKDIR
COPY package*.json ./            # KEYWORD: COPY
RUN npm ci                       # KEYWORD: RUN
```

ENV file values are lavender:

```env
DATABASE_URL=postgres://localhost/mydb
API_KEY=sk-abc123
NODE_ENV=production
```

---

## TEAL — #5ECFBE — Technical precision

### Inline code is teal — `const x = "hello"` — `npm install` — `useEffect`

### Task checkboxes are teal

- [ ] Unchecked task item — the [ ] brackets are TEAL
- [x] Checked task item — [x] is also TEAL

##### Heading 5 is teal

CSS property names are teal (the most common teal you see in CSS):

```css
.card {
  display: flex;              /* TEAL: display */
  flex-direction: row;        /* TEAL: flex-direction */
  align-items: center;        /* TEAL: align-items */
  padding: 16px;              /* TEAL: padding */
  margin: 0 auto;             /* TEAL: margin */
  background-color: #1a1a1a;  /* TEAL: background-color */
  border-radius: 8px;         /* TEAL: border-radius */
  font-size: 14px;            /* TEAL: font-size */
  color: rgb(255, 255, 255);  /* TEAL: color */
  --custom-var: #fff;         /* TEAL: CSS custom property */
}
```

Escape characters in strings are teal:

```typescript
const path = "C:\\Users\\javie\\notes";    // TEAL: \\ escape
const newline = "first line\nsecond line"; // TEAL: \n
const tab = "col1\tcol2";                  // TEAL: \t
const unicode = "é";                  // TEAL: \u escape
const template = `Hello ${name}!`;        // TEAL: ${ and } delimiters
```

Template expression delimiters are teal (the `${` and `}` brackets):

```typescript
const msg = `Node ${node.id} has ${node.edges.length} edges`;
const url = `${baseUrl}/api/notes/${id}`;
```

Regular expressions — the whole regex is teal-bright, character class sets are teal:

```typescript
const id_pattern = /^[a-z0-9]{8}$/;       // TEAL-BRIGHT: whole regex
const date_re = /\d{4}-\d{2}-\d{2}/g;     // TEAL: [a-z] char class set
const word = /\b\w+\b/;                    // TEAL: \b \w quantifier
```

YAML anchors and aliases are teal:

```yaml
defaults: &defaults
  timeout: 30
  retry: 3

production:
  <<: *defaults
  timeout: 60
```

Shell builtins are teal; shell variables are lavender:

```bash
#!/bin/bash
# TEAL: echo, cd, export, source, read (builtins)
# LAVENDER: $NAME, $HOME, $PATH (variables)

export PATH="$HOME/bin:$PATH"
cd "$HOME/notes" || exit 1
echo "Current dir: $PWD"
FILES=$(ls *.md)
```

Ruby/Elixir symbols are teal:

```ruby
# TEAL: :symbol
status = :active
config = { mode: :production, log: :warn }
```

```elixir
# TEAL: :atom
status = :ok
{:error, reason} = result
```

Rust macros are teal:

```rust
// TEAL: macro! calls
println!("Hello {}", name);
vec![1, 2, 3];
format!("{:?}", value);

// LAVENDER: struct, enum, trait names
struct Note { id: String, title: String }
enum Status { Active, Archived }
trait Processable { fn process(&self); }
```

C preprocessor is teal:

```c
#include <stdio.h>      /* TEAL: #include, #define, #ifdef */
#define MAX_SIZE 1024

#ifdef DEBUG
  printf("debug mode\n");
#endif
```

Vue/Svelte template directives are teal:

```html
<!-- TEAL: v-if, v-for, :class, @click directive attribute names -->
<div v-if="show" :class="{ active: isActive }" @click="handle">
  <span v-for="item in items" :key="item.id">{{ item.name }}</span>
</div>
```

Log info output is teal:

```log
[INFO] Server started on port 3000
[WARN] Deprecated API used at /notes
[ERROR] Failed to connect to database
```

---

## MINT — #C5FFBF — Connection: links, strings, new content

String literals are mint across all languages:

```typescript
const title = "My linked note";
const query = 'where: tags includes "inbox"';
const template = `connecting ${source} → ${target}`;
```

Markdown links are mint:

[This link text is mint](https://example.com)
[Internal ref][ref-id]

Wikilinks (Yamlink semantic token `yamlink.link`):

[[target-note]]
[[other-note|display text]]

Diff inserted lines are mint:

```diff
- removed line (PINK)
+ added line (MINT)
  unchanged context
```

YAML frontmatter values are mint:

```yaml
title: My Note
status: published
tags: [reference, workflow]
```

JSON string values are mint:

```json
{
  "name": "yamlink",
  "description": "A VS Code theme",
  "author": "Yamlink"
}
```

---

## KEYWORD — #FFB86C — Control flow and imports

```typescript
// KEYWORD: import, export, from, default, as
import { readFile } from "fs/promises";
import type { Note } from "./types";
export default class NoteProcessor {}
export { processNote as default };

// KEYWORD: if, else, return, throw, for, while, switch, case, break
function find(id: string): Note | null {
  if (!id) return null;
  for (const note of notes) {
    if (note.id === id) return note;
  }
  return null;
}

// KEYWORD: typeof, instanceof, in, of, await, async, new, delete
const isValid = typeof id === "string";
const result = await fetchNote(id);

// KEYWORD: logical operators (&&, ||, !)
const valid = id && id.length > 0;
```

```sql
SELECT id, title FROM notes WHERE status = 'active' ORDER BY date DESC;
```

---

## NUMBER — #FF8C69 — Numeric constants and booleans

```typescript
const count = 42;
const ratio = 3.14;
const hex = 0xFF;
const bin = 0b1010;

const active = true;
const archived = false;
const nothing = null;
const empty = undefined;

// NUMBER: SCREAMING_SNAKE_CASE constants
const MAX_RETRIES = 3;
const API_VERSION = "v2";     // the string "v2" = MINT, the name = NUMBER-scoped
```

CSS property values are number-scoped:

```css
.card {
  display: flex;      /* TEAL: property name / NUMBER: "flex" value */
  position: absolute; /* NUMBER: "absolute" */
  overflow: hidden;   /* NUMBER: "hidden" */
}
```

Python format placeholders are number-scoped:

```python
name = "Yamlink"
print(f"Theme: {name}")       # TEAL: { } template delimiters
print("Count: %d" % count)    # NUMBER: %d placeholder
```

---

## SOFT-PINK — #FF6B8A — Self/this, CSS units, H4

#### This heading is soft-pink — H4

```typescript
class NoteEditor {
  private buffer: string[] = [];

  append(text: string): this {
    this.buffer.push(text);  // SOFT-PINK: this
    return this;
  }
}
```

```python
class Graph:
    def add_edge(self):
        self.edges.append(edge)  # SOFT-PINK: self
```

```rust
impl Note {
    fn id(&self) -> &str { &self.id }  // SOFT-PINK: self
}
```

CSS units are soft-pink:

```css
.layout {
  width: 100%;        /* SOFT-PINK: % */
  height: 100vh;      /* SOFT-PINK: vh */
  padding: 1rem;      /* SOFT-PINK: rem */
  font-size: 14px;    /* SOFT-PINK: px */
  margin: 0.5em;      /* SOFT-PINK: em */
  transition: all 200ms ease;  /* SOFT-PINK: ms */
}
```

---

## LAVENDER-DIM — #9D7CD8 — Modifiers (italic)

```typescript
// LAVENDER-DIM italic: var, const, let
var legacy = true;
let mutable = 0;
const immutable = "fixed";

// LAVENDER-DIM italic: abstract, readonly, override
abstract class BaseProcessor {
  abstract process(): void;
  readonly id: string = "base";
}

class ConcreteProcessor extends BaseProcessor {
  override process(): void {}
}
```

```scss
// LAVENDER-DIM italic: @include, @mixin, @extend punctuation
@mixin flex-center {
  display: flex;
  align-items: center;
}

.card {
  @include flex-center;
}
```

```cpp
class Shape {
public:    // LAVENDER-DIM italic: public
  virtual void draw() = 0;
protected: // LAVENDER-DIM italic: protected  
  int x, y;
private:   // LAVENDER-DIM italic: private
  float area;
};
```

---

## MUTED — #666B72 — Comments and non-semantic markers

```typescript
// This entire comment line is muted
/* Block comment — also muted */

/**
 * JSDoc: muted base, secondary for @param/@returns tags
 * @param id - The note identifier
 * @returns The resolved note or null
 */
async function getNote(id: string): Promise<Note | null> {}
```

Fenced code fence markers are muted (the ``` and the content when no grammar):

List bullets are muted (the `-` and `*` markers):

- Item one (bullet is muted, text is primary)
- Item two
  - Nested item

Strikethrough is muted:

~~This text is struck through and muted~~

Table pipe separators are muted:

| Header A | Header B |
|---|---|
| Cell 1 | Cell 2 |

YAML sequence bullets are muted:

```yaml
items:
  - first
  - second
  - third
```

---

## SECONDARY — #9EA3AA — Punctuation, operators, structural text

```typescript
// SECONDARY: ( ) { } [ ] , ; . : — block and delimiter punctuation
function fn(a: string, b: number): boolean {
  return a.length > b;
}

// SECONDARY: arithmetic and assignment operators
const x = 1 + 2;
const y = x * 3;
const z = y - 1;
const q = z / 2;

// SECONDARY: HTML/JSX text content
```

```html
<p>This text inside JSX/HTML tags is secondary gray.</p>
<span>Plain text content reads as secondary.</span>
```

---

## ORANGE — #E67D61 — Heading 6, Yamlink dates

###### This heading is orange — H6

Yamlink date semantic token (yamlink.date):

In a Yamlink file, date field values get the orange semantic color:
`date: 2026-05-21` — the value "2026-05-21" resolves to orange.

---

## HOT-PINK / TAG-CUSTOM — #E85580 — Custom JSX components

```tsx
// HOT-PINK: custom component names (capital-letter JSX tags)
const App = () => (
  <Router>
    <Layout>
      <NoteList items={notes} />
      <NoteEditor onSave={handleSave} />
    </Layout>
  </Router>
);
```

---

## PINK-DARK — #B03070 — Tag punctuation (<, >, />)

```tsx
// PINK-DARK: the < > /> punctuation around tags
// (tag name itself is lavender or hot-pink)
const el = <div className="note"><span>text</span></div>;
```

---

## SEMANTIC TOKENS — Yamlink-specific

The following colors come from `semanticTokenColors`, not TextMate rules.
They override TextMate where Yamlink's language server is active.

```yaml
# yamlink.schema.key → PINK
title: My Note

# yamlink.id → LAVENDER (note ID fields)
# yamlink.link → MINT (wikilink targets)
# yamlink.tag → TEAL (tag values)
# yamlink.date → ORANGE
# yamlink.view.block → AMBER bold
# yamlink.query.keyword → AMBER
# yamlink.query.operator → AMBER
# yamlink.graph.edge → MINT
```

TypeScript semantic token overrides (from TS language server, not theme):

```typescript
// parameter.declaration → PINK (TS LS overrides TextMate "Function Parameters")
function fn(note: Note, id: string) {}
//          ^^^^  ^^  — these params are PINK via semantic token

// variable.declaration → LAVENDER (TS LS sets lavender for declared variable names)
const myNote = getNote(id);
//    ^^^^^^ — LAVENDER via semantic token

// variable.constant → NUMBER/ORANGE (SCREAMING_SNAKE constants)
const MAX_COUNT = 100;

// variable.defaultLibrary / property.defaultLibrary → TEAL
// (console, process, Math, document, window — platform builtins)
console.log("test");   // console = TEAL
process.exit(0);       // process = TEAL
Math.floor(3.7);       // Math = TEAL

// enumMember → LAVENDER
enum Direction { Up, Down, Left, Right }

// macro (Rust) → KEYWORD
```

---

## DIFF / GIT summary

```diff
--- a/notes/inbox.md
+++ b/notes/inbox.md
@@ -1,5 +1,6 @@
 # Inbox
-old content (PINK)
+new content (MINT)
 unchanged line
```

Diff header lines (`---`, `+++`, `@@`) are LAVENDER.

---

## TOML (package config files)

```toml
# PINK: table header, array key
[package]
name = "yamlink-themes"     # PINK: name, = SECONDARY, "..." = MINT
version = "1.0.0"

[[dependencies]]
name = "serde"
optional = true             # NUMBER: true/false

[profile.release]
opt-level = 3               # NUMBER: 3
```

---

## INI / .env

```ini
; PINK: section header and key
[Database]
host = localhost
port = 5432
name = notes_db
```

```env
# ENV file — keys are PRIMARY, values are LAVENDER
DATABASE_HOST=localhost
DATABASE_PORT=5432
NODE_ENV=production
```
