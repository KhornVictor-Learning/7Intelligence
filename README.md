# The 7 Levels of Intelligence

An interactive, minimalist guide to the **7 levels of intelligence**—from gathering raw facts to combining knowledge, humility, and judgment in real life.

## Progression Overview

```mermaid
flowchart LR
    L1["1. The Collector"] --> L2["2. The Understander"]
    L2 --> L3["3. The Problem Solver (Plateau)"]
    L3 --> L4["4. Knows What They Don't Know"]
    L4 --> L5["5. The Updater"]
    L5 --> L6["6. The Connector"]
    L6 --> L7["7. Wisdom"]
```

---

## The 7 Levels

### 1. The Collector

Gathers facts, quotes, trivia, and information without necessarily connecting or applying them.

### 2. The Understander

Moves past memorizing facts to grasp how and why things actually work.

### 3. The Problem Solver

Applies that understanding to fix issues, debug systems, and get practical results. *(Where many capable people plateau.)*

### 4. The One Who Knows What They Don't Know

Develops self-awareness and intellectual humility, clearly spotting their own blind spots and limits.

### 5. The Updater

Actively changes their beliefs, habits, and mental models when better evidence appears.

### 6. The Connector

Links ideas across completely different fields and spots deeper patterns others miss.

### 7. Wisdom

Combines knowledge, humility, and judgment to make sound long-term decisions in real life.

---

## Data Source

All 7 statements, summaries, examples, narrations, tips, and chat prompts live in [`7intelligence.json`](7intelligence.json).

- When served over HTTP (e.g., `python -m http.server`, VS Code Live Server, or GitHub Pages), [`index.html`](index.html) fetches [`7intelligence.json`](7intelligence.json) directly.
- When opened directly via `file://`, browsers restrict `fetch()` for local JSON files, so [`script.js`](script.js) includes a synced fallback snapshot to ensure the page still works offline without errors.

## Interactive Web Guide

Open [`index.html`](index.html) in a browser—or run a local server (`python -m http.server`) so edits to [`7intelligence.json`](7intelligence.json) load live.

### Features

- **Animated Pixel-Art Presenter:** Illustrates each of the 7 levels with custom poses, props, animated mini-scenes, and a synced speech bubble. Click the presenter to wave and toggle a bonus tip.
- **Auto-play & Voice:** Walk through all 7 levels automatically (`Auto-play`), or toggle spoken narration (`Voice`, using the browser's Web Speech API).
- **Overview Progression Map:** View all 7 levels laid out along an interactive arc from **The Collector** to **Wisdom**.
- **Chat Helper:** Ask offline questions about any level, where people plateau, or request an extra real-life example.

### Controls & Shortcuts

| Action | Control / Key |
| --- | --- |
| Previous / Next level | `<` / `>` buttons or `←` / `→` |
| Jump to a level | Dots `1`–`7` or keys `1`–`7` |
| Auto-play / Pause | `Auto-play` button or `Space` |
| Restart at Level 1 | `↻` button or `R` |
| Open / close Overview | `Overview` button, breadcrumb, or `O` |
| Open / close Chat | `Chat` button or `C` |
| Close open overlay | `Esc` |

Direct links also work via URL hashes: `#1` through `#7`, `#overview`, or `#chat`.

## Project Files

| File | Description |
| --- | --- |
| [`7intelligence.json`](7intelligence.json) | Structured source of truth for all 7 statements and UI content |
| [`index.html`](index.html) | Minimal editorial page structure, Overview overlay, and Chat popover |
| [`style.css`](style.css) | Clean typography, whitespace, borders, and responsive styles |
| [`script.js`](script.js) | JSON loader (with `file://` fallback), pixel-art animations, overview SVG, and chat logic |
| [`theme.png`](theme.png) | Visual design reference |
| [`README.md`](README.md) | Documentation and complete list of the 7 levels |
