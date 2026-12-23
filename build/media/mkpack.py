#!/usr/bin/env python3
"""Makes a unit's offline pack: one .zip file the app imports (Home > Offline videos > Import pack file).

Usage:
  python3 mkpack.py --unit 2 --src "<downloaded unit folder>" --res <compiled resources dir> \
                    --course <docs/data/course.json> --out "<pack>.zip" [--dir <folder>]

<downloaded unit folder> holds "Lesson NN - <title>/NN - <video title>.mp4", the matching ".en.srt"
and " - Transcript.txt" (its "YouTube: ...watch?v=<id>" line names the video). Every video of the
unit in course.json must be there, or nothing is written.
<compiled resources dir> is the output of media/mkres.js (resources.json + one .html per resource).
--dir also writes the same files unpacked (media/u<N>/...), for a copy served from a website.
Needs Python 3.8+ and, for the poster pictures, ffmpeg and ffprobe. The zip is stored without compression
(videos don't compress), so the app can read each file straight out of it.
"""
import argparse, glob, hashlib, io, json, os, re, subprocess, sys, tempfile, time, zipfile

ap = argparse.ArgumentParser()
ap.add_argument('--unit', type=lambda s: int(s) if s.isdigit() else s, required=True)
ap.add_argument('--src', required=True)
ap.add_argument('--res', required=True)
ap.add_argument('--course', required=True)
ap.add_argument('--out', required=True)
ap.add_argument('--dir')
a = ap.parse_args()
U = a.unit
course = json.load(open(a.course, encoding='utf-8'))
unit = next(u for u in course['units'] if u['n'] == U)
want = {}  # youtube id -> (lesson key, title, duration)
for l in unit['lessons']:
    for it in l['items']:
        if it['kind'] == 'video': want[it['yt']] = (l['key'], it['title'], it.get('dur'))

found = {}
for tr in sorted(glob.glob(os.path.join(a.src, 'Lesson *', '* - Transcript.txt'))):
    m = re.search(r'watch\?v=([A-Za-z0-9_-]{11})', open(tr, encoding='utf-8').read(400))
    if not m: sys.exit('no YouTube id in ' + tr)
    base = tr[:-len(' - Transcript.txt')]
    mp4, srt = base + '.mp4', base + '.en.srt'
    for f in (mp4, srt):
        if not os.path.exists(f): sys.exit('missing ' + f)
    found[m.group(1)] = (mp4, srt)
missing = [y for y in want if y not in found]
extra = [y for y in found if y not in want]
if missing or extra:
    sys.exit(f'videos do not match unit {U} in course.json. missing: {missing} not in course: {extra}')

def vtt(srt_text):
    """SubRip -> WebVTT: header, '.' before milliseconds, no cue numbers."""
    out = ['WEBVTT', '']
    for block in re.split(r'\n\s*\n', srt_text.replace('\r\n', '\n').replace('\ufeff', '').strip()):
        lines = block.split('\n')
        if lines and re.fullmatch(r'\d+', lines[0].strip()): lines = lines[1:]
        if not lines or '-->' not in lines[0]: continue
        lines[0] = re.sub(r'(\d\d:\d\d:\d\d),(\d\d\d)', r'\1.\2', lines[0])
        out += lines + ['']
    return '\n'.join(out)

def poster(mp4):
    """A frame from 60% of the way in (more of the board is written by then), 640 wide."""
    r = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', mp4], capture_output=True, text=True)
    try: dur = float(r.stdout.strip())
    except ValueError: sys.exit('cannot read the length of ' + mp4)
    with tempfile.TemporaryDirectory() as td:
        p = os.path.join(td, 'p.jpg')
        t = round(dur * 0.6, 2)
        r = subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(t), '-i', mp4, '-frames:v', '1', '-vf', 'scale=640:-2', '-q:v', '4', p])
        if r.returncode or not os.path.exists(p): sys.exit('poster failed for ' + mp4)
        return open(p, 'rb').read()

pre = f'media/u{U}/'
files = []  # (path in pack, bytes or source file path)
meta_videos = {}
for yt, (key, title, dur) in want.items():
    mp4, srt = found[yt]
    files.append((f'{pre}v/{yt}.mp4', mp4))
    files.append((f'{pre}v/{yt}.vtt', vtt(open(srt, encoding='utf-8-sig').read()).encode()))
    files.append((f'{pre}v/{yt}.jpg', poster(mp4)))
    meta_videos[yt] = {'lesson': key, 'title': title, 'dur': dur, 'bytes': os.path.getsize(mp4)}
resources = json.load(open(os.path.join(a.res, 'resources.json'), encoding='utf-8'))
for r in resources:
    files.append((f'{pre}res/{r["id"]}.html', os.path.join(a.res, r['id'] + '.html')))

def data(x): return x if isinstance(x, bytes) else open(x, 'rb').read()
listing = []
for p, x in files:
    b = data(x)
    listing.append({'path': p, 'size': len(b), 'sha256': hashlib.sha256(b).hexdigest()})
index = {'unit': U, 'title': unit['title'], 'made': time.strftime('%Y-%m-%d'),
         'version': hashlib.sha256(json.dumps(listing).encode()).hexdigest()[:12],
         'videos': meta_videos, 'resources': resources, 'files': listing,
         'bytes': sum(f['size'] for f in listing)}
ib = json.dumps(index, ensure_ascii=False).encode()

# index.json goes last: the app writes it only after every other file is saved and checked
tmp = a.out + '.part'
with zipfile.ZipFile(tmp, 'w', zipfile.ZIP_STORED, allowZip64=False) as z:
    for p, x in files:
        if isinstance(x, bytes): z.writestr(zipfile.ZipInfo(p, (2026, 1, 1, 0, 0, 0)), x)
        else: z.write(x, p)
    z.writestr(zipfile.ZipInfo(pre + 'index.json', (2026, 1, 1, 0, 0, 0)), ib)
os.replace(tmp, a.out)
if a.dir:
    for p, x in files + [(pre + 'index.json', ib)]:
        d = os.path.join(a.dir, p); os.makedirs(os.path.dirname(d), exist_ok=True)
        open(d, 'wb').write(data(x))
print(f'pack {a.out}: {len(files) + 1} files, {index["bytes"] / 1e6:.1f} MB, {len(meta_videos)} videos, '
      f'{len(resources)} resources, version {index["version"]}')
