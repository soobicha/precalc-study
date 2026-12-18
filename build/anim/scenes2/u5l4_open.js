const XY=require('../xy.js');
module.exports = {
  id: 'u5l4_open', iv: true, body: 270,
  consts: XY(560,"Y0+136",26,-6,6,-4,4,{step:2,skipY:[2,-2]}),
  caps: [
    'Which way does $x²/9 − y²/4 = 1$ open? Test the two axes: what happens on the *x*-axis, where *y*~$= 0$, and on the *y*-axis, where *x*~$= 0$?',
    'Put *y*~$= 0$: $x²/9 = 1$, so $x² = 9$ and *x*~$= ±3$. The points $(3,~0)$ and $(−3,~0)$ are on the graph.',
    'Put *x*~$= 0$: $−y²/4 = 1$, so $y² = −4$. No real number squares to $−4$, so the graph never touches the *y*-axis.',
    'So one branch lies to the right and one to the left: it opens left and right, with vertices $(±3,~0)$. The positive term was the $x²$ term.',
    'Swap the signs: $y²/4 − x²/9 = 1$. Now *x*~$= 0$ gives *y*~$= ±2$ and *y*~$= 0$ is impossible, so it opens up and down.',
  ],
  scene: `function br(sx,sy,q){let d="";const tm=2.2*q;for(let s=-1;s<=1;s+=2){let first=true;for(let i=0;i<=60;i++){const t=-tm+2*tm*i/60;const ch=(Math.exp(t)+Math.exp(-t))/2,sh=(Math.exp(t)-Math.exp(-t))/2;const x=sx?s*3*ch:3*sh,y=sx?2*sh:s*2*ch;if(Math.abs(x)>6.3||Math.abs(y)>4.3){first=true}else{const P=g(x,y);d+=(first?" M ":" L ")+P.at(0).toFixed(1)+" "+P.at(1).toFixed(1);first=false}}}return d}
function scene(p){const f1=fade(p,1),f2=fade(p,2),f3=fade(p,3),f4=fade(p,4);const sw=p>3;const A=1-f4;
return(<g>
{grid()}
{p>1?<g opacity={f2*A}>{ln(g(0,-4.4),g(0,4.4),RED,6,0.35)}{mt(g(0,3.3).at(0)+10,g(0,3.3).at(1),"no points here",{size:15,bold:true,color:RED,anchor:"start"})}</g>:null}
{p>3?<g opacity={f4}>{ln(g(-6.4,0),g(6.4,0),RED,6,0.35)}{mt(g(-5.8,0).at(0),g(-5.8,0).at(1)-10,"no points here",{size:15,bold:true,color:RED,anchor:"start"})}</g>:null}
{p>2?<g opacity={A}><path d={br(true,false,ease(p-2))}fill="none"stroke={PURPLE}strokeWidth="3.2"/></g>:null}
{p>3?<g opacity={f4}><path d={br(false,true,ease(p-3))}fill="none"stroke={PURPLE}strokeWidth="3.2"/>{dot(g(0,2),BLUE,6)}{dot(g(0,-2),BLUE,6)}{mt(g(0,2).at(0)+8,g(0,2).at(1)+20,"(0, 2)",{size:15,bold:true,color:BLUE,anchor:"start"})}{mt(g(0,-2).at(0)+8,g(0,-2).at(1)-10,"(0, −2)",{size:15,bold:true,color:BLUE,anchor:"start"})}</g>:null}
{p>0?<g opacity={f1*A}>{dot(g(3,0),BLUE,6)}{dot(g(-3,0),BLUE,6)}{mt(g(3,0).at(0)-8,g(3,0).at(1)-10,"(3, 0)",{size:15,bold:true,color:BLUE,anchor:"end"})}{mt(g(-3,0).at(0)+8,g(-3,0).at(1)-10,"(−3, 0)",{size:15,bold:true,color:BLUE,anchor:"start"})}</g>:null}
<g opacity={A}>{mt(30,Y0+40,"*x*²/9 − *y*²/4 = 1",{size:22,anchor:"start"})}
{p>0?<g opacity={f1}>{mt(30,Y0+90,"*y* = 0:  *x*² = 9,  *x* = ±3",{size:18,color:BLUE,anchor:"start"})}</g>:null}
{p>1?<g opacity={f2}>{mt(30,Y0+132,"*x* = 0:  *y*² = −4,  impossible",{size:18,color:RED,anchor:"start"})}</g>:null}
{p>2?<g opacity={f3}>{mt(30,Y0+180,"opens left and right",{size:20,bold:true,color:PURPLE,anchor:"start"})}</g>:null}</g>
{p>3?<g opacity={f4}>{mt(30,Y0+40,"*y*²/4 − *x*²/9 = 1",{size:22,anchor:"start"})}{mt(30,Y0+90,"*x* = 0:  *y*² = 4,  *y* = ±2",{size:18,color:BLUE,anchor:"start"})}{mt(30,Y0+132,"*y* = 0:  *x*² = −9,  impossible",{size:18,color:RED,anchor:"start"})}{mt(30,Y0+180,"opens up and down",{size:20,bold:true,color:PURPLE,anchor:"start"})}</g>:null}
{p>2?<g opacity={f3}>{mt(30,Y0+236,"the positive term picks the direction",{size:16,color:T2,anchor:"start"})}</g>:null}
</g>)}`,
};
