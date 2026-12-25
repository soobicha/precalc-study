# Precalc Study

A study app for Khan Academy Precalculus, Calculus 1, Calculus 2 and Multivariable Calculus (Calculus 3) that works on an iPad, also without a network connection.

Open it at **https://soobicha.github.io/precalc-study/**. On an iPad, open that address in Safari, tap Share, then **Add to Home Screen**. The first time it opens with a connection, it saves every file it needs, so it keeps working offline.

## What's in it

- All 10 units and 89 lessons of Khan Academy Precalculus, in Khan Academy's order, Calculus 1 (8 units, 98 lessons), Calculus 2 (6 units, 71 lessons) and Calculus 3 (5 units, 50 lessons; a unit of calculus shows up when all of its guides exist).
- A from-scratch study guide for each lesson, with typeset math, numbered figures, answer toggles and step-by-step animations (298 in Precalculus) (Play, Back, Next).
- The lesson's Khan Academy videos, played in the page when online, and links to its exercises and articles.
- Course packs, for studying with no connection: one file per course with every unit's videos (with captions, a tappable transcript, speed control and resume), its review articles and practice quizzes (typeset math, tap-to-check choices, scores) and a search across every video transcript. A pack is a private file you make from your own downloads and import on the device (see below); it is not part of this repository or website.
- A calculator with a graphing mode (radians or degrees, `sin^2 x`, `sin⁻¹ x`, `nCr`, `n!`, tracing).
- Draw anywhere: write over any page with Apple Pencil while fingers keep scrolling. Drawings stay attached to the paragraph, figure or animation they were drawn on.
- Ask Claude: opens claude.ai with the lesson and the guide section already in the question. "Ask here" answers inside the app if you add your own Anthropic API key in its Settings. The key is kept on the device only.

This is a personal study project and is not affiliated with Khan Academy.

## Layout

- `docs/` is the site that GitHub Pages serves (Settings → Pages → branch `main`, folder `/docs`).
- `build/courses.json` lists the courses. Each has a letter for its units, used in file names and in the app's addresses: none for Precalculus (`1` to `10`), `c` for Calculus 1 (`c1` to `c8`), `d` for Calculus 2, `m` for Calculus 3. A course shows up once its lesson list (`ka-calc2.json`, ...) and all guides of a unit exist.
- `build/calc/` holds the sources of the calculus guides: text (`src/`), figures (`fig/`), animations (`anim/`), number checks (`chk/`) and practice questions (`quiz/`).
- `build/` holds the scripts that make `docs/` from the guide text (`build/md/`) and the animation sources (`build/anim/`). `build/app` is a link to `docs/`.

## Packs

A course pack is one `.zip` file with all units of a course; it is joined from unit packs. A unit pack is one `.zip` file, stored without compression, that holds `media/u<N>/index.json` (titles, lessons, SHA-256 of every file), the videos (`v/<YouTube id>.mp4`, `.vtt` captions, `.jpg` poster) and the resources (`res/<id>.html`). The app reads each file straight out of the zip, checks its checksum, and keeps it in the `precalc-media` cache; the service worker answers byte ranges from there.

```sh
node media/mkres.js <resource sources (*.md)> <out dir>       # typeset quizzes and articles (format: top of mkres.js)
python3 media/mkpack.py --unit 2 --src "<downloaded unit folder>" --res <out dir> \
        --course app/data/course.json --out unit2-pack.zip      # needs ffmpeg + ffprobe for the posters
```

Then all units of a course in one file (every video of the course must be there, every checksum is compared):

```sh
python3 media/repack.py --res <out dir> --out new.zip old.zip   # new quiz or article pages in a finished unit pack, without its videos
python3 media/mkcourse.py --course calc1 --json app/data/course.json --out calculus-1-pack.zip calc1-unit*-pack.zip
```

On the iPad: copy the zip into Files (iCloud Drive, OneDrive, or On My iPad), open the app from its Home Screen icon, Home → “Import a pack file…”. The app saves unit by unit. If an import is interrupted, importing the same file again goes on where it stopped; a newer pack writes only the files that changed. Packs of single units can be imported the same way. A course has 2 to 3 GB: while it is being saved, the iPad needs up to three times that (the file, the copy that iPadOS makes for the browser, and what the app saves). WebKit lets a Home Screen app store up to 60% of the disk.

`--dir docs` would also write the pack unpacked for a website copy (the app then offers “Download unit N”); only do that for material you may publish.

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
node tests/media.test.js      # packs: make one from generated videos, import, play offline, quizzes, search
node tests/coursepack.test.js # whole courses in one file: import, stop and go on, zip64, too little room, damaged files
xvfb-run -a python3 tests/webkit_media.py   # the same in WebKit (after media.test.js; apt: gstreamer1.0-libav)
node tests/courses.test.js    # units of further courses keep their names and addresses apart
node test2.js                 # every lesson, figure and animation loads
python3 tests/depth.py        # is every guide as deep as the precalculus guides, and is every video, article and practice set covered?
python3 tests/depth_selftest.py   # does that test notice what it promises to notice?
xvfb-run -a python3 tests/webkit_test.py   # the main flows in WebKit (apt: webkit2gtk-driver xvfb)
```

`tests/depth.py` needs no server. It prints one table with all courses and then what falls short; with a course (`calc3`), unit (`m2`) or lesson (`m2-5`) it looks only there. The rules and the format of the coverage records (`build/coverage/<unit>.txt`) are at the top of the file. It fails until a course is done.

Set `CHROME` to use a Chrome binary other than `/usr/bin/google-chrome`.
