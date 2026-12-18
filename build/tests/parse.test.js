// Calculator parser tests: node tests/parse.test.js
require('../app/js/mathparse.js');
const M = globalThis.MathParse;
const PI = Math.PI, d = Math.PI / 180;
const cases = [
  // [expression, expected, options]
  ['1+2*3', 7], ['2^3^2', 512], ['-2^2', -4], ['(-2)^2', 4], ['2^-1', 0.5], ['2(3+4)', 14], ['(1+2)(3+4)', 21],
  ['3x', 6, { x: 2 }], ['2x^2', 18, { x: 3 }], ['-x^2', -9, { x: 3 }], ['x(x+1)', 12, { x: 3 }],
  ['sin(π/6)', 0.5], ['sin(pi/6)', 0.5], ['cos(π)', -1], ['tan(π/4)', 1], ['tan(π/2)', NaN], ['sin(π)', 0],
  ['sin(30)', 0.5, { deg: true }], ['cos(60)', 0.5, { deg: true }], ['asin(1)', 90, { deg: true }], ['tan(90)', NaN, { deg: true }],
  ['asin(0.5)', PI / 6], ['acos(-1)', PI], ['atan(1)', PI / 4], ['asin(2)', NaN],
  ['sqrt(16)', 4], ['√16', 4], ['√(9)+1', 4], ['|−5|', 5], ['abs(-3)', 3], ['|2-5|*2', 6],
  ['5!', 120], ['0!', 1], ['3!!', 720], ['nCr(5,2)', 10], ['nPr(5,2)', 20], ['nCr(52,5)', 2598960],
  ['ln(e)', 1], ['log(1000)', 3], ['log(8,2)', 3], ['root(27,3)', 3], ['root(-8,3)', -2],
  ['2π', 2 * PI], ['πx', 2 * PI, { x: 2 }], ['3e2', 300], ['2e', 2 * Math.E], ['1.5e-3', 0.0015],
  ['2×3÷4', 1.5], ['5−3', 2], ['x²', 9, { x: 3 }], ['x³', 27, { x: 3 }], ['2**3', 8],
  ['ans+1', 6, { ans: 5 }],
  // new: powers and inverses written on the function, and arguments without brackets
  ['sin^2(x)+cos^2(x)', 1, { x: 0.7 }], ['sin^2 x', Math.sin(0.7) ** 2, { x: 0.7 }], ['sin²x', Math.sin(0.7) ** 2, { x: 0.7 }],
  ['sin^-1(1)', PI / 2], ['sin^-1 1', PI / 2], ['sin⁻¹(0.5)', 30, { deg: true }], ['cos^(-1)(0)', PI / 2], ['tan^-1(1)', 45, { deg: true }],
  ['sec^-1(2)', PI / 3], ['sin^-1.5(1)', Math.sin(1) ** -1.5],
  ['sin 2x', Math.sin(1.4), { x: 0.7 }], ['sin 2x cos x', Math.sin(1.4) * Math.cos(0.7), { x: 0.7 }], ['2 sin x', 2 * Math.sin(0.7), { x: 0.7 }],
  ['sin 30 + 1', 1.5, { deg: true }], ['sin x^2', Math.sin(0.49), { x: 0.7 }], ['cos 2π', 1], ['sin(x)cos(x)', Math.sin(0.7) * Math.cos(0.7), { x: 0.7 }],
];
const errors = [['2+', 'Incomplete'], ['foo(2)', 'Unknown name "foo"'], ['x+1', 'x only works'], ['(1+2', 'Expected ")"'], ['2 $ 3', 'Unexpected "$"']];
let pass = 0, fail = 0;
const close = (a, b) => (Number.isNaN(a) && Number.isNaN(b)) || Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(b));
for (const [src, want, o] of cases) {
  const opts = o || {};
  let got;
  try { got = M.compile(src, { deg: !!opts.deg })({ x: opts.x, ans: opts.ans }); } catch (e) { got = 'ERR ' + e.message; }
  if (typeof got === 'number' && close(got, want)) pass++; else { fail++; console.log('FAIL', src, 'got', got, 'want', want); }
}
for (const [src, msg] of errors) {
  try { M.compile(src, {})({}); fail++; console.log('FAIL (no error)', src); } catch (e) { if (e.message.includes(msg)) pass++; else { fail++; console.log('FAIL', src, 'message', e.message); } }
}
// format
const fmt = [[0.1 + 0.2, '0.3'], [-2, '−2'], [1e13, '1e+13'], [NaN, 'undefined'], [Infinity, '∞'], [2598960, '2598960'], [1 / 3, '0.333333333333']];
for (const [v, want] of fmt) { const g = M.format(v); if (g === want) pass++; else { fail++; console.log('FAIL format', v, g, want); } }
console.log(`parser tests: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
