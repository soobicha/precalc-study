module.exports = {
  id: 'u10l5_plug', body: 300,
  caps: [
    'Find the limit of $2x^2^ − 3x + 4$ as $x$ approaches $−2$. A polynomial’s graph is unbroken everywhere, so the limit is its value at $−2$.',
    'Check with the graph: from the left (blue) and from the right (red), the heights close in on $18$.',
    'Now substitute, with parentheses: $2(−2)^2^~=~2·4~=~8$, and $−3(−2)~=~+6$. So $8~+~6~+~4~=~18$, the same as the graph.',
    'The slip: writing $−2^2^$ squares only the $2$, giving $−4$. Then $2(−4)~+~6~+~4~=~2$, a point that is not on the curve.',
    'With parentheses, plugging in lands on the curve: the limit is $18$, and so is the value.',
  ],
  consts: `function gx(x){return 60+80*(x+3)}function gy(y){return Y0+282-8*y}function fv(x){return 2*x*x-3*x+4}
function cpath(){let s="";for(let i=0;i<=60;i++){const x=-3+3.9*i/60;s=s+(i?"L":"M")+gx(x).toFixed(1)+" "+gy(Math.min(33,fv(x))).toFixed(1)}return s}
function ring(P,c){return(<circle cx={P.at(0)}cy={P.at(1)}r="8"fill="none"stroke={c}strokeWidth="3"/>)}`,
  scene: `function scene(p){const u1=seg(p,1);const d=0.8*Math.pow(10,-2.5*u1);const xl=-2-d,xr=-2+d;return(<g>
{ln([gx(-3),gy(0)],[gx(1),gy(0)],AX,1.3)}{ln([gx(0),gy(-1)],[gx(0),gy(33)],AX,1.3)}
{[-3,-2,-1,1].map(v=><g key={"x"+v}>{ln([gx(v),gy(0)-4],[gx(v),gy(0)+4],AX,1.3)}{mt(gx(v),gy(0)+17,String(v).replace("-","−"),{size:13,color:v===-2?TX:T2,bold:v===-2})}</g>)}
{[10,30].map(v=><g key={"y"+v}>{ln([gx(0)-4,gy(v)],[gx(0)+4,gy(v)],AX,1.3)}{mt(gx(0)+8,gy(v)+4,String(v),{size:12,color:T2,anchor:"start"})}</g>)}
<path d={cpath()}fill="none"stroke={AX}strokeWidth="2.5"/>
{ln([gx(-2),gy(0)],[gx(-2),gy(18)],AX,1.2,0.7,"4 4")}{ln([gx(-2),gy(18)],[gx(0),gy(18)],GREEN,1.5,0.9,"5 4")}{mt(gx(0)+8,gy(18)+4,"18",{size:13,color:GREEN,anchor:"start",bold:true})}
{p>0?<g opacity={fade(p,1)}>{dot([gx(xl),gy(fv(xl))],BLUE,6)}{ring([gx(xr),gy(fv(xr))],RED)}
{mt(420,Y0+30,"left:  *x* = "+xl.toFixed(3).replace("-","−")+"  gives  "+fv(xl).toFixed(3),{size:16,anchor:"start",color:BLUE})}
{mt(420,Y0+54,"right:  *x* = "+xr.toFixed(3).replace("-","−")+"  gives  "+fv(xr).toFixed(3),{size:16,anchor:"start",color:RED})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{mt(420,Y0+100,"2(−2)^2^ = 2 · 4 = 8",{size:17,anchor:"start"})}{mt(420,Y0+126,"−3(−2) = +6",{size:17,anchor:"start"})}{mt(420,Y0+152,"8 + 6 + 4 = 18",{size:17,anchor:"start",bold:true,color:GREEN})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{dot([gx(-2),gy(2)],ORANGE,6)}{ln([gx(-2)-8,gy(2)-8],[gx(-2)+8,gy(2)+8],ORANGE,2.5)}{ln([gx(-2)-8,gy(2)+8],[gx(-2)+8,gy(2)-8],ORANGE,2.5)}{mt(gx(-2)-14,gy(2)+5,"slip: 2",{size:14,color:ORANGE,anchor:"end"})}
{mt(420,Y0+196,"slip:  −2^2^ = −4,  so 2(−4) + 6 + 4 = 2",{size:16,anchor:"start",color:ORANGE})}{mt(420,Y0+220,"(−2)^2^ = 4,  but  −2^2^ = −(2^2^) = −4",{size:16,anchor:"start",color:ORANGE})}</g>:null}
{p>3?<g opacity={fade(p,4)}>{dot([gx(-2),gy(18)],GREEN,7)}{mt(420,Y0+266,"limit = value = 18",{size:19,anchor:"start",bold:true,color:GREEN})}</g>:null}
</g>)}`,
};
