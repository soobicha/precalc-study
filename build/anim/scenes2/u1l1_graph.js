const XY=require('../xy.js');
module.exports = {
  id: 'u1l1_graph', body: 300,
  caps: [
    'The line is $y~=~f(x)$ and the parabola is $y~=~g(x)$. Find $g(f(−4))$: inside first, so start with $f$ at $−4$.',
    'Go to $x~=~−4$ on the horizontal axis and move down to the line. The red bar is the height: $f(−4)~=~−1$.',
    'The key move: that $−1$ was a height, read on the vertical axis. As the next input it must go on the horizontal axis, at $x~=~−1$.',
    'From $x~=~−1$ move up to the parabola. The red bar is the height $g(−1)~=~2$. So $g(f(−4))~=~2$.',
  ],
  consts: XY(210,"Y0+150",34,-5,4,-2,3,{skipX:[-4,-3,-1],skipY:[-1,1,2]})+`
function pb(a,b){let s="";for(let i=0;i<=40;i++){const x=a+(b-a)*i/40;const y=(x-1)*(x-1)-2;s=s+(i?"L":"M")+g(x,y).at(0).toFixed(1)+" "+g(x,y).at(1).toFixed(1)}return s}`,
  scene: `function scene(p){const u1=seg(p,1),u2=seg(p,2),u3=seg(p,3);const X=392;const an=-Math.PI/2-u2*Math.PI/2;return(<g>{grid()}
{ln(g(-5,-1.5),g(4,3),GREEN,3)}<path d={pb(-1.2,3.2)}fill="none"stroke={PURPLE}strokeWidth="3"/>
{mt(g(2.55,2.75).at(0),g(2.55,2.75).at(1),"*f*",{size:16,color:GREEN,bold:true})}{mt(g(3.35,1.9).at(0),g(3.35,1.9).at(1),"*g*",{size:16,color:PURPLE,bold:true,anchor:"start"})}
{mt(g(-4,0.3).at(0),g(-4,0.3).at(1),"−4",{size:13,color:AX,bold:true})}
{mt(X,Y0+36,"*g*(*f*(−4))",{size:19,anchor:"start",bold:true})}
{p>0?<g opacity={fade(p,1)}>{ln(g(-4,0),g(-4,-u1),RED,5)}{dot(g(-4,-u1),RED,5)}{mt(X,Y0+80,"inside:  *f*(−4) = −1",{size:16,anchor:"start",color:RED})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{ln(g(-4,-1),g(0,-1),GRAY,1.5,1,"5 4")}{mt(g(-0.15,-1.5).at(0),g(-0.15,-1.5).at(1),"−1",{size:13,color:RED,anchor:"end",bold:true})}
{dot(g(Math.cos(an),Math.sin(an)),ORANGE,6)}{u2>0.02?<path d={"M"+g(0,-1).at(0)+" "+g(0,-1).at(1)+" A "+34+" "+34+" 0 0 1 "+g(Math.cos(an),Math.sin(an)).at(0).toFixed(1)+" "+g(Math.cos(an),Math.sin(an)).at(1).toFixed(1)}fill="none"stroke={ORANGE}strokeWidth="2"strokeDasharray="4 3"/>:null}
{u2>0.98?<g>{ln(g(0,0),g(-1,0),BLUE,5)}{mt(g(-1.1,-0.55).at(0),g(-1.1,-0.55).at(1),"−1",{size:13,color:BLUE,bold:true,anchor:"end"})}</g>:null}
{mt(X,Y0+120,"height −1 becomes input −1",{size:16,anchor:"start",color:ORANGE})}{mt(X,Y0+146,"(vertical axis to horizontal axis)",{size:14,anchor:"start",color:T2})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{ln(g(-1,0),g(-1,2*u3),RED,5)}{dot(g(-1,2*u3),RED,5)}{u3>0.98?mt(g(-0.8,2.3).at(0),g(-0.8,2.3).at(1),"2",{size:14,color:RED,bold:true,anchor:"start"}):null}
{mt(X,Y0+190,"outside:  *g*(−1) = 2",{size:16,anchor:"start",color:RED})}{p>2.99?mt(X,Y0+232,"so  *g*(*f*(−4)) = 2",{size:19,anchor:"start",bold:true}):null}</g>:null}
</g>)}`,
};
