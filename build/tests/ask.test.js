// Ask Claude: safe rendering of answers, the API request the app sends (with a stand-in server),
// conversations kept per lesson, and the "About you" note. node tests/ask.test.js
const { chromium } = require(__dirname + '/../tools/node_modules/playwright-core');
const BASE = process.argv[2] || 'http://localhost:8765/';
let pass = 0, fail = 0;
const ok = (c, msg, extra) => { if (c) pass++; else fail++; console.log((c ? 'PASS ' : 'FAIL ') + msg + (extra !== undefined ? '  ' + JSON.stringify(extra) : '')); };
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const ctx = await b.newContext({ viewport: { width: 1180, height: 820 } });
  // stand-in for api.anthropic.com: records the request and streams a short answer
  await ctx.addInitScript(() => {
    window.__reqs = [];
    window.__claudeFetch = async (url, init) => {
      const body = JSON.parse(init.body); const headers = {};
      new Headers(init.headers).forEach((v, k) => { headers[k] = k === 'x-api-key' ? v.slice(0, 7) + '…' : v; });
      window.__reqs.push({ url: String(url), headers, body });
      const ev = (t, d) => `event: ${t}\ndata: ${JSON.stringify(d)}\n\n`;
      const chunks = [
        ev('message_start', { type: 'message_start', message: { id: 'msg_test', type: 'message', role: 'assistant', model: body.model, content: [], stop_reason: null, stop_sequence: null, usage: { input_tokens: 10, output_tokens: 1 } } }),
        ev('content_block_start', { type: 'content_block_start', index: 0, content_block: { type: 'text', text: '' } }),
        ev('content_block_delta', { type: 'content_block_delta', index: 0, delta: { type: 'text_delta', text: 'Start with the unit circle: ' } }),
        ev('content_block_delta', { type: 'content_block_delta', index: 0, delta: { type: 'text_delta', text: '$\\cos(\\pi-\\theta)=-\\cos\\theta$. **Hint:** reflect.' } }),
        ev('content_block_stop', { type: 'content_block_stop', index: 0 }),
        ev('message_delta', { type: 'message_delta', delta: { stop_reason: 'end_turn', stop_sequence: null }, usage: { output_tokens: 20 } }),
        ev('message_stop', { type: 'message_stop' }),
      ];
      const enc = new TextEncoder();
      const stream = new ReadableStream({ async start(c) { for (const ch of chunks) { c.enqueue(enc.encode(ch)); await new Promise(r => setTimeout(r, 30)); } c.close(); } });
      return new Response(stream, { status: 200, headers: { 'content-type': 'text/event-stream', 'request-id': 'req_test' } });
    };
  });
  const p = await ctx.newPage(); const errs = [];
  p.on('pageerror', e => errs.push('pageerror ' + e.message)); p.on('console', m => { if (m.type() === 'error') errs.push('console ' + m.text()); });
  await p.goto(BASE + '#/lesson/2-2'); await p.waitForSelector('.anim svg'); await p.waitForTimeout(500);

  // 1. answers are shown safely
  const html = await p.evaluate(async () => {
    await App.ask._loadLibs(true);
    window.__pwned = 0;
    const bg0 = getComputedStyle(document.body).backgroundColor;
    const box = App.ask._renderMd('Text <img src=x onerror="window.__pwned=1"> <script>window.__pwned=2</script> <b onclick="x()">raw</b> <style>body{background:red}</style> [bad](javascript:alert(1)) [good](https://www.khanacademy.org) ![pic](https://example.com/a.png) <a href="data:text/html,hi">d</a> <base href="https://evil.example/"> $x^2$ and $$\\frac{1}{2}$$ **bold** `code $y$` [link $z$](https://www.khanacademy.org/$w$)\n\n- [x] done\n- [ ] not yet');
    document.body.append(box); await new Promise(r => setTimeout(r, 300));
    const R = box.querySelector('.md') && box.querySelector('.md').shadowRoot;
    const r = { shadow: !!R, pwned: window.__pwned, img: R.querySelectorAll('img').length, script: R.querySelectorAll('script').length, base: R.querySelectorAll('base').length + document.querySelectorAll('base').length,
      hrefs: [...R.querySelectorAll('a')].map(a => a.getAttribute('href')), onclick: R.querySelectorAll('[onclick]').length, katex: R.querySelectorAll('.katex').length,
      strong: R.querySelectorAll('strong').length, rawShown: R.textContent.includes('<img src=x'), inputs: R.querySelectorAll('input').length, ticks: (R.textContent.match(/[☑☐]/g) || []).join(''),
      code: R.querySelector('code') && R.querySelector('code').textContent, bgSame: getComputedStyle(document.body).backgroundColor === bg0,
      linkMath: R.querySelectorAll('a .katex').length, wrapper: getComputedStyle(box).contain };
    box.remove(); return r;
  });
  ok(html.pwned === 0 && html.img === 0 && html.script === 0 && html.base === 0 && html.onclick === 0, 'HTML inside an answer never runs or loads anything', html);
  ok(html.shadow && /paint/.test(html.wrapper), 'answer sits in its own shadow root inside a contain:paint wrapper', html.wrapper);
  ok(JSON.stringify(html.hrefs.filter(Boolean)) === JSON.stringify(['https://www.khanacademy.org', 'https://example.com/a.png', 'https://www.khanacademy.org/$w$']), 'only https links survive (a picture becomes a link)', html.hrefs);
  ok(html.katex === 3 && html.linkMath === 1 && html.strong === 1 && html.rawShown, 'math and bold render; raw HTML is shown as text', html);
  ok(html.code === 'code $y$' && html.inputs === 0 && html.ticks === '☑☐' && html.bgSame, 'math in code stays literal; ticks without form controls; a style tag cannot restyle the app', html);

  // 2. the request sent to Claude
  await p.click('#b-ask'); await p.click('#ask summary:text-is("Settings")');
  await p.fill('#ask .set textarea', 'Returning to math; mixes up SOH and CAH.'); await p.dispatchEvent('#ask .set textarea', 'change');
  await p.fill('#ask input[type=password]', 'sk-ant-test-key'); await p.click('#ask button:text-is("Save key")');
  await p.fill('#ask textarea:not(.set textarea)', 'Why is cos(pi - theta) negative?');
  await p.click('#ask button:text-is("Ask here")'); await p.waitForTimeout(1500);
  const req = await p.evaluate(() => window.__reqs[0]);
  ok(req && /\/v1\/messages/.test(req.url), 'request goes to the Messages API', req && req.url);
  ok(req && req.body.model === 'claude-opus-5-5' && req.body.fallbacks === 'default' && req.body.stream === true, 'model, refusal fallback and streaming set', req && { model: req.body.model, fallbacks: req.body.fallbacks, stream: req.body.stream });
  ok(req && /server-side-fallback-2026-07-01/.test(req.headers['anthropic-beta'] || ''), 'fallback beta header sent', req && req.headers['anthropic-beta']);
  ok(req && req.headers['anthropic-dangerous-direct-browser-access'] === 'true', 'browser access header sent');
  ok(req && req.body.cache_control && req.body.cache_control.type === 'ephemeral' && req.body.output_config.effort === 'medium', 'prompt caching and effort set', req && { cc: req.body.cache_control, oc: req.body.output_config });
  ok(req && req.body.system.includes('What the learner says about themselves: Returning to math; mixes up SOH and CAH. ') && (req.body.system.match(/learner says about themselves/g) || []).length === 1 && await p.evaluate(() => typeof window.LEARNER_PROFILE === 'undefined'), 'About-you note goes in the instructions; nothing personal is built in', req && req.body.system.slice(0, 200));
  const words = req ? [].concat(req.body.messages[0].content)[0].text || '' : ''; // the words come first, then the pictures (tests/see.test.js)
  ok(words.includes('Trigonometric identities on the unit circle') && words.includes('[On my screen right now') && words.includes('The one idea behind the whole lesson'), 'question carries the lesson and the part of the guide on screen');
  const shown = await p.evaluate(() => [...document.querySelectorAll('#ask .msg')].map(m => { const R = m.querySelector('.md') ? m.querySelector('.md').shadowRoot : m; return m.className + '|' + R.querySelectorAll('.katex').length + '|' + R.textContent.slice(0, 60); }));
  ok(shown.length === 2 && /msg a\|1\|/.test(shown[1]), 'streamed answer shows with typeset math', shown);

  // 3. conversation kept per lesson (IndexedDB), and follow-ups send the history
  await p.reload(); await p.waitForTimeout(800); await p.click('#b-ask'); await p.waitForTimeout(500);
  ok(await p.locator('#ask .msg').count() === 2, 'conversation is still there after reopening the app');
  await p.evaluate(() => { location.hash = '#/lesson/2-3'; }); await p.waitForTimeout(600);
  ok(await p.locator('#ask .msg').count() === 0, 'another lesson has its own conversation');
  await p.evaluate(() => { location.hash = '#/lesson/2-2'; }); await p.waitForTimeout(800);
  await p.fill('#ask textarea:not(.set textarea)', 'And for sine?'); await p.click('#ask button:text-is("Ask here")'); await p.waitForTimeout(1500);
  const req2 = await p.evaluate(() => window.__reqs[window.__reqs.length - 1]);
  ok(req2 && req2.body.messages.length === 3 && req2.body.messages[1].role === 'assistant', 'follow-up sends the earlier turns', req2 && req2.body.messages.map(m => m.role));
  ok(errs.length === 0, 'no page errors', errs.slice(0, 5));
  console.log(`ask tests: ${pass} passed, ${fail} failed`);
  await b.close(); process.exit(fail ? 1 : 0);
})();
