const fs=require('fs'),path=require('path'),esbuild=require(__dirname+'/../tools/node_modules/esbuild');const core=require('./core.js');
function plain(s){return s.replace(/[*$~]/g,'')}
function wrap(s,width){const words=s.split(' ');const lines=[];let cur='';for(const w of words){const t=cur?cur+' '+w:w;if(plain(t).length>width&&cur){lines.push(cur);cur=w}else cur=t}if(cur)lines.push(cur);
 const out=[];let oi=false,om=false;for(const line of lines){let l=(oi?'*':'')+(om?'$':'')+line;for(const ch of line){if(ch==='*'&&!om)oi=!oi;if(ch==='$')om=!om}if(oi)l+='*';if(om)l+='$';out.push(l.replace(/~/g,'\u00a0'))}return out}
const ivf=c=>c.replace(/\$([^$]*)\$/g,(m,inner)=>'$'+inner.replace(/(^|[^A-Za-z])([a-z])(?![A-Za-z])/g,(mm,pre,l)=>pre+'$*'+l+'*$')+'$').replace(/\$\$/g,'');
const out=__dirname+'/../app/anims';const meta={};let ok=0,bad=[];
function emit(id,full,caps){
  const src='(function(){'+full.replace('export default()=>','return ()=>')+'})()';
  // App copy only: run the frame loop only while the animation moves or holds a step, not all the time.
  const st=full.match(/const\[(\w+),\w+\]=React\.useState\(\{p:0,(t|target):0,(pl|playing):(?:false|!1),(?:h|hold):0\}\)/);
  const loopRe=/React\.useEffect\(\(\)=>\{(let (\w+)=0;let \w+=performance\.now\(\);function (\w+)\(\)\{[^}]*\}\2=requestAnimationFrame\(\3\);return\(\)=>cancelAnimationFrame\(\2\))\},\[\]\)/;
  if(!st||!loopRe.test(full)){bad.push(id+': frame-loop patch did not match');return}
  const B=`(${st[1]}.${st[3]}||${st[1]}.p<${st[1]}.${st[2]})`;
  full=full.replace(loopRe,(m,body)=>`React.useEffect(()=>{if(!${B})return;${body}},[${B}])`);
  // App copy only: start at step s (the step the reader's ink was drawn on) instead of always at 0.
  const st0=full.replace(/useState\(\{p:0,(t|target):0,/,'useState({p:inp.s||0,$1:inp.s||0,');
  if(st0===full||!st0.includes('export default()=>')){bad.push(id+': start-step patch did not match');return}
  const src2='(function(){'+st0.replace('export default()=>','return (inp)=>')+'})()';
  try{let js=esbuild.transformSync(src2,{loader:'tsx',jsx:'transform',minify:true,charset:'utf8'}).code;
  fs.writeFileSync(`${out}/${id}.js`,`(window.ANIM=window.ANIM||{})[${JSON.stringify(id)}]=${js.trim().replace(/;$/,'')};`);meta[id]=caps;ok++}catch(e){bad.push(id+': '+e.message.slice(0,200))}
}
for(const f of fs.readdirSync('u2l2')){const id=f.replace('.min.tsx','');const full=fs.readFileSync('u2l2/'+f,'utf8');
  const m=full.match(/const CAPS=(\[.*?\]);/s);let caps=[];try{caps=JSON.parse(m[1]).map(a=>a.join(' '))}catch(e){caps=[]}
  emit(id,full,caps.map(plain));}
for(const f of fs.readdirSync('scenes2')){const spec=require(path.resolve('scenes2',f));
  const caps=spec.caps.map(c=>wrap(spec.iv?ivf(c):c,spec.wrap||74));const nl=Math.max(...caps.map(c=>c.length));const Y0=30+nl*24;
  const A=`const Y0=${Y0},BODY=${spec.body};const CAPS=${JSON.stringify(caps)};`;
  const full=A+core.HEAD+(spec.circle?core.CIRCLE:'')+(spec.consts||'')+'\n'+spec.scene+'\n'+core.PLAYER;
  emit(spec.id,full,spec.caps.map(plain));}
fs.writeFileSync(__dirname+'/../animcaps.json',JSON.stringify(meta));console.log('ok',ok,'bad',bad.length,bad.join('\n'));
