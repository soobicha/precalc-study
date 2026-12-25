#!/usr/bin/env python3
"""Puts new pages (quizzes, articles) into a finished unit pack without needing its videos again.

Usage:
  python3 repack.py --res <folder made by mkres.js> --out <new pack>.zip <old pack>.zip

Every page of the folder must be in the old pack already, with the same entry in the list of resources. The other files are
copied as they are, and sizes, checksums and the version in index.json are made new the same way as in mkpack.py.
"""
import argparse, hashlib, json, os, sys, time, zipfile

ap = argparse.ArgumentParser()
ap.add_argument('--res', required=True)
ap.add_argument('--out', required=True)
ap.add_argument('pack')
a = ap.parse_args()
z = zipfile.ZipFile(a.pack)
name = [n for n in z.namelist() if n.endswith('/index.json')][0]; pre = name[:-len('index.json')]
ix = json.loads(z.read(name)); have = {r['id']: r for r in ix['resources']}
new = {}
for r in json.load(open(os.path.join(a.res, 'resources.json'), encoding='utf-8')):
    if have.get(r['id']) != r: sys.exit(f'{a.pack}: the entry of {r["id"]} is not the same: {have.get(r["id"])} | {r}')
    new[f'{pre}res/{r["id"]}.html'] = open(os.path.join(a.res, r['id'] + '.html'), 'rb').read()
changed = []
for f in ix['files']:
    b = new.get(f['path'])
    if b is None: continue
    sha = hashlib.sha256(b).hexdigest()
    if sha != f['sha256']: f['size'], f['sha256'] = len(b), sha; changed.append(f['path'].split('/')[-1])
if changed:
    ix['made'] = time.strftime('%Y-%m-%d')
    ix['version'] = hashlib.sha256(json.dumps(ix['files']).encode()).hexdigest()[:12]
    ix['bytes'] = sum(f['size'] for f in ix['files'])
tmp = a.out + '.part'
with zipfile.ZipFile(tmp, 'w', zipfile.ZIP_STORED, allowZip64=False) as out:
    for f in ix['files']:
        b = new.get(f['path']) or z.read(f['path'])
        if len(b) != f['size'] or hashlib.sha256(b).hexdigest() != f['sha256']: os.remove(tmp); sys.exit('damaged: ' + f['path'])
        out.writestr(zipfile.ZipInfo(f['path'], (2026, 1, 1, 0, 0, 0)), b)
    out.writestr(zipfile.ZipInfo(name, (2026, 1, 1, 0, 0, 0)), json.dumps(ix, ensure_ascii=False).encode() if changed else z.read(name))
os.replace(tmp, a.out)
print(f'{a.out}: {len(ix["files"]) + 1} files, changed: {", ".join(changed) or "nothing"}, version {ix["version"]}')
