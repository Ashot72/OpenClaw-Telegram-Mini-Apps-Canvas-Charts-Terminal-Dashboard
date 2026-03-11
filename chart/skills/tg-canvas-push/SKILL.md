---
name: tg-canvas-push
version: 1.0.0
description: Push HTML, markdown, or text to the tg-canvas Telegram Mini App. Used by the Chart Agent to display charts in real-time.
runtime: node.js
entry: index.js
permissions:
  - "exec"
triggers: []
---

# tg-canvas-push

Pushes content to the tg-canvas Mini App via the HTTP `/push` endpoint. The agent uses this to display charts and dashboards in the Telegram Mini App.

## Usage

```bash
node index.js --html "<h1>Hello</h1>"
node index.js --html-file ./chart.html
node index.js --markdown "# Chart Title"
node index.js --text "Simple text"
```

## Environment

- `TG_CANVAS_URL` — Base URL (default http://127.0.0.1:3721)
- `PUSH_TOKEN` — Required for /push. Load from tg-canvas .env or chart-workspace .env.
