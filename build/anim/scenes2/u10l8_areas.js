module.exports = {
  id: 'u10l8_areas', body: 300,
  caps: [
    'Take an angle θ of $0.8$ radians (about $45.8°$) in the unit circle, radius $1$. Three regions share the corner O and the side from O to $(1,~0)$.',
    '(a) The small triangle up to the point on the circle: base $1$, height sin~θ (red), so its area is ½~sin~θ.',
    '(b) The pizza slice (sector): in radians its area is θ/2. In degrees this formula would be wrong.',
    '(c) The big triangle up to the line $x~=~1$: base $1$, height tan~θ (red), so its area is ½~tan~θ.',
    'Each region fits inside the next, so ½~sin~θ ≤ θ/2 ≤ ½~tan~θ. Multiply by $2$, divide by sin~θ, and flip with reciprocals: cos~θ ≤ (sin~θ)/θ ≤ $1$.',
    'Now shrink θ toward $0$. cos~θ climbs to $1$ and the upper bound is $1$, so (sin~θ)/θ is squeezed to $1$.',
  ],
  consts: `const OX=70,OY=Y0+285,R=220;function P(x,y){return[OX+R*x,OY-R*y]}
function sect(t){const n=40;let s="M"+OX+" "+OY;for(let i=0;i<=n;i++){const a=t*i/n;s=s+"L"+P(Math.cos(a),Math.sin(a)).join(" ")}return s+"Z"}
function f4(x){return x.toFixed(4)}
function arc(){let s="";for(let i=0;i<=40;i++){const a=Math.PI/2*i/40;s=s+(i?"L":"M")+P(Math.cos(a),Math.sin(a)).join(" ")}return s}`,
  scene: `function scene(p){const th=lerp(0.8,0.03,seg(p,5));const c=Math.cos(th),s=Math.sin(th),tn=Math.tan(th);const X=380;return(<g>
{ln([OX-10,OY],[OX+R+40,OY],AX,1.3)}{ln([OX,OY+10],[OX,OY-R-10],AX,1.3)}<path d={arc()}fill="none"stroke={AX}strokeWidth="1.6"/>{ln(P(1,-0.03),P(1,1.1),T2,1.2,1,"5 4")}
{p>1?<path d={sect(th)}fill={ORANGE}fillOpacity={0.22*fade(p,2)}stroke="none"/>:null}
{p>2?<g opacity={fade(p,3)}>{poly([P(0,0),P(1,0),P(1,tn)],PURPLE,0.13)}{ln(P(1,0),P(1,tn),RED,5)}</g>:null}
{p>0?<g opacity={fade(p,1)}>{poly([P(0,0),P(1,0),P(c,s)],GREEN,0.3)}{ln(P(c,0),P(c,s),RED,5)}</g>:null}
{ln(P(0,0),P(1,tn),TX,2)}{dot(P(c,s),TX,5)}{mt(OX-8,OY+16,"O",{size:15,anchor:"end"})}{mt(P(1,0).at(0),OY+20,"1",{size:13,color:T2})}
{mt(X,Y0+30,"θ = "+th.toFixed(3)+" radians  (about "+(th*180/Math.PI).toFixed(1)+"°)",{size:16,anchor:"start"})}
{p>0?<g opacity={fade(p,1)}>{mt(X,Y0+64,"(a)  ½ sin θ = "+f4(s/2),{size:16,anchor:"start",color:GREEN})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{mt(X,Y0+92,"(b)  θ/2 = "+f4(th/2),{size:16,anchor:"start",color:ORANGE})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{mt(X,Y0+120,"(c)  ½ tan θ = "+f4(tn/2),{size:16,anchor:"start",color:PURPLE})}</g>:null}
{p>3?<g opacity={fade(p,4)}>{mt(X,Y0+164,"½ sin θ  ≤  θ/2  ≤  ½ tan θ",{size:16,anchor:"start"})}{mt(X,Y0+200,"cos θ  ≤  (sin θ)/θ  ≤  1",{size:17,anchor:"start",bold:true})}{mt(X,Y0+228,f4(c)+"  ≤  "+f4(s/th)+"  ≤  1",{size:17,anchor:"start",color:BLUE})}</g>:null}
{p>4?<g opacity={fade(p,5)}>{mt(X,Y0+264,"both ends head for 1",{size:17,anchor:"start",bold:true,color:GREEN})}</g>:null}
</g>)}`,
};
