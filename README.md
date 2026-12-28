
# BrainTruck

BrainTruck is a mobile-first Turkish puzzle game built with vanilla HTML, CSS and JavaScript. It is designed to run as a static site, including on GitHub Pages.

## Run locally

You can open `index.html` through a local static server (recommended because the game uses JavaScript modules):

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Deploy to GitHub Pages

1. Upload the contents of this folder to the root of your GitHub repository (keep `index.html` and `src/` together).
2. In **Settings → Pages**, select the branch and root folder.
3. Save and wait for the deployment to finish.

No build step or backend is required.

## Features

- Sözel, Sayısal, Mantık and Karışık categories
- Five difficulty levels
- Turkish-aware word and cipher validation
- Number puzzles, pyramids, inequality grids, truth/lie puzzles, Lights Out and interactive number guessing
- Score, XP, player levels, streaks, daily goal and achievements
- Local progress persistence with `localStorage`
- Responsive mobile-first layout

## Automated generator tests

Requires Node.js 18 or later:

```bash
node tests/generator-tests.mjs
```

The test suite checks generated answers across all five levels, truth/lie uniqueness and Lights Out solvability.

## Data and privacy

Progress is stored locally in the current browser using `localStorage`. It is not synced between devices.
