module.exports = {
  id: 'u10l3_fill', body: 300,
  consts: `const XS=["2.9","2.99","2.999","3","3.001","3.01","3.1"],YS=["1.682","1.78802","1.7988","0/0","1.8012","1.81202","1.922"],VS=[1.682,1.78802,1.7988,0,1.8012,1.81202,1.922];
const TY=Y0+8,CW=92,C0=100;function cx(i){return C0+CW*i+CW/2}function nx(v){return 80+(v-1.6)*1600}const NY=Y0+228;
function opk(u,k){return Math.min(1,Math.max(0,(u*3-k)*2))}
function tab(p){const u1=seg(p,1),u2=seg(p,2);return(<g>
<rect x="20"y={TY}width={C0-20+CW*7}height="68"fill="none"stroke={AX}strokeWidth="1"/>{ln([20,TY+34],[C0+CW*7,TY+34],AX,1)}{ln([C0,TY],[C0,TY+68],AX,1)}
{mt(60,TY+23,"*x*",{size:17})}{mt(60,TY+57,"output",{size:15})}
<rect x={C0+CW*3}y={TY}width={CW}height="68"fill={GRAY}fillOpacity="0.35"/>
{XS.map((s,i)=><g key={"x"+i}>{mt(cx(i),TY+23,s,{size:16,color:3>i?BLUE:i>3?RED:T2})}</g>)}
{mt(cx(3),TY+57,"0/0",{size:16,color:T2})}
{[0,1,2].map(k=><g key={"l"+k}opacity={p>0?opk(u1,k):0}>{mt(cx(k),TY+57,YS.at(k),{size:16,color:BLUE})}</g>)}
{[0,1,2].map(k=><g key={"r"+k}opacity={p>1?opk(u2,k):0}>{mt(cx(6-k),TY+57,YS.at(6-k),{size:16,color:RED})}</g>)}
</g>)}`,
  scene: `function scene(p){const u3=seg(p,3);return(<g>{tab(p)}
{p>0?(p>1.001?null:<g opacity={fade(p,1)}>{mt(30,Y0+112,"by hand at *x* = 2.9:  2.9^2^ = 8.41,  2.9^3^ = 24.389  (powers first)",{size:16,anchor:"start"})}{mt(30,Y0+138,"top 24.389 − 3(8.41) = −0.841,  bottom 14.5 − 15 = −0.5,  so −0.841 / −0.5 = 1.682",{size:16,anchor:"start"})}</g>):null}
{p>1?(p>2.001?null:<g opacity={fade(p,2)}>{mt(30,Y0+112,"left outputs climb:  1.682,  1.78802,  1.7988",{size:17,anchor:"start",color:BLUE})}{mt(30,Y0+138,"right outputs come down:  1.922,  1.81202,  1.8012",{size:17,anchor:"start",color:RED})}</g>):null}
{p>2?<g opacity={fade(p,3)}>{ln([60,NY],[740,NY],AX,1.5)}{[1.6,1.7,1.8,1.9,2.0].map((v,i)=><g key={"n"+i}>{ln([nx(v),NY-5],[nx(v),NY+5],AX,1.4)}{mt(nx(v),NY+22,v.toFixed(1),{size:13,color:T2})}</g>)}
{[0,1,2,4,5,6].map(i=><g key={"d"+i}>{dot([nx(VS.at(i)),lerp(TY+68,NY,u3)],3>i?BLUE:RED,6)}</g>)}
{mt(30,Y0+112,"gaps to 1.8 on the left:  0.118,  0.012,  0.0012",{size:16,anchor:"start",color:BLUE})}{mt(30,Y0+138,"gaps to 1.8 on the right:  0.122,  0.012,  0.0012",{size:16,anchor:"start",color:RED})}{mt(nx(1.8),NY-40,"each gap about ten times smaller",{size:15,color:T2})}</g>:null}
{p>3?<g opacity={fade(p,4)}>{ln([nx(1.8),NY-26],[nx(1.8),NY+30],GREEN,2.5,1,"5 4")}{mt(30,Y0+284,"limit is about 1.8.  Exact check: the expression equals *x*^2^/5 for *x* ≠ 3, and 3^2^/5 = 9/5 = 1.8",{size:16,anchor:"start",color:GREEN})}</g>:null}
</g>)}`,
  caps: [
    'Estimate the limit of $(x^3^~−~3x^2^)/(5x~−~15)$ as $x$ approaches $3$. Plugging in $3$ gives $0/0$, so skip that column.',
    'Fill the left side, outermost first. Do powers before multiplying: $3x^2^$ is $3~·~8.41$, not $(3~·~2.9)^2^$.',
    'Now the right side, outermost first. Read each side inward, toward $3$.',
    'Drop the outputs onto a number line. Both sides crowd around $1.8$, and each gap is about ten times smaller than the last.',
    'Both sides agree, so the limit is about $1.8$. Factoring later shows it is exactly $9/5$.',
  ],
};
