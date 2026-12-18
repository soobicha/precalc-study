const XY=require('../xy.js');
module.exports = {
  id: 'u7l15_there', iv: true, body: 300,
  consts: XY(70,"Y0+236",44,-1,6,-1,4,{skipX:[1,3,4,6],skipY:[2,4]})+`
function qp(A,B,bend,t){const mx=(A.at(0)+B.at(0))/2,my=(A.at(1)+B.at(1))/2,dx=B.at(0)-A.at(0),dy=B.at(1)-A.at(1);const cx=mx-dy*bend,cy=my+dx*bend;return [(1-t)*(1-t)*A.at(0)+2*(1-t)*t*cx+t*t*B.at(0),(1-t)*(1-t)*A.at(1)+2*(1-t)*t*cy+t*t*B.at(1)]}
function curve(A,B,c,bend,dsh){const mx=(A.at(0)+B.at(0))/2,my=(A.at(1)+B.at(1))/2,dx=B.at(0)-A.at(0),dy=B.at(1)-A.at(1);const cx=mx-dy*bend,cy=my+dx*bend;const t=0.86;const ex=(1-t)*(1-t)*A.at(0)+2*(1-t)*t*cx+t*t*B.at(0),ey=(1-t)*(1-t)*A.at(1)+2*(1-t)*t*cy+t*t*B.at(1);return <g><path d={"M "+A.at(0)+" "+A.at(1)+" Q "+cx+" "+cy+" "+ex+" "+ey} fill="none" stroke={c} strokeWidth="2.5" strokeDasharray={dsh||"none"}/>{arr([ex-(B.at(0)-ex)*0.2,ey-(B.at(1)-ey)*0.2],B,c,2.5)}</g>}`,
  caps: [
    'Solve $2x~+~y~=~5$ and $x~+~y~=~3$. The matrix $A$ sends the unknown point $x$ to the known point $b~=~(5,~3)$.',
    'For $3x~=~12$ you multiply by $3⁻¹~=~1/3$. Here you multiply by $A⁻¹$: det~1, so $A⁻¹$ has rows $1,~−1$ and $−1,~2$.',
    'Run $A⁻¹$ on $b$: $(1~·~5~+~(−1)~·~3,~(−1)~·~5~+~2~·~3)~=~(5~−~3,~−5~+~6)~=~(2,~1)$. The point travels back to $x$.',
    'Check by running $A$ forward from $(2,~1)$: $2(2)~+~1~=~5$ and $2~+~1~=~3$. So $x~=~2$, $y~=~1$.',
  ],
  scene: `function scene(p){const u=seg(p,2);const B=g(5,3),X=g(2,1);const P=qp(B,X,0.35,u);return(<g>
{grid()}
{dot(B,PURPLE,7)}{mt(B.at(0)+10,B.at(1)-10,"*b* = (5, 3)",{size:16,bold:true,color:PURPLE,anchor:"start"})}
{1.5>p?<g>{mt(X.at(0)-12,X.at(1)-6,"?",{size:26,bold:true,color:T2,anchor:"end"})}{mt(X.at(0),X.at(1)+30,"*x* unknown",{size:14,color:T2})}</g>:null}
{1.6>p?<g opacity={1>p?1:1-fade(p-0.6,2)}>{curve(X,B,GRAY,0.35,"5 4")}{mt(g(4.9,1.4).at(0),g(4.9,1.4).at(1),"*A*",{size:18,bold:true,color:GRAY,anchor:"start"})}</g>:null}
{p>1?<g>{curve(B,X,RED,0.35)}{mt(g(2.3,2.9).at(0),g(2.3,2.9).at(1),"*A*⁻¹",{size:18,bold:true,color:RED})}</g>:null}
{p>1?dot(P,GREEN,7):null}
{p>1.9?<g opacity={fade(p,2)}>{mt(X.at(0)-10,X.at(1)+24,"*x* = (2, 1)",{size:16,bold:true,color:GREEN,anchor:"end"})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{curve(X,B,GREEN,0.35)}{mt(g(4.9,1.4).at(0),g(4.9,1.4).at(1),"*A*",{size:18,bold:true,color:GREEN,anchor:"start"})}{mt(430,Y0+240,"check: *A*(2, 1) = (2 · 2 + 1, 2 + 1)",{size:16,anchor:"start",color:GREEN})}{mt(470,Y0+266,"= (5, 3) = *b*",{size:16,anchor:"start",color:GREEN,bold:true})}</g>:null}
{p>0?<g opacity={fade(p,1)}>{mt(430,Y0+30,"3*x* = 12",{size:17,anchor:"start"})}{mt(430,Y0+56,"*x* = 3⁻¹ · 12 = 4",{size:17,anchor:"start"})}{mt(590,Y0+30,"*Ax* = *b*",{size:17,anchor:"start"})}{mt(590,Y0+56,"*x* = *A*⁻¹*b*",{size:17,anchor:"start",bold:true,color:RED})}{mt(590,Y0+82,"(*A*⁻¹ on the left)",{size:14,anchor:"start",color:T2})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{mt(430,Y0+130,"*A*⁻¹*b* = (1 · 5 + (−1) · 3,",{size:16,anchor:"start"})}{mt(470,Y0+156,"(−1) · 5 + 2 · 3)",{size:16,anchor:"start"})}{mt(430,Y0+184,"= (2, 1)",{size:17,anchor:"start",bold:true,color:GREEN})}</g>:null}
</g>)}`,
};
