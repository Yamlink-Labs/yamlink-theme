# Yamlink Theme Showcase

This file is a single visual fixture for validating the Yamlink theme family.

> Blockquotes, inline `code`, **bold**, *italic*, and ~~strikethrough~~ should all read clearly.

- Bullet list item
- [Link to VS Code](https://code.visualstudio.com/)
- Task list:
  - [x] Completed
  - [ ] Pending

| Column A | Column B | Column C |
| --- | --- | --- |
| text | `inline code` | [link](https://example.com) |
| bold | *italic* | ~~strike~~ |

## JSON

```json
{
  "name": "yamlink",
  "version": "0.0.1",
  "enabled": true,
  "count": 42,
  "ratio": 0.618,
  "theme": null,
  "colors": {
    "primary": "#ff429f",
    "secondary": "#5ecfbe",
    "accent": "#7eb8ff"
  },
  "items": [
    "alpha",
    "beta",
    {
      "nested": "value",
      "flags": [true, false, null]
    }
  ]
}
```

## YAML

```yaml
name: yamlink
version: 0.0.1
enabled: true
theme:
  family: dusk
  accents:
    primary: "#ff429f"
    secondary: "#5ecfbe"
  states:
    - active
    - inactive
    - disabled
  metadata: null
```

## TOML

```toml
title = "Yamlink"
version = "0.0.1"
enabled = true
ratio = 0.618

[theme]
family = "night"
accent = "#ff429f"

[[theme.variants]]
name = "night"
soft = false

[[theme.variants]]
name = "dawn"
soft = true
```

## TypeScript

```ts
import type { ReactNode } from "react";
import fs from "node:fs/promises";

type ThemeMode = "night" | "dusk" | "dawn";

interface ThemeConfig {
  readonly name: string;
  readonly mode: ThemeMode;
  readonly accents: {
    primary: string;
    secondary: string;
  };
  optional?: number | null;
}

const DEFAULT_THEME: ThemeConfig = {
  name: "yamlink",
  mode: "night",
  accents: {
    primary: "#ff429f",
    secondary: "#5ecfbe",
  },
  optional: null,
};

export async function loadTheme(path: string): Promise<ThemeConfig> {
  try {
    const raw = await fs.readFile(path, "utf8");
    const parsed = JSON.parse(raw) as ThemeConfig;
    return parsed?.mode ? parsed : DEFAULT_THEME;
  } catch (error) {
    console.error("Failed to load theme:", error);
    return DEFAULT_THEME;
  }
}

export function formatLabel(value: string | number, active = false): string {
  const prefix = active ? "active" : "idle";
  return `${prefix}:${String(value).toUpperCase()}`;
}
```

## TSX / JSX

```tsx
import { useEffect, useState } from "react";

type ButtonProps = {
  title: string;
  disabled?: boolean;
  children?: React.ReactNode;
};

export function ThemeCard({ title, disabled = false, children }: ButtonProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (disabled) return;
    const timer = setInterval(() => setCount((n) => n + 1), 1000);
    return () => clearInterval(timer);
  }, [disabled]);

  return (
    <section className="theme-card" data-theme="yamlink">
      <h2>{title}</h2>
      <button disabled={disabled} onClick={() => setCount((n) => n + 1)}>
        Count: {count}
      </button>
      <input placeholder="Search theme tokens" />
      <a href="https://example.com/docs">Documentation</a>
      {children ?? <span>No children provided.</span>}
    </section>
  );
}
```

## HTML

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Yamlink Preview</title>
  </head>
  <body>
    <main id="app">
      <section class="hero" data-mode="night">
        <h1>Hello, Yamlink</h1>
        <input type="text" placeholder="Search..." />
        <button disabled>Disabled button</button>
      </section>
    </main>
  </body>
</html>
```

## CSS / SCSS

```scss
$primary: #ff429f;
$surface: #151617;

:root {
  --primary: #ff429f;
  --surface: #151617;
  --radius: 12px;
}

.theme-card,
#app {
  display: grid;
  gap: 0.75rem;
  color: var(--primary);
  background: linear-gradient(180deg, $surface, #1c1d1f);

  &:hover {
    border-color: color-mix(in srgb, $primary 60%, white);
  }

  > button:disabled {
    opacity: 0.5;
  }
}
```

## Python

```python
from __future__ import annotations

from dataclasses import dataclass
from pathlib import Path


@dataclass(frozen=True)
class Theme:
    name: str
    mode: str
    enabled: bool = True


def load_theme(path: Path) -> Theme | None:
    try:
        text = path.read_text(encoding="utf-8")
        return Theme(name="yamlink", mode="night", enabled=bool(text))
    except OSError as exc:
        print(f"error: {exc!r}")
        return None
```

## Rust

```rust
#[derive(Debug, Clone)]
struct Theme<'a> {
    name: &'a str,
    active: bool,
}

fn render(theme: Theme) -> Result<String, String> {
    match theme.active {
        true => Ok(format!("theme:{}:active", theme.name)),
        false => Err(String::from("inactive theme")),
    }
}
```

## Go

```go
package main

import "fmt"

type Theme struct {
    Name   string
    Active bool
}

func main() {
    theme := Theme{Name: "yamlink", Active: true}
    fmt.Printf("theme=%s active=%t\n", theme.Name, theme.Active)
}
```

## Shell

```bash
#!/usr/bin/env bash
set -euo pipefail

THEME_NAME="yamlink"
THEME_MODE="${1:-night}"

if [[ "$THEME_MODE" == "dawn" ]]; then
  echo "Using light mode"
else
  echo "Using dark mode: $THEME_MODE"
fi
```

## SQL

```sql
SELECT id, name, theme_mode
FROM users
WHERE enabled = TRUE
  AND theme_mode IN ('night', 'dusk', 'dawn')
ORDER BY created_at DESC;
```

## Diff

```diff
diff --git a/theme.json b/theme.json
index 1111111..2222222 100644
--- a/theme.json
+++ b/theme.json
@@ -1,5 +1,5 @@
-"background": "#151217"
+"background": "#151617"
 "foreground": "#E6E8EB"
-"panel": "#0C0F13"
+"panel": "#1C1D1F"
 "accent": "#FF429F"
```

## Regex / Env / Logs

```txt
Regex: ^(?<name>[a-z0-9_-]+)\.(json|ya?ml|toml)$
ENV: THEME_MODE=dusk
INFO  2026-04-07T10:15:00Z theme loaded
WARN  2026-04-07T10:15:01Z fallback accent applied
ERROR 2026-04-07T10:15:02Z invalid token color
```
