# ProfitTool — 250+ Free SEO & Web Tools (Chrome Extension)

Official Chrome extension for **ProfitTool — https://profittool.io** — 250+ free browser
utilities and 50 AI tools, no signup required.

## What it does

- **Instant tool search** — search a built-in catalogue of 40 popular ProfitTool tools
  (SEO, Text, Image, Developer, Network, Calculators, Security) and open any of them
  in a new tab in one click. Every catalogue URL was verified live on
  https://profittool.io/tools on 4 Dec 2026 — no invented links.
- **Category filter chips** — All, SEO, Text, Image, Developer, Network, Calculators, Security.
- **Favourites & recents** — star any tool to favourite it; your last 5 opened tools
  show under Recent. Both are saved only in `chrome.storage.local` on your own browser.
- **3 working mini-tools, fully offline** — Word & Character Counter, Case Converter
  (UPPERCASE / lowercase / Title Case / Sentence case / camelCase / snake_case /
  kebab-case) and Slug Generator. Nothing you type leaves your browser. Each one links
  to its full version on ProfitTool.
- **Always links back to ProfitTool** — the header, every tool, every mini-tool and the
  footer point to https://profittool.io.

## Files

| File | Purpose |
| --- | --- |
| `manifest.json` | Manifest V3, v1.0.0, `storage` permission only |
| `popup.html` / `popup.css` / `popup.js` | Popup UI, styling, catalogue + mini-tools |
| `icons/icon16.png`, `icon32.png`, `icon48.png`, `icon128.png` | Bold white "P" on dark blue/green |
| `README.md` | This file |
| `STORE-LISTING.md` | Chrome Web Store listing copy |

## Load unpacked (for testing)

1. Open `chrome://extensions/` in Chrome.
2. Turn on **Developer mode** (top right).
3. Click **Load unpacked** and select this folder
   (`~/workspace/extensions/profittool-extension/`).
4. Click the ProfitTool icon in the toolbar. No account, no setup.

## Privacy

- **No data is collected, transmitted, or sold.** The extension makes no network
  requests of its own; it only opens profittool.io pages when you click.
- **No tracking, no analytics, no remote code.** All JavaScript is bundled locally.
- Favourites and recent tools are stored only in `chrome.storage.local` on your
  device. The three mini-tools process text entirely inside the popup.
- The only permission is `storage` (to remember favourites/recents), plus host
  permission for `https://profittool.io/*` so tool links open on the site.

## Backlink

Powered by ProfitTool — https://profittool.io — 250+ free tools.
All 250+ tools: https://profittool.io/tools · AI tools: https://profittool.io/tools/ai ·
Blog: https://profittool.io/blog

## Publishing (owner step — not done here)

Publishing to the Chrome Web Store needs Daniyal's Chrome Web Store developer
account ($5 one-time developer registration). Zip this folder (manifest.json at the
zip root), upload it at the
[Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole),
and paste the copy from `STORE-LISTING.md`. See that file for the title, short
description and full description.
