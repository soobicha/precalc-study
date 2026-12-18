const c=require('./core.js'),fs=require('fs');const id=process.argv[2];
const circ=/circle: *true/.test(fs.readFileSync('scenes2/'+id+'.js','utf8'));
const code=fs.readFileSync('out2/'+id+'.A.txt','utf8').trim()+c.HEAD+(circ?c.CIRCLE:'')+fs.readFileSync('out2/'+id+'.B.txt','utf8').trim()+c.PLAYER;
fs.writeFileSync('out2/'+id+'.code.tsx',code);process.stdout.write(JSON.stringify(code));
