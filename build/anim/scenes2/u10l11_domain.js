const XY=require('../xy.js');
module.exports = {
  id: 'u10l11_domain', body: 300,
  caps: [
    '$ln(x − 3)$ at $x~=~3$ is $ln~0$. No power of e gives $0$, so there is no value. The curve dives down beside $x~=~3$ and never touches it. Not continuous at $3$.',
    '$e^x − 3^$ at $x~=~3$ is $e^0^~=~1$. It is $e^x^$ slid $3$ to the right: defined and unbroken everywhere. Continuous at $3$.',
    '$√(x − 3)$ at $x~=~3$ is $√0~=~0$, a value. But nothing exists to the left, so there is no two-sided limit. From the right it matches, which is all $[3,~∞)$ needs.',
    'tan x at $x~=~π/2$: that is $90°$, not $1.57°$. $cos~90°~=~0$, so $tan$ is undefined there: an asymptote. At $x~=~π$, which is $180°$, $tan~π~=~0/(−1)~=~0$. Continuous.',
  ],
  consts: XY(60,"Y0+150",30,0,6,-3,3,{skipX:[3,6]})+`
function fv(k,x){return k===0?Math.log(x-3):k===1?Math.exp(x-3):k===2?Math.sqrt(x-3):Math.tan(x)}
function pth(k,a,b){let s="";let pen=0;for(let i=0;i<=120;i++){const x=a+(b-a)*i/120;const y=fv(k,x);if(y>3.3||-3.3>y){pen=0}else{s=s+(pen?"L":"M")+g(x,y).at(0).toFixed(1)+" "+g(x,y).at(1).toFixed(1);pen=1}}return s}`,
  scene: `function scene(p){const st=p>2?3:p>1?2:p>0?1:0;const op=st===0?1:fade(p,st);const X=300;return(<g>{grid()}
<g opacity={op}>
{st===0?<g><path d={pth(0,3.001,6)}fill="none"stroke={AX}strokeWidth="2.5"/>{ln(g(3,-3.4),g(3,-0.7),ORANGE,1.5,1,"5 4")}{ln(g(3,0.3),g(3,3.4),ORANGE,1.5,1,"5 4")}{mt(X,Y0+30,"*y* = ln(*x* − 3)",{size:18,anchor:"start",bold:true})}{mt(X,Y0+70,"at 3:  ln 0,  no value",{size:16,anchor:"start"})}{mt(X,Y0+110,"not continuous at 3",{size:18,anchor:"start",bold:true,color:ORANGE})}</g>:null}
{st===1?<g><path d={pth(1,0,6)}fill="none"stroke={AX}strokeWidth="2.5"/>{dot(g(3,1),GREEN,6)}{mt(X,Y0+30,"*y* = *e*^*x* − 3^",{size:18,anchor:"start",bold:true})}{mt(X,Y0+70,"at 3:  *e*^0^ = 1",{size:16,anchor:"start"})}{mt(X,Y0+110,"continuous at 3",{size:18,anchor:"start",bold:true,color:GREEN})}</g>:null}
{st===2?<g><path d={pth(2,3,6)}fill="none"stroke={AX}strokeWidth="2.5"/>{dot(g(3,0),PURPLE,6)}{mt(X,Y0+30,"*y* = √(*x* − 3)",{size:18,anchor:"start",bold:true})}{mt(X,Y0+70,"at 3:  √0 = 0,  a value",{size:16,anchor:"start"})}{mt(X,Y0+96,"left of 3:  nothing there",{size:16,anchor:"start"})}{mt(X,Y0+136,"continuous from the right:",{size:18,anchor:"start",bold:true,color:PURPLE})}{mt(X,Y0+162,"fine on [3, ∞)",{size:18,anchor:"start",bold:true,color:PURPLE})}</g>:null}
{st===3?<g><path d={pth(3,0,1.5707)}fill="none"stroke={AX}strokeWidth="2.5"/><path d={pth(3,1.5709,4.7123)}fill="none"stroke={AX}strokeWidth="2.5"/><path d={pth(3,4.7125,6)}fill="none"stroke={AX}strokeWidth="2.5"/>{ln(g(1.5708,-3.4),g(1.5708,3.4),ORANGE,1.5,1,"5 4")}{ln(g(4.7124,-3.4),g(4.7124,3.4),T2,1.2,1,"5 4")}{dot(g(3.1416,0),GREEN,6)}
{mt(g(1.5708,3.4).at(0)+5,g(1.5708,3.4).at(1)+4,"π/2",{size:14,anchor:"start",color:ORANGE})}{mt(g(3.1416,0).at(0)+8,g(3.1416,0).at(1)+18,"π",{size:14,anchor:"start",color:GREEN})}
{mt(X,Y0+30,"*y* = tan *x*",{size:18,anchor:"start",bold:true})}{mt(X,Y0+70,"π/2 is 90°:  cos 90° = 0,  undefined",{size:16,anchor:"start",color:ORANGE})}{mt(X,Y0+96,"π is 180°:  tan π = 0/(−1) = 0",{size:16,anchor:"start",color:GREEN})}{mt(X,Y0+136,"not continuous at π/2,  continuous at π",{size:17,anchor:"start",bold:true})}</g>:null}
</g></g>)}`,
};
