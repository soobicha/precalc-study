const XY=require('../xy.js');
module.exports = {
  id: 'u5l4_box', iv: true, body: 292,
  consts: XY(560,"Y0+146",24,-6,6,-5,5,{step:2,skipX:[],skipY:[2,-2,4,-4]}),
  caps: [
    'Sketch $y²/4 − x²/9 = 1$. The $y²$ term is the positive one, so the hyperbola opens up and down.',
    'Vertices: put *x*~$= 0$. Then $y² = 4$, so the vertices are $(0,~2)$ and $(0,~−2)$.',
    'Draw a box around the center: $√9 = 3$ left and right, $√4 = 2$ up and down.',
    'Extend the box’s diagonals. They are the asymptotes: rise $2$ over run $3$, so $y = (2/3)x$ and $y = −(2/3)x$.',
    'Draw each branch from its vertex, bending away from the center and running closer and closer to the asymptotes without touching them.',
  ],
  scene: `function br(q){let d="";const tm=2.25*q;for(let s=-1;s<=1;s+=2){let first=true;for(let i=0;i<=60;i++){const t=-tm+2*tm*i/60;const ch=(Math.exp(t)+Math.exp(-t))/2,sh=(Math.exp(t)-Math.exp(-t))/2;const x=3*sh,y=s*2*ch;if(Math.abs(x)>6.3||Math.abs(y)>5.3){first=true}else{const P=g(x,y);d+=(first?" M ":" L ")+P.at(0).toFixed(1)+" "+P.at(1).toFixed(1);first=false}}}return d}
function scene(p){const f1=fade(p,1),f2=fade(p,2),f3=fade(p,3),f4=fade(p,4);const B1=g(-3,2),B2=g(3,-2);
return(<g>
{grid()}
{p>1?<g opacity={f2}><rect x={B1.at(0)}y={B1.at(1)}width={B2.at(0)-B1.at(0)}height={B2.at(1)-B1.at(1)}fill={GREEN}fillOpacity="0.07"stroke={GREEN}strokeWidth="2.2"strokeDasharray="7 5"/>{ln(g(-3,-2),g(0,-2),BLUE,4)}{ln(g(-3,0),g(-3,2),RED,4)}{mt(g(-1.5,-2).at(0),g(-1.5,-2).at(1)-8,"3",{size:17,bold:true,color:BLUE})}{mt(g(-3,1).at(0)-10,g(-3,1).at(1)+5,"2",{size:17,bold:true,color:RED,anchor:"end"})}</g>:null}
{p>2?<g opacity={f3}>{ln(g(-6.5,-6.5*2/3),g(6.5,6.5*2/3),GRAY,2.4,1,"2 5")}{ln(g(-6.5,6.5*2/3),g(6.5,-6.5*2/3),GRAY,2.4,1,"2 5")}</g>:null}
{p>3?<path d={br(ease(p-3))}fill="none"stroke={PURPLE}strokeWidth="3.4"/>:null}
{p>0?<g opacity={f1}>{dot(g(0,2),ORANGE,6.5)}{dot(g(0,-2),ORANGE,6.5)}</g>:null}
{mt(30,Y0+40,"*y*²/4 − *x*²/9 = 1",{size:22,anchor:"start"})}
{mt(30,Y0+84,"*y*² positive: opens up and down",{size:17,anchor:"start"})}
{p>0?<g opacity={f1}>{mt(30,Y0+124,"vertices (0, ±2)",{size:18,bold:true,color:ORANGE,anchor:"start"})}</g>:null}
{p>1?<g opacity={f2}>{mt(30,Y0+164,"box: √9 = 3 across, √4 = 2 up",{size:18,color:GREEN,anchor:"start"})}</g>:null}
{p>2?<g opacity={f3}>{mt(30,Y0+204,"asymptotes *y* = ±(2/3)*x*",{size:18,bold:true,anchor:"start"})}{mt(30,Y0+230,"slope = rise/run = 2/3",{size:16,color:T2,anchor:"start"})}</g>:null}
{p>3?<g opacity={f4}>{mt(30,Y0+272,"branches hug the asymptotes",{size:18,bold:true,color:PURPLE,anchor:"start"})}</g>:null}
</g>)}`,
};
