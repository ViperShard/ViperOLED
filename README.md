# ViperOLED

Forces true OLED black on every page you open. No white flash, no GPU overhead, one toggle to disable per tab.

## Install

**Edge / Chrome / Brave / Opera / Arc**
1. Download the zip and unzip it.
2. Open `edge://extensions` (or `chrome://extensions`).
3. Enable **Developer mode**.
4. Click **Load unpacked** → pick the `ViperOLED` folder.

**Firefox**
1. Visit `about:debugging#/runtime/this-firefox`.
2. Click **Load Temporary Add-on…** → select `manifest.json`.

**Safari** — use `safari-web-extension-converter` (Xcode). Standard MV3, no code changes needed.

## How it works

Applies `filter: invert(1) hue-rotate(180deg)` to `<html>`. The browser's compositor applies a color matrix in a single pass — no extra render, no repaint. Images and video are double-inverted so they look normal.

## Files

```
ViperOLED/
├── manifest.json
├── content.js
├── styles.css
├── icons/
├── docs/index.html
├── LICENSE
└── README.md
```
