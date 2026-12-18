// node build2.js scenes2/x.js -> out2/x.A.txt, x.B.txt (specific parts), x.full.tsx, x.test.html
const fs=require('fs'),path=require('path'),esbuild=require('esbuild');const core=require('./core.js');
function plain(s){return s.replace(/[*$~]/g,'')}
function wrap(s,width){const words=s.split(' ');const lines=[];let cur='';for(const w of words){const t=cur?cur+' '+w:w;if(plain(t).length>width&&cur){lines.push(cur);cur=w}else cur=t}if(cur)lines.push(cur);
 const out=[];let oi=false,om=false;for(const line of lines){let l=(oi?'*':'')+(om?'$':'')+line;for(const ch of line){if(ch==='*'&&!om)oi=!oi;if(ch==='$')om=!om}if(oi)l+='*';if(om)l+='$';out.push(l.replace(/~/g,'\u00a0'))}return out}
const spec=require(path.resolve(process.argv[2]));
const ivf=c=>c.replace(/\$([^$]*)\$/g,(m,inner)=>'$'+inner.replace(/(^|[^A-Za-z])([a-z])(?![A-Za-z])/g,(mm,pre,l)=>pre+'$*'+l+'*$')+'$').replace(/\$\$/g,'');
const caps=spec.caps.map(c=>wrap(spec.iv?ivf(c):c,spec.wrap||74));const nl=Math.max(...caps.map(c=>c.length));
const Y0=30+nl*24;
const A=`const Y0=${Y0},BODY=${spec.body};const CAPS=${JSON.stringify(caps)};`;
const min=(s)=>esbuild.transformSync(s,{loader:'tsx',jsx:'preserve',minifyWhitespace:true,charset:'utf8'}).code.trim().replace(/\n\s*/g,'').replace(/\?\.(\d)/g,'?0.$1');
const B=min((spec.consts||'')+'\n'+spec.scene);
const full=A+core.HEAD+(spec.circle?core.CIRCLE:'')+B+core.PLAYER;
esbuild.transformSync(full,{loader:'tsx',jsx:'preserve'});
fs.mkdirSync('out2',{recursive:true});
fs.writeFileSync(`out2/${spec.id}.A.txt`,A);fs.writeFileSync(`out2/${spec.id}.B.txt`,B);fs.writeFileSync(`out2/${spec.id}.full.tsx`,full);
let test=full.replace('React.useState({p:0,t:0,','React.useState({p:globalThis.__P0,t:globalThis.__P0,').replace('export default()=>','globalThis.Widget=()=>');
const js=esbuild.transformSync(test,{loader:'tsx',jsx:'transform'}).code;
fs.writeFileSync(`out/${spec.id}.test.html`,`<!doctype html><html><head><style>:root{--cds-text-primary:#1a1a1a;--cds-text-secondary:#666;--cds-chart-axis:#444;--cds-chart-grid:#ddd;--cds-chart-reference-tint:#eee;--cds-chart-categorical-1:#2a6fd6} body{margin:0;font-family:Inter,Arial,sans-serif;width:880px}</style><script src="../node_modules/react/umd/react.development.js"></script><script src="../node_modules/react-dom/umd/react-dom.development.js"></script></head><body><div id="root"></div><script>globalThis.__P0=Number(new URLSearchParams(location.search).get('p')||0);\n${js}\nReactDOM.createRoot(document.getElementById('root')).render(React.createElement(Widget));</script></body></html>`);
console.log(spec.id,'N=',caps.length-1,'A',A.length,'B',B.length,'full',full.length);
