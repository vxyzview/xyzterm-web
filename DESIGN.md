# Design

The xyzterm website inherits the app's own visual plate: warm near-black, one tan accent, no decoration. Type does the work, and every claim is either the product's own words or a real screenshot.

## Tokens

| Token | Value | Role |
| --- | --- | --- |
| `--bg` | `#0a0908` | Ground, from the app's brand plate |
| `--panel` | `#110f0c` | Raised surfaces (command block) |
| `--line` | `#2a251e` | Hairlines between rows and sections |
| `--line-strong` | `#4e463a` | Borders that need to read as edges |
| `--tan` | `#d4ab88` | The single accent: links, labels, cursor, primary button |
| `--paper` | `#e6e1da` | Headings |
| `--paper-soft` | `#d3c4b4` | Body text |
| `--muted` | `#9a9187` | Meta, captions, secondary labels |

## Type

- **Roboto Flex** for headings and prose: the app's own Material 3 Expressive face, inherited rather than chosen.
- **JetBrains Mono** for labels, meta, captions, the man-page header and code: the terminal voice.
- Display headings use weight 800 with -0.035em tracking; labels are mono, uppercase, tracked 0.2em or more.

## Layout

- 1200px max width, fluid side padding.
- Sections separated by a single hairline, not cards.
- Features are a man page (`XYZTERM(1)`), not a card grid: a term/definition row per capability.
- Screens are real app screenshots in a horizontal, scroll-snapping row.

## Motion

One authored moment: the hero rises in with an exponential ease-out, staggered by line. The wordmark cursor blinks. Everything stops under `prefers-reduced-motion`.

## Rules

- No gradients, glass, glows, or fake device chrome.
- No invented product claims; screenshots and copy trace back to the xyzterm repository.
- Tan is the only accent. If a new element needs emphasis, use weight or scale first.
