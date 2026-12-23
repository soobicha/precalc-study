#!/usr/bin/env python3
"""Runs the app's main flows in WebKit (the engine inside Safari on iPad), through WebKitGTK's WebDriver.
Usage: xvfb-run -a python3 tests/webkit_test.py   (needs apt packages webkit2gtk-driver and xvfb)
It serves app/ on port 8767 itself, and stops that server midway to test the offline copy."""
import json, os, subprocess, sys, time, urllib.request

APP = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'app')
PORT, WD = 8767, 4445
# SERVE_ROOT + SUBPATH test the site the way GitHub Pages serves it, e.g. SERVE_ROOT=/tmp/pages SUBPATH=precalc-study/
ROOT, SUB = os.environ.get('SERVE_ROOT', APP), os.environ.get('SUBPATH', '')
BASE = f'http://localhost:{PORT}/{SUB}'
opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))  # talk to localhost directly
passed = failed = 0

def ok(cond, msg, extra=None):
    global passed, failed
    passed += bool(cond); failed += not cond
    print(('PASS ' if cond else 'FAIL ') + msg + ('' if extra is None else '  ' + json.dumps(extra, ensure_ascii=False)[:400]), flush=True)

def call(method, path, body=None):
    req = urllib.request.Request(f'http://127.0.0.1:{WD}{path}', method=method,
                                 data=None if body is None else json.dumps(body).encode(), headers={'Content-Type': 'application/json'})
    try:
        with opener.open(req, timeout=120) as r: return json.loads(r.read() or b'{}').get('value')
    except urllib.error.HTTPError as e:
        raise RuntimeError(f'{method} {path}: {e.read()[:500]!r}')

def serve():
    return subprocess.Popen([sys.executable, '-m', 'http.server', str(PORT)], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

srv = serve()
drv = subprocess.Popen(['WebKitWebDriver', f'--port={WD}'], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1.5)
sid = None
try:
    caps = {'capabilities': {'alwaysMatch': {'browserName': 'MiniBrowser', 'webkitgtk:browserOptions': {
        'binary': '/usr/lib/x86_64-linux-gnu/webkit2gtk-4.1/MiniBrowser', 'args': ['--automation']}}}}
    s = call('POST', '/session', caps); sid = s['sessionId']
    S = f'/session/{sid}'
    js = lambda code, *args: call('POST', S + '/execute/sync', {'script': code, 'args': list(args)})
    ajs = lambda code, *args: call('POST', S + '/execute/async', {'script': code, 'args': list(args)})
    call('POST', S + '/timeouts', {'script': 120000, 'pageLoad': 60000})
    call('POST', S + '/window/rect', {'width': 1180, 'height': 820})
    def go(hash_, wait=2.0):
        call('POST', S + '/url', {'url': BASE + hash_}); time.sleep(wait)
        js("window.__errs = window.__errs || []; if (!window.__hooked) { window.__hooked = 1;"
           " addEventListener('error', e => __errs.push('error ' + (e.message || (e.target && (e.target.src || e.target.href)))), true);"
           " addEventListener('unhandledrejection', e => __errs.push('rejection ' + (e.reason && e.reason.message || e.reason))); }")
    def wait_for(code, secs=20):
        t0 = time.time()
        while time.time() - t0 < secs:
            v = js(code)
            if v: return v
            time.sleep(0.3)
        return js(code)
    import base64
    SHOTS = os.environ.get('SHOTS')
    def shot(name):
        if SHOTS:
            os.makedirs(SHOTS, exist_ok=True)
            open(os.path.join(SHOTS, name + '.png'), 'wb').write(base64.b64decode(call('GET', S + '/screenshot')))
    def act(actions):
        call('POST', S + '/actions', {'actions': actions}); call('DELETE', S + '/actions')
    def tap(x, y, kind='mouse'):
        act([{'type': 'pointer', 'id': 'p1', 'parameters': {'pointerType': kind}, 'actions': [
            {'type': 'pointerMove', 'x': int(x), 'y': int(y), 'duration': 0}, {'type': 'pointerDown', 'button': 0},
            {'type': 'pointerUp', 'button': 0}]}])
    def stroke(pts, kind='pen'):
        a = [{'type': 'pointerMove', 'x': int(pts[0][0]), 'y': int(pts[0][1]), 'duration': 0}, {'type': 'pointerDown', 'button': 0}]
        a += [{'type': 'pointerMove', 'x': int(x), 'y': int(y), 'duration': 16} for x, y in pts[1:]]
        a += [{'type': 'pointerUp', 'button': 0}]
        act([{'type': 'pointer', 'id': 'p2', 'parameters': {'pointerType': kind}, 'actions': a}])

    # 0. engine
    ua = js('return navigator.userAgent')
    ok('AppleWebKit' in ua and 'Chrome' not in ua, 'running in WebKit, not Chrome', ua)

    # 1. home and storage
    go('#/', 2.5)
    home = js("return {units: document.querySelectorAll('#page a[href*=\"#/lesson/\"]').length, text: document.getElementById('page').innerText.slice(0, 80)}")
    ok(home['units'] >= 89, 'home shows the course map with every lesson', home)
    ok(js('return KV.backend ? 1 : 0') and ajs('const d = arguments[arguments.length-1]; KV.backend().then(d)') == 'indexeddb', 'drawings and chats are kept in IndexedDB')

    # 2. a lesson guide: math, figures, animations
    go('#/lesson/2-2', 3)
    shot('lesson')
    g = js("""const imgs = [...document.querySelectorAll('#page img')]; imgs.forEach(i => i.loading = 'eager');
      return {katex: document.querySelectorAll('#page .katex').length, imgs: imgs.length, anims: document.querySelectorAll('.anim svg').length}""")
    time.sleep(2)
    g['loaded'] = js("return [...document.querySelectorAll('#page img')].filter(i => i.complete && i.naturalWidth > 0).length")
    ok(g['katex'] == 44 and g['imgs'] == 11 and g['loaded'] == 11 and g['anims'] == 6, 'lesson 2-2: same as in Chrome (44 typeset formulas, all 11 figures load, all 6 animations open)', g)

    # 3. animation buttons with a real click
    js("document.querySelectorAll('.anim')[0].scrollIntoView({block: 'center'})"); time.sleep(0.6)
    st0 = js("return [...document.querySelectorAll('.anim')[0].querySelectorAll('svg text')].map(t => t.textContent).find(t => /^Step /.test(t))")
    r = js("const t = [...document.querySelectorAll('.anim')[0].querySelectorAll('svg text')].find(t => t.textContent === 'Next'); const b = t.getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]")
    tap(*r); time.sleep(1.8)
    st1 = js("return [...document.querySelectorAll('.anim')[0].querySelectorAll('svg text')].map(t => t.textContent).find(t => /^Step /.test(t))")
    shot('anim')
    ok(st0 != st1 and st1.startswith('Step 1'), 'animation Next button steps forward', [st0, st1])

    # 4. calculator
    b = js("const b = document.getElementById('b-calc').getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]"); tap(*b); time.sleep(0.4)
    el = call('POST', S + '/element', {'using': 'css selector', 'value': '#calc input.expr'})
    eid = list(el.values())[0]
    for expr, want in [('sin^2(π/6)+cos^2(π/6)', '1'), ('nCr(52,5)', '2598960'), ('sin⁻¹(0.5)', '0.523598775598'), ('2^10 + 5!', '1144')]:
        call('POST', f'{S}/element/{eid}/clear', {}); call('POST', f'{S}/element/{eid}/value', {'text': expr + '\ue007'}); time.sleep(0.3)
        res = js("return document.querySelector('#calc .res').textContent")
        ok(res.replace('−', '-').lstrip('= ').startswith(want), f'calculator: {expr} = {want}', res)
    js("[...document.querySelectorAll('#calc .modes button')].find(b => b.textContent === 'Graph').click()"); time.sleep(0.3)
    js("const i = document.querySelectorAll('#calc .fnrow input'); i[1].value = 'tan(x)'; i[1].dispatchEvent(new Event('input', {bubbles: true}));"); time.sleep(0.5)
    ink_px = js("const c = document.querySelector('#calc canvas'); const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let n = 0; for (let k = 0; k < d.length; k += 4) if (d[k] < 120 && d[k+2] > 150) n++; return n")
    shot('graph')
    ok(ink_px > 100, 'graph draws a curve', ink_px)
    js("document.getElementById('c-close').click()")

    # 5. drawing with the pen
    js("window.scrollTo(0, 0)"); time.sleep(0.3)
    b = js("const b = document.getElementById('b-pen').getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]"); tap(*b); time.sleep(0.5)
    # the drawing layer lies on the page and reaches past the screen, so ink scrolls with the page
    cov = []
    for y in (0, 400, 3000, 3500, 99999, 0):
        js(f"window.scrollTo(0, {y})"); time.sleep(0.2)
        cov.append(js("const r = document.getElementById('ink').getBoundingClientRect(); return r.left <= 0 && r.top <= 0 && r.right >= innerWidth && r.bottom >= innerHeight"))
    ok(all(cov), 'drawing layer covers the window wherever the page is scrolled', cov)
    js("window.__pe = {}; ['pointerdown','pointermove','pointerup'].forEach(t => document.addEventListener(t, e => { const k = t + ':' + e.pointerType; __pe[k] = (__pe[k] || 0) + 1; }, true))")
    stroke([(420 + i * 8, 330 + (i % 5) * 6) for i in range(40)], 'pen'); time.sleep(0.8)
    pe = js("return __pe")
    ok(pe.get('pointerdown:pen') == 1 and pe.get('pointermove:pen', 0) >= 39 and pe.get('pointerup:pen') == 1, 'the whole pen stroke reaches the page', pe)
    sel = js("return String(getSelection())")
    ok(sel == '', 'the pen stroke does not select text', sel)
    n1 = ajs("const d = arguments[arguments.length-1]; KV.get('ink:2-2/guide', []).then(v => d(v.length))")
    shot('ink')
    ok(n1 == 1, 'a pen stroke is drawn and saved', n1)
    red = js("const c = document.getElementById('ink'); const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let n = 0; for (let k = 3; k < d.length; k += 4) if (d[k] > 0) n++; return n")
    ok(red > 200, 'the stroke shows on the drawing layer', red)
    # pen over an Answer toggle must not open it
    tg = js("const s = [...document.querySelectorAll('#page details summary')][0]; s.scrollIntoView({block: 'center'}); const b = s.getBoundingClientRect(); return [b.x + 20, b.y + b.height / 2]")
    time.sleep(0.6)
    tg = js("const s = [...document.querySelectorAll('#page details summary')][0]; const b = s.getBoundingClientRect(); return [b.x + 20, b.y + b.height / 2]")
    stroke([(tg[0] + i * 3, tg[1]) for i in range(12)], 'pen'); time.sleep(0.6)
    ok(js("return document.querySelectorAll('#page details')[0].open") is False, 'drawing over an Answer toggle does not open it')
    # ...but a pen tap on it does, and leaves no dot
    tap(tg[0], tg[1], 'pen'); time.sleep(0.6)
    ok(js("return document.querySelectorAll('#page details')[0].open && App.ink._state().strokes.length === 2"), 'with Draw on, a pen tap opens an Answer and leaves no dot', js("return App.ink._state().strokes.length"))
    js("document.querySelectorAll('#page details')[0].open = false")
    js("[...document.querySelectorAll('#inkbar button')].find(b => b.textContent === 'Done').click()")
    go('#/lesson/2-2', 3)
    n2 = ajs("const d = arguments[arguments.length-1]; KV.get('ink:2-2/guide', []).then(v => d(v.length))")
    ok(n2 == 2, 'drawings are still there after reloading', n2)

    # 5b. a circle stays on its word: Lessons menu open or closed, another width, after coming back
    call('POST', S + '/window/rect', {'width': 1080, 'height': 820}); go('#/lesson/2-5', 3); js("location.reload()"); time.sleep(3)
    js('''window.__word = () => { const all = document.querySelector('.guide').textContent;
        const w = [...document.querySelectorAll('.guide > p')].filter(x => x.textContent.length > 260).map(x => (x.textContent.match(/[A-Za-z]{5,}/g) || []).filter(w => all.split(w).length === 2).pop()).filter(Boolean)[0];
        const tw = document.createTreeWalker(document.querySelector('.guide'), NodeFilter.SHOW_TEXT); let n;
        while ((n = tw.nextNode())) { const i = n.data.indexOf(w); if (i >= 0) { const r = document.createRange(); r.setStart(n, i); r.setEnd(n, i + w.length); return [w, r]; } } };''')
    word = """window.__word = window.__word || null; if (!window.__word) return null; const [w, r] = __word(); let b = r.getBoundingClientRect(); if (arguments[0]) window.scrollBy(0, b.top - innerHeight / 2); b = r.getBoundingClientRect(); return [w, b.left, b.top, b.width, b.height]"""
    fn = js("return String(window.__word)")
    def where():
        js("window.__word = window.__word || (0, eval)('(' + arguments[0] + ')')", fn); js(word, True); time.sleep(0.4); w = js(word, False)
        k = js('''const c = document.getElementById('ink'), o = c.getBoundingClientRect(), z = c.width / o.width, d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let x0 = 1e9, x1 = -1, y0 = 1e9, y1 = -1;
            for (let y = 0; y < c.height; y++) for (let x = 0; x < c.width; x++) if (d[(y * c.width + x) * 4 + 3] > 100) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
            return x1 < 0 ? null : [(x0 + x1) / 2 / z + o.left, (y0 + y1) / 2 / z + o.top]''')
        return w, k and [round(k[0] - w[1] - w[3] / 2), round(k[1] - w[2] - w[4] / 2)]
    import math
    w, _ = where()
    b = js("const b = document.getElementById('b-pen').getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]"); tap(*b); time.sleep(0.4)
    stroke([(w[1] + w[3] / 2 + (w[3] / 2 + 7) * math.cos(i / 30 * 6.28), w[2] + w[4] / 2 + (w[4] / 2 + 5) * math.sin(i / 30 * 6.28)) for i in range(31)], 'pen'); time.sleep(0.5); tap(*b); time.sleep(0.3)
    res = {'word': w[0], 'drawn': where()[1]}
    js("document.getElementById('b-menu').click()"); time.sleep(0.6); res['menu closed'] = where()[1]; shot('circle-menu-closed')
    call('POST', S + '/window/rect', {'width': 744, 'height': 900}); time.sleep(0.8); res['744 wide'] = where()[1]; shot('circle-744')
    call('POST', S + '/window/rect', {'width': 1080, 'height': 820}); time.sleep(0.5); js("document.getElementById('b-menu').click()"); go('#/lesson/2-6', 2); go('#/lesson/2-5', 3); res['came back'] = where()[1]
    ok(all(v and abs(v[0]) <= 4 and abs(v[1]) <= 4 for k, v in res.items() if k != 'word'), 'a circle stays on its word at every width and after coming back', res)
    call('POST', S + '/window/rect', {'width': 1180, 'height': 820}); time.sleep(0.4)

    # 6. Claude's answer rendering (sanitizer + shadow root + KaTeX)
    rr = ajs("""const d = arguments[arguments.length-1];
      App.ask._loadLibs(true).then(() => { window.__pw = 0;
        const box = App.ask._renderMd('Hi <img src=x onerror="window.__pw=1"> $x^2$ and $$\\\\frac{1}{2}$$ [ok](https://www.khanacademy.org) [bad](javascript:alert(1))');
        document.body.append(box); setTimeout(() => { const R = box.querySelector('.md').shadowRoot;
          d({pw: window.__pw, katex: R.querySelectorAll('.katex').length, img: R.querySelectorAll('img').length, hrefs: [...R.querySelectorAll('a')].map(a => a.getAttribute('href'))}); box.remove(); }, 400); })
        .catch(e => d({err: String(e)}));""")
    ok(rr.get('pw') == 0 and rr.get('katex') == 2 and rr.get('img') == 0 and rr.get('hrefs') == ['https://www.khanacademy.org', None], "Claude's answers render math safely", rr)

    errs = js('return window.__errs')
    ok(not errs, 'no page errors so far', errs)

    # 7. offline copy: save everything, stop the server, reopen
    has_sw = js("return 'serviceWorker' in navigator")
    ok(has_sw, 'service workers are available')
    ajs("const d = arguments[arguments.length-1]; navigator.serviceWorker.ready.then(() => d(1))")
    js("App.saveAll()")
    chip = wait_for("const t = document.getElementById('netchip').textContent; return /all saved/.test(t) ? t : null", 240)
    cached = ajs("const d = arguments[arguments.length-1]; caches.open('precalc-files').then(c => c.keys()).then(k => d(k.length))")
    miss = ajs("""const d = arguments[arguments.length-1];
      (async () => { const c = await caches.open('precalc-files'); const fl = await (await fetch('files.json?fresh=' + Date.now())).json();
        const base = new URL('.', location.href).pathname; const have = new Set((await c.keys()).map(r => new URL(r.url).pathname.slice(base.length)));
        const missing = fl.files.map(f => f[0]).filter(p => !have.has(p)); return {listed: fl.files.length, missing: missing.slice(0, 5), nMissing: missing.length}; })().then(d, e => d({err: String(e)}));""")
    ok(bool(chip) and miss.get('nMissing') == 0, 'Save everything for offline finishes and every listed file is in the offline copy', [chip, cached, miss])
    srv.terminate(); srv.wait(); time.sleep(0.5)
    go('#/lesson/7-13', 4)
    off = js("""const imgs = [...document.querySelectorAll('#page img')]; imgs.forEach(i => i.loading = 'eager');
      return {title: document.getElementById('title').textContent, katex: document.querySelectorAll('#page .katex').length, anims: document.querySelectorAll('.anim svg').length, imgs: imgs.length}""")
    time.sleep(2)
    off['loaded'] = js("return [...document.querySelectorAll('#page img')].filter(i => i.complete && i.naturalWidth > 0).length")
    shot('offline')
    g = json.load(open(os.path.join(APP, 'guidepack/u7.json'), encoding='utf8'))['7-13']  # what the guide holds now
    want = {'katex': g.count('class="katex"'), 'anims': g.count('class="anim"'), 'imgs': g.count('<img '), 'loaded': g.count('<img ')}
    ok(want['imgs'] > 3 and want['anims'] and all(off[k] == v for k, v in want.items()), 'with the server gone, lesson 7-13 opens from the offline copy (math, figures, animations)', off)
    print('calc panel open after reload:', js("return !document.getElementById('calc').classList.contains('hidden')"))
    if js("return document.getElementById('calc').classList.contains('hidden')"):
        b = js("const b = document.getElementById('b-calc').getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]"); tap(*b); time.sleep(0.4)
    js("[...document.querySelectorAll('#calc .modes button')].find(b => b.textContent !== 'Graph').click()"); time.sleep(0.3)
    el = call('POST', S + '/element', {'using': 'css selector', 'value': '#calc input.expr'}); eid = list(el.values())[0]
    call('POST', f'{S}/element/{eid}/value', {'text': 'nCr(52,5)\ue007'}); time.sleep(0.3)
    ok(js("return document.querySelector('#calc .res').textContent").lstrip('= ') == '2598960', 'calculator works offline')
    errs = js('return window.__errs')
    ok(not errs, 'no page errors offline', errs)
finally:
    if sid:
        try: call('DELETE', f'/session/{sid}')
        except Exception as e: print('close:', e)
    drv.terminate()
    if srv.poll() is None: srv.terminate()
print(f'webkit tests: {passed} passed, {failed} failed')
sys.exit(1 if failed else 0)
