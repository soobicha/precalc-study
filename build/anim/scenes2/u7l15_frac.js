const MAT=require('../mat.js');
module.exports = {
  id: 'u7l15_frac', iv: true, body: 300,
  consts: MAT+`const CW=56,CH=50,AY=Y0+36,FX=92,MX=104,BX=240,R1=340,R2=424;
const W=[[1,"det = 2 · 5 − 3 · 4 = 10 − 12 = −2"],[2,"row 1:  5 · 4 + (−3) · 6 = 20 − 18 = 2"],[2,"row 2:  (−4) · 4 + 2 · 6 = −16 + 12 = −4"],[3,"−1/2 · 2 = −1,   −1/2 · (−4) = 2"],[4,"check: 2(−1) + 3(2) = 4,   4(−1) + 5(2) = 6"]];`,
  caps: [
    'Solve $2x~+~3y~=~4$ and $4x~+~5y~=~6$ with the inverse. The coefficient matrix has rows $2,~3$ and $4,~5$.',
    'The determinant is $2~·~5~−~3~·~4~=~−2$. Keep $1/(−2)$ outside instead of turning every entry into a fraction.',
    'Multiply the whole-number matrix (2 and 5 swapped, 3 and 4 negated) by $b~=~(4,~6)$ first: you get $(2,~−4)$.',
    'Now multiply each entry by $−1/2$. The negative reaches every entry, so both signs flip: $2$ becomes $−1$ and $−4$ becomes~$2$.',
    'Check in both equations: $2(−1)~+~3(2)~=~4$ and $4(−1)~+~5(2)~=~6$. So $x~=~−1$, $y~=~2$.',
  ],
  scene: `function scene(p){return(<g>
{p>0?<g opacity={fade(p,1)}>{mt(FX,AY+CH+8,"−1/2",{size:21,anchor:"end",color:RED,bold:true})}</g>:null}
{brk(MX,AY,CW*2,CH*2)}{p>0?<g opacity={fade(p,1)}>{cells(MX,AY,[[5,-3],[-4,2]],CW,CH,22)}</g>:<g>{cells(MX,AY,[[2,3],[4,5]],CW,CH,22)}</g>}
{mt(MX+CW,AY+CH*2+24,0.5>p?"*A*":"adjugate",{size:15,color:T2})}
{brk(BX,AY,CW,CH*2)}{cells(BX,AY,[[4],[6]],CW,CH,22)}{mt(BX+CW/2,AY+CH*2+24,"*b*",{size:15,color:T2})}
{p>1?<g opacity={fade(p,2)}>{mt(R1-16,AY+CH+8,"=",{size:24})}{mt(R1-36,AY+CH+8,"",{})}{mt(R1+6,AY+CH+8,"−1/2",{size:21,anchor:"start",color:RED,bold:true})}{brk(R1+62,AY,CW,CH*2)}{cells(R1+62,AY,[[2],[-4]],CW,CH,22)}</g>:null}
{p>2?<g opacity={fade(p,3)}>{mt(R2+56,AY+CH+8,"=",{size:24})}{brk(R2+76,AY,CW,CH*2,GREEN)}{mt(R2+76+CW/2,AY+CH/2+8,"−1",{size:22,bold:true,color:GREEN})}{mt(R2+76+CW/2,AY+CH*1.5+8,"2",{size:22,bold:true,color:GREEN})}{mt(R2+76+CW/2,AY+CH*2+24,"*x*, *y*",{size:15,color:T2})}</g>:null}
{W.map((l,j)=><g key={"w"+j}>{p>l.at(0)-1?<g opacity={fade(p,l.at(0))}>{mt(40,Y0+194+24*j,l.at(1),{size:15,anchor:"start",color:j===3?RED:j===4?GREEN:TX})}</g>:null}</g>)}
</g>)}`,
};
