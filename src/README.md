# Arx source tree

The live site serves `assets/app.js`, one minified bundle. This folder is that
bundle taken apart so it can be worked on without losing what is deployed.

## How it is organised

`parts/` holds the bundle as ordered byte slices. Each file starts with a
`//!` header line that records the part name and size; the build strips that
line. Nothing else is added, removed or reordered, so concatenating the parts
in the order listed in `manifest.json` reproduces the deployed file exactly.

`manifest.json` lists the parts, the features found in each one, and the
sha256 of the bundle they build.

## Building

```
node tools/build.mjs
```

It writes `reference/app.baseline.js` and prints the sha256 of the result. If the sha does
not match `manifest.json`, the build says so and exits non-zero. That check is
the point: it proves the split lost nothing.

The deployable build is `node tools/build-app.mjs live` (promote) or
`node tools/build-app.mjs preview` (preview page). The slice build above never
touches `assets/app.js`; it only proves what the last shipped bundle was.

Current baseline: `e51812abb9d933b6b2ac456c6dc891542fefd1107fa719f58d9dfbf916cccaa3`
(what the live site serves as `app.js?v=e51812abb9`).

## Reading a part

The parts are minified. `readable/` holds a pretty-printed copy of each one for
reading and searching; it is reference only and is not a build input. The first
and last parts are not valid on their own (they open and close the outer
function), so their readable copies were formatted with the missing brace added.

To format a part on demand instead:

```
bash tools/pretty.sh src/parts/07-reels.js
```

## Rules for changing behaviour

1. Build first and confirm the baseline sha. Do not edit a part until the
   build is known to reproduce the deployed bundle.
2. Edit the part that owns the behaviour, then build and review the diff of
   `assets/app.js` against the baseline before deploying. After the first
   real change the sha no longer matches the baseline, so the diff is the
   check: it must contain only what you meant to change.
3. Update `manifest.json`'s sha only when you intend to move the baseline.
