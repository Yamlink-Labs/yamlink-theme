---
id: mega-fixture
type: reference
name: Yamlink — Comprehensive Syntax Fixture
date: 2026-05-20
version: 2.0
tags:
  - fixture
  - testing
  - syntax-coverage
schema: yamlink-fixture-v1
related:
  - yamlink-note
  - battle-of-adwa-1896
status: active
priority: 1
---

# Heading 1 — Document Root (Mint)

Main prose begins here. This fixture covers **every markdown construct** and provides
fenced code blocks for every supported language. Open this file in VS Code with the
Yamlink theme active and visually inspect all token colors.

---

## Heading 2 — Section Level (Pink)

### Heading 3 — Subsection (Lavender)

#### Heading 4 — Minor Section

##### Heading 5 — Deep Section

###### Heading 6 — Deepest Section

---

## Typography & Inline Styles

Plain prose with **bold emphasis**, *italic emphasis*, ***bold italic combined***, and
~~strikethrough text~~ for removed content.

Inline `code span` renders as mint. Longer inline:
`const result = await fetch(endpoint, { method: 'POST' });`

A raw URL: https://yamlink.dev and a labeled [Markdown Link](https://yamlink.dev "Yamlink Homepage").

Reference-style [link text][ref1] and a bare <https://yamlink.dev> autolink.

[ref1]: https://yamlink.dev "Reference Link"

Wikilinks: [[emperor-menelik-ii]] and [[scramble-for-africa|The Scramble for Africa]].

Footnote reference[^fn1] and another[^fn2].

[^fn1]: First footnote — should render in muted/secondary tone.
[^fn2]: Second footnote — `inline code` inside footnote.

---

## Blockquotes & Callouts

> Simple blockquote — one level deep.

> Outer blockquote with nested content.
>> Inner nested blockquote — second level.
>>> Triple nested — third level.

> [!NOTE]
> Informational callout. The type label (`NOTE`) should render distinctively.

> [!TIP]
> Tip callout — helpful suggestion pattern.

> [!IMPORTANT]
> Important callout — critical info the user must not miss.

> [!WARNING]
> Warning callout — something bad might happen.

> [!CAUTION]
> Caution callout — danger zone, destructive action.

---

## Lists

### Unordered Lists

- First item — top level
- Second item with **inline bold**
  - Nested child item
  - Another nested item with *italic*
    - Deeply nested — third level
- Third item with `inline code`

### Ordered Lists

1. First ordered item
2. Second ordered item
   1. Nested ordered sub-item
   2. Another sub-item
3. Third item referencing [[another-note]]

### Task Lists

- [ ] Unchecked task — not yet done
- [x] Completed task — done
- [ ] Another pending task with **bold text**
- [x] Completed task with `code`

### Mixed Nesting

1. Top-level ordered
   - Unordered sub-item
   - Another unordered sub-item
     1. Ordered inside unordered
2. Back to ordered
   - [ ] Task inside ordered list

---

## Tables

| Column A | Column B | Column C | Column D |
|----------|----------|----------|----------|
| Cell 1   | Cell 2   | Cell 3   | Cell 4   |
| **Bold** | *Italic* | `Code`   | Plain    |
| [[link]] | 1234     | true     | null     |

### Aligned Table

| Left Align | Center Align | Right Align |
|:-----------|:------------:|------------:|
| Left       |    Center    |       Right |
| AAA        |     BBB      |         CCC |
| `code`     |   **bold**   |      *ital* |

---

## Horizontal Rules

Three forms — all should render as separators:

---

***

___

---

## HTML Inline

Plain HTML tags inside Markdown: <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>P</kbd>

<mark>Highlighted text via HTML mark tag.</mark>

<details>
<summary>Expandable section (HTML details/summary)</summary>
Content inside the expandable block.
</details>

---

## Yamlink Query Blocks

!view event where outcome = "Ethiopian victory" sort date desc limit 10

!view note
  where tags contains "africa"
  where date >= 1880-01-01
  where date <= 1920-12-31
  sort date asc
  select name, date, tags, related

!view event
  where status = "active"
  where priority >= 1
  sort priority desc
  limit 5

---

## Fenced Code Blocks

### JavaScript / TypeScript

```javascript
// ES2024 — async generator with proper error handling
import { EventEmitter } from 'events';

const API_BASE = 'https://api.yamlink.dev/v1';

class NoteService extends EventEmitter {
  #cache = new Map();

  constructor(private readonly apiKey: string) {
    super();
  }

  async *streamNotes(query: string): AsyncGenerator<Note, void, unknown> {
    const res = await fetch(`${API_BASE}/notes?q=${encodeURIComponent(query)}`, {
      headers: { Authorization: `Bearer ${this.apiKey}` },
    });

    if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);

    for await (const chunk of res.body!) {
      const notes: Note[] = JSON.parse(new TextDecoder().decode(chunk));
      for (const note of notes) {
        this.#cache.set(note.id, note);
        this.emit('note', note);
        yield note;
      }
    }
  }
}

// Destructuring, spread, optional chaining
const { id, tags = [], related = [] } = note ?? {};
const merged = [...tags, ...related].filter(Boolean);
const firstTag = tags?.[0] ?? 'untagged';

// Template literals
const greeting = `Hello, ${user.name ?? 'world'}! You have ${count} note${count !== 1 ? 's' : ''}.`;

// Regex
const WIKILINK_RE = /\[\[([^\]]+?)(?:\|([^\]]+))?\]\]/g;
const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
```

```typescript
// TypeScript — interfaces, generics, mapped types, decorators
interface YamlinkNote<T extends Record<string, unknown> = Record<string, unknown>> {
  readonly id: string;
  name: string;
  date?: string;
  tags: string[];
  schema?: keyof T;
  metadata: Partial<T>;
}

type ExtractFields<T, K extends keyof T> = Pick<T, K>;
type RequireOnly<T, K extends keyof T> = Required<Pick<T, K>> & Partial<Omit<T, K>>;

// Decorators
@Injectable({ providedIn: 'root' })
class VaultService {
  constructor(
    @Inject(CONFIG_TOKEN) private config: VaultConfig,
    private http: HttpClient,
  ) {}

  getNote<T>(id: string): Observable<YamlinkNote<T>> {
    return this.http.get<YamlinkNote<T>>(`/api/notes/${id}`);
  }
}

// Enum
enum QueryOperator {
  Equals     = '=',
  Contains   = 'contains',
  GreaterThan = '>=',
  LessThan   = '<=',
}

// Utility types
type DeepReadonly<T> = { readonly [K in keyof T]: DeepReadonly<T[K]> };
```

### Python

```python
from __future__ import annotations

import asyncio
import re
from dataclasses import dataclass, field
from pathlib import Path
from typing import AsyncGenerator, ClassVar, Iterator, Optional

WIKILINK_PATTERN = re.compile(r'\[\[(?P<target>[^\]]+?)(?:\|(?P<alias>[^\]]+))?\]\]')
ISO_DATE_PATTERN = re.compile(r'^\d{4}-\d{2}-\d{2}$')


@dataclass(slots=True, frozen=True)
class FrontmatterNote:
    """Represents a parsed Yamlink note with frontmatter."""

    id: str
    name: str
    date: Optional[str] = None
    tags: list[str] = field(default_factory=list)
    related: list[str] = field(default_factory=list)

    SCHEMA_VERSION: ClassVar[int] = 2

    def __post_init__(self) -> None:
        if self.date and not ISO_DATE_PATTERN.match(self.date):
            raise ValueError(f"Invalid date format: {self.date!r}")

    def iter_wikilinks(self) -> Iterator[str]:
        for match in WIKILINK_PATTERN.finditer(self.name):
            yield match.group('target')


async def stream_vault(root: Path) -> AsyncGenerator[FrontmatterNote, None]:
    """Walk a vault directory and yield parsed notes."""
    for md_path in sorted(root.rglob('*.md')):
        try:
            text = await asyncio.to_thread(md_path.read_text, encoding='utf-8')
            note = _parse_frontmatter(text)
            if note is not None:
                yield note
        except (OSError, ValueError) as exc:
            print(f"Skipping {md_path.name}: {exc}")


def _parse_frontmatter(text: str) -> Optional[FrontmatterNote]:
    if not text.startswith('---\n'):
        return None
    end = text.index('\n---\n', 4)
    fm_block = text[4:end]
    # Minimal YAML parse (real impl uses PyYAML)
    data: dict[str, object] = {}
    for line in fm_block.splitlines():
        if ': ' in line:
            k, _, v = line.partition(': ')
            data[k.strip()] = v.strip()
    return FrontmatterNote(id=str(data.get('id', '')), name=str(data.get('name', '')))
```

### CSS / SCSS

```css
/* CSS Custom Properties + Selectors */
:root {
  --color-mint: #c5ffbf;
  --color-lavender: #c49bf0;
  --color-pink: #ff429f;
  --spacing-base: 1rem;
  --radius: 0.375rem;
}

@media (prefers-color-scheme: dark) {
  :root {
    --bg: #151617;
    --fg: #e6e8eb;
  }
}

/* Attribute selectors, pseudo-classes, pseudo-elements */
.note-card[data-schema="event"]:not(.archived) {
  background: color-mix(in srgb, var(--color-mint) 10%, transparent);
  border: 1px solid var(--color-mint);
  border-radius: var(--radius);
}

.note-card::before {
  content: attr(data-type);
  color: var(--color-lavender);
  font-size: 0.75em;
  text-transform: uppercase;
}

.note-card > .title:first-child + .meta { margin-top: 0; }

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(-4px); }
  to   { opacity: 1; transform: translateY(0); }
}

@layer utilities {
  .sr-only { position: absolute; width: 1px; overflow: hidden; }
}
```

```scss
// SCSS — Variables, mixins, nesting, @each, @for
$palette: (
  'mint':     #c5ffbf,
  'lavender': #c49bf0,
  'amber':    #e7a85a,
);

@mixin flex-center($direction: row) {
  display: flex;
  flex-direction: $direction;
  align-items: center;
  justify-content: center;
}

@mixin respond-to($breakpoint) {
  @if $breakpoint == 'md' {
    @media (min-width: 768px) { @content; }
  } @else if $breakpoint == 'lg' {
    @media (min-width: 1024px) { @content; }
  }
}

.vault-sidebar {
  @include flex-center(column);
  gap: 0.5rem;

  &__item {
    @include respond-to('md') { font-size: 0.875rem; }

    &--active { color: map-get($palette, 'mint'); }
    &--muted  { opacity: 0.6; }
  }
}

@each $name, $color in $palette {
  .badge--#{$name} { background: rgba($color, 0.15); color: $color; }
}

@for $i from 1 through 6 {
  h#{$i} { font-size: calc(2rem - #{($i - 1) * 0.2}rem); }
}
```

### HTML / JSX

```html
<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Yamlink Vault</title>
  <link rel="stylesheet" href="/dist/styles.css" />
</head>
<body class="vault-shell">
  <!-- Main layout -->
  <aside class="sidebar" aria-label="Vault navigation">
    <nav>
      <ul role="list">
        <li><a href="/notes" aria-current="page">Notes</a></li>
        <li><a href="/graph">Graph</a></li>
      </ul>
    </nav>
  </aside>

  <main id="content" tabindex="-1">
    <article data-note-id="battle-of-adwa-1896">
      <h1>Battle of Adwa</h1>
      <p>Date: <time datetime="1896-03-01">1 March 1896</time></p>
    </article>
  </main>

  <script type="module" src="/dist/app.js"></script>
</body>
</html>
```

```jsx
// React / JSX — components, hooks, conditional rendering
import { useState, useEffect, useCallback, type FC } from 'react';

interface NoteCardProps {
  note: YamlinkNote;
  onSelect?: (id: string) => void;
  isActive?: boolean;
}

const NoteCard: FC<NoteCardProps> = ({ note, onSelect, isActive = false }) => {
  const [expanded, setExpanded] = useState(false);

  const handleClick = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      setExpanded(prev => !prev);
      onSelect?.(note.id);
    },
    [note.id, onSelect],
  );

  useEffect(() => {
    if (!isActive) setExpanded(false);
  }, [isActive]);

  return (
    <article
      className={`note-card ${isActive ? 'note-card--active' : ''}`}
      data-schema={note.schema ?? 'default'}
      onClick={handleClick}
      role="button"
      aria-expanded={expanded}
    >
      <header>
        <h3 className="note-card__title">{note.name}</h3>
        {note.date && <time dateTime={note.date}>{note.date}</time>}
      </header>
      {expanded && (
        <ul className="note-card__tags">
          {note.tags.map(tag => (
            <li key={tag} className={`tag tag--${tag}`}>#{tag}</li>
          ))}
        </ul>
      )}
    </article>
  );
};

export default NoteCard;
```

### Rust

```rust
use std::collections::HashMap;
use std::path::{Path, PathBuf};
use std::sync::Arc;

use anyhow::{Context, Result};
use tokio::sync::RwLock;

/// A parsed Yamlink note with strongly-typed frontmatter.
#[derive(Debug, Clone, serde::Deserialize, serde::Serialize)]
pub struct Note {
    pub id: String,
    pub name: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub date: Option<chrono::NaiveDate>,
    #[serde(default)]
    pub tags: Vec<String>,
    #[serde(default)]
    pub related: Vec<String>,
}

pub type VaultIndex = Arc<RwLock<HashMap<String, Note>>>;

/// Walk a vault and index all notes by ID.
pub async fn index_vault(root: &Path) -> Result<VaultIndex> {
    let mut index = HashMap::new();
    let mut walker = tokio::fs::read_dir(root)
        .await
        .with_context(|| format!("Cannot read vault at {}", root.display()))?;

    while let Some(entry) = walker.next_entry().await? {
        let path: PathBuf = entry.path();
        if path.extension().and_then(|e| e.to_str()) == Some("md") {
            let text = tokio::fs::read_to_string(&path).await?;
            if let Ok(note) = parse_note(&text) {
                index.insert(note.id.clone(), note);
            }
        }
    }

    Ok(Arc::new(RwLock::new(index)))
}

fn parse_note(text: &str) -> Result<Note> {
    let fm = text
        .strip_prefix("---\n")
        .and_then(|s| s.split_once("\n---\n"))
        .map(|(fm, _)| fm)
        .context("No frontmatter found")?;

    serde_yaml::from_str(fm).context("Failed to parse YAML frontmatter")
}

// Trait with lifetime annotation
pub trait Queryable<'q> {
    type Output: Iterator<Item = &'q Note>;
    fn query(&'q self, filter: &dyn Fn(&Note) -> bool) -> Self::Output;
}

// Macro
macro_rules! assert_note_field {
    ($note:expr, $field:ident, $expected:expr) => {
        assert_eq!($note.$field, $expected, "Field {} mismatch", stringify!($field));
    };
}
```

### Go

```go
package vault

import (
    "bufio"
    "context"
    "fmt"
    "os"
    "path/filepath"
    "strings"
    "sync"
    "time"
)

// Note represents a single Yamlink note with its frontmatter.
type Note struct {
    ID      string
    Name    string
    Date    time.Time
    Tags    []string
    Related []string
}

// Vault manages an indexed collection of notes.
type Vault struct {
    mu    sync.RWMutex
    index map[string]*Note
    root  string
}

func NewVault(root string) *Vault {
    return &Vault{
        root:  root,
        index: make(map[string]*Note),
    }
}

// Scan walks the vault directory and indexes all notes concurrently.
func (v *Vault) Scan(ctx context.Context) error {
    var wg sync.WaitGroup
    errCh := make(chan error, 1)

    err := filepath.WalkDir(v.root, func(path string, d os.DirEntry, err error) error {
        if err != nil { return err }
        if ctx.Err() != nil { return ctx.Err() }
        if d.IsDir() || !strings.HasSuffix(path, ".md") { return nil }

        wg.Add(1)
        go func(p string) {
            defer wg.Done()
            note, parseErr := parseNote(p)
            if parseErr != nil {
                select {
                case errCh <- fmt.Errorf("parsing %s: %w", p, parseErr):
                default:
                }
                return
            }
            v.mu.Lock()
            v.index[note.ID] = note
            v.mu.Unlock()
        }(path)
        return nil
    })

    wg.Wait()
    close(errCh)

    if err != nil { return err }
    return <-errCh
}

func parseNote(path string) (*Note, error) {
    f, err := os.Open(path)
    if err != nil { return nil, err }
    defer f.Close()

    scanner := bufio.NewScanner(f)
    note := &Note{}
    inFM := false

    for scanner.Scan() {
        line := scanner.Text()
        switch {
        case line == "---" && !inFM:
            inFM = true
        case line == "---" && inFM:
            return note, nil
        case inFM && strings.HasPrefix(line, "id: "):
            note.ID = strings.TrimPrefix(line, "id: ")
        case inFM && strings.HasPrefix(line, "name: "):
            note.Name = strings.TrimPrefix(line, "name: ")
        }
    }
    return nil, fmt.Errorf("no frontmatter in %s", path)
}
```

### Bash / Shell

```bash
#!/usr/bin/env bash
set -euo pipefail
IFS=$'\n\t'

readonly VAULT_DIR="${YAMLINK_VAULT:-$HOME/.yamlink/vault}"
readonly BACKUP_DIR="${YAMLINK_BACKUP:-$HOME/.yamlink/backups}"
readonly LOG_FILE="/var/log/yamlink-sync.log"

log() { printf '[%s] %s\n' "$(date -u +%FT%TZ)" "$*" | tee -a "$LOG_FILE"; }
die() { log "ERROR: $*" >&2; exit 1; }

require_cmd() {
  for cmd in "$@"; do
    command -v "$cmd" &>/dev/null || die "Required command not found: $cmd"
  done
}

require_cmd git jq fzf

backup_vault() {
  local ts
  ts=$(date -u +%Y%m%dT%H%M%SZ)
  local dest="${BACKUP_DIR}/${ts}"

  mkdir -p "$dest"
  rsync -a --exclude='.git' "$VAULT_DIR/" "$dest/"
  log "Backup created: $dest"
}

list_notes() {
  local query="${1:-}"
  find "$VAULT_DIR" -name '*.md' -type f \
    | sort \
    | while IFS= read -r file; do
        id=$(awk '/^id:/{print $2; exit}' "$file")
        name=$(awk '/^name:/{$1=""; print; exit}' "$file")
        printf '%s\t%s\t%s\n' "$id" "${name# }" "$file"
      done \
    | { [[ -n "$query" ]] && grep -i "$query" || cat; }
}

# Case statement
run_command() {
  case "${1:-help}" in
    backup) backup_vault ;;
    list)   list_notes "${2:-}" ;;
    sync)
      log "Syncing vault..."
      git -C "$VAULT_DIR" pull --rebase --autostash 2>&1 | log
      ;;
    *) die "Unknown command: ${1}. Usage: $0 {backup|list|sync}" ;;
  esac
}

run_command "$@"
```

### Dockerfile

```dockerfile
# syntax=docker/dockerfile:1.7
ARG NODE_VERSION=22
ARG ALPINE_VERSION=3.20

# ── Build Stage ──────────────────────────────────────────────────────────────
FROM node:${NODE_VERSION}-alpine${ALPINE_VERSION} AS builder
LABEL stage=builder

WORKDIR /app

COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm \
    npm ci --omit=dev

COPY src/ ./src/
COPY tsconfig.json ./

RUN npm run build

# ── Test Stage ────────────────────────────────────────────────────────────────
FROM builder AS test
RUN npm install --include=dev
RUN npm test

# ── Runtime Stage ─────────────────────────────────────────────────────────────
FROM node:${NODE_VERSION}-alpine${ALPINE_VERSION} AS runtime

ENV NODE_ENV=production
ENV PORT=3000

RUN addgroup -S appgroup && adduser -S appuser -G appgroup

WORKDIR /app

COPY --from=builder --chown=appuser:appgroup /app/dist ./dist
COPY --from=builder --chown=appuser:appgroup /app/node_modules ./node_modules

USER appuser
EXPOSE ${PORT}

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
    CMD wget -qO- http://localhost:${PORT}/health || exit 1

ENTRYPOINT ["node", "dist/server.js"]
CMD ["--log-level=info"]
```

### GraphQL

```graphql
# Schema definition
schema {
  query:    Query
  mutation: Mutation
  subscription: Subscription
}

type Note implements Node {
  id:      ID!
  name:    String!
  date:    Date
  tags:    [String!]!
  related: [Note!]!
  schema:  String
  body:    String
  links:   [Wikilink!]!
}

type Wikilink {
  target: String!
  alias:  String
  note:   Note
}

input NoteFilter {
  tags:       [String!]
  dateAfter:  Date
  dateBefore: Date
  schema:     String
  hasRelated: Boolean
}

type Query {
  note(id: ID!): Note
  notes(
    filter: NoteFilter
    orderBy: NoteOrderBy = DATE_DESC
    limit:  Int = 20
    offset: Int = 0
  ): NoteConnection!
}

type Mutation {
  createNote(input: CreateNoteInput!): NotePayload!
  updateNote(id: ID!, patch: NotePatch!): NotePayload!
}

type Subscription {
  noteChanged(vaultId: ID!): NoteEvent!
}

enum NoteOrderBy { DATE_DESC DATE_ASC NAME_ASC NAME_DESC }

# Query example
query FetchRelatedNotes($id: ID!, $limit: Int = 5) {
  note(id: $id) {
    id
    name
    related(limit: $limit) {
      id
      name
      tags
    }
  }
}
```

### JSON

```json
{
  "$schema": "https://yamlink.dev/schemas/note-v1.json",
  "id": "battle-of-adwa-1896",
  "name": "Battle of Adwa",
  "date": "1896-03-01",
  "type": "event",
  "tags": ["history", "africa", "colonialism"],
  "related": ["emperor-menelik-ii", "scramble-for-africa"],
  "metadata": {
    "coordinates": { "lat": 14.166, "lon": 38.916 },
    "casualties": { "ethiopian": 7000, "italian": 7000 },
    "outcome": "Ethiopian victory",
    "verified": true,
    "confidence": 0.95
  },
  "links": [
    { "target": "emperor-menelik-ii",   "alias": "Menelik II" },
    { "target": "empress-taytu-betul",  "alias": "Taytu Betul" }
  ]
}
```

### YAML

```yaml
# Yamlink vault configuration
vault:
  name: "Historical Records"
  version: 2
  schema_version: "1.0.0"

settings:
  auto_index: true
  watch_interval: 500   # milliseconds
  exclude_patterns:
    - "*.tmp"
    - ".git/**"
    - "node_modules/**"

# Anchor / alias example
defaults: &note_defaults
  type: note
  status: active
  priority: 1

event_template:
  <<: *note_defaults
  type: event
  required_fields:
    - id
    - name
    - date
    - outcome

# Block scalars
description: |
  Multi-line literal block.
  Each line is preserved exactly.
  Including trailing newline.

summary: >
  Folded block scalar — newlines
  become spaces here,
  except between paragraphs.
```

### TOML

```toml
# Yamlink Themes — Extension Manifest
[package]
name        = "yamlink-themes"
version     = "2.0.0"
description = "World-class VS Code theme for Yamlink"
license     = "MIT"

[package.metadata]
homepage    = "https://yamlink.dev"
repository  = "https://github.com/yamlink/themes"
keywords    = ["vscode", "theme", "yamlink", "markdown"]

[[themes]]
label   = "Yamlink Night"
uiTheme = "vs-dark"
path    = "./themes/yamlink-night.json"

[[themes]]
label   = "Yamlink Ghost"
uiTheme = "vs-dark"
path    = "./themes/yamlink-ghost.json"

[[themes]]
label   = "Yamlink Dawn"
uiTheme = "vs"
path    = "./themes/yamlink-dawn.json"

[build]
exclude = [
    "tests/**",
    "scripts/**",
    "docs/**",
    ".github/**",
]
```

### SQL

```sql
-- Yamlink query materialized as SQL for illustration
CREATE SCHEMA IF NOT EXISTS yamlink;

CREATE TABLE yamlink.notes (
    id          TEXT PRIMARY KEY,
    name        TEXT        NOT NULL,
    date        DATE,
    schema_type TEXT        NOT NULL DEFAULT 'note',
    status      TEXT        NOT NULL DEFAULT 'active',
    body        TEXT,
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_notes_date   ON yamlink.notes (date  DESC NULLS LAST);
CREATE INDEX idx_notes_schema ON yamlink.notes (schema_type);

CREATE TABLE yamlink.tags (
    note_id TEXT REFERENCES yamlink.notes(id) ON DELETE CASCADE,
    tag     TEXT NOT NULL,
    PRIMARY KEY (note_id, tag)
);

-- Query: events in Africa tagged with colonialism
SELECT
    n.id,
    n.name,
    n.date,
    array_agg(t.tag ORDER BY t.tag) AS tags
FROM yamlink.notes n
JOIN yamlink.tags  t ON t.note_id = n.id
WHERE n.schema_type = 'event'
  AND n.date BETWEEN '1880-01-01' AND '1920-12-31'
  AND EXISTS (
      SELECT 1 FROM yamlink.tags
      WHERE note_id = n.id AND tag = 'africa'
  )
GROUP BY n.id, n.name, n.date
HAVING count(*) FILTER (WHERE t.tag = 'colonialism') > 0
ORDER BY n.date;
```

### Elixir

```elixir
defmodule Yamlink.Vault do
  @moduledoc """
  Manages a Yamlink vault — indexing and querying notes.
  """

  use GenServer
  require Logger

  alias Yamlink.{Note, Parser}

  @type state :: %{root: String.t(), index: %{String.t() => Note.t()}}

  # Client API

  def start_link(opts) do
    root = Keyword.fetch!(opts, :root)
    GenServer.start_link(__MODULE__, root, name: __MODULE__)
  end

  def get_note(id), do: GenServer.call(__MODULE__, {:get, id})
  def list_notes(filter \\ []), do: GenServer.call(__MODULE__, {:list, filter})

  # Server callbacks

  @impl true
  def init(root) do
    {:ok, %{root: root, index: %{}}, {:continue, :scan}}
  end

  @impl true
  def handle_continue(:scan, state) do
    index =
      Path.wildcard(Path.join(state.root, "**/*.md"))
      |> Enum.reduce(%{}, fn path, acc ->
        case Parser.parse_file(path) do
          {:ok, note}  -> Map.put(acc, note.id, note)
          {:error, reason} ->
            Logger.warning("Skipping #{path}: #{reason}")
            acc
        end
      end)

    {:noreply, %{state | index: index}}
  end

  @impl true
  def handle_call({:get, id}, _from, state) do
    {:reply, Map.fetch(state.index, id), state}
  end

  # Pattern matching on list filter
  def handle_call({:list, filter}, _from, state) do
    notes =
      state.index
      |> Map.values()
      |> Enum.filter(fn note ->
        Enum.all?(filter, fn
          {:tag, tag}     -> tag in note.tags
          {:schema, s}    -> note.schema == s
          {:date_after, d} -> note.date >= d
          _               -> true
        end)
      end)
      |> Enum.sort_by(& &1.date, :desc)

    {:reply, {:ok, notes}, state}
  end
end
```

### Ruby

```ruby
# frozen_string_literal: true

require 'yaml'
require 'date'
require 'pathname'

module Yamlink
  # Represents a single note in the vault.
  Note = Data.define(:id, :name, :date, :tags, :related, :schema) do
    def initialize(id:, name:, date: nil, tags: [], related: [], schema: 'note')
      super
    end

    def events? = schema == 'event'
    def tagged?(tag) = tags.include?(tag)
    def to_s = "#{id}: #{name}"
  end

  class Vault
    attr_reader :root, :index

    FRONTMATTER_RE = /\A---\n(?<fm>.+?)\n---/m

    def initialize(root)
      @root  = Pathname(root)
      @index = {}
    end

    def scan!
      @root.glob('**/*.md').each do |path|
        note = parse_note(path)
        @index[note.id] = note if note
      rescue StandardError => e
        warn "Skipping #{path.basename}: #{e.message}"
      end
      self
    end

    def query(tags: nil, schema: nil, date_after: nil)
      @index.values.select do |note|
        (tags.nil? || tags.all? { note.tagged?(_1) }) &&
          (schema.nil? || note.schema == schema) &&
          (date_after.nil? || note.date >= date_after)
      end.sort_by(&:date).reverse
    end

    private

    def parse_note(path)
      match = path.read.match(FRONTMATTER_RE) or return nil
      fm = YAML.safe_load(match[:fm], permitted_classes: [Date, Symbol])
      Note.new(**fm.transform_keys(&:to_sym).slice(:id, :name, :date, :tags, :related, :schema))
    end
  end
end
```

### PHP

```php
<?php

declare(strict_types=1);

namespace Yamlink\Vault;

use DateTimeImmutable;
use InvalidArgumentException;
use Symfony\Component\Yaml\Yaml;

/**
 * Represents a parsed Yamlink note.
 */
final readonly class Note
{
    public function __construct(
        public string $id,
        public string $name,
        public ?DateTimeImmutable $date = null,
        /** @var string[] */
        public array $tags = [],
        /** @var string[] */
        public array $related = [],
        public string $schema = 'note',
    ) {}

    public function isEvent(): bool
    {
        return $this->schema === 'event';
    }

    public function hasTag(string $tag): bool
    {
        return in_array($tag, $this->tags, strict: true);
    }
}

/**
 * Indexes and queries a Yamlink vault.
 */
final class Vault
{
    /** @var array<string, Note> */
    private array $index = [];

    public function __construct(private readonly string $root) {}

    public function scan(): static
    {
        $iterator = new \RecursiveIteratorIterator(
            new \RecursiveDirectoryIterator($this->root),
        );

        foreach ($iterator as $file) {
            if ($file->getExtension() !== 'md') {
                continue;
            }
            try {
                $note = $this->parseNote($file->getPathname());
                $this->index[$note->id] = $note;
            } catch (\Throwable $e) {
                // Log and continue
            }
        }

        return $this;
    }

    private function parseNote(string $path): Note
    {
        $content = file_get_contents($path);
        if (!preg_match('/^---\n(?P<fm>.+?)\n---/ms', $content, $m)) {
            throw new InvalidArgumentException('No frontmatter in ' . $path);
        }

        $fm = Yaml::parse($m['fm']);
        return new Note(
            id:     $fm['id'],
            name:   $fm['name'],
            date:   isset($fm['date']) ? new DateTimeImmutable($fm['date']) : null,
            tags:   $fm['tags'] ?? [],
            schema: $fm['type'] ?? 'note',
        );
    }
}
```

### C / C++

```c
/* C — Vault scanner with POSIX directory traversal */
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <dirent.h>
#include <sys/stat.h>

#define MAX_NOTES 4096
#define MAX_ID    128
#define MAX_NAME  256

typedef struct {
    char id[MAX_ID];
    char name[MAX_NAME];
    char date[12];  /* YYYY-MM-DD\0 */
    int  tag_count;
} Note;

static int parse_frontmatter(const char *path, Note *out)
{
    FILE *fp = fopen(path, "r");
    if (!fp) return -1;

    char line[512];
    int in_fm = 0;
    memset(out, 0, sizeof(*out));

    while (fgets(line, sizeof(line), fp)) {
        /* Strip trailing newline */
        line[strcspn(line, "\r\n")] = '\0';

        if (strcmp(line, "---") == 0) {
            if (!in_fm) { in_fm = 1; continue; }
            else         break;
        }
        if (!in_fm) continue;

        if (strncmp(line, "id: ", 4) == 0)
            strncpy(out->id,   line + 4, MAX_ID   - 1);
        else if (strncmp(line, "name: ", 6) == 0)
            strncpy(out->name, line + 6, MAX_NAME - 1);
        else if (strncmp(line, "date: ", 6) == 0)
            strncpy(out->date, line + 6, 10);
    }

    fclose(fp);
    return (out->id[0] != '\0') ? 0 : -1;
}
```

```cpp
// C++ — Template vault scanner
#include <algorithm>
#include <filesystem>
#include <fstream>
#include <functional>
#include <stdexcept>
#include <string>
#include <unordered_map>
#include <vector>

namespace fs = std::filesystem;

struct Note {
    std::string id;
    std::string name;
    std::string date;
    std::vector<std::string> tags;
};

template<typename Predicate>
class Vault {
public:
    explicit Vault(fs::path root) : root_(std::move(root)) {}

    void scan() {
        for (const auto& entry : fs::recursive_directory_iterator(root_)) {
            if (entry.path().extension() != ".md") continue;
            try {
                auto note = parse_note(entry.path());
                index_.emplace(note.id, std::move(note));
            } catch (const std::exception& e) {
                // Skip unparseable files
            }
        }
    }

    [[nodiscard]] std::vector<const Note*> query(Predicate pred) const {
        std::vector<const Note*> result;
        for (const auto& [_, note] : index_) {
            if (pred(note)) result.push_back(&note);
        }
        std::sort(result.begin(), result.end(),
            [](const Note* a, const Note* b) { return a->date > b->date; });
        return result;
    }

private:
    fs::path root_;
    std::unordered_map<std::string, Note> index_;

    static Note parse_note(const fs::path& path);
};
```

### Diff

```diff
diff --git a/themes/yamlink-night.json b/themes/yamlink-night.json
index a1b2c3d..e4f5a6b 100644
--- a/themes/yamlink-night.json
+++ b/themes/yamlink-night.json
@@ -1,8 +1,12 @@
 {
   "name": "Yamlink Night",
   "$colorPalette": {
-    "_amber": "#FFB86C",
+    "_amber": "#E7A85A",
+    "_pink": "#FF429F",
+    "_error": "#FF4A6A",
     "_mint": "#C5FFBF",
     "_lavender": "#C49BF0"
   },
+  "semanticTokenColors": {
+    "yamlink.view.block": { "foreground": "#E7A85A", "fontStyle": "bold" }
+  },
   "tokenColors": [
```

### Regular Expressions

```regexp
# Named capture groups
(?P<year>\d{4})-(?P<month>0[1-9]|1[0-2])-(?P<day>0[1-9]|[12]\d|3[01])

# Wikilink pattern
\[\[(?P<target>[^\]|]+?)(?:\|(?P<alias>[^\]]+))?\]\]

# !view query parser — command and optional keyword
^!(?P<cmd>view|query)\s+(?P<type>\w+)(?:\s+where\s+(?P<filter>.+))?$

# Email with unicode support
(?:[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*|"(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@

# Character classes and quantifiers
[a-zA-Z_]\w*          # identifier
0[xX][0-9a-fA-F]+     # hex literal
\b(?:true|false|null)\b  # keywords
```

### INI / Config

```ini
; Yamlink CLI configuration
[core]
vault      = /home/user/.yamlink/vault
log_level  = info
auto_index = true
watch      = false

[sync]
remote   = git@github.com:user/vault.git
branch   = main
interval = 300

[ui]
theme    = yamlink-night
font     = "JetBrains Mono"
font_size = 14
line_height = 1.6

[query]
default_limit = 20
date_format   = %Y-%m-%d
```

---

## Mixed Content Sections

### Code Inside Lists

- Use `npm run test:themes` to run the full suite
- Use `npm run simulate` to generate the HTML preview
- Check [`tests/fixtures/`](../tests/fixtures/) for all fixture files

### Code Inside Blockquotes

> The core invariant: every palette color must appear in exactly one semantic hue lane.
>
> ```typescript
> const palette = theme.$colorPalette;
> const hues = ['mint', 'lavender', 'pink', 'amber'] as const;
> ```

### Table with Code

| Script | Command | Purpose |
|--------|---------|---------|
| Validate | `npm run validate` | WCAG + structure checks |
| Benchmark | `npm run benchmark` | Coverage vs references |
| Simulate | `npm run simulate` | HTML browser preview |
| All | `npm run test:themes` | Full suite |

### Nested List with Wikilinks

1. **Africa notes**
   - [[battle-of-adwa-1896]] — Ethiopian victory, 1896
   - [[scramble-for-africa]] — broader context
     - [[treaty-of-wuchale]] — diplomatic trigger
2. **Key figures**
   - [[emperor-menelik-ii]] — led Ethiopian forces
   - [[empress-taytu-betul]] — commanded artillery

---

*Last reviewed: 2026-05-20 — Yamlink Themes v2.0*
