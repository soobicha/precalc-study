const XY=require('../xy.js');
module.exports = {
  id: 'u5l2_slide', iv: true, body: 340,
  consts: XY(508,"Y0+160",22,-4,9,-8,6,{step:2,skipX:[2,8]}),
  caps: [
    'Start with the tall ellipse $x²/9 + y²/25 = 1$: center $(0, 0)$, horizontal radius $√9 = 3$, vertical radius $√25 = 5$.',
    'Replace *x* by $(x − 5)$. That bracket is zero at *x*~$= 5$, so the center moves to $(5, 0)$: $5$ to the right, even though the sign is a minus.',
    'Check: at *x*~$= 5$ the bracket is $0$, leaving $y²/25 = 1$, so $y = ±5$. The top and bottom are $(5, 5)$ and $(5, −5)$.',
    'Now replace *y* by $(y + 2)$. That bracket is zero at *y*~$= −2$, so the center moves to $(5, −2)$: the plus sign moves it down.',
    'The radii never changed: still $3$ across and $5$ up and down. Sliding moves the ellipse; it does not stretch it.',
  ],
  scene: `function scene(p){const hs=[0,5,5,5,5],ks2=[0,0,0,-2,-2];const m=Math.min(4,Math.max(1,Math.ceil(p-0.0001)));const h=p<=0?0:lerp(hs.at(m-1),hs.at(m),seg(p,m));const k=p<=0?0:lerp(ks2.at(m-1),ks2.at(m),seg(p,m));
const C=g(h,k);const f1=fade(p,1),f2=fade(p,2),f3=fade(p,3),f4=fade(p,4);
const xe=p>0?"(*x* − 5)²":"*x*²";const ye=p>2?"(*y* + 2)²":"*y*²";
return(<g>
{grid()}
<ellipse cx={g(0,0).at(0)}cy={g(0,0).at(1)}rx={3*S}ry={5*S}fill="none"stroke={GRAY}strokeWidth="2"strokeDasharray="6 5"/>
<ellipse cx={C.at(0)}cy={C.at(1)}rx={3*S}ry={5*S}fill={BLUE}fillOpacity="0.06"stroke={BLUE}strokeWidth="3"/>
{p>3?<g opacity={f4}>{ln(C,g(h+3,k),BLUE,4)}{ln(C,g(h,k+5),RED,4)}{mt(g(h+1.5,k).at(0),g(h+1.5,k).at(1)+18,"3",{size:17,bold:true,color:BLUE})}{mt(g(h,k+2.5).at(0)+10,g(h,k+2.5).at(1),"5",{size:17,bold:true,color:RED,anchor:"start"})}</g>:null}
{p>1&&3>=p?<g opacity={f2*(1-fade(p,3.4))}>{dot(g(5,5),RED,6)}{dot(g(5,-5),RED,6)}{mt(g(5,5).at(0)+10,g(5,5).at(1)-6,"(5, 5)",{size:15,color:RED,anchor:"start"})}{mt(g(5,-5).at(0)+10,g(5,-5).at(1)+16,"(5, −5)",{size:15,color:RED,anchor:"start"})}</g>:null}
{dot(C,GREEN,6)}
{mt(30,Y0+40,xe+"/9 + "+ye+"/25 = 1",{size:21,anchor:"start"})}
{mt(30,Y0+90,"center",{size:16,color:T2,anchor:"start"})}
{mt(30,Y0+120,"("+(Math.round(h*10)/10).toString().replace("-","−")+", "+(Math.round(k*10)/10).toString().replace("-","−")+")",{size:24,bold:true,color:GREEN,anchor:"start"})}
{p>0?<g opacity={f1}>{mt(30,Y0+170,"*x* − 5 = 0  at  *x* = 5",{size:18,color:BLUE,anchor:"start"})}{mt(30,Y0+196,"minus sign, slide right 5",{size:16,color:T2,anchor:"start"})}</g>:null}
{p>2?<g opacity={f3}>{mt(30,Y0+240,"*y* + 2 = 0  at  *y* = −2",{size:18,color:RED,anchor:"start"})}{mt(30,Y0+266,"plus sign, slide down 2",{size:16,color:T2,anchor:"start"})}</g>:null}
</g>)}`,
};
