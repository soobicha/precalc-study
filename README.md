# Precalc Study

A study app for Khan Academy Precalculus that works on an iPad, also without a network connection.

Open it at **https://soobicha.github.io/precalc-study/**. On an iPad, open that address in Safari, tap Share, then **Add to Home Screen**. The first time it opens with a connection, it saves every file it needs, so it keeps working offline.

## What's in it

- All 10 units and 89 lessons of Khan Academy Precalculus, in Khan Academy's order.
- A from-scratch study guide for each lesson, with typeset math, numbered figures, answer toggles and 277 step-by-step animations (Play, Back, Next).
- The lesson's Khan Academy videos, played in the page when online, and links to its exercises and articles. Videos and exercises stay on Khan Academy and need a connection.
- A calculator with a graphing mode (radians or degrees, `sin^2 x`, `sin⁻¹ x`, `nCr`, `n!`, tracing).
- Draw anywhere: write over any page with Apple Pencil while fingers keep scrolling. Drawings stay attached to the paragraph, figure or animation they were drawn on.
- Ask Claude: opens claude.ai with the lesson and the guide section already in the question. "Ask here" answers inside the app if you add your own Anthropic API key in its Settings. The key is kept on the device only.

This is a personal study project and is not affiliated with Khan Academy.

## Layout

- `docs/` is the site that GitHub Pages serves (Settings → Pages → branch `main`, folder `/docs`).
- `build/` holds the scripts that make `docs/` from the guide text (`build/md/`) and the animation sources (`build/anim/`). `build/app` is a link to `docs/`.

## Rebuilding

Needs Node 18 or later, Python 3 with Pillow, and Chrome for the tests.

```sh
cd build/tools && npm ci && cd ..
./make.sh                 # md/ + anim/ -> docs/ (guides, animation packs, files.json)
```

`make.sh` also writes `build/p/`, a copy without the offline service worker for the claude.ai artifact; it is not committed.

The in-app Claude client (`docs/vendor/claude-sdk.js`) is built from `build/tools/claude-entry.js`:

```sh
cd build/tools
npx esbuild claude-entry.js --bundle --minify --format=iife --platform=browser --target=es2020,safari15 --outfile=../app/vendor/claude-sdk.js
```

Third-party files in `docs/vendor/`: React 18, KaTeX 0.16.11, marked 14, DOMPurify 3.5.0 and the Anthropic TypeScript SDK 1.22.

## Tests

Start a local server in `docs/` on port 8765 (`python3 -m http.server 8765`), then from `build/`:

```sh
node tests/parse.test.js      # calculator parser
node tests/ink.test.js        # drawing: anchoring, rotation, saving, toggles
node tests/anim.test.js       # animations run only while moving
node tests/ask.test.js        # Ask Claude: request settings and safe rendering of answers
node tests/update.test.js     # offline copy, and picking up a new version
node test2.js                 # every lesson, figure and animation loads
xvfb-run -a python3 tests/webkit_test.py   # the main flows in WebKit (apt: webkit2gtk-driver xvfb)
```

Set `CHROME` to use a Chrome binary other than `/usr/bin/google-chrome`.
