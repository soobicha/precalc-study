const XY=require('../xy.js');
module.exports = {
  id: 'u5l5_circle', iv: true, body: 306,
  consts: XY(560,"Y0+150",22,-7,7,-6,6,{step:2,skipX:[-6,-4,-2,2,4,6],skipY:[-4,-2,2,4]}),
  caps: [
    'Find the foci of $x²/9 − y²/16 = 1$. Start with the box from lesson 4: $√9~=~3$ across and $√16~=~4$ up.',
    'Measure from the center to a corner of the box, $(3,~4)$. Pythagoras: $√(3²~+~4²)~=~√25~=~5$.',
    'Swing that length down to the axis like a compass. It lands at $(5,~0)$: that is a focus. The other is $(−5,~0)$.',
    'So $f\u2009² = 9 + 16 = 25$ and $f = 5$. For a hyperbola you *add* the numbers underneath. The foci sit beyond the vertices $(±3,~0)$.',
    'Trap: the ellipse rule subtracts, $f\u2009² = 16 − 9 = 7$, so $f = √7 ≈ 2.65$. That point lies inside the vertices, between the branches. Wrong.',
  ],
  scene: `function br(){let d="";for(let s=-1;s<=1;s+=2){let first=true;for(let i=0;i<=80;i++){const t=-1.3+2.6*i/80;const x=s*3*Math.cosh(t),y=4*Math.sinh(t);if(Math.abs(y)>6.3||Math.abs(x)>7.3){first=true}else{const P=g(x,y);d+=(first?" M ":" L ")+P.at(0).toFixed(1)+" "+P.at(1).toFixed(1);first=false}}}return d}
function xm(A,c,w){return<g>{ln([A.at(0)-7,A.at(1)-7],[A.at(0)+7,A.at(1)+7],c,w)}{ln([A.at(0)-7,A.at(1)+7],[A.at(0)+7,A.at(1)-7],c,w)}</g>}
function trail(a0,a1){let d="";for(let i=0;i<=30;i++){const a=lerp(a0,a1,i/30);const P=g(5*Math.cos(a),5*Math.sin(a));d+=(i===0?" M ":" L ")+P.at(0).toFixed(1)+" "+P.at(1).toFixed(1)}return d}
function scene(p){const f1=fade(p,1),f3=fade(p,3),f4=fade(p,4);const A0=Math.atan2(4,3);const a=lerp(A0,0,ease(p-1));const R=g(5*Math.cos(a),5*Math.sin(a));const O=g(0,0);const B1=g(-3,4),B2=g(3,-4);const fx=Math.max(0,Math.min(1,(p-1.6)*3));const r7=Math.sqrt(7);
return(<g>
{grid()}
<rect x={B1.at(0)}y={B1.at(1)}width={B2.at(0)-B1.at(0)}height={B2.at(1)-B1.at(1)}fill={GREEN}fillOpacity="0.07"stroke={GREEN}strokeWidth="2.2"strokeDasharray="7 5"/>
{ln(g(-4.725,-6.3),g(4.725,6.3),GRAY,2,1,"2 5")}{ln(g(-4.725,6.3),g(4.725,-6.3),GRAY,2,1,"2 5")}
<path d={br()}fill="none"stroke={PURPLE}strokeWidth="3"/>
{p>2?<circle cx={O.at(0)}cy={O.at(1)}r={5*S}fill="none"stroke={GRAY}strokeWidth="2"strokeDasharray="6 5"opacity={f3}/>:null}
{p>1&&3>p?<path d={trail(A0,a)}fill="none"stroke={RED}strokeWidth="2"strokeDasharray="6 5"opacity={1-f3}/>:null}
{p>0?<g opacity={f1}>{ln(O,R,RED,4.5)}</g>:null}
{p>0&&2>p?<g opacity={f1*(1-fade(p,2.2))}>{mt(g(0.5,2.3).at(0),g(0.5,2.3).at(1),"5",{size:18,bold:true,color:RED})}</g>:null}
{dot(g(3,0),TX,5)}{dot(g(-3,0),TX,5)}
{p>1?<g opacity={fx}>{xm(g(5,0),BLUE,3.5)}{xm(g(-5,0),BLUE,3.5)}{mt(g(5,0).at(0)+6,g(5,0).at(1)+24,"(5, 0)",{size:15,bold:true,color:BLUE,anchor:"start"})}{mt(g(-5,0).at(0)-6,g(-5,0).at(1)+24,"(−5, 0)",{size:15,bold:true,color:BLUE,anchor:"end"})}</g>:null}
{p>3?<g opacity={f4}>{xm(g(r7,0),RED,3)}{xm(g(-r7,0),RED,3)}</g>:null}
{mt(30,Y0+40,"*x*²/9 − *y*²/16 = 1",{size:22,anchor:"start"})}
{mt(30,Y0+80,"box: √9 = 3 across, √16 = 4 up",{size:17,color:GREEN,anchor:"start"})}
{p>0?<g opacity={f1}>{mt(30,Y0+118,"corner: √(3² + 4²) = √25 = 5",{size:17,color:RED,anchor:"start"})}</g>:null}
{p>1?<g opacity={fx}>{mt(30,Y0+156,"foci (5, 0) and (−5, 0)",{size:18,bold:true,color:BLUE,anchor:"start"})}</g>:null}
{p>2?<g opacity={f3}>{mt(30,Y0+196,"*f*\u2009² = 9 + 16 = 25:  add",{size:19,bold:true,anchor:"start"})}{mt(30,Y0+222,"foci beyond the vertices (±3, 0)",{size:16,color:T2,anchor:"start"})}</g>:null}
{p>3?<g opacity={f4}><rect x="22"y={Y0+238}width="360"height="62"rx="6"fill={RED}opacity="0.08"/>{mt(34,Y0+264,"not  *f*\u2009² = 16 − 9 = 7",{size:18,bold:true,color:RED,anchor:"start"})}{mt(34,Y0+290,"√7 ≈ 2.65 lands inside the vertices",{size:16,color:T2,anchor:"start"})}</g>:null}
</g>)}`,
};
