module.exports = {
  id: 'u10l5_trig', body: 320, circle: true,
  caps: [
    'On the unit circle, cos~$x$ is the horizontal coordinate (blue) and sin~$x$ the vertical one (red). tan~$x$~=~sin~$x$/cos~$x$, the slope of the ray.',
    'Turn to $π/3$ radians, which is $60°$. The horizontal bar is the short one: cos~$(π/3)~=~½$, sin~$(π/3)~=~√3/2$. So sec~$(π/3)~=~1/½~=~2$.',
    'Turn on toward $π/2$ ($90°$), not $π$ ($180°$). Blue shrinks to $0$, red heads for $1$, so tan heads for $1/0$ and blows up: no limit at $π/2$.',
    'Keep going to $π$ ($180°$). Now sin~$π~=~0$ and cos~$π~=~−1$, so tan~$π$~=~$0/(−1)~=~0$. The bottom is not $0$, so the limit is $0$.',
  ],
  consts: `const CX=190,CY=Y0+175,R=110;const H2=Math.PI/2,T3=Math.PI/3;
function ang(p){if(1>=p){return T3*seg(p,1)}if(2>=p){return T3+(H2-T3)*(1-Math.pow(10,-2.5*seg(p,2)))}return H2-(H2-T3)*Math.pow(10,-2.5)+(Math.PI-H2+(H2-T3)*Math.pow(10,-2.5))*seg(p,3)}
function fm(v){return (Math.abs(v)>9999?(v>0?"over 9999":"under −9999"):v.toFixed(3).replace("-0.000","0.000").replace("-","−"))}`,
  scene: `function scene(p){const a=ang(p);const c=Math.cos(a),s=Math.sin(a);const t=s/c;const X=390;const tl=Math.max(-1.25,Math.min(1.35,t));const deg=a*180/Math.PI;return(<g>{axes(R*1.3)}
{ln([CX+R,CY-R*1.35],[CX+R,CY+R*1.25],AX,1.2,0.8,"5 4")}{mt(CX+R+6,CY+R*1.25,"*x* = 1",{size:14,color:T2,anchor:"start"})}
{p>0?<g>{wedge(30,0,a,GREEN,0.22)}{turn(36,0,a,GREEN)}</g>:null}
{ln([CX,CY],[CX+R*c,CY],BLUE,7)}{ln([CX+R*c,CY],[CX+R*c,CY-R*s],RED,7)}
{ray(a,TX,2.5,1,R)}
{Math.abs(c)>0.02?<g>{ln([CX,CY],[CX+R,CY-R*tl],TX,1.6,0.85,"2 5")}{Math.abs(t)<1.35?dot([CX+R,CY-R*t],ORANGE,6):null}</g>:null}
{mt(X,Y0+30,"*x* = "+a.toFixed(4)+" radians  ("+deg.toFixed(2)+"°)",{size:17,anchor:"start"})}
{mt(X,Y0+62,"cos *x* = "+fm(c),{size:17,anchor:"start",color:BLUE})}{mt(X,Y0+90,"sin *x* = "+fm(s),{size:17,anchor:"start",color:RED})}
{mt(X,Y0+118,"tan *x* = sin *x* / cos *x* = "+fm(t),{size:17,anchor:"start",color:ORANGE})}
{p>=1&&2.001>p?<g>{mt(X,Y0+160,"at *π*/3 = 60°:  cos = ½ (short),  sin = √3/2",{size:16,anchor:"start",op:fade(p,1)})}{mt(X,Y0+184,"sec(*π*/3) = 1/cos = 1/½ = 2",{size:16,anchor:"start",bold:true,op:fade(p,1)})}</g>:null}
{p>1&&2.001>p?<g opacity={fade(p,2)}>{mt(X,Y0+226,"toward *π*/2 = 90°:  cos heads for 0",{size:16,anchor:"start",color:RED})}{mt(X,Y0+250,"tan heads for 1/0:  no limit at *π*/2",{size:16,anchor:"start",color:RED,bold:true})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{mt(X,Y0+226,"at *π* = 180°:  tan *π* = 0/(−1) = 0",{size:17,anchor:"start",color:GREEN,bold:true})}{mt(X,Y0+250,"the bottom is −1, not 0, so the limit is 0",{size:16,anchor:"start",color:GREEN})}</g>:null}
</g>)}`,
};
