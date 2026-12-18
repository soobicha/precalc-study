const PL=require('../plane.js'),ARC=require('../arc.js');
module.exports = {
  id: 'u3l6_stretch', body: 290,
  caps: [
    'Polar form for $−3 + 2$*i*: one direction and one distance. The small circle has radius $1$ (the unit circle).',
    'Turn by θ~$≈ 2.55$ radians (about $146°$), counterclockwise. You land on the unit-circle point $($cos~θ,~sin~θ$) ≈ (−0.83, 0.55)$.',
    'Its across part is cos~θ (blue) and its up part is sin~θ (red). This point is only $1$ away from $0$.',
    'Now stretch by *r*~$= √13 ≈ 3.61$. Both parts get multiplied by *r*: $3.61~·~(−0.83)~≈~−3$ and $3.61~·~0.55~≈~2$.',
    'So $−3 + 2$*i*~$= √13$(cos~$2.55$~$+$~*i*~sin~$2.55$): the unit-circle point in that direction, stretched $√13$ times.',
  ],
  consts: PL(225,'Y0+185',45,-4,2,-1,3,{skipX:[-1,1],skipY:[1,-1]})+ARC,
  scene: `function scene(p){const X=430;const u1=seg(p,1),u3=seg(p,3);const f1=fade(p,1),f2=fade(p,2),f3=fade(p,3),f4=fade(p,4);const T=Math.atan2(2,-3),R=Math.sqrt(13);const th=T*u1,k=lerp(1,R,u3);const P=pa(k,T),c=k*Math.cos(T),s=k*Math.sin(T);return(<g>{grid()}{arcL(1,0,2*Math.PI,AX,1.6)}
{p>0?<g>{wd(0.55,0,th,PURPLE,0.22)}{ln(g(0,0),pa(3.9,th),PURPLE,1.4,0.5,"5 4")}</g>:null}
{p>0?mt(pa(1.3,T/2).at(0)+2,pa(1.3,T/2).at(1),"θ",{size:18,color:PURPLE,anchor:"start",op:f1}):null}
{p>1?<g opacity={f2}>{ln(g(0,0),g(c,0),BLUE,5)}{ln(g(c,0),g(c,s),RED,5)}</g>:null}
{p>0?<g>{ln(g(0,0),p>1?P:pa(1,th),PURPLE,3)}{p>2&&u3>0.02?<circle cx={pa(1,T).at(0)}cy={pa(1,T).at(1)}r="5"fill="none"stroke={PURPLE}strokeWidth="2"/>:null}{dot(p>1?P:pa(1,th),PURPLE,6)}</g>:null}
{p>1&&p<=3.001?<g opacity={f2*(1-f3)}>{mt(g(-0.42,0).at(0),g(-0.42,0).at(1)+20,"cos θ",{size:14,color:BLUE})}{mt(g(-0.83,0.28).at(0)-6,g(-0.83,0.28).at(1)+5,"sin θ",{size:14,color:RED,anchor:"end"})}</g>:null}
{p>3?<g opacity={f4}>{mt(g(-3,2).at(0)-10,g(-3,2).at(1)-10,"−3 + 2*i*",{size:17,bold:true,color:PURPLE,anchor:"end"})}</g>:null}
{p>0?<g opacity={f1}>{mt(X,Y0+30,"θ ≈ 2.55 radians (about 146°)",{size:18,anchor:"start"})}</g>:null}
{p>0?mt(X,Y0+62,"unit point ≈ (−0.83, 0.55)",{size:18,anchor:"start",op:f1}):null}
{p>2?<g opacity={f3}>{mt(X,Y0+110,"stretch by *r* = √13 ≈ 3.61:",{size:18,anchor:"start"})}{mt(X,Y0+140,"3.61 · (−0.83) ≈ −3",{size:18,color:BLUE,anchor:"start"})}{mt(X,Y0+168,"3.61 · 0.55 ≈ 2",{size:18,color:RED,anchor:"start"})}</g>:null}
{p>3?<g opacity={f4}>{mt(X,Y0+215,"−3 + 2*i* = √13(cos 2.55",{size:19,bold:true,color:PURPLE,anchor:"start"})}{mt(X+40,Y0+243,"+ *i* sin 2.55)",{size:19,bold:true,color:PURPLE,anchor:"start"})}</g>:null}</g>)}`,
};
