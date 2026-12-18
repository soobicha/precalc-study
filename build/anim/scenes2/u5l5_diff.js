const XY=require('../xy.js');
module.exports = {
  id: 'u5l5_diff', iv: true, body: 300,
  consts: XY(230,"Y0+150",18,-8,8,-6,6,{step:2,skipX:[-4,-2,2,4],skipY:[2,-2,4,-4]}),
  caps: [
    'The hyperbola $x²/9 − y²/16 = 1$ has foci $F₁ = (−5,~0)$ and $F₂ = (5,~0)$, marked ×. Pick a point *P* on it.',
    'Measure from *P* to each focus: $9.25$ to $F₁$ and $3.25$ to $F₂$. Larger minus smaller: $9.25 − 3.25 = 6$.',
    'Slide *P* farther out along the branch. Both distances grow by the same amount, so the difference stays $6$.',
    'Slide *P* to the vertex $(3,~0)$: $8 − 2 = 6$. And $6$ is the distance between the two vertices, $(−3,~0)$ and $(3,~0)$.',
    'A point *Q* on the left branch is closer to $F₁$ instead: $9.25 − 3.25 = 6$ again. Always the larger minus the smaller.',
    'Ellipse: the two distances *add* to the same total. Hyperbola: they *subtract* to the same difference, here $6$.',
  ],
  scene: `function br(){let d="";for(let s=-1;s<=1;s+=2){let first=true;for(let i=0;i<=80;i++){const t=-1.3+2.6*i/80;const x=s*3*Math.cosh(t),y=4*Math.sinh(t);if(Math.abs(y)>6.3||Math.abs(x)>8.3){first=true}else{const P=g(x,y);d+=(first?" M ":" L ")+P.at(0).toFixed(1)+" "+P.at(1).toFixed(1);first=false}}}return d}
function xm(A,c){return<g>{ln([A.at(0)-6,A.at(1)-6],[A.at(0)+6,A.at(1)+6],c,3)}{ln([A.at(0)-6,A.at(1)+6],[A.at(0)+6,A.at(1)-6],c,3)}</g>}
function nf(d){return String(Math.round(d*100)/100)}
function scene(p){const f1=fade(p,1),f3=fade(p,3),f4=fade(p,4),f5=fade(p,5);const TT=[0.6931,0.6931,1.0986,0,0,0];const m=Math.min(N,Math.max(1,Math.ceil(p-0.0001)));const t=lerp(TT.at(m-1),TT.at(m),seg(p,m));
const Pp=[3*Math.cosh(t),4*Math.sinh(t)],Qp=[-3.75,-3];const opP=1-f4,opQ=f4;const X=p>3.5?Qp:Pp;
const d1=Math.hypot(X.at(0)+5,X.at(1)),d2=Math.hypot(X.at(0)-5,X.at(1));const k=18,BX=470;const big=Math.max(d1,d2),sm=Math.min(d1,d2);
const P=g(Pp.at(0),Pp.at(1)),Q=g(Qp.at(0),Qp.at(1)),F1=g(-5,0),F2=g(5,0);
const bar=(y,d,c,lab)=><g><rect x={BX}y={y}width={d*k}height="14"rx="3"fill={c}/>{mt(BX,y-8,lab,{size:16,color:c,anchor:"start"})}{mt(BX+d*k+8,y+13,nf(d),{size:17,bold:true,color:c,anchor:"start"})}</g>;
const yb=d1>=d2?Y0+110:Y0+160;
return(<g>
{grid()}
<path d={br()}fill="none"stroke={PURPLE}strokeWidth="3"/>
{p>2?<g opacity={f3}>{ln(g(-3,0),g(3,0),ORANGE,6,0.8)}{mt(g(1.8,0).at(0),g(1.8,0).at(1)-9,"6",{size:16,bold:true,color:ORANGE})}</g>:null}
{dot(g(3,0),TX,4)}{dot(g(-3,0),TX,4)}
{p>0?<g opacity={f1*opP}>{ln(P,F1,RED,3)}{ln(P,F2,BLUE,3)}</g>:null}
{p>3?<g opacity={opQ}>{ln(Q,F1,RED,3)}{ln(Q,F2,BLUE,3)}</g>:null}
{xm(F1,TX)}{xm(F2,TX)}
{mt(F1.at(0),F1.at(1)-12,"*F*₁",{size:16})}{mt(F2.at(0),F2.at(1)+26,"*F*₂",{size:16})}
<g opacity={opP}>{dot(P,TX,6)}{mt(P.at(0)+10,P.at(1)+18,"*P*",{size:18,bold:true,anchor:"start"})}</g>
{p>3?<g opacity={opQ}>{dot(Q,TX,6)}{mt(Q.at(0)+10,Q.at(1)+20,"*Q*",{size:18,bold:true,anchor:"start"})}</g>:null}
{mt(440,Y0+40,"*x*²/9 − *y*²/16 = 1",{size:21,anchor:"start"})}
{p>0?<g opacity={f1}>{bar(Y0+110,d1,RED,"distance to F₁")}{bar(Y0+160,d2,BLUE,"distance to F₂")}
<rect x={BX+sm*k}y={yb-3}width={(big-sm)*k}height="20"rx="3"fill="none"stroke={PURPLE}strokeWidth="2.5"/>
{mt(BX,Y0+218,"larger − smaller = "+nf(big-sm),{size:20,bold:true,color:PURPLE,anchor:"start"})}</g>:null}
{p>4?<g opacity={f5}>{mt(440,Y0+262,"ellipse: the sum stays the same",{size:16,color:T2,anchor:"start"})}{mt(440,Y0+288,"hyperbola: the difference stays the same",{size:16,color:PURPLE,anchor:"start"})}</g>:null}
</g>)}`,
};
