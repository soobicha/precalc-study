// Safe expression parser for the calculator and grapher (no eval).
// Supports + - * / ^ !, implicit multiplication (2x, 3sin(x), (x+1)(x-1)),
// |x|, constants pi/π/e, variable x, ans, and functions listed in FUNCS.
(function (root) {
  'use strict';
  function fact(n) {
    if (n < 0 || n !== Math.floor(n)) return NaN;
    if (n > 170) return Infinity;
    let r = 1; for (let i = 2; i <= n; i++) r *= i; return r;
  }
  function nPr(n, r) { if (r > n || r < 0) return 0; return fact(n) / fact(n - r); }
  function nCr(n, r) {
    if (r > n || r < 0 || n !== Math.floor(n) || r !== Math.floor(r)) return r > n ? 0 : NaN;
    r = Math.min(r, n - r); let v = 1; for (let i = 1; i <= r; i++) v = v * (n - r + i) / i; return Math.round(v);
  }
  // fixes tiny float noise like sin(pi) = 1.2e-16
  function clean(v) { return Math.abs(v) < 1e-14 ? 0 : v; }

  function makeFuncs(deg) {
    const k = deg ? Math.PI / 180 : 1;
    return {
      sin: x => clean(Math.sin(x * k)), cos: x => clean(Math.cos(x * k)), tan: x => {
        const c = Math.cos(x * k); return Math.abs(c) < 1e-15 ? NaN : clean(Math.sin(x * k) / c);
      },
      sec: x => 1 / Math.cos(x * k), csc: x => 1 / Math.sin(x * k), cot: x => Math.cos(x * k) / Math.sin(x * k),
      asin: x => Math.asin(x) / k, acos: x => Math.acos(x) / k, atan: x => Math.atan(x) / k,
      arcsin: x => Math.asin(x) / k, arccos: x => Math.acos(x) / k, arctan: x => Math.atan(x) / k,
      asec: x => Math.acos(1 / x) / k, acsc: x => Math.asin(1 / x) / k, acot: x => Math.atan(1 / x) / k,
      sqrt: Math.sqrt, cbrt: Math.cbrt, abs: Math.abs, exp: Math.exp,
      ln: Math.log, log: (x, b) => b === undefined ? Math.log10(x) : Math.log(x) / Math.log(b),
      floor: Math.floor, ceil: Math.ceil, round: Math.round,
      nCr, nPr, C: nCr, P: nPr, fact,
      root: (x, n) => (x < 0 && n % 2 === 1) ? -Math.pow(-x, 1 / n) : Math.pow(x, 1 / n),
    };
  }
  const INV = { sin: 'asin', cos: 'acos', tan: 'atan', sec: 'asec', csc: 'acsc', cot: 'acot' };
  const FUNC_NAMES = Object.keys(makeFuncs(false)).sort((a, b) => b.length - a.length);
  const CONSTS = { pi: Math.PI, 'π': Math.PI, e: Math.E };

  function tokenize(s) {
    s = s.replace(/⁻¹/g, '^-1').replace(/[×·]/g, '*').replace(/÷/g, '/').replace(/[−–]/g, '-').replace(/√/g, 'sqrt')
      .replace(/²/g, '^2').replace(/³/g, '^3').replace(/\*\*/g, '^');
    const t = []; let i = 0;
    while (i < s.length) {
      const c = s[i];
      if (/\s/.test(c)) { i++; continue; }
      const num = /^(\d+\.?\d*|\.\d+)(e[+-]?\d+)?/i.exec(s.slice(i));
      if (num && !(num[2] && /[a-z]/i.test(s[i + num[0].length] || ''))) { t.push({ k: 'num', v: parseFloat(num[0]) }); i += num[0].length; continue; }
      if (num) { const n2 = /^(\d+\.?\d*|\.\d+)/.exec(s.slice(i)); t.push({ k: 'num', v: parseFloat(n2[0]) }); i += n2[0].length; continue; }
      if (c === 'π') { t.push({ k: 'const', v: 'π' }); i++; continue; }
      if (/[a-zA-Z]/.test(c)) {
        let w = /^[a-zA-Z]+/.exec(s.slice(i))[0];
        // split run-together words: "2xsin" -> x, sin ; "pix" -> pi, x
        let j = 0; const rest = w;
        while (j < rest.length) {
          const sub = rest.slice(j);
          let m = FUNC_NAMES.find(f => sub.startsWith(f) && f.length > 1) ||
            ['ans', 'pi'].find(f => sub.startsWith(f));
          if (!m) m = sub[0];
          if (m === 'ans') t.push({ k: 'var', v: 'ans' });
          else if (m === 'pi' || m === 'e') t.push({ k: 'const', v: m });
          else if (m === 'x' || m === 'X') t.push({ k: 'var', v: 'x' });
          else if (makeFuncs(false)[m]) t.push({ k: 'func', v: m });
          else throw new Error('Unknown name "' + w + '"');
          j += m.length;
        }
        i += w.length; continue;
      }
      if ('+-*/^!(),|'.includes(c)) { t.push({ k: 'op', v: c }); i++; continue; }
      throw new Error('Unexpected "' + c + '"');
    }
    return t;
  }

  function parse(src) {
    const t = tokenize(src); let p = 0; let absDepth = 0;
    const peek = () => t[p], next = () => t[p++];
    const isOp = (v) => t[p] && t[p].k === 'op' && t[p].v === v;
    function expect(v) { if (!isOp(v)) throw new Error('Expected "' + v + '"'); p++; }
    function startsPrimary(tok) {
      if (!tok) return false;
      if (tok.k !== 'op') return true;
      return tok.v === '(' || (tok.v === '|' && absDepth === 0);
    }
    function expr() {
      let a = term();
      while (isOp('+') || isOp('-')) { const o = next().v, b = term(), l = a; a = o === '+' ? e => l(e) + b(e) : e => l(e) - b(e); }
      return a;
    }
    function term() {
      let a = unary();
      for (;;) {
        if (isOp('*') || isOp('/')) { const o = next().v, b = unary(), l = a; a = o === '*' ? e => l(e) * b(e) : e => l(e) / b(e); }
        else if (startsPrimary(peek())) { const b = power(), l = a; a = e => l(e) * b(e); }
        else break;
      }
      return a;
    }
    function unary() {
      if (isOp('-')) { p++; const a = unary(); return e => -a(e); }
      if (isOp('+')) { p++; return unary(); }
      return power();
    }
    function power() {
      const a = postfix();
      if (isOp('^')) { p++; const b = unary(); return e => Math.pow(a(e), b(e)); }
      return a;
    }
    function postfix() {
      let a = primary();
      while (isOp('!')) { p++; const l = a; a = e => fact(l(e)); }
      return a;
    }
    function primary() {
      const tok = next();
      if (!tok) throw new Error('Incomplete expression');
      if (tok.k === 'num') { const v = tok.v; return () => v; }
      if (tok.k === 'const') { const v = CONSTS[tok.v]; return () => v; }
      if (tok.k === 'var') { const n = tok.v; return e => { const v = e[n]; if (v === undefined) throw new Error(n === 'x' ? 'x only works in the grapher' : 'No previous answer'); return v; }; }
      if (tok.k === 'func') {
        let name = tok.v, pow = null;
        if (isOp('^')) { // sin^2(x) means (sin x)^2; sin^-1(x) means arcsin x, as on a calculator
          p++;
          const neg1 = (i) => t[i] && t[i].k === 'op' && t[i].v === '-' && t[i + 1] && t[i + 1].k === 'num' && t[i + 1].v === 1;
          const inv = INV[name];
          if (inv && neg1(p)) { p += 2; name = inv; }
          else if (inv && isOp('(') && neg1(p + 1) && t[p + 3] && t[p + 3].k === 'op' && t[p + 3].v === ')') { p += 4; name = inv; }
          else pow = unary();
        }
        let args = [];
        if (isOp('(')) {
          p++;
          if (!isOp(')')) { args.push(expr()); while (isOp(',')) { p++; args.push(expr()); } }
          expect(')');
        } else {
          // no brackets: the argument runs over a product like 2x or 3π, so sin 2x = sin(2x)
          let a = power();
          while (peek() && (peek().k === 'num' || peek().k === 'const' || peek().k === 'var')) { const b = power(), l = a; a = e => l(e) * b(e); }
          args.push(a);
        }
        return e => { const v = e.F[name].apply(null, args.map(g => g(e))); return pow ? Math.pow(v, pow(e)) : v; };
      }
      if (tok.k === 'op' && tok.v === '(') { const a = expr(); expect(')'); return a; }
      if (tok.k === 'op' && tok.v === '|') { absDepth++; const a = expr(); absDepth--; expect('|'); return e => Math.abs(a(e)); }
      throw new Error('Unexpected "' + tok.v + '"');
    }
    const f = expr();
    if (p < t.length) throw new Error('Unexpected "' + t[p].v + '"');
    return f;
  }

  function compile(src, opts) {
    const f = parse(src);
    const F = makeFuncs(!!(opts && opts.deg));
    return function (vars) { return f(Object.assign({ F }, vars || {})); };
  }

  function format(v) {
    if (typeof v !== 'number' || isNaN(v)) return 'undefined';
    if (!isFinite(v)) return v > 0 ? '∞' : '−∞';
    if (v === 0) return '0';
    const a = Math.abs(v);
    let s = (a >= 1e12 || a < 1e-7) ? v.toExponential(9).replace(/\.?0+e/, 'e') : String(parseFloat(v.toPrecision(12)));
    return s.replace('-', '−');
  }

  root.MathParse = { compile, format, tokenize };
})(typeof window !== 'undefined' ? window : globalThis);
