module.exports = {
  id: 'u4l1_sign', iv: true, body: 230,
  caps: [
    'Are $(x − 3)$ and $(3 − x)$ the same factor? Try *x*~$= 5$: *x*~$− 3 = 2$ but $3 −$~*x*~$= −2$. Same size, opposite sign.',
    'Try *x*~$= 1$: *x*~$− 3 = −2$ and $3 −$~*x*~$= 2$. Again mirror images across $0$, so their ratio is $−1$.',
    'This holds for every *x*: $3 −$~*x*~$= −(x − 3)$. Check by distributing the minus sign: $−(x − 3) = −x + 3$, which is $3 −$~*x*.',
    'At *x*~$= 3$ both are $0$, and $0/0$ is undefined.',
    'So $(3 − x) / (x − 3) = −(x − 3) / (x − 3) = −1$, with *x*~$≠ 3$. Pull out the $−1$ first, then cancel.',
  ],
  scene: `function scene(p){const xs=[5,1,4.5,3,3];const m=Math.min(4,Math.max(1,Math.ceil(p-0.0001)));const x=p<=0?5:lerp(xs.at(m-1),xs.at(m),seg(p,m));
const CX=220,LY=Y0+110,S=48;const nx=v=>CX+S*v;const a=x-3,b=3-x;const zero=0.02>Math.abs(a);
const fm=v=>(0>v+0.00001?"−":"")+Math.abs(v).toFixed(0.01>Math.abs(v-Math.round(v))?0:1);const X=470;const f4=fade(p,4);
return(<g>
{ln([nx(-4.3),LY],[nx(4.3),LY],AX,1.4)}
{[-4,-3,-2,-1,0,1,2,3,4].map(k=><g key={"t"+k}>{ln([nx(k),LY-5],[nx(k),LY+5],AX,1.2)}{mt(nx(k),LY+28,String(k).replace("-","−"),{size:13,color:T2})}</g>)}
{zero?null:<g><line x1={nx(0)}x2={nx(a)}y1={LY-7}y2={LY-7}stroke={BLUE}strokeWidth="6"strokeLinecap="round"opacity="0.85"/><line x1={nx(0)}x2={nx(b)}y1={LY+7}y2={LY+7}stroke={ORANGE}strokeWidth="6"strokeLinecap="round"opacity="0.85"/></g>}
{dot([nx(a),LY-7],BLUE,7)}{dot([nx(b),LY+7],ORANGE,7)}
{mt(nx(a),LY-22,"*x* − 3",{size:16,bold:true,color:BLUE})}{mt(nx(b),LY+54,"3 − *x*",{size:16,bold:true,color:ORANGE})}
{mt(X,Y0+40,"*x* = "+fm(x),{size:18,anchor:"start"})}
{mt(X,Y0+75,"*x* − 3 = "+fm(a),{size:18,color:BLUE,anchor:"start"})}
{mt(X,Y0+105,"3 − *x* = "+fm(b),{size:18,color:ORANGE,anchor:"start"})}
{zero?mt(X,Y0+145,"ratio: 0/0, undefined",{size:18,bold:true,color:T2,anchor:"start"}):mt(X,Y0+145,"ratio (3 − *x*)/(*x* − 3) = −1",{size:18,bold:true,color:PURPLE,anchor:"start"})}
{p>3?<g opacity={f4}>{mt(30,Y0+200,"(3 − *x*)/(*x* − 3) = −(*x* − 3)/(*x* − 3) = −1,  *x* ≠ 3",{size:19,bold:true,color:PURPLE,anchor:"start"})}</g>:null}
</g>)}`,
};
