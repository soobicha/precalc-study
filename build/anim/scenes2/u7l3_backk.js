const MAT=require('../mat.js');
module.exports = {
  id: 'u7l3_backk', iv: true, body: 300,
  consts: MAT+`const LX=90,RX=330,MY=Y0+54,CW=80,CH=66;const LV=[[2,-5],[0,4]],RV=[[-6,15],[0,-12]];const HL=[[0,0],[0,0],[0,1],[1,1],[1,0]];const HC=[TX,ORANGE,GREEN,GREEN,GRAY];`,
  caps: [
    'Which scalar $k$ turns the left matrix into the right one? Compare entries in matching places.',
    'Use a nonzero pair: $k · 2 = −6$, so $k = −3$.',
    'Check the next pair: $(−3) · (−5) = 15$. It matches.',
    'And the last nonzero pair: $(−3) · 4 = −12$. It matches too, so $k = −3$.',
    'The $0$ entries agree for any $k$, because $k · 0 = 0$. They cannot tell you $k$.',
  ],
  scene: `function scene(p){const st=Math.min(4,Math.max(0,Math.round(p)));const h=HL.at(st),r=h.at(0),c=h.at(1),hc=HC.at(st);
return(<g>
{st>0?<g>{band(LX+CW*c+6,MY+CH*r+6,CW-12,CH-12,hc,0.25)}{band(RX+CW*c+6,MY+CH*r+6,CW-12,CH-12,hc,0.25)}</g>:null}
{mt(LX-14,MY+CH+8,"*k*",{size:28,anchor:"end"})}
{brk(LX,MY,CW*2,CH*2)}{cells(LX,MY,LV,CW,CH,24)}
{mt(RX-40,MY+CH+8,"=",{size:28})}
{brk(RX,MY,CW*2,CH*2)}{cells(RX,MY,RV,CW,CH,24)}
{p>0?<g opacity={fade(p,1)}>{mt(540,Y0+60,"*k* · 2 = −6",{size:20,color:ORANGE,anchor:"start"})}{mt(540,Y0+92,"*k* = −3",{size:24,bold:true,color:ORANGE,anchor:"start"})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{mt(540,Y0+136,"(−3)(−5) = 15 ✓",{size:19,color:GREEN,anchor:"start"})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{mt(540,Y0+168,"(−3)(4) = −12 ✓",{size:19,color:GREEN,anchor:"start"})}</g>:null}
{p>3?<g opacity={fade(p,4)}>{mt(540,Y0+210,"*k* · 0 = 0 for every *k*",{size:18,color:T2,anchor:"start"})}{mt(540,Y0+236,"no information",{size:16,color:T2,anchor:"start"})}</g>:null}
</g>)}`,
};
