// Shared code of the Calculus 1 animations. One animation = CAL(captions, height, make): make(L) returns the drawing
// for a moment p (0 = first caption, 1 = second, 1.5 = halfway to the third). Text everywhere takes $math$ with single
// letters in italics, ^2 or ^{n+1} for a power, _1 or _{n} for an index.
const core = require('./core.js');
// Small TeX for the drawings: \frac12 -> 1/2, \sqrt{x+1} -> √(x+1), \sin x -> sin x, \pi -> π ... (SVG text has no KaTeX)
const SIGN = { cdot: '\u2009·\u2009', times: '×', approx: '≈', to: '→', int: '∫', sum: 'Σ', pi: 'π', theta: 'θ', infty: '∞', le: '≤', leq: '≤', ge: '≥', geq: '≥', ne: '≠', neq: '≠', pm: '±', ldots: '…', dots: '…', prime: '′', Delta: 'Δ', varepsilon: 'ε', left: '', right: '', ',': '\u2009', ';': ' ', '!': '' };
function tex(s) {
  if (!s.includes('\\')) return s;
  const arg = i => { while (s[i] === ' ') i++; if (s[i] === '{') { let d = 0, j = i; do { if (s[j] === '{') d++; if (s[j] === '}') d--; j++; } while (d && j < s.length); return [tex(s.slice(i + 1, j - 1)), j]; }
    if (s[i] === '\\') { const m = (/^\\[a-zA-Z]+/.exec(s.slice(i)) || ['\\'])[0]; return [m.length > 1 ? tex(m) : '', i + m.length]; } return [s[i], i + 1]; };
  const par = q => /^(√?\w+|√\([^()]*\)|[^\w\s]|\d*[A-Za-zπθ](\^(\w|\{[^{}]*\}))?|\([^()]*\)(\^(\w|\{[^{}]*\}))?)$/.test(q) ? q : '(' + q + ')';
  let o = '', i = 0;
  while (i < s.length) {
    if (s[i] !== '\\') { o += s[i++]; continue; }
    const m = (/^\\([a-zA-Z]+|.)/.exec(s.slice(i)) || ['', ''])[1]; i += m.length + 1;
    if (/^[dt]?frac$/.test(m)) { const [a, j] = arg(i), [b, k] = arg(j); if (/[\w)]$/.test(o) && !/\^\{?$/.test(o)) o += '\u2009'; o += par(a) + '/' + par(b); i = k; if (/[\w(∫√]/.test(s[i] || '') || (s[i] === '\\' && s[i + 1] !== ',')) o += '\u2009'; }
    else if (m === 'sqrt') { const root = s.startsWith('[3]', i) ? '∛' : '√'; if (root === '∛') i += 3; const [a, j] = arg(i); o += root + (/^(\w|\d+)$/.test(a) ? a : '(' + a + ')'); i = j; }
    else if (m in SIGN) { o += SIGN[m]; if (/^[a-zA-Z]/.test(m)) while (s[i] === ' ') i++; if (m === 'int' && !/[_^]/.test(s[i] || '')) o += '\u2009'; if (m === ',' && /\u2009\u2009$/.test(o)) o = o.slice(0, -1); }
    else if (/^[a-zA-Z]/.test(m)) { if (/[\w)}·]$/.test(o)) o += ' '; o += m; if (/[\w\\π]/.test(s[i] || '')) o += ' '; }  // sin, ln, lim ...
    else o += m;
  }
  return o;
}
const LIB = `
const F=React.Fragment,h=React.createElement;
function toks(s){const out=[];s.split("$").forEach((part,k)=>{if(k%2===0){part.split("*").forEach((b,j)=>{if(b)out.push({s:b,i:j%2===1,m:false,v:0})});return}
 let i=0,v=0;const push=(t,vv)=>{t.split(/([A-Za-z]+)/).forEach(w=>{if(w)out.push({s:w.replace(/-/g,"−"),i:/^[A-Za-zθ]$/.test(w),m:true,v:vv})})};
 while(i<part.length){const c=part[i];if(c==="^"||c==="_"){let t;if(part[i+1]==="{"){const e=part.indexOf("}",i);t=part.slice(i+2,e);i=e+1}else{t=part[i+1];i+=2}push(t,c==="^"?1:-1)}
 else{let j=i;while(j<part.length&&part[j]!=="^"&&part[j]!=="_")j++;push(part.slice(i,j),0);i=j}}});return out}
function rich(s,size){let lv=0;return toks(tex(String(s))).map((t,j)=>{const want=t.v===1?-0.38*size:t.v===-1?0.22*size:0,dy=want-lv;lv=want;return h("tspan",{key:j,dy:dy||undefined,fontFamily:t.m||t.i?SF:undefined,fontStyle:t.i?"italic":"normal",fontSize:t.v?size*0.7:t.m?size*1.06:size},t.s)})}
const L={RED,BLUE,GREEN,GRAY,ORANGE,PURPLE,TX,T2,AX,N,Y0,seg,fade,lerp,ease,
 t:(x,y,s,o)=>{const q=o||{},z=q.size||17;return h("text",{key:q.k,x,y,fontSize:z,textAnchor:q.a||"start",fill:q.c||TX,opacity:q.op===undefined?1:q.op,fontWeight:q.b?"700":"400",xmlSpace:"preserve"},rich(s,z))},
 num:(v,d)=>{const s=Number(v).toFixed(d===undefined?2:d);return s.replace("-",/^-0(\\.0*)?$/.test(s)?"":"−")},
 ln:(a,b,c,w,o)=>h("line",{key:o&&o.k,x1:a[0],y1:a[1],x2:b[0],y2:b[1],stroke:c||TX,strokeWidth:w||2,strokeLinecap:"round",strokeDasharray:o&&o.d?"6 5":undefined,opacity:o&&o.op!==undefined?o.op:1}),
 arr:(a,b,c,w)=>{const dx=b[0]-a[0],dy=b[1]-a[1],z=Math.hypot(dx,dy);if(z<3)return null;const ux=dx/z,uy=dy/z,k=Math.min(12,z*0.6),e=[b[0]-ux*k,b[1]-uy*k];return h("g",{},h("line",{x1:a[0],y1:a[1],x2:e[0],y2:e[1],stroke:c||TX,strokeWidth:w||2.5}),h("polygon",{points:[b,[e[0]-uy*5.5,e[1]+ux*5.5],[e[0]+uy*5.5,e[1]-ux*5.5]].map(q=>q.join(",")).join(" "),fill:c||TX}))},
 dot:(a,c,r)=>h("circle",{cx:a[0],cy:a[1],r:r||5.5,fill:c||TX}),
 poly:(ps,c,op,st)=>h("polygon",{points:ps.map(q=>q.join(",")).join(" "),fill:c,fillOpacity:op===undefined?0.2:op,stroke:st||"none",strokeWidth:1.6}),
 box:(x,y,w,hh,o)=>{const q=o||{};return h("g",{},h("rect",{x,y,width:w,height:hh,rx:q.r===undefined?6:q.r,fill:q.f||"none",fillOpacity:q.op===undefined?0.15:q.op,stroke:q.c||AX,strokeWidth:q.w||1.5}),q.t?L.t(x+w/2,y+hh/2+(q.size||17)*0.35,q.t,{a:"middle",size:q.size,c:q.tc||q.c,b:q.b}):null)},
 show:(p,m,...e)=>p>m-1+1e-6?h("g",{opacity:fade(p,m)},...e):null,
 till:(p,m,...e)=>p<m?h("g",{opacity:1-fade(p,m)},...e):null,
 only:(p,m,...e)=>p>m-1+1e-6&&p<m+1?h("g",{opacity:p<=m?fade(p,m):1-fade(p,m+1)},...e):null,
 frac:(x,y,a,b,o)=>{const q=o||{},z=q.size||18,w=q.w||Math.max(a.replace(/[$^_{}]/g,"").length,b.replace(/[$^_{}]/g,"").length)*z*0.5+8;return h("g",{},L.t(x,y-z*0.42,a,{a:"middle",size:z,c:q.c}),h("line",{x1:x-w/2,x2:x+w/2,y1:y,y2:y,stroke:q.c||TX,strokeWidth:1.4}),L.t(x,y+z*1.0,b,{a:"middle",size:z,c:q.c}))},
 // a graph: x and y ranges, at = [left, top, width, height] below the captions
 graph:(o)=>{const[x0,x1]=o.x,[y0,y1]=o.y,[bx,by,bw,bh]=o.at,X=v=>bx+(v-x0)/(x1-x0)*bw,Y=v=>Y0+by+(y1-v)/(y1-y0)*bh,P=(x,y)=>[X(x),Y(y)];
  const nice=(r,st)=>{if(st)return st;for(const k of[0.1,0.2,0.25,0.5,1,2,5,10,20,25,50,100,200,500,1000,2000,5000,10000])if(r/k<=8)return k;return r};
  const ax=x0<=0&&x1>=0?0:x0,ay=y0<=0&&y1>=0?0:y0;
  const tk=(a,b,st,z,skip)=>{const r=[];for(let v=Math.ceil(a/st-1e-9)*st;v<b-1e-9*st;v+=st){const w=Math.round(v*1e6)/1e6;if(Math.abs(w-z)>1e-9&&!(skip||[]).includes(w)&&w>a+(b-a)*0.02)r.push(w)}return r};
  const path=(fn,a,b,n)=>{let s="",up=true;const m=n||160;for(let i=0;i<=m;i++){const x=a+(b-a)*i/m,y=fn(x);if(!isFinite(y)||y>y1+(y1-y0)*0.04||y<y0-(y1-y0)*0.04){up=true;continue}s+=(up?"M":"L")+X(x).toFixed(1)+" "+Y(y).toFixed(1);up=false}return s};
  const lab=s=>/^[A-Za-z ]{3,}$/.test(s)?s:"$"+s+"$"; // a word stays upright, a letter is a variable
  const G={X,Y,P,
   axes:(q)=>{q=q||{};const xs=o.nox?[]:tk(x0,x1,nice(x1-x0,o.sx),ax,o.kx),ys=o.noy?[]:tk(y0,y1,nice(y1-y0,o.sy),ay,o.ky);return h("g",{},...(o.grid?[...xs.map(v=>h("line",{key:"gx"+v,x1:X(v),x2:X(v),y1:Y(y0),y2:Y(y1),stroke:"var(--cds-chart-grid)"})),...ys.map(v=>h("line",{key:"gy"+v,x1:X(x0),x2:X(x1),y1:Y(v),y2:Y(v),stroke:"var(--cds-chart-grid)"}))]:[]),
     L.arr([X(x0),Y(ay)],[X(x1)+12,Y(ay)],AX,1.4),L.arr([X(ax),Y(y0)],[X(ax),Y(y1)-10],AX,1.4),L.t(X(x1)+16,Y(ay)+5,lab(o.xl||"x"),{size:15,c:T2}),L.t(X(ax)+9,Y(y1)-4,lab(o.yl||"y"),{size:15,c:T2}),
     ...xs.map(v=>h("g",{key:"x"+v},h("line",{x1:X(v),x2:X(v),y1:Y(ay)-3,y2:Y(ay)+3,stroke:AX}),L.t(X(v),Y(ay)+17,String(v).replace("-","−"),{size:12,a:"middle",c:T2}))),...ys.map(v=>h("g",{key:"y"+v},h("line",{x1:X(ax)-3,x2:X(ax)+3,y1:Y(v),y2:Y(v),stroke:AX}),L.t(X(ax)-7,Y(v)+4,String(v).replace("-","−"),{size:12,a:"end",c:T2}))))},
   f:(fn,c,q)=>{q=q||{};return h("path",{d:path(fn,q.a===undefined?x0:q.a,q.b===undefined?x1:q.b,q.n),fill:"none",stroke:c||TX,strokeWidth:q.w||2.4,strokeDasharray:q.d?"7 5":undefined,opacity:q.op===undefined?1:q.op,strokeLinejoin:"round"})},
   pt:(x,y,c,t,q)=>{q=q||{};return h("g",{},q.hole?h("circle",{cx:X(x),cy:Y(y),r:5.5,fill:"var(--cds-surface,#fff)",stroke:c||TX,strokeWidth:2}):h("circle",{cx:X(x),cy:Y(y),r:q.r||5.5,fill:c||TX}),t?L.t(X(x)+(q.dx===undefined?10:q.dx),Y(y)+(q.dy===undefined?-9:q.dy),t,{size:q.size||15,c:c,a:q.a}):null)},
   seg:(a,b,c,w,d)=>L.ln(P(a[0],a[1]),P(b[0],b[1]),c,w,{d}),
   arr:(a,b,c,w)=>L.arr(P(a[0],a[1]),P(b[0],b[1]),c,w),
   t:(x,y,s,q)=>L.t(X(x),Y(y),s,q),
   // the straight line through (a, fn(a)) with slope m, cut to the graph
   line:(a,b,m,c,w,q)=>{q=q||{};const lo=q.a===undefined?x0:q.a,hi=q.b===undefined?x1:q.b;return h("path",{d:path(x=>b+m*(x-a),lo,hi,200),fill:"none",stroke:c||RED,strokeWidth:w||2.4,strokeDasharray:q.d?"7 5":undefined})},
   area:(fn,a,b,c,op,g2)=>{if(Math.abs(b-a)<1e-6)return null;const u=[],d=[],n=80;for(let i=0;i<=n;i++){const x=a+(b-a)*i/n;u.push(P(x,Math.max(y0,Math.min(y1,fn(x)))));d.unshift(P(x,g2?g2(x):0))}return L.poly([...u,...d],c||BLUE,op===undefined?0.22:op)},
   bars:(fn,a,b,n,rule,c,k)=>{const w=(b-a)/n,r=[];for(let i=0;i<Math.min(n,k===undefined?n:k);i++){const l=a+i*w,q=rule==="right"?l+w:rule==="mid"?l+w/2:l;r.push(rule==="trap"?h("g",{key:i},L.poly([P(l,0),P(l,fn(l)),P(l+w,fn(l+w)),P(l+w,0)],c||BLUE,0.22,c||BLUE)):h("g",{key:i},L.poly([P(l,0),P(l,fn(q)),P(l+w,fn(q)),P(l+w,0)],c||BLUE,0.22,c||BLUE)))}return h("g",{},...r)},
   vl:(x,c,q)=>L.ln([X(x),Y(y0)],[X(x),Y(y1)],c||T2,(q&&q.w)||1.3,{d:!(q&&q.s)}),hl:(y,c,q)=>L.ln([X(x0),Y(y)],[X(x1),Y(y)],c||T2,(q&&q.w)||1.3,{d:!(q&&q.s)})};
  return G}};
const D=(fn,x)=>(fn(x+1e-5)-fn(x-1e-5))/2e-5;L.D=D;`;
const player = core.PLAYER
  .replace(/^const capLine=.*?<\/text>;const btn=/s, 'const capLine=(l,i)=><text key={i}x="16"y={30+i*24}fontSize="18"fill={TX}>{rich(l,18)}</text>;const btn=')
  .replace('CAPS.at(Math.round(r.p)).join(" ").length', 'CAPS.at(Math.round(r.p)).join(" ").replace(/[$^_{}]/g,"").length')
  .replace(/useState\(\{p:0,(t|target):0,/, 'useState({p:inp.s||0,$1:inp.s||0,')
  .replace(/React\.useEffect\(\(\)=>\{(let (\w+)=0;let \w+=performance\.now\(\);function (\w+)\(\)\{[^}]*\}\2=requestAnimationFrame\(\3\);return\(\)=>cancelAnimationFrame\(\2\))\},\[\]\)/, 'React.useEffect(()=>{if(!(s.pl||s.p<s.t))return;$1},[(s.pl||s.p<s.t)])')
  .replace('export default()=>', 'return (inp)=>').replace('{scene(p)}', '{h(F,{},...[].concat(scene(p)))}');
if (!player.includes('inp.s||0') || !player.includes('if(!(s.pl||s.p<s.t))return') || !player.includes('rich(l,18)') || !player.includes('scene(p)))')) throw new Error('cal.js: the player changed, a patch did not match');
exports.PRELUDE = '(()=>{const SIGN=' + JSON.stringify(SIGN) + ';' + tex + 'window.CAL=function(CAPS,BODY,make){const Y0=30+Math.max(...CAPS.map(c=>c.length))*24;' + core.HEAD + LIB + 'const scene=make(L);' + player + '};})();';
// captions: cut into lines of about 76 letters, never inside $...$
exports.wrap = s => { s = s.replace(/\$[^$]*\$/g, tex); const w = s.match(/(?:\$[^$]*\$|[^\s$]+)+/g), out = []; let cur = '', n = 0; const len = t => t.replace(/[$^_{}*]/g, '').length;
  for (const t of w) { if (cur && n + 1 + len(t) > 78) { out.push(cur); cur = t; n = len(t); } else { cur = cur ? cur + ' ' + t : t; n += (n ? 1 : 0) + len(t); } } out.push(cur); return out; };
exports.plain = s => tex(s).replace(/[$*{}]/g, '').replace(/\^/g, '^');
