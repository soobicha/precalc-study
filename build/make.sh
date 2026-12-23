#!/bin/bash
# Rebuilds the app from the guide exports (md/) and animation sources (anim/).
# app/ = the website (offline-capable); p/ = the claude.ai copy.
set -euo pipefail
cd "$(dirname "$0")"
if [ $# -gt 0 ]; then { [ -n "${NOFIG:-}" ] || python3 calc/figs.py "$@"; } && python3 calc/mk.py "$@"; fi  # Calculus 1: figures (calc/fig) and guide text (calc/src -> md)
python3 prep.py                      # md/ -> pre/ (figures, animation slots, answer toggles)
node build.js                        # pre/ -> app/guides/*.html + app/data/course.json
python3 plans/mkplans.py             # plans/u<N>.txt -> app/data/plans.json (lesson plans)
python3 - <<'PY'                     # one guide file per unit (the claude.ai copy is limited to 512 files)
import json,glob,os,collections,shutil
g=collections.defaultdict(dict)
for f in glob.glob('app/guides/*.html'):
    k=os.path.basename(f)[:-5]; g[k.split('-')[0]][k]=open(f,encoding='utf8').read()
os.makedirs('app/guidepack',exist_ok=True)
for u,d in g.items(): json.dump(d,open(f'app/guidepack/u{u}.json','w',encoding='utf8'),ensure_ascii=False)
shutil.rmtree('app/guides'); print('guide packs',len(g))
PY
rm -rf app/anims && mkdir -p app/anims
(cd anim && node buildall.js)        # animation sources -> app/anims/<id>.js
mkdir -p app/animpack
for u in $(ls app/anims | sed -E 's/^u(c?[0-9]+)l.*/\1/' | sort -un); do
  cat $(ls app/anims/u${u}l*.js | sort -V) > app/animpack/u${u}.js
done
rm -rf app/anims
(cd anim && node buildcal.js)        # Calculus 1: calc/anim/<unit>.js -> app/animpack/u<unit>.js
[ -n "${PART:-}" ] || python3 - <<'PY'      # leave nothing behind of a calculus unit that is not finished (its figures: calc/figs.py again)
import json,glob,os,re
have={str(u['n']) for u in json.load(open('app/data/course.json'))['units']}
for f in glob.glob('app/guidepack/u*')+glob.glob('app/animpack/u*')+glob.glob('app/figs/uc*'):
    if re.match(r'u(c?\d+)',os.path.basename(f)).group(1) not in have: os.remove(f)
PY
python3 mkfiles.py                   # app/files.json: what "Save everything for offline" downloads
# claude.ai copy: no service worker, no file list, no API client; adds the private learner profile
rm -rf p && mkdir p && cp -r app/. p/ && rm -f p/sw.js p/files.json p/vendor/claude-sdk.js  # app/. : app may be a link (to ../docs)
python3 bundlefigs.py                # its figures of units 7 to 10: one file per lesson
if [ -f private/profile.js ]; then
  cp private/profile.js p/js/profile.js
  sed -i 's#<script src="js/app.js"></script>#<script src="js/profile.js"></script>\n<script src="js/app.js"></script>#' p/index.html
fi
echo "app files: $(find app/ -type f | wc -l)  claude.ai copy files: $(find p/ -type f | wc -l)"
