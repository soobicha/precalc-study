#!/usr/bin/env python3
"""Unit packs in WebKit (the engine inside Safari on iPad): import a pack through the file picker,
play a saved video, captions, transcript, the service worker's byte ranges, a quiz, then all of it
again with the server stopped.
Usage: node tests/media.test.js (makes /tmp/media-test/site and pack.zip), then
       xvfb-run -a python3 tests/webkit_media.py
Needs apt packages webkit2gtk-driver, xvfb, and gstreamer1.0-libav (H.264 in WebKitGTK)."""
import json, os, subprocess, sys, time, urllib.request

W = '/tmp/media-test'
PORT, WD = 8769, 4446
BASE = f'http://localhost:{PORT}/'
opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))
passed = failed = 0

def ok(cond, msg, extra=None):
    global passed, failed
    passed += bool(cond); failed += not cond
    print(('PASS ' if cond else 'FAIL ') + msg + ('' if extra is None else '  ' + json.dumps(extra, ensure_ascii=False)[:300]), flush=True)

def call(method, path, body=None):
    req = urllib.request.Request(f'http://127.0.0.1:{WD}{path}', method=method,
                                 data=None if body is None else json.dumps(body).encode(), headers={'Content-Type': 'application/json'})
    try:
        with opener.open(req, timeout=180) as r: return json.loads(r.read() or b'{}').get('value')
    except urllib.error.HTTPError as e:
        raise RuntimeError(f'{method} {path}: {e.read()[:500]!r}')

if not os.path.exists(W + '/pack.zip'): sys.exit('run node tests/media.test.js first')
srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(PORT)], cwd=W + '/site', stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
drv = subprocess.Popen(['WebKitWebDriver', f'--port={WD}'], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1.5)
sid = None
try:
    caps = {'capabilities': {'alwaysMatch': {'browserName': 'MiniBrowser', 'webkitgtk:browserOptions': {
        'binary': '/usr/lib/x86_64-linux-gnu/webkit2gtk-4.1/MiniBrowser', 'args': ['--automation']}}}}
    sid = call('POST', '/session', caps)['sessionId']; S = f'/session/{sid}'
    js = lambda code, *a: call('POST', S + '/execute/sync', {'script': code, 'args': list(a)})
    ajs = lambda code, *a: call('POST', S + '/execute/async', {'script': code, 'args': list(a)})
    call('POST', S + '/timeouts', {'script': 120000, 'pageLoad': 60000})
    call('POST', S + '/window/rect', {'width': 1180, 'height': 820})
    def go(h, wait=2.0):
        call('POST', S + '/url', {'url': BASE + h}); time.sleep(wait)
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
    def act(actions):
        call('POST', S + '/actions', {'actions': actions}); call('DELETE', S + '/actions')
    def tap(x, y):
        act([{'type': 'pointer', 'id': 'p1', 'parameters': {'pointerType': 'mouse'}, 'actions': [
            {'type': 'pointerMove', 'x': int(x), 'y': int(y), 'duration': 0}, {'type': 'pointerDown', 'button': 0}, {'type': 'pointerUp', 'button': 0}]}])
    def center(sel, i=0):
        return js(f"const n = document.querySelectorAll({json.dumps(sel)})[{i}]; n.scrollIntoView({{block: 'center'}}); const b = n.getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]")

    ua = js('return navigator.userAgent')
    ok('AppleWebKit' in ua and 'Chrome' not in ua, 'running in WebKit, not Chrome', ua)
    go('#/', 2.5)
    ajs("const d = arguments[arguments.length-1]; navigator.serviceWorker.ready.then(() => d(1))")
    js("App.saveAll()")
    ok(wait_for("return /all saved/.test(document.getElementById('netchip').textContent)", 240), 'the app saves itself for offline')

    # import through the file picker
    js("document.querySelector('#packcard input[type=file]').classList.remove('hidden')")
    el = call('POST', S + '/element', {'using': 'css selector', 'value': '#packcard input[type=file]'})
    call('POST', f'{S}/element/{list(el.values())[0]}/value', {'text': W + '/pack.zip'})
    got = wait_for("return !Media.job.running && (Media.has(2) ? 'ok' : Media.job.error)", 120)
    ok(got == 'ok', 'the pack imports through the file picker', got)
    n = ajs("const d = arguments[arguments.length-1]; caches.open('precalc-media').then(c => c.keys()).then(k => d(k.length))")
    ok(n == 116, 'every file of the pack is saved', n)

    def play_check(label):
        go('#/lesson/2-1/videos', 2.5)
        tap(*center('.vid .poster'))
        t = wait_for("const v = document.querySelector('.vid video'); return v && v.readyState >= 2 && v.currentTime > 0.5 ? v.currentTime : null", 20)
        info = js("const v = document.querySelector('.vid video'); return v ? {rs: v.readyState, t: v.currentTime, err: v.error && v.error.code, src: v.src.slice(0, 5), net: v.networkState} : null")
        ok(bool(t), f'{label}: a saved video plays', info)
        return t
    play_check('online')
    js("[...document.querySelectorAll('.vtools button')].find(b => b.textContent === 'CC captions').click()")
    ok(js("return document.querySelector('.vid video').textTracks[0].mode") == 'showing', 'captions turn on')
    js("[...document.querySelectorAll('.vtools button')].find(b => b.textContent === 'Transcript').click()")
    ok(wait_for("return document.querySelectorAll('.tx p').length") == 2, 'the transcript shows')
    tap(*center('.tx p .ts', 1)); time.sleep(1)
    t = js("return document.querySelector('.vid video').currentTime")
    ok(7.9 <= t < 10.5, 'tapping a transcript time jumps there', t)
    # double-tap a side of the video to go back 10 s (WebDriver touch taps; pen if this WebKit has no touch)
    def dtap(x, y, kind, gap):
        act([{'type': 'pointer', 'id': 'd1', 'parameters': {'pointerType': kind}, 'actions': [
            {'type': 'pointerMove', 'x': int(x), 'y': int(y), 'duration': 0}, {'type': 'pointerDown', 'button': 0}, {'type': 'pointerUp', 'button': 0},
            {'type': 'pause', 'duration': gap}, {'type': 'pointerDown', 'button': 0}, {'type': 'pointerUp', 'button': 0}]}])
    js("document.querySelector('.vid video').scrollIntoView({block: 'center'})"); time.sleep(0.3)
    vb = js("const b = document.querySelector('.vid video').getBoundingClientRect(); return [b.x, b.y, b.width, b.height]")
    def seek(s):
        js(f"const v = document.querySelector('.vid video'); v.pause(); v.currentTime = {s}"); time.sleep(0.4)
    js("window._pt = []; document.querySelector('.vid video').addEventListener('pointerup', e => _pt.push(e.pointerType))")
    kind = 'touch'
    seek(11.5)
    try: dtap(vb[0] + vb[2] * 0.2, vb[1] + vb[3] / 2, 'touch', 100)
    except Exception as e: kind = 'pen'; print('  (no touch pointer in this WebKit driver: ' + str(e)[:120] + '; using pen)')
    if kind == 'pen' or 'touch' not in js("return _pt"):
        kind = 'pen'; seek(11.5); dtap(vb[0] + vb[2] * 0.2, vb[1] + vb[3] / 2, 'pen', 100)
    time.sleep(0.3); t = js("return document.querySelector('.vid video').currentTime")
    ok(1.2 < t < 1.8 and js("return document.querySelectorAll('.vid .skipfx').length") == 1, f'a {kind} double-tap on the left side goes back 10 s', {'t': t, 'types': js("return _pt")})
    seek(11.5); dtap(vb[0] + vb[2] * 0.8, vb[1] + vb[3] / 2, kind, 100); time.sleep(0.3)
    t = js("return document.querySelector('.vid video').currentTime")
    ok(1.2 < t < 1.8, f'a {kind} double-tap on the right side goes back 10 s', t)
    time.sleep(1); seek(5); dtap(vb[0] + vb[2] * 0.2, vb[1] + vb[3] / 2, kind, 600); time.sleep(0.3)
    t = js("return document.querySelector('.vid video').currentTime")  # a single tap may start playback, so only check it did not jump back
    ok(t >= 4.9 and js("return document.querySelectorAll('.vid .skipfx').length") == 0, 'two slow taps do not skip', t)
    # with Draw on: a pen tap plays and pauses the video, moving the pen draws on it
    go('#/lesson/2-2/videos', 2)
    tap(*center('#b-pen')); time.sleep(0.4)
    def pen_line(x, y, dx):
        act([{'type': 'pointer', 'id': 'p2', 'parameters': {'pointerType': 'pen'}, 'actions': [{'type': 'pointerMove', 'x': int(x), 'y': int(y), 'duration': 0}, {'type': 'pointerDown', 'button': 0}]
            + [{'type': 'pointerMove', 'x': int(x + dx * i / 10), 'y': int(y + i), 'duration': 16} for i in range(1, 11)] + [{'type': 'pointerUp', 'button': 0}]}])
    def pen_tap(x, y):
        act([{'type': 'pointer', 'id': 'p2', 'parameters': {'pointerType': 'pen'}, 'actions': [{'type': 'pointerMove', 'x': int(x), 'y': int(y), 'duration': 0}, {'type': 'pointerDown', 'button': 0}, {'type': 'pointerUp', 'button': 0}]}])
    n_ink = lambda: js("return App.ink._state().strokes.length")
    pen_tap(*center('.vid .poster'))
    t = wait_for("const v = document.querySelector('.vid video'); return v && !v.paused && v.currentTime > 0.3 ? v.currentTime : null", 20)
    ok(bool(t) and n_ink() == 0, 'with Draw on, a pen tap on a saved video starts it and leaves no dot', [t, n_ink()])
    vc = center('.vid video'); time.sleep(0.3); pen_tap(*vc); time.sleep(0.5)
    ok(js("return document.querySelector('.vid video').paused") and n_ink() == 0, 'another pen tap pauses it')
    t0 = js("return document.querySelector('.vid video').currentTime"); pen_line(vc[0] - 60, vc[1], 120); time.sleep(0.4)
    ok(n_ink() == 1 and js("return document.querySelector('.vid video').paused") and abs(js("return document.querySelector('.vid video').currentTime") - t0) < 0.1, 'moving the pen over the paused video draws on it', n_ink())
    tap(*center('#b-pen')); time.sleep(0.3); go('#/lesson/2-1/videos', 2)
    yt = js("return document.querySelector('.vid').id.slice(2)")
    r = ajs("const d = arguments[arguments.length-1]; fetch('media/u2/v/' + arguments[0] + '.mp4', {headers: {Range: 'bytes=0-1023'}}).then(async x => d([x.status, (await x.arrayBuffer()).byteLength, x.headers.get('content-range')]))", yt)
    ok(r[0] == 206 and r[1] == 1024, 'service worker answers a byte range', r)

    # quiz
    go('#/res/2/tquiz', 2)
    tap(*center('.q .ch', 1)); tap(*center('.q .check', 0)); time.sleep(0.3)
    ok('Right' in js("return document.querySelector('.q .fb').textContent"), 'a quiz choice checks right with a tap')
    ok(js("return document.querySelectorAll('figure.tri polygon').length") == 1 and js("return document.querySelectorAll('.guide .katex').length") > 3, 'quiz math and figure render')

    # graphs: the sliding level line, a picture choice, two points on an x-y graph
    go('#/res/2/tgraph', 2)
    said = js("const h = document.querySelector('.hline'), r = h.querySelector('input'); return [0, -8].map(v => { r.value = v; r.dispatchEvent(new Event('input')); return h.querySelector('.hl-n').textContent; })")
    ok(said == ['The line y = 0 meets the graph once: x = 0.', 'The line y = −8 meets the graph once: x = −2.'], 'the level line counts where it meets the graph', said)
    tap(*center('.choices.pics .ch', 1)); tap(*center('.choices.pics .check', 0)); time.sleep(0.3)
    for x, y in ((2, 0), (0, 4)):
        center('.plot.xy svg', 0); b = js("const b = document.querySelector('.plot.xy svg').getBoundingClientRect(); return [b.x, b.y, b.width, b.height]")
        tap(b[0] + b[2] * (x + 6.5) / 13, b[1] + b[3] * (6.5 - y) / 13); time.sleep(0.2)
    tap(*center('.plot.xy .check-plot', 0)); time.sleep(0.3)
    fb = js("return [...document.querySelectorAll('.q .fb')].map(f => f.textContent)")
    ok('2 right' in js("return document.querySelector('.scorebar').textContent"), 'tapping a picture and tapping two points check right', fb)

    # server gone
    srv.terminate(); srv.wait(); time.sleep(0.5)
    play_check('server stopped')
    go('#/res/2/tquiz', 2)
    ok('1 right' in js("return document.querySelector('.scorebar').textContent"), 'the quiz and its score open with the server stopped')
    go('#/unit/2', 2)
    js("const q = document.querySelector('input.search'); q.value = 'zebra'; q.dispatchEvent(new Event('input'))"); time.sleep(1.5)
    ok(js("return document.querySelectorAll('a.hit').length") == 1, 'transcript search works offline')
    errs = js('return window.__errs')
    ok(not errs, 'no page errors', errs)
finally:
    if sid:
        try: call('DELETE', f'/session/{sid}')
        except Exception as e: print('close:', e)
    drv.terminate()
    if srv.poll() is None: srv.terminate()
print(f'webkit media tests: {passed} passed, {failed} failed')
sys.exit(1 if failed else 0)
