module.exports = {
  id: 'u10l5_piece', body: 300,
  caps: [
    '$g$ uses $2^x+1^$ for $x < −1$ and $(x + 3)/(x − 1)$ for $x ≥ −1$. At the boundary $−1$, each side gets its own piece.',
    'From the left, use the top piece: $2^−1+1^~=~2^0^~=~1$. The blue dot heads for the open circle at height $1$.',
    'From the right, use the bottom piece: $(−1 + 3)/(−1 − 1)~=~2/(−2)~=~−1$. Watch the minus signs.',
    'The sides disagree, $1$ against $−1$, so there is no limit at $−1$. The filled dot $g(−1)~=~−1$ is the value; it does not decide the limit.',
    'Away from the boundary only one piece matters. As $x$ approaches $−2$, use the top piece: $2^−2+1^~=~2^−1^~=~½$.',
  ],
  consts: `function gx(x){return 60+78*(x+4)}function gy(y){return Y0+80-26*y}
function tv(x){return Math.pow(2,x+1)}function bv(x){return (x+3)/(x-1)}
function pth(k,a,b){let s="";for(let i=0;i<=50;i++){const x=a+(b-a)*i/50;s=s+(i?"L":"M")+gx(x).toFixed(1)+" "+gy(k===0?tv(x):bv(x)).toFixed(1)}return s}
function hole(P){return(<circle cx={P.at(0)}cy={P.at(1)}r="5.5"fill="var(--cds-background-primary, white)"stroke={AX}strokeWidth="2"/>)}
function ring(P,c){return(<circle cx={P.at(0)}cy={P.at(1)}r="8"fill="none"stroke={c}strokeWidth="3"/>)}`,
  scene: `function scene(p){const u1=seg(p,1),u2=seg(p,2),u4=seg(p,4);const xl=-1-0.9*Math.pow(10,-2*u1),xr=-1+0.6*Math.pow(10,-2*u2);const x4=-2-0.6*Math.pow(10,-2*u4);const X=470;return(<g>
{ln([gx(-4),gy(0)],[gx(0.6),gy(0)],AX,1.3)}{ln([gx(0),gy(-6)],[gx(0),gy(2.2)],AX,1.3)}
{[-4,-3,-2,-1].map(v=><g key={"x"+v}>{ln([gx(v),gy(0)-4],[gx(v),gy(0)+4],AX,1.3)}{mt(v===-1?gx(v)-6:gx(v),v===-1?gy(0)-8:gy(0)+17,String(v).replace("-","−"),{size:13,color:v===-1?TX:T2,bold:v===-1,anchor:v===-1?"end":"middle"})}</g>)}
{[1,-1,-3].map(v=><g key={"y"+v}>{ln([gx(0)-4,gy(v)],[gx(0)+4,gy(v)],AX,1.3)}{mt(gx(0)+8,gy(v)+4,String(v).replace("-","−"),{size:12,color:T2,anchor:"start"})}</g>)}
<path d={pth(0,-4,-1)}fill="none"stroke={AX}strokeWidth="2.5"/><path d={pth(1,-1,0.4)}fill="none"stroke={AX}strokeWidth="2.5"/>
{hole([gx(-1),gy(1)])}{dot([gx(-1),gy(-1)],AX,5.5)}
{mt(gx(-3.2),gy(1.7),"top piece  2^*x*+1^",{size:14,color:T2})}{mt(gx(-0.85),gy(-5.4),"bottom piece",{size:14,color:T2})}
{p>0&&3.001>p?<g opacity={fade(p,1)}>{dot([gx(xl),gy(tv(xl))],BLUE,6)}{mt(X,Y0+30,"left:  *x* = "+xl.toFixed(3).replace("-","−")+"  gives  "+tv(xl).toFixed(3),{size:16,anchor:"start",color:BLUE})}{mt(X,Y0+54,"2^−1+1^ = 2^0^ = 1",{size:16,anchor:"start",color:BLUE,bold:true})}</g>:null}
{p>1&&3.001>p?<g opacity={fade(p,2)}>{ring([gx(xr),gy(bv(xr))],RED)}{mt(X,Y0+92,"right:  *x* = "+xr.toFixed(3).replace("-","−")+"  gives  "+bv(xr).toFixed(3).replace("-","−"),{size:16,anchor:"start",color:RED})}{mt(X,Y0+116,"(−1 + 3)/(−1 − 1) = 2/(−2) = −1",{size:16,anchor:"start",color:RED,bold:true})}</g>:null}
{p>2&&3.001>p?<g opacity={fade(p,3)}>{mt(X,Y0+164,"1 and −1 disagree:  no limit",{size:18,anchor:"start",bold:true,color:ORANGE})}{mt(X,Y0+190,"value  *g*(−1) = −1  (filled dot)",{size:16,anchor:"start"})}</g>:null}
{p>3?<g opacity={fade(p,4)}>{dot([gx(x4),gy(tv(x4))],GREEN,6)}{mt(X,Y0+30,"*x* near −2:  top piece only",{size:16,anchor:"start",color:GREEN})}{mt(X,Y0+54,"2^−2+1^ = 2^−1^ = ½",{size:17,anchor:"start",color:GREEN,bold:true})}{mt(X,Y0+80,"now: "+tv(x4).toFixed(4),{size:16,anchor:"start",color:GREEN})}</g>:null}
</g>)}`,
};
