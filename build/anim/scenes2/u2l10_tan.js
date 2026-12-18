module.exports = {
  id: 'u2l10_tan', body: 330, circle: true,
  caps: [
    'Find tan$(13π/12)$, that is tan~$195°$. Tangent is the slope of the ray. $13$ twelfths is not $2 + 3$, $2 + 4$ or $3 + 4$, so try a difference.',
    'Turn to $5π/4 = 15π/12$ ($225°$): half a turn plus $π/4$. This ray lies on the same line as the $π/4$ ray, so the slope is the same: tan~$5π/4 = 1$.',
    'Turn back $π/6 = 2π/12$ ($30°$). We land at $13π/12$ ($195°$): half a turn plus $π/12$ ($15°$), just below the left half of the *x*-axis.',
    'tan$(5π/4 − π/6) = (1 − 1/√3)/(1 + 1/√3) = (√3 − 1)/(√3 + 1) ≈ 0.268$. The dotted line hits *x*~$= 1$ at height $0.268$: the slope.',
  ],
  consts: `const CX=200,CY=Y0+180,R=120,F=5*Math.PI/4,S6=Math.PI/6;`,
  scene: `function scene(p){const X=420;const a=p<=1?F*seg(p,1):F-S6*seg(p,2);const f1=fade(p,1),f2=fade(p,2),f3=fade(p,3);const ty=CY-R*Math.tan(a);return(<g>{axes(R*1.2)}
{ln([CX+R,CY-R*1.3],[CX+R,CY+R*1.2],AX,1.2,0.8,"5 4")}{mt(CX+R+6,CY+R*1.2,"*x* = 1",{size:15,color:T2,anchor:"start"})}
{p>0?<g>{wedge(36,0,p<=1?a:F,GREEN,0.25)}{turn(42,0,p<=1?a:F,GREEN)}{ray(a,p>1?ORANGE:GREEN,3,1,R)}</g>:null}
{p>1?<g>{wedge(64,a,F,ORANGE,0.35)}{turn(70,F,a,ORANGE)}{ln([CX,CY],P(F,R),GREEN,1.5,0.6,"4 4")}</g>:null}
{p>=1?<g opacity={f1}>{ln(P(a+Math.PI,R*1.0),P(a,R*1.45),TX,1.6,0.9,"2 5")}{ln(P(a+Math.PI,R),[CX+R,ty],TX,1.6,0.9,"2 5")}{dot([CX+R,ty],ORANGE,6)}</g>:null}
{p>=1&&p<1.05?mt(CX+R+10,ty+5,"1",{size:16,color:ORANGE,anchor:"start"}):null}
{p>2?mt(CX+R+10,ty-8,"0.268",{size:16,color:ORANGE,anchor:"start",op:f3}):null}
{mt(X,Y0+40,"tan 5*π*/4 = 1",{size:17,anchor:"start",op:f1})}{mt(X,Y0+70,"tan *π*/6 = 1/√3 ≈ 0.577",{size:17,anchor:"start",op:f2})}
{mt(X,Y0+130,"tan(5*π*/4 − *π*/6)",{size:17,anchor:"start",op:f3})}{mt(X+20,Y0+160,"= (√3 − 1)/(√3 + 1)",{size:17,anchor:"start",op:f3})}{mt(X+20,Y0+195,"≈ 0.268",{size:18,bold:true,anchor:"start",op:f3})}</g>)}`,
};
