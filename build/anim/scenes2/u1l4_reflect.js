module.exports = {
  id: 'u1l4_reflect', body: 300,
  caps: [
    'Left: $f$ with five easy points $(−4,~−1)$, $(−3,~0)$, $(0,~1)$, $(5,~2)$, $(12,~3)$, and the dashed mirror line $y~=~x$.',
    'Swap each point: $(−1,~−4)$, $(0,~−3)$, $(1,~0)$, $(2,~5)$, $(3,~12)$. Each one slides straight across $y~=~x$ to its mirror place.',
    'Join the swapped points: that is $f^−1^$, the mirror image of $f$. $f$ rises slowly, so $f^−1^$ rises steeply.',
    'Right: mirror $y~=~x^2^~−~2$ the same way. The vertical line $x~=~2$ meets the mirror image at $(2,~2)$ and $(2,~−2)$, so it is not a function.',
  ],
  consts: `const S1=13.5,LX=95,LY=Y0+215;function L(a,b){return [LX+S1*a,LY-S1*b]}
const S2=30,RX=560,RY=Y0+140;function R(a,b){return [RX+S2*a,RY-S2*b]}
const PT=[[-4,-1],[-3,0],[0,1],[5,2],[12,3]];
function f(x){return Math.sqrt(x+4)-1}
function cf(){let s="";for(let i=0;i<=60;i++){const x=-4+16*i*i/3600;s=s+(i?"L":"M")+L(x,f(x)).at(0).toFixed(1)+" "+L(x,f(x)).at(1).toFixed(1)}return s}
function ci(){let s="";for(let i=0;i<=60;i++){const x=-4+16*i*i/3600;s=s+(i?"L":"M")+L(f(x),x).at(0).toFixed(1)+" "+L(f(x),x).at(1).toFixed(1)}return s}
function rp(sw){let s="";for(let i=0;i<=40;i++){const x=-2.3+4.6*i/40;const y=x*x-2;const P=sw?R(y,x):R(x,y);s=s+(i?"L":"M")+P.at(0).toFixed(1)+" "+P.at(1).toFixed(1)}return s}`,
  scene: `function scene(p){const u1=seg(p,1),u2=seg(p,2);return(<g>
{ln(L(-5,0),L(13,0),AX,1.2)}{ln(L(0,-5),L(0,13),AX,1.2)}{ln(L(-5,-5),L(13,13),PURPLE,1.6,1,"6 5")}
<path d={cf()}fill="none"stroke={BLUE}strokeWidth="3"/>
{PT.map((q,i)=><g key={"p"+i}>{dot(L(q.at(0),q.at(1)),BLUE,4.5)}{p>0?<g>{ln(L(q.at(0),q.at(1)),L(lerp(q.at(0),q.at(1),u1),lerp(q.at(1),q.at(0),u1)),GRAY,1.2,1,"3 3")}<circle cx={L(lerp(q.at(0),q.at(1),u1),0).at(0)}cy={L(0,lerp(q.at(1),q.at(0),u1)).at(1)}r="4.5"fill="none"stroke={RED}strokeWidth="2"/></g>:null}</g>)}
{p>1?<path d={ci()}fill="none"stroke={RED}strokeWidth="3"strokeDasharray="7 5"opacity={u2}/>:null}
{mt(L(13,3).at(0)+4,L(13,3).at(1)+18,"*f*",{size:16,color:BLUE,bold:true,anchor:"end"})}{p>1?mt(L(3,12).at(0)+12,L(3,12).at(1)+4,"*f*^−1^",{size:16,color:RED,bold:true,anchor:"start"}):null}
{mt(L(13,13).at(0)-4,L(13,13).at(1)-6,"*y* = *x*",{size:13,color:PURPLE,anchor:"end"})}
{p>2?<g opacity={fade(p,3)}>{ln(R(-3.3,0),R(3.3,0),AX,1.2)}{ln(R(0,-3.3),R(0,3.6),AX,1.2)}{ln(R(-3.2,-3.2),R(3.4,3.4),PURPLE,1.6,1,"6 5")}
<path d={rp(false)}fill="none"stroke={BLUE}strokeWidth="3"/><path d={rp(true)}fill="none"stroke={RED}strokeWidth="3"strokeDasharray="7 5"/>
{ln(R(2,-3.2),R(2,3.4),ORANGE,2)}{dot(R(2,2),ORANGE,6)}{dot(R(2,-2),ORANGE,6)}
{mt(RX,Y0+275,"*x* = 2 hits the mirror image twice",{size:16,color:ORANGE,bold:true})}</g>:null}
</g>)}`,
};
