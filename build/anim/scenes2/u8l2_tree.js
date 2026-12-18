module.exports = {
  id: 'u8l2_tree', body: 300,
  consts: `const LX=[40,150,260,370],WX=530;const LY=i=>Y0+26+i*36;
function ny(lv,k){const n=8>>lv;let s=0;for(let i=0;n>i;i++){s+=LY(k*n+i)}return s/n}
function lab(k,lv){let s="";for(let b=lv-1;b>=0;b--){s+=((k>>b)&1)?"T":"H"}return s}
const PATH=[0,1,2,5];`,
  scene: `function scene(p){const a=[1,fade(p,1),fade(p,2),fade(p,3)],a4=fade(p,4);const onP=(lv,k)=>p>3&&PATH.at(lv)===k;return(<g>
{[1,2,3].map(lv=><g key={"l"+lv}>{p>lv-1?<g opacity={a.at(lv)}>{Array.from({length:1<<lv},(x,k)=>k).map(k=><g key={"b"+k}>{ln([LX.at(lv-1),ny(lv-1,k>>1)],[LX.at(lv),ny(lv,k)],onP(lv,k)&&onP(lv-1,k>>1)?ORANGE:AX,onP(lv,k)&&onP(lv-1,k>>1)?4:1.6)}{mt((LX.at(lv-1)+LX.at(lv))/2,(ny(lv-1,k>>1)+ny(lv,k))/2+((k&1)?16:-7),(k&1)?"T":"H",{size:14,bold:true,color:(k&1)?RED:BLUE})}{dot([LX.at(lv),ny(lv,k)],AX,3)}</g>)}</g>:null}</g>)}
{dot([LX.at(0),ny(0,0)],TX,5)}{mt(LX.at(0)-4,ny(0,0)+26,"start",{size:13,color:T2})}
{p>2?<g opacity={a.at(3)}>{Array.from({length:8},(x,k)=>k).map(k=><g key={"o"+k}>{mt(LX.at(3)+14,LY(k)+5,lab(k,3),{size:15,anchor:"start",color:onP(3,k)?ORANGE:TX,bold:onP(3,k)})}{mt(LX.at(3)+62,LY(k)+5,"1/8",{size:13,anchor:"start",color:T2})}</g>)}</g>:null}
{mt(WX,Y0+40,"every branch: 1/2",{size:16,anchor:"start",color:T2})}
{p>0?<g opacity={a.at(1)}>{mt(WX,Y0+80,"1 flip: 2 paths",{size:17,anchor:"start"})}</g>:null}
{p>1?<g opacity={a.at(2)}>{mt(WX,Y0+110,"2 flips: 2 × 2 = 4",{size:17,anchor:"start"})}</g>:null}
{p>2?<g opacity={a.at(3)}>{mt(WX,Y0+140,"3 flips: 2 × 2 × 2 = 8",{size:17,anchor:"start"})}</g>:null}
{p>3?<g opacity={a4}>{mt(WX,Y0+188,"P(T, H, T)",{size:17,anchor:"start",color:ORANGE})}{mt(WX,Y0+214,"= 1/2 · 1/2 · 1/2",{size:17,anchor:"start",color:ORANGE})}{mt(WX,Y0+240,"= (1/2)³ = 1/8",{size:19,anchor:"start",bold:true,color:GREEN})}{mt(WX,Y0+268,"not 1/6: 2³ = 2 · 2 · 2",{size:14,anchor:"start",color:RED})}</g>:null}
</g>)}`,
  caps: [
    'Flip a fair coin three times. Grow the tree one flip at a time; every branch has probability $1/2$.',
    'Flip 1: two branches, heads (H) or tails (T).',
    'Flip 2: each branch splits in two, so $2~×~2~=~4$ paths.',
    'Flip 3: each splits again, so $2~×~2~×~2~=~8$ equally likely paths, each $1/8$.',
    'Multiply along one path. Tails, heads, tails is $1/2~·~1/2~·~1/2~=~(1/2)³~=~1/8$. The exponent means $2~·~2~·~2$ on the bottom, not $2~·~3$.',
  ],
};
