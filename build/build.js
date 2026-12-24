const fs=require('fs');const T=__dirname+'/tools/node_modules/';
const {marked}=require(T+'marked');const katex=require(T+'katex');
const errs=[];
marked.use({renderer:{code(tok){const lang=tok.lang||'';const text=tok.text;
  if(lang==='latex'){try{return '<div class="math">'+katex.renderToString(text,{displayMode:true,throwOnError:true,strict:false})+'</div>\n'}catch(e){errs.push(e.message.slice(0,120));return '<div class="math">'+katex.renderToString(text,{displayMode:true,throwOnError:false,strict:false})+'</div>\n'}}
  return false}}});
// Calculus guides: $...$ in the text is typeset too (a real dollar sign is written \\$)
function withMath(md,key){const M=[];const body=md.split(/(```[\s\S]*?```)/).map((s,i)=>i%2?s:s.replace(/\\\$/g,'\uE002').replace(/\$([^$\n]+)\$/g,(_,x)=>{let h;try{h=katex.renderToString(x,{throwOnError:true,strict:false})}catch(e){errs.push(key+' '+e.message.slice(0,140));h=katex.renderToString(x,{throwOnError:false,strict:false})}M.push(h);return '\uE000'+(M.length-1)+'\uE001'})).join('');
  return marked.parse(body).replace(/\uE000(\d+)\uE001/g,(_,n)=>M[n]).replace(/\uE002/g,'$$')}
// The courses are in courses.json: Precalculus has the unit ids 1 to 10, Calculus 1 has c1 to c8, Calculus 2 d1 ..., Calculus 3 m1 ...
// A course is left out while its lesson list is missing; a calculus unit is shown once all its guides exist.
const COURSES=JSON.parse(fs.readFileSync('courses.json','utf8')).filter(c=>fs.existsSync(c.file)).map(c=>[c.id,c.pre,c.file]);const links=JSON.parse(fs.readFileSync('links.json','utf8'));
fs.mkdirSync('app/guides',{recursive:true});fs.mkdirSync('app/data',{recursive:true});
const out={units:[]};
for(const [course,pre,file] of COURSES)JSON.parse(fs.readFileSync(file,'utf8')).forEach((u,ui)=>{const U=pre?pre+(ui+1):ui+1;const uo={n:U,course,no:ui+1,title:u.title,url:u.url,lessons:[]};
 if(pre){const miss=u.lessons.filter((l,li)=>!fs.existsSync(`pre/${U}-${li+1}.md`)).length;if(miss){if(miss<u.lessons.length)console.log(`unit ${U}: ${miss} guides missing, unit left out`);if(!process.env.PART||miss===u.lessons.length)return}}
 u.lessons.forEach((l,li)=>{const L=li+1,key=`${U}-${L}`;if(process.env.PART&&!fs.existsSync(`pre/${key}.md`))return;const md=fs.readFileSync(`pre/${key}.md`,'utf8');
  const title=(md.match(/^# (.*)$/m)||[])[1]||'';
  const html=(pre?withMath:marked.parse)(md.replace(/^# .*$/m,''),key);fs.writeFileSync(`app/guides/${key}.html`,html);
  const anims=[...md.matchAll(/data-id="([^"]+)"/g)].map(m=>m[1]);
  uo.lessons.push({key,n:L,title:l.title,url:l.url,guideTitle:title,guideDoc:links[key]||null,anims,items:l.items})});
 out.units.push(uo)});
fs.writeFileSync('app/data/course.json',JSON.stringify(out));
console.log('katex errors',errs.length);errs.slice(0,10).forEach(e=>console.log(' ',e));
