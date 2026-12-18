module.exports = {
  id: 'u2l7_interval', body: 300,
  caps: [
    'Which solutions of $−6$~cos$(8$*x*$)~+~4~=~5$ lie in $[−π/2,~0]$? As decimals the interval runs from $−1.57$ to $0$ (green band). Two families: $0.217~−~0.785$*n* and $−0.217~+~0.785$*n*.',
    'First family, *n*~$=~0$: $0.22$. Too high, outside the band.',
    'Hop left by $0.785$ each time: *n*~$=~1$ gives $−0.57$, *n*~$=~2$ gives $−1.35$. Both in.',
    'One more hop: *n*~$=~3$ gives $−2.14$. Too low, so stop.',
    'Second family: *n*~$=~0$ gives $−0.22$ (in), *n*~$=~−1$ gives $−1.00$ (in), *n*~$=~−2$ gives $−1.79$ (too low). Going right, *n*~$=~1$ gives $0.57$ (too high).',
    'Four solutions in the interval: about $−1.35$, $−1.00$, $−0.57$ and $−0.22$.',
  ],
  consts: `const LY=Y0+150,L0=-2.4,L1=0.8,XA=40,XB=720;const X=v=>XA+(v-L0)*(XB-XA)/(L1-L0);const F1=[0.217,-0.568,-1.353,-2.138],F2=[-0.217,-1.002,-1.787];const hop=(a,b,u,s)=>[X(lerp(a,b,u)),LY+s*(14+60*Math.sin(Math.PI*u))];const ok=v=>v>=-1.5708&&v<=0;`,
  scene: `function scene(p){const u2=seg(p,2),u4=seg(p,4);const c1=p<=1?[X(F1.at(0)),LY-14]:p<=2?(u2<0.5?hop(F1.at(0),F1.at(1),u2*2,-1):hop(F1.at(1),F1.at(2),u2*2-1,-1)):hop(F1.at(2),F1.at(3),seg(p,3),-1);const c2=u4<0.2?[X(F2.at(0)),LY+14]:u4<0.6?hop(F2.at(0),F2.at(1),(u4-0.2)/0.4,1):hop(F2.at(1),F2.at(2),(u4-0.6)/0.4,1);const s1=[p>0,p>1&&u2>=0.5,p>1&&u2>=0.999,p>2&&seg(p,3)>=0.999];const s2=[p>3&&u4>0.05,p>3&&u4>=0.6,p>3&&u4>=0.999];const f5=fade(p,5);const mk=(v,shown,s,c,k)=>shown?<g key={k}>{dot([X(v),LY],ok(v)?GREEN:T2,ok(v)?7:5)}{mt(X(v),LY+(s>0?50:-42),(v<0?"−":"")+Math.abs(v).toFixed(2),{size:15,color:ok(v)?GREEN:T2,bold:ok(v)&&f5>0})}</g>:null;return(<g>
<rect x={X(-1.5708)}y={LY-10}width={X(0)-X(-1.5708)}height="20"fill={GREEN}fillOpacity="0.18"/>
{ln([XA-10,LY],[XB+10,LY],TX,1.5)}
{[-2,-1,0].map(v=><g key={v}>{ln([X(v),LY-6],[X(v),LY+6],TX,1.5)}</g>)}
{mt(X(-1.5708),LY-100,"−*π*/2 ≈ −1.57",{size:15,color:GREEN})}{ln([X(-1.5708),LY-94],[X(-1.5708),LY-10],GREEN,1.5,1,"3 3")}
{mt(X(0),LY-100,"0",{size:15,color:GREEN})}{ln([X(0),LY-94],[X(0),LY-10],GREEN,1.5,1,"3 3")}
{mt(XA,Y0+20,"first family: 0.217 − 0.785*n* (hops above)",{anchor:"start",size:16,color:PURPLE})}
{mt(XA,LY+125,"second family: −0.217 + 0.785*n* (hops below)",{anchor:"start",size:16,color:ORANGE,op:p>3?1:0.5})}
{F1.map((v,i)=>mk(v,s1.at(i),-1,PURPLE,"a"+i))}
{F2.map((v,i)=>mk(v,s2.at(i),1,ORANGE,"b"+i))}
{p>3?<g opacity={fade(p,4)}>{dot([X(0.568),LY],T2,5)}{mt(X(0.568),LY+50,"0.57",{size:15,color:T2})}</g>:null}
{p>0?<g>{dot(c1,PURPLE,6)}{mt(c1.at(0)+12,c1.at(1)+5,p<=1?"*n* = 0":p<=2?(u2<0.5?"*n* = 1":"*n* = 2"):"*n* = 3",{size:15,color:PURPLE,anchor:"start"})}</g>:null}
{p>3?<g>{dot(c2,ORANGE,6)}{mt(c2.at(0)+12,c2.at(1)+5,u4<0.2?"*n* = 0":u4<0.6?"*n* = −1":"*n* = −2",{size:15,color:ORANGE,anchor:"start"})}</g>:null}
{mt(XB,LY+125,"4 solutions",{anchor:"end",size:18,bold:true,color:GREEN,op:f5})}</g>)}`,
};
