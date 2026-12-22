#!/usr/bin/env python3
"""Ask Claude sees the screen, in WebKit (the engine inside Safari on iPad): marks in words, and the pictures painted
for Claude against real screenshots, at two pixels per point like an iPad.
xvfb-run -a -s '-screen 0 2600x1900x24' python3 tests/webkit_see.py   (packages webkit2gtk-driver and xvfb)"""
import base64, io, json, os, subprocess, sys, time, urllib.request
from PIL import Image, ImageChops

APP = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'app')
PORT, WD, SHOTS = 8771, 4447, os.environ.get('SHOTS')
BASE = f'http://localhost:{PORT}/'
opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))
passed = failed = 0

def ok(cond, msg, extra=None):
    global passed, failed
    passed += bool(cond); failed += not cond
    print(('PASS ' if cond else 'FAIL ') + msg + ('' if extra is None else '  ' + json.dumps(extra, ensure_ascii=False)[:420]), flush=True)

def call(method, path, body=None):
    req = urllib.request.Request(f'http://127.0.0.1:{WD}{path}', method=method,
                                 data=None if body is None else json.dumps(body).encode(), headers={'Content-Type': 'application/json'})
    try:
        with opener.open(req, timeout=120) as r: return json.loads(r.read() or b'{}').get('value')
    except urllib.error.HTTPError as e:
        raise RuntimeError(f'{method} {path}: {e.read()[:500]!r}')

srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(PORT)], cwd=APP, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
drv = subprocess.Popen(['WebKitWebDriver', f'--port={WD}'], env=dict(os.environ, GDK_SCALE='2'), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1.5)
S = None
try:
    s = call('POST', '/session', {'capabilities': {'alwaysMatch': {'browserName': 'MiniBrowser', 'webkitgtk:browserOptions': {
        'binary': '/usr/lib/x86_64-linux-gnu/webkit2gtk-4.1/MiniBrowser', 'args': ['--automation']}}}})
    S = f"/session/{s['sessionId']}"
    js = lambda code, *a: call('POST', S + '/execute/sync', {'script': code, 'args': list(a)})
    ajs = lambda code, *a: call('POST', S + '/execute/async', {'script': code, 'args': list(a)})
    call('POST', S + '/timeouts', {'script': 60000, 'pageLoad': 60000})
    call('POST', S + '/window/rect', {'width': 1180, 'height': 820})

    def go(hash_):
        call('POST', S + '/url', {'url': BASE + hash_})
        for _ in range(60):
            if js("return !!document.querySelector('.anim svg') && document.fonts.status === 'loaded'"): break
            time.sleep(0.25)
        time.sleep(0.8)
        js("if (!window.__errs) { window.__errs = []; addEventListener('error', e => __errs.push(String(e.message || (e.target && e.target.src))), true); addEventListener('unhandledrejection', e => __errs.push(String(e.reason && e.reason.message || e.reason))); }")

    def stroke(pts):
        a = [{'type': 'pointerMove', 'x': int(pts[0][0]), 'y': int(pts[0][1]), 'duration': 0}, {'type': 'pointerDown', 'button': 0}]
        a += [{'type': 'pointerMove', 'x': int(x), 'y': int(y), 'duration': 12} for x, y in pts[1:]] + [{'type': 'pointerUp', 'button': 0}]
        call('POST', S + '/actions', {'actions': [{'type': 'pointer', 'id': 'pen1', 'parameters': {'pointerType': 'pen'}, 'actions': a}]})
        call('DELETE', S + '/actions'); time.sleep(0.25)

    def ring(r, px=6, py=5):
        import math
        x, y, w, h = r; cx, cy, a, c = x + w / 2, y + h / 2, (w / 2 + px) * 1.12, (h / 2 + py) * 1.12
        stroke([(cx + a * math.cos(t / 5), cy + c * math.sin(t / 5)) for t in range(0, 33)])

    look = lambda: js("const o = App.see.look(); return { text: o.text, newest: o.newest && { kind: o.newest.kind, text: o.newest.text, what: o.newest.what }, n: o.marks.length }")
    TEX = r'\frac{5\pi}{6} = \frac{5 \times 180^\circ}{6} = 150^\circ'
    BASE_AT = """const k = [...document.querySelectorAll('.guide .katex')].find(k => k.querySelector('annotation').textContent.trim() === arguments[0]);
      window.scrollBy(0, k.getBoundingClientRect().top - 330); const r = k.querySelectorAll('.katex-html .base')[arguments[1]].getBoundingClientRect(); return [r.left, r.top, r.width, r.height]"""

    go('#/lesson/2-2'); print('     ' + js('return navigator.userAgent + " at " + devicePixelRatio + "x"'))
    js("document.getElementById('b-pen').click()"); time.sleep(0.3)
    ring(js(BASE_AT, TEX, 2), 4, 3); o = look()
    ok(o['newest'] and o['newest']['kind'] == 'circled' and o['newest']['text'] == r'$150^\circ$', 'a Pencil circle on a piece of a formula is named in TeX', o['newest'])
    js("App.ink.toggle(false)")
    pics = ajs("""const done = arguments[arguments.length - 1]; App.see.pictures().then(ps => Promise.all(ps.map(p => new Promise(r => { const f = new FileReader(); f.onload = () => r([p.w, p.h, f.result.split(',')[1]]); f.readAsDataURL(p.blob); }))).then(done)).catch(e => done('ERR ' + e.name + ' ' + e.message))""")
    ok(isinstance(pics, list) and len(pics) == 2 and all(len(p[2]) > 4000 for p in pics), 'WebKit lets the app paint both pictures (nothing is counted as foreign)', pics if isinstance(pics, str) else [[p[0], p[1], len(p[2]) * 3 // 4096] for p in pics])
    close = Image.open(io.BytesIO(base64.b64decode(pics[1][2]))).convert('RGB'); px = close.load()
    red = [(x, y) for x in range(close.width) for y in range(close.height) if px[x, y][0] > 150 and px[x, y][1] < 90 and px[x, y][2] < 90]
    x0, x1 = min(p[0] for p in red), max(p[0] for p in red); dark = sum(1 for x in range(x0, x1) for y in range(close.height) if max(px[x, y]) < 90)
    ok(len(red) > 300 and dark > 100, 'the close-up shows the red circle with the formula inside', {'size': close.size, 'red': len(red), 'dark inside': dark})
    if SHOTS: os.makedirs(SHOTS, exist_ok=True); close.save(f'{SHOTS}/close.png')

    # the picture against WebKit's own screenshot, on views with tables, figures, animations, roots, matrices and boxes
    res, last = [], '2-2'
    for k, y in [('2-2', 900), ('2-2', 2600), ('2-3', 3000), ('3-1', 1500), ('3-8', 5200), ('5-3', 2500), ('7-4', 2200), ('10-5', 3500)]:
        if k != last: go('#/lesson/' + k); last = k
        js('window.scrollTo(0, arguments[0])', y); time.sleep(0.5)
        v = ajs("""const done = arguments[arguments.length - 1]; const o = App.see.look(); App.see.pictures(o).then(ps => { const f = new FileReader(); f.onload = () => done([o.view, f.result.split(',')[1], innerWidth]); f.readAsDataURL(ps[0].blob); }).catch(e => done('ERR ' + e.name + ' ' + e.message))""")
        if isinstance(v, str): res.append((99, k, y, v)); continue
        shot = Image.open(io.BytesIO(base64.b64decode(call('GET', S + '/screenshot')))).convert('RGB'); f = shot.width / v[2]; V = v[0]
        if js('return App.see.look().marks.length'): continue
        A = shot.crop([round(q * f) for q in (V['x0'], V['y0'], V['x1'], V['y1'])]); B = Image.open(io.BytesIO(base64.b64decode(v[1]))).convert('RGB')
        q = round(2 * f); size = (A.width // q, A.height // q); d = ImageChops.difference(A.resize(size, Image.BOX), B.resize(size, Image.LANCZOS)); m = d.split()  # cells of 2 points, as in see.test.js
        m = ImageChops.lighter(ImageChops.lighter(m[0], m[1]), m[2])
        off = 100 * sum(m.histogram()[61:]) / (size[0] * size[1]); res.append((round(off, 3), k, y))
        if SHOTS: A.save(f'{SHOTS}/wk-{k}-{y}-real.png'); B.save(f'{SHOTS}/wk-{k}-{y}-claude.png')
    ok(max(res)[0] < 1.5, f"the picture for Claude matches WebKit's screen on {len(res)} views (% of pixels that differ clearly; worst shown)", max(res))
    print('     every view: ' + ', '.join(f'{r[1]}@{r[2]} {r[0]}' for r in res))

    # the panel: beside the page, live line, preview, and the claude.ai link
    go('#/lesson/2-2'); js(BASE_AT, TEX, 2); time.sleep(0.4); js("document.getElementById('b-ask').click()"); time.sleep(1.2)
    d = js("""const a = document.getElementById('ask').getBoundingClientRect(), g = document.getElementById('page').getBoundingClientRect(); const n = document.querySelector('#ask .seeline'); return { over: g.right - a.left, line: n.textContent.slice(0, 120), math: n.querySelectorAll('.katex').length, chips: [...document.querySelectorAll('#ask .chips button')].map(b => b.textContent) }""")
    ok(d['over'] <= 0 and d['math'] == 1 and 'Explain what I circled' in d['chips'], 'the panel stands beside the page and says what Claude sees', d)
    js("document.querySelector('#ask .seeall').open = true"); time.sleep(1.5)
    ok(js("return document.querySelectorAll('#ask .seebody img').length === 2 && [...document.querySelectorAll('#ask .seebody img')].every(i => i.naturalWidth > 200)"), 'the preview shows both pictures')
    if SHOTS: open(f'{SHOTS}/wk-panel.png', 'wb').write(base64.b64decode(call('GET', S + '/screenshot')))
    ok(js('return __errs.length') == 0, 'no page errors', js('return __errs.slice(0, 5)'))
finally:
    if S:
        try: call('DELETE', S)
        except Exception: pass
    drv.terminate(); srv.terminate()
print(f'{passed} passed, {failed} failed'); sys.exit(1 if failed else 0)
