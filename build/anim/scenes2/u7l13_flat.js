const XY=require('../xy.js');
module.exports = {
  id: 'u7l13_flat', iv: true, body: 300,
  consts: XY(70,"Y0+196",34,-1,7,-2,4,{skipX:[1,2,3,4,5,6],skipY:[-1,1,2,3]})+`
function M(p){const u=ease(p);return [lerp(1,2,u),lerp(0,4,u),lerp(0,1,u),lerp(1,2,u)]}
function Q(m,x,y){return g(m.at(0)*x+m.at(1)*y,m.at(2)*x+m.at(3)*y)}
const PT=[[2,-1,PURPLE],[0,0,PURPLE],[3,0,ORANGE],[1,1,ORANGE]];`,
  caps: [
    '$B$ has columns $(2,~1)$ and $(4,~2)$. Watch the unit square and four marked points.',
    'Apply $B$. Both columns lie on one line, so the whole plane folds onto that line. The square becomes a segment: area~0.',
    '$(2,~−1)$ and $(0,~0)$ both land on $(0,~0)$. $(3,~0)$ and $(1,~1)$ both land on $(6,~3)$.',
    'To undo $B$, where should $(6,~3)$ go back to: $(3,~0)$ or $(1,~1)$? No answer works, so $B$ has no inverse.',
  ],
  scene: `function scene(p){const m=M(Math.min(p,1));const O=g(0,0);const pts=[Q(m,0,0),Q(m,1,0),Q(m,1,1),Q(m,0,1)];return(<g>
{grid()}
{p>0.5?<g opacity={fade(p-.5,1)}>{ln(g(-1,-0.5),g(7.4,3.7),GRAY,1.5,1,"6 5")}</g>:null}
{poly(pts,GREEN,0.2,GREEN)}
{arr(O,Q(m,1,0),BLUE,4.5)}{arr(O,Q(m,0,1),RED,4.5)}
{p>2?<g opacity={fade(p,3)}>{PT.map((q,k)=><g key={"g"+k}>{dot(g(q.at(0),q.at(1)),q.at(2),5,0.35)}</g>)}{ln(g(6,3),g(3,0.1),GRAY,1.5,1,"4 4")}{ln(g(6,3),g(1.1,1),GRAY,1.5,1,"4 4")}{mt(g(1,1).at(0),g(1,1).at(1)-18,"(1, 1)?",{size:14,bold:true,color:ORANGE})}{mt(g(3,0).at(0),g(3,0).at(1)+20,"(3, 0)?",{size:14,bold:true,color:ORANGE})}</g>:null}
{PT.map((q,k)=><g key={"p"+k}>{dot(Q(m,q.at(0),q.at(1)),q.at(2),k===1?7:5)}</g>)}
{0.3>p?<g>{mt(g(2,-1).at(0)+8,g(2,-1).at(1)+16,"(2, −1)",{size:13,color:PURPLE,anchor:"start"})}{mt(g(3,0).at(0)+6,g(3,0).at(1)+16,"(3, 0)",{size:13,color:ORANGE,anchor:"start"})}{mt(g(1,1).at(0)+8,g(1,1).at(1)-8,"(1, 1)",{size:13,color:ORANGE,anchor:"start"})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{mt(g(6,3).at(0)+10,g(6,3).at(1)+20,"(6, 3)",{size:14,bold:true,color:ORANGE,anchor:"start"})}{mt(g(0,0).at(0)+8,g(0,0).at(1)+30,"(0, 0)",{size:14,bold:true,color:PURPLE,anchor:"start"})}</g>:null}
{p>0?<g opacity={fade(p,1)}>{mt(440,Y0+40,"det *B* = 2 · 2 − 4 · 1 = 0",{size:17,anchor:"start"})}{mt(440,Y0+66,"area 0: flattened onto a line",{size:15,color:T2,anchor:"start"})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{mt(440,Y0+120,"*B*(2, −1) = (0, 0) = *B*(0, 0)",{size:16,color:PURPLE,anchor:"start"})}{mt(440,Y0+150,"*B*(3, 0) = (6, 3) = *B*(1, 1)",{size:16,color:ORANGE,anchor:"start"})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{mt(440,Y0+210,"two inputs share an output,",{size:16,anchor:"start"})}{mt(440,Y0+236,"so nothing can undo *B*:",{size:16,anchor:"start"})}{mt(440,Y0+266,"no inverse",{size:19,bold:true,color:RED,anchor:"start"})}</g>:null}
</g>)}`,
};
