module.exports = {
  id: 'u4l6_hole', iv: true, body: 260,
  caps: [
    'Divide $2x⁴/7$ by $5x⁴/4$. Flip only the second fraction, then multiply (second line below).',
    'Multiply tops and bottoms: $8x⁴/(35x⁴)$. The $x⁴$ cancels and leaves $8/35$, as long as $x⁴$ is not $0$.',
    'So $g(x) = (2x⁴/7) ÷ (5x⁴/4)$ equals $8/35$ at every *x* we try: its graph is a flat line.',
    'But at *x*~$= 0$ the fraction you divide by, $5x⁴/4$, is $0$. Dividing by $0$ is undefined, so the graph has a hole there.',
    'Past $0$ the line carries on at $8/35$. The full answer: $8/35$, with *x*~$≠ 0$.',
  ],
  scene: `function scene(p){const f1=fade(p,1),f2=fade(p,2),f3=fade(p,3),f4=fade(p,4);
const xs=[-2,-2,-0.6,0,2];const m=Math.min(4,Math.max(1,Math.ceil(p-0.0001)));const xv=p<=0?-2:lerp(xs.at(m-1),xs.at(m),seg(p,m));
const GX=560,GY=Y0+200,sx=75,sy=320;const gg=(a,b)=>[GX+sx*a,GY-sy*b];const k=8/35;const atZ=0.02>Math.abs(xv);
return(<g>
{mt(30,Y0+36,"(2*x*⁴/7) ÷ (5*x*⁴/4)",{size:21,anchor:"start"})}
{mt(30,Y0+76,"= (2*x*⁴/7) · (4/(5*x*⁴))",{size:21,anchor:"start"})}
{p>0?<g opacity={f1}>{mt(30,Y0+116,"= 8*x*⁴/(35*x*⁴) = 8/35",{size:21,bold:true,color:BLUE,anchor:"start"})}</g>:null}
{p>2?<g opacity={f3}>{mt(30,Y0+160,"divisor 5*x*⁴/4 = 0 at *x* = 0",{size:17,color:RED,anchor:"start"})}{mt(30,Y0+188,"so  *x* ≠ 0",{size:21,bold:true,color:RED,anchor:"start"})}</g>:null}
{ln(gg(-2.3,0),gg(2.3,0),AX,1.4)}{ln(gg(0,-0.08),gg(0,0.42),AX,1.4)}
{mt(gg(2.3,0).at(0)+4,gg(2.3,0).at(1)+5,"*x*",{size:15,color:T2,anchor:"start"})}{mt(gg(0,0.42).at(0)+6,gg(0,0.42).at(1)+6,"*y*",{size:15,color:T2,anchor:"start"})}
{[-2,-1,1,2].map(t=><g key={"t"+t}>{ln(gg(t,0.015),gg(t,-0.015),AX,1.2)}{mt(gg(t,0).at(0),gg(t,0).at(1)+20,String(t).replace("-","−"),{size:13,color:T2})}</g>)}
{p>1?<g opacity={f2}>{ln(gg(-2.2,k),gg(-0.05,k),BLUE,2.6)}{ln(gg(0.05,k),gg(2.2,k),BLUE,2.6)}{mt(gg(2.2,k).at(0),gg(2.2,k).at(1)-10,"*y* = 8/35",{size:15,bold:true,color:BLUE,anchor:"end"})}
<circle cx={gg(0,k).at(0)}cy={gg(0,k).at(1)}r="6"fill="none"stroke={p>2?RED:BLUE}strokeWidth="2.4"/>
{atZ?null:dot(gg(xv,k),BLUE,7)}</g>:null}
{p>2?<g opacity={f3}>{mt(gg(0,k).at(0)-10,gg(0,k).at(1)-48,"hole at *x* = 0",{size:15,bold:true,color:RED,anchor:"end"})}</g>:null}
{p>1?<g opacity={f2}>{mt(30,Y0+236,atZ?"*x* = 0:  dividing by 0, undefined":"*x* = "+(Math.round(xv*100)/100).toString().replace("-","−")+":  *g*(*x*) = 8/35 ≈ 0.229",{size:17,color:atZ?RED:TX,anchor:"start"})}</g>:null}
</g>)}`,
};
