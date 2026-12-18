const PL=require('../plane.js');
module.exports = {
  id: 'u3l9_lift', body: 300,
  caps: [
    'Slide the parabola *y*~$=$~*x*²~$+$~*c* upward and watch its two roots. Left: the graph. Right: the same roots on the complex plane. At *c*~$= −4$ the roots are $2$~and~$−2$.',
    'Raise it to *c*~$= −1$. The graph still crosses the *x*-axis twice, at $1$ and $−1$. Both roots are real, so they sit on the real axis (blue).',
    'At *c*~$= 0$ the two roots meet at $0$. The graph only touches the axis. This is one root that counts twice, because *x*²~$=$~*x*~$·$~*x*.',
    'At *c*~$= 1$ the graph misses the axis: no real roots. The two roots did not vanish. They turned onto the imaginary axis: *x*²~$= −1$, so *x*~$=$~*i* or *x*~$= −$*i* (red).',
    'At *c*~$= 4$: *x*²~$= −4$, so *x*~$= 2$*i* or $−2$*i*. There are always two roots, the degree. Once they leave the real axis, they come as a mirror pair.',
  ],
  consts: PL(580,'Y0+150',38,-3,3,-3,3,{skipX:[-3,-2,-1,1,2,3],skipY:[-3,-2,-1,1,2,3]}),
  scene: `function scene(p){const cs=[-4,-1,0,1,4];const m=Math.min(4,Math.max(1,Math.ceil(p-0.0001)));const c=p<=0?-4:lerp(cs.at(m-1),cs.at(m),seg(p,m));
const GX=128,GY=Y0+178,sx=40,sy=19;const gg=(x,y)=>[GX+sx*x,GY-sy*y];
const xm=Math.min(2.6,Math.sqrt(5.8-c));let d="M "+gg(-xm,xm*xm+c).join(" ");for(let i=1;i<=80;i++){const x=-xm+2*xm*i/80;d+=" L "+gg(x,x*x+c).join(" ")}
const near=k=>Math.max(0,1-Math.abs(p-k)*5);
const labs=[[["−2",-2,0],["2",2,0]],[["−1",-1,0],["1",1,0]],[["0 (twice)",0,0]],[["*i*",0,1],["−*i*",0,-1]],[["2*i*",0,2],["−2*i*",0,-2]]];
const r=Math.sqrt(Math.abs(c));const real=-0.001>c,zero=0.001>=Math.abs(c);
const cv=(-0.0005>c?"−":"")+Math.abs(c).toFixed(0.01>Math.abs(c-Math.round(c))?0:1);
const X=262;
return(<g>
{ln(gg(-2.8,0),gg(2.8,0),AX,1.4)}{ln(gg(0,-4.6),gg(0,6.2),AX,1.4)}
{mt(gg(2.8,0).at(0)+4,gg(2.8,0).at(1)+5,"*x*",{size:15,color:T2,anchor:"start"})}{mt(gg(0,6.2).at(0)+6,gg(0,6.2).at(1)+4,"*y*",{size:15,color:T2,anchor:"start"})}
<path d={d}fill="none"stroke={TX}strokeWidth="2.5"/>
{real?<g>{dot(gg(-r,0),BLUE,6)}{dot(gg(r,0),BLUE,6)}</g>:null}{zero?dot(gg(0,0),BLUE,7):null}
{grid()}
{real?<g>{dot(g(-r,0),BLUE,7)}{dot(g(r,0),BLUE,7)}</g>:null}
{zero?<g><circle cx={g(0,0).at(0)}cy={g(0,0).at(1)}r="11"fill="none"stroke={BLUE}strokeWidth="2"/>{dot(g(0,0),BLUE,7)}</g>:null}
{c>0.001?<g>{ln(g(0,r),g(0,-r),RED,2,0.8,"5 4")}{dot(g(0,r),RED,7)}{dot(g(0,-r),RED,7)}</g>:null}
{labs.map((L,k)=>near(k)>0.01?<g key={"L"+k}opacity={near(k)}>{L.map((q,j)=>q.at(1)!==0||q.at(2)!==0?(q.at(2)===0?<g key={"q"+j}>{mt(g(q.at(1),0).at(0),g(q.at(1),0).at(1)-12,q.at(0),{size:16,bold:true,color:BLUE})}</g>:<g key={"q"+j}>{mt(g(0,q.at(2)).at(0)+12,g(0,q.at(2)).at(1)+5,q.at(0),{size:16,bold:true,color:RED,anchor:"start"})}</g>):<g key={"q"+j}>{mt(g(0,0).at(0)+12,g(0,0).at(1)-14,q.at(0),{size:16,bold:true,color:BLUE,anchor:"start"})}</g>)}</g>:null)}
{mt(X,Y0+40,"*y* = *x*² + *c*",{size:18,anchor:"start"})}
{mt(X,Y0+75,"*c* = "+cv,{size:18,anchor:"start"})}
{mt(X,Y0+125,"real roots: "+(real?"2":zero?"2 (both 0)":"0"),{size:16,color:BLUE,anchor:"start"})}
{mt(X,Y0+155,"non-real roots: "+(c>0.001?"2":"0"),{size:16,color:RED,anchor:"start"})}
{mt(X,Y0+195,"total: 2 = degree",{size:17,bold:true,color:PURPLE,anchor:"start"})}
</g>)}`,
};
