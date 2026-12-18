module.exports = {
  id: 'u8l3_repeat', body: 300,
  consts: `const SX=[170,260,350],R1=Y0+70,R2=Y0+206,WX=460;
function slot(x,y,v,c,op,lt){return<g opacity={op}><rect x={x-32}y={y-24}width="64"height="48"rx="6"fill={c}fillOpacity="0.14"stroke={c}strokeWidth="1.8"/>{mt(x,y+8,v,{size:22,bold:true,color:c})}{mt(x,y-34,lt,{size:16,bold:true})}</g>}`,
  scene: `function scene(p){const a1=fade(p,1),a2=fade(p,2),a3=fade(p,3),a4=fade(p,4);return(<g>
{mt(24,R1+6,"repeats",{size:15,anchor:"start",color:BLUE})}{mt(24,R1+24,"allowed",{size:15,anchor:"start",color:BLUE})}
{mt(24,R2+6,"all",{size:15,anchor:"start",color:RED})}{mt(24,R2+24,"different",{size:15,anchor:"start",color:RED})}
{SX.map((x,i)=><g key={"e"+i}><rect x={x-32}y={R1-24}width="64"height="48"rx="6"fill="none"stroke={AX}strokeDasharray="4 4"/><rect x={x-32}y={R2-24}width="64"height="48"rx="6"fill="none"stroke={AX}strokeDasharray="4 4"/>{mt(x,R2+44,"letter "+(i+1),{size:12,color:T2})}{i>0?mt(x-45,R1+8,"·",{size:22}):null}{i>0?mt(x-45,R2+8,"·",{size:22}):null}</g>)}
{p>0?<g>{SX.map((x,i)=><g key={"a"+i}>{slot(x,R1,"26",BLUE,fade(p-i*0.25,1),"H")}</g>)}</g>:null}
{p>1?<g opacity={a2}>{mt(WX,R1-6,"26³ = 26 · 26 · 26",{size:19,anchor:"start",color:BLUE})}{mt(WX,R1+22,"= 17,576",{size:20,anchor:"start",bold:true,color:BLUE})}{mt(WX,R1+50,"not 26 · 3 = 78",{size:15,anchor:"start",color:RED})}</g>:null}
{p>2?<g>{slot(SX.at(0),R2,"26",RED,fade(p,3),"H")}{slot(SX.at(1),R2,"25",RED,fade(p-0.25,3),"Q")}{slot(SX.at(2),R2,"24",RED,fade(p-0.5,3),"Z")}{mt(SX.at(1),R2+62,"H used",{size:12,color:T2,op:fade(p-0.25,3)})}{mt(SX.at(2),R2+62,"H, Q used",{size:12,color:T2,op:fade(p-0.5,3)})}</g>:null}
{p>3?<g opacity={a4}>{mt(WX,R2-6,"26 · 25 · 24",{size:19,anchor:"start",color:RED})}{mt(WX,R2+22,"= 15,600 = P(26, 3)",{size:20,anchor:"start",bold:true,color:RED})}{mt(WX,R2+50,"fewer: no letter twice",{size:15,anchor:"start",color:T2})}</g>:null}
</g>)}`,
  caps: [
    'How many three-letter strings can be made from the $26$ letters? First ask: can a letter be used again?',
    'If letters may repeat, every slot has all $26$ letters, so HHH is allowed.',
    'That is a power: $26³~=~26~·~26~·~26~=~17,576$. The exponent counts factors of 26; it does not multiply 26 by 3.',
    'If all letters must be different, each letter used drops out: $26$, then $25$, then $24$ choices.',
    'That is a falling product: $26~·~25~·~24~=~15,600$, a little less than $26³$. Read the question for words like “different”.',
  ],
};
