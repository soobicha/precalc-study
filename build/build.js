const fs=require('fs');const T=__dirname+'/tools/node_modules/';
const {marked}=require(T+'marked');const katex=require(T+'katex');
const errs=[];
marked.use({renderer:{code(tok){const lang=tok.lang||'';const text=tok.text;
  if(lang==='latex'){try{return '<div class="math">'+katex.renderToString(text,{displayMode:true,throwOnError:true,strict:false})+'</div>\n'}catch(e){errs.push(e.message.slice(0,120));return '<div class="math">'+katex.renderToString(text,{displayMode:true,throwOnError:false,strict:false})+'</div>\n'}}
  return false}}});
const course=JSON.parse(fs.readFileSync('ka-course.json','utf8'));const links=JSON.parse(fs.readFileSync('links.json','utf8'));
fs.mkdirSync('app/guides',{recursive:true});fs.mkdirSync('app/data',{recursive:true});
const out={units:[]};
course.forEach((u,ui)=>{const U=ui+1;const uo={n:U,title:u.title,url:u.url,lessons:[]};
 u.lessons.forEach((l,li)=>{const L=li+1,key=`${U}-${L}`;const md=fs.readFileSync(`pre/${key}.md`,'utf8');
  const title=(md.match(/^# (.*)$/m)||[])[1]||'';
  const html=marked.parse(md.replace(/^# .*$/m,''));fs.writeFileSync(`app/guides/${key}.html`,html);
  const anims=[...md.matchAll(/data-id="([^"]+)"/g)].map(m=>m[1]);
  uo.lessons.push({key,n:L,title:l.title,url:l.url,guideTitle:title,guideDoc:links[key]||null,anims,items:l.items})});
 out.units.push(uo)});
fs.writeFileSync('app/data/course.json',JSON.stringify(out));
console.log('katex errors',errs.length);errs.slice(0,10).forEach(e=>console.log(' ',e));
