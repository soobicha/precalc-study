module.exports = {
  id: 'u10l4_comp', body: 300,
  consts: `function gX(x){return 70+80*(x+2)}function gY(y){return Y0+190-30*y}function fX(x){return 430+75*x}function fY(y){return Y0+170-28*y}
function gv(x){return 2-x}function fv(x){return -(x-2)*(x-2)}
function fpath(a,b){let s="";for(let i=0;i<=40;i++){const x=a+(b-a)*i/40;s=s+(i?"L":"M")+fX(x).toFixed(1)+" "+fY(fv(x)).toFixed(1)}return s}
function hole(P){return(<circle cx={P.at(0)}cy={P.at(1)}r="5.5"fill="var(--cds-background-primary, white)"stroke={AX}strokeWidth="2"/>)}
function ring(P){return(<circle cx={P.at(0)}cy={P.at(1)}r="8"fill="none"stroke={RED}strokeWidth="3"/>)}
function frame(){return(<g>{ln([gX(-2),gY(0)],[gX(1),gY(0)],AX,1.3)}{ln([gX(0),gY(-3)],[gX(0),gY(4)],AX,1.3)}{[-2,-1,1].map(v=><g key={"gx"+v}>{ln([gX(v),gY(0)-4],[gX(v),gY(0)+4],AX,1.3)}{mt(gX(v),gY(0)+16,String(v).replace("-","−"),{size:12,color:T2})}</g>)}{[-2,3].map(v=><g key={"gy"+v}>{ln([gX(0)-4,gY(v)],[gX(0)+4,gY(v)],AX,1.3)}{mt(gX(0)+8,gY(v)+4,String(v).replace("-","−"),{size:12,color:T2,anchor:"start"})}</g>)}
{ln([gX(-2),gY(4)],[gX(-1),gY(3)],AX,2.5)}{ln([gX(-1),gY(3)],[gX(1),gY(1)],AX,2.5)}{hole([gX(-1),gY(3)])}{dot([gX(-1),gY(-2)],AX,5.5)}{mt(gX(-0.5),Y0+292,"inner *g*(*x*) = 2 − *x*",{size:15,bold:true})}
{ln([fX(0),fY(0)],[fX(4),fY(0)],AX,1.3)}{ln([fX(0),fY(-4.2)],[fX(0),fY(3.6)],AX,1.3)}{[1,2,3,4].map(v=><g key={"fx"+v}>{ln([fX(v),fY(0)-4],[fX(v),fY(0)+4],AX,1.3)}{mt(fX(v),fY(0)-8,String(v),{size:12,color:T2})}</g>)}{[-3,-1,3].map(v=><g key={"fy"+v}>{ln([fX(0)-4,fY(v)],[fX(0)+4,fY(v)],AX,1.3)}{mt(fX(0)-8,fY(v)+4,String(v).replace("-","−"),{size:12,color:T2,anchor:"end"})}</g>)}
<path d={fpath(0,4)}fill="none"stroke={AX}strokeWidth="2.5"/>{hole([fX(2),fY(0)])}{dot([fX(2),fY(3)],AX,5.5)}{mt(fX(2),Y0+292,"outer *f*(*x*) = −(*x* − 2)^2^",{size:15,bold:true})}</g>)}`,
  scene: `function scene(p){const u1=seg(p,1),u2=seg(p,2),u4=seg(p,4);const d1=0.6*Math.pow(10,-2*u1),d2=0.6*Math.pow(10,-2*u2),d4=0.6*Math.pow(10,-2*u4);const ph1=p>0&&3.001>p,ph4=p>3;return(<g>{frame()}
{ph1?<g opacity={fade(p,1)}>{dot([gX(-1-d1),gY(gv(-1-d1))],BLUE,6)}{ring([gX(-1+d1),gY(gv(-1+d1))])}{mt(30,Y0+14,"*x* near −1:  *g*(*x*) between "+gv(-1+d1).toFixed(3)+" and "+gv(-1-d1).toFixed(3)+", heading for 3",{size:15,anchor:"start"})}</g>:null}
{p>1&&3.001>p?<g opacity={fade(p,2)}>{dot([fX(3+d2),fY(fv(3+d2))],BLUE,6)}{ring([fX(3-d2),fY(fv(3-d2))])}{mt(30,Y0+36,"feed those into *f*:  *f* near 3 is unbroken, heading for *f*(3) = −1",{size:15,anchor:"start",color:GREEN})}</g>:null}
{p>2&&3.001>p?<g opacity={fade(p,3)}>{mt(30,Y0+58,"value, not limit:  *g*(−1) = −2 (moved dot), so *f*(*g*(−1)) = *f*(−2) = −16",{size:15,anchor:"start",color:ORANGE})}</g>:null}
{ph4?<g opacity={fade(p,4)}>{dot([gX(-d4),gY(gv(-d4))],BLUE,6)}{ring([gX(d4),gY(gv(d4))])}{dot([fX(2+d4),fY(fv(2+d4))],BLUE,6)}{ring([fX(2-d4),fY(fv(2-d4))])}{mt(30,Y0+14,"*x* near 0:  *g*(*x*) near 2 but never equal to 2",{size:15,anchor:"start"})}{mt(30,Y0+36,"*f* near 2 heads for the hole at 0, so the limit is 0, not *f*(2) = 3",{size:15,anchor:"start",color:GREEN})}</g>:null}
</g>)}`,
  caps: [
    'In $f(g(x))$ the inner function $g$ acts first, and its output is fed to the outer function $f$.',
    'Let $x$ approach $−1$. The line $g$ heads for the hole at height $3$; the moved dot $g(−1)~=~−2$ plays no part.',
    'So $f$’s input closes in on $3$. The parabola is unbroken at $3$, so $f(g(x))$ heads for $f(3)~=~−(3~−~2)^2^~=~−1$.',
    'Plugging in directly gives the value $f(g(−1))~=~f(−2)~=~−16$, which is not the limit.',
    'Now let $x$ approach $0$. Then $g(x)$ closes in on $2$ without equalling it, and $f$ near $2$ heads for its hole at $0$. Limit $0$, not $3$.',
  ],
};
