#!/usr/bin/env python3
"""Joins the unit packs of a course into one course pack, a single .zip that the app imports in one go.

Usage:
  python3 mkcourse.py --course calc1 --json <docs/data/course.json> --out calculus-1-pack.zip <unit pack>.zip ...

The unit packs come from mkpack.py. Every unit of the course must be there exactly once, and every file is checked against
the SHA-256 in its unit's index while it is copied; otherwise nothing is written. The files keep their paths (media/u<N>/...),
stored without compression, so the app reads each one straight out of the zip. Needs only Python 3.8+.
"""
import argparse, hashlib, json, os, re, sys, zipfile

ap = argparse.ArgumentParser()
ap.add_argument('--course', required=True, help='precalc, calc1, calc2 or calc3')
ap.add_argument('--json', required=True)
ap.add_argument('--out', required=True)
ap.add_argument('packs', nargs='+')
a = ap.parse_args()
units = [u for u in json.load(open(a.json, encoding='utf-8'))['units'] if u['course'] == a.course]
if not units: sys.exit('no such course: ' + a.course)
have = {}
for p in a.packs:
    with zipfile.ZipFile(p) as z:
        names = [n for n in z.namelist() if re.fullmatch(r'media/u[a-z]?\d+/index\.json', n)]
        if len(names) != 1: sys.exit(f'{p}: {len(names)} unit indexes, expected 1')
        ix = json.loads(z.read(names[0]))
    if str(ix['unit']) in have: sys.exit(f'unit {ix["unit"]} twice: {have[str(ix["unit"])][0]} and {p}')
    have[str(ix['unit'])] = (p, ix, names[0])
want = [str(u['n']) for u in units]
if set(want) != set(have): sys.exit(f'units do not match the course. missing: {[u for u in want if u not in have]} not in the course: {[u for u in have if u not in want]}')
for u in units:
    need = {i['yt'] for l in u['lessons'] for i in l['items'] if i['kind'] == 'video'}; got = set(have[str(u['n'])][1]['videos'])
    if need != got: sys.exit(f'unit {u["n"]}: videos missing {sorted(need - got)}, not in the course {sorted(got - need)}')

tmp = a.out + '.part'; n = size = 0
entry = lambda name: zipfile.ZipInfo(name, (2026, 1, 1, 0, 0, 0))
def fail(why): os.remove(tmp); sys.exit(why)
with zipfile.ZipFile(tmp, 'w', zipfile.ZIP_STORED) as out:
    for k in want:
        p, ix, name = have[k]
        with zipfile.ZipFile(p) as z:
            for f in ix['files']:
                try: b = z.read(f['path'])
                except (KeyError, zipfile.BadZipFile) as e: fail(f'{p}: {e}')
                if len(b) != f['size'] or hashlib.sha256(b).hexdigest() != f['sha256']: fail(f'{p}: {f["path"]} is damaged')
                out.writestr(entry(f['path']), b); n += 1; size += len(b)
            out.writestr(entry(name), z.read(name)); n += 1
os.replace(tmp, a.out)
h = hashlib.sha256()
with open(a.out, 'rb') as f:
    for b in iter(lambda: f.read(1 << 22), b''): h.update(b)
print(f'{a.out}: {len(want)} units, {sum(len(have[k][1]["videos"]) for k in want)} videos, {sum(len(have[k][1]["resources"]) for k in want)} quizzes and reviews, '
      f'{n} files, {size:,} bytes; the zip is {os.path.getsize(a.out):,} bytes, sha256 {h.hexdigest()}')
