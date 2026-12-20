# arx

The app is served from `index.html` and two built files, `assets/app.js` and `assets/app.css`.
Deploying is a push to `main`; GitHub Pages serves the repository root.

- `src/` holds the app bundle taken apart into ordered parts, with a build that
  reproduces the deployed file byte for byte. Read `src/README.md` before
  changing anything in `assets/`.
- `tools/build.mjs` builds `assets/app.js` from `src/parts` and checks the hash.
- `tools/split.py` regenerates the parts from `assets/app.js` (only needed if the
  split itself must be redone).

When `assets/app.js` changes, bump `app.js?v=` in `index.html` to the first ten
characters of its sha256, and do the same for `app.css`.
