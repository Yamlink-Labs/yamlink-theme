# Yamlink Theme Quality Report

Generated: 2026-06-06T04:11:05.282Z

## Themes

### Yamlink Night

- Type: `dark`
- Workbench colors: `472`
- Token color rules: `148`
- Semantic token rules: `26`
- Palette entries: `28`
- Contrast checks:
  - foreground on editor.background: 7.14 (target 4.5)
  - editor.foreground on editor.background: 14.76 (target 4.5)
  - sideBar.foreground on sideBar.background: 8.11 (target 4.5)
  - tab.activeForeground on tab.activeBackground: 14.88 (target 4.5)
  - tab.inactiveForeground on tab.inactiveBackground: 4.59 (target 3)
  - menu.foreground on menu.background: 6.65 (target 4.5)
  - menu.selectionForeground on menu.selectionBackground: 7.87 (target 4.5)
  - list.activeSelectionForeground on list.activeSelectionBackground: 10.24 (target 4.5)
  - terminal.foreground on terminal.background: 7.14 (target 4.5)
  - statusBar.foreground on statusBar.background: 7.50 (target 4.5)
- Workbench surface coverage:
  - activityBar: 6
  - badge: 2
  - breadcrumb: 4
  - button: 6
  - chat: 5
  - diffEditor: 6
  - editor: 21
  - editorCursor: 2
  - editorGroup: 3
  - editorHoverWidget: 4
  - editorIndentGuide: 12
  - editorLineNumber: 2
  - editorSuggestWidget: 7
  - input: 4
  - list: 14
  - menu: 6
  - menubar: 3
  - minimap: 5
  - notebook: 5
  - panel: 2
  - peekView: 1
  - quickInput: 2
  - scrollbar: 1
  - sideBar: 4
  - statusBar: 7
  - tab: 16
  - terminal: 20
  - textLink: 2
  - titleBar: 5

### Yamlink Ghost

- Type: `dark`
- Workbench colors: `472`
- Token color rules: `148`
- Semantic token rules: `26`
- Palette entries: `27`
- Contrast checks:
  - foreground on editor.background: 4.53 (target 4.5)
  - editor.foreground on editor.background: 4.53 (target 4.5)
  - sideBar.foreground on sideBar.background: 4.78 (target 4.5)
  - tab.activeForeground on tab.activeBackground: 13.77 (target 4.5)
  - tab.inactiveForeground on tab.inactiveBackground: 4.46 (target 3)
  - menu.foreground on menu.background: 4.66 (target 4.5)
  - menu.selectionForeground on menu.selectionBackground: 9.22 (target 4.5)
  - list.activeSelectionForeground on list.activeSelectionBackground: 10.86 (target 4.5)
  - terminal.foreground on terminal.background: 4.53 (target 4.5)
  - statusBar.foreground on statusBar.background: 4.64 (target 4.5)
- Workbench surface coverage:
  - activityBar: 6
  - badge: 2
  - breadcrumb: 4
  - button: 6
  - chat: 5
  - diffEditor: 6
  - editor: 21
  - editorCursor: 2
  - editorGroup: 3
  - editorHoverWidget: 4
  - editorIndentGuide: 12
  - editorLineNumber: 2
  - editorSuggestWidget: 7
  - input: 4
  - list: 14
  - menu: 6
  - menubar: 3
  - minimap: 5
  - notebook: 5
  - panel: 2
  - peekView: 1
  - quickInput: 2
  - scrollbar: 1
  - sideBar: 4
  - statusBar: 7
  - tab: 16
  - terminal: 20
  - textLink: 2
  - titleBar: 5

### Yamlink Dawn

- Type: `light`
- Workbench colors: `472`
- Token color rules: `147`
- Semantic token rules: `26`
- Palette entries: `30`
- Contrast checks:
  - foreground on editor.background: 15.09 (target 4.5)
  - editor.foreground on editor.background: 15.09 (target 4.5)
  - sideBar.foreground on sideBar.background: 10.12 (target 4.5)
  - tab.activeForeground on tab.activeBackground: 15.09 (target 4.5)
  - tab.inactiveForeground on tab.inactiveBackground: 7.96 (target 3)
  - menu.foreground on menu.background: 10.31 (target 4.5)
  - menu.selectionForeground on menu.selectionBackground: 9.92 (target 4.5)
  - list.activeSelectionForeground on list.activeSelectionBackground: 8.93 (target 4.5)
  - terminal.foreground on terminal.background: 10.12 (target 4.5)
  - statusBar.foreground on statusBar.background: 8.84 (target 4.5)
- Workbench surface coverage:
  - activityBar: 6
  - badge: 2
  - breadcrumb: 4
  - button: 6
  - chat: 5
  - diffEditor: 6
  - editor: 21
  - editorCursor: 2
  - editorGroup: 3
  - editorHoverWidget: 4
  - editorIndentGuide: 12
  - editorLineNumber: 2
  - editorSuggestWidget: 7
  - input: 4
  - list: 14
  - menu: 6
  - menubar: 3
  - minimap: 5
  - notebook: 5
  - panel: 2
  - peekView: 1
  - quickInput: 2
  - scrollbar: 1
  - sideBar: 4
  - statusBar: 7
  - tab: 16
  - terminal: 20
  - textLink: 2
  - titleBar: 5

## Fixture Matrix

- color-lanes.md
- mega-fixture.md
- sample.css
- sample.diff
- sample.dockerfile
- sample.go
- sample.json
- sample.log
- sample.sh
- sample.tsx
- sample.yaml
- yamlink-note.md

## Manual Review Gates

- Verify all three themes in Extension Development Host.
- Review Markdown, YAML, JSON, TSX, CSS, diff, and terminal fixtures.
- Review Yamlink note fixture for frontmatter, wikilinks, headings, and !view blocks.
- Compare Explorer, tabs, panel, status bar, quick pick, suggest widget, hover, diff, and terminal.
- Confirm Git state colors are consistent across Explorer, tabs, and diff surfaces.
- Confirm Dawn has clear bench separation without pastel or shell tint.
- Confirm Ghost tonal system: only wikilinks should break the near-gray palette.
- Confirm Night stays sharp without red/plum drift in base surfaces.

## Release Standard

- `npm run validate` passes.
- `npm run benchmark` reviewed against Tokyo Night benchmark categories.
- `npm run quality` refreshed.
- Visual screenshots approved for Night, Ghost, Dawn.
- Yamlink extension webviews checked against the active theme.