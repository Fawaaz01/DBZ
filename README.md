# Dragon Ball Z — Z-Archive

A static, dependency-free Dragon Ball Z interactive fan website with fighters, transformations, four sagas, a Saiyan Scouter with Web Audio SFX, Ki technique charge meters, and a 7-Dragon-Ball radar hunt.

## Structure

- `index.html` — page markup
- `styles.css` — full visual theme, halftone textures, modals, and responsive layout
- `script.js` — roster data, filters, transformation modal, scouter scanner, Ki chargers, Dragon Radar, and Shenron wish system
- `assets/` — 6 generated 90s cel-anime illustrations (`hero.jpg`, `goku.jpg`, `vegeta.jpg`, `frieza.jpg`, `namek.jpg`, `dragon-balls.jpg`)

## Run Locally

### Option 1: Open directly
Double-click `index.html` to open it in any browser.

### Option 2: Local HTTP server (recommended)
```bash
cd dbz-website
python3 -m http.server 8000
```
Then visit `http://localhost:8000`.

### Option 3: Node
```bash
cd dbz-website
npx serve .
```
