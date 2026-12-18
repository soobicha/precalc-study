const XY=require('../xy.js');
module.exports = {
  id: 'u1l5_tests', body: 300,
  caps: [
    'Solid blue: $f(x)~=~x^2^~+~5$. Dashed red: $g(x)~=~\u221a(x~−~5)$. Dotted: $y~=~x$. Test single values: does $g(f(a))$ give back $a$?',
    'Test $1$: $f(1)~=~6$ and $g(6)~=~\u221a1~=~1$. The swapped point $(6,~1)$ sits on $g$. It came back.',
    'Test $3$: $f(3)~=~14$ and $g(14)~=~\u221a9~=~3$. Back again. Two passes, and it is tempting to stop.',
    'Test $−3$: $f(−3)~=~9~+~5~=~14$ too, and $g(14)~=~3$, not $−3$. The swap $(14,~−3)$ is not on $g$. One failure: not inverses.',
    'Fix: restrict $f$ to $x~≥~0$. The left half is gone, each output of $f$ has one input, and now $g$ undoes $f$.',
  ],
  consts: XY(96,"Y0+226",14,-4,16,-4,15,{step:5,skipY:[5]})+`
function cv(a,b,m){let s="";for(let i=0;i<=40;i++){const x=a+(b-a)*i/40;const y=m===1?x*x+5:Math.sqrt(Math.max(0,x-5));s=s+(i?"L":"M")+g(x,y).at(0).toFixed(1)+" "+g(x,y).at(1).toFixed(1)}return s}
function xm(P,c){return <g>{ln([P.at(0)-7,P.at(1)-7],[P.at(0)+7,P.at(1)+7],c,2.5)}{ln([P.at(0)-7,P.at(1)+7],[P.at(0)+7,P.at(1)-7],c,2.5)}</g>}
function pair(a,b,ok,u){return <g>{ln(g(a,b),g(lerp(a,b,u),lerp(b,a,u)),GRAY,1.6,1,"3 3")}{dot(g(a,b),BLUE,5)}{ok?dot(g(lerp(a,b,u),lerp(b,a,u)),GREEN,5):(u>0.98?xm(g(b,a),RED):null)}</g>}`,
  scene: `function scene(p){const u1=seg(p,1),u2=seg(p,2),u3=seg(p,3);const X=380;return(<g>{grid()}
{ln(g(-4,-4),g(15,15),PURPLE,1.8,1,"2 4")}
<path d={cv(-3.16,0,1)}fill="none"stroke={BLUE}strokeWidth="3"opacity={p>3?1-0.8*seg(p,4):1}/><path d={cv(0,3.16,1)}fill="none"stroke={BLUE}strokeWidth="3"/>
<path d={cv(5,16,2)}fill="none"stroke={RED}strokeWidth="3"strokeDasharray="8 5"/>
{p>0?<g opacity={fade(p,1)}>{pair(1,6,true,u1)}{mt(X,Y0+40,"*g*(*f*(1)) = *g*(6) = 1",{size:17,anchor:"start",color:GREEN,bold:true})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{pair(3,14,true,u2)}{mt(X,Y0+80,"*g*(*f*(3)) = *g*(14) = 3",{size:17,anchor:"start",color:GREEN,bold:true})}</g>:null}
{p>2?<g opacity={p>3?1-0.75*seg(p,4):fade(p,3)}>{pair(-3,14,false,u3)}{mt(X,Y0+120,"*g*(*f*(−3)) = *g*(14) = 3",{size:17,anchor:"start",color:RED,bold:true})}{mt(X,Y0+150,"3 is not −3:  not inverses",{size:17,anchor:"start",color:RED,bold:true})}</g>:null}
{p>3?<g opacity={fade(p,4)}>{mt(X,Y0+200,"restrict *f* to *x* ≥ 0:",{size:17,anchor:"start",color:BLUE,bold:true})}{mt(X,Y0+230,"now *g* undoes *f*",{size:17,anchor:"start",color:GREEN,bold:true})}</g>:null}
</g>)}`,
};
