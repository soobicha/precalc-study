const MAT=require('../mat.js');
module.exports = {
  id: 'u7l15_many', iv: true, body: 300,
  consts: MAT+`const CW=56,CH=50,AY=Y0+44,IX=40,BX=200,RX=440;
const BS=[[-1,0],[1,1],[4,2]],XS=[[-2,1],[-3,2],[-2,2]];
const W=["(2)(−1) + (−5)(0) = −2,   (−1)(−1) + 3(0) = 1","2(1) + (−5)(1) = −3,   (−1)(1) + 3(1) = 2","2(4) + (−5)(2) = −2,   (−1)(4) + 3(2) = 2"];`,
  caps: [
    'Same coefficients, new right-hand sides. Find $A⁻¹$ once: rows $2,~−5$~and~$−1,~3$.',
    'First $b~=~(−1,~0)$: $A⁻¹b~=~(−2,~1)$, so $x~=~−2$, $y~=~1$.',
    'Next $b~=~(1,~1)$: only the multiplication is new. $A⁻¹b~=~(−3,~2)$.',
    'Then $b~=~(4,~2)$: $A⁻¹b~=~(−2,~2)$. Side by side, each column of the product is one answer.',
  ],
  scene: `function scene(p){const ci=Math.min(3,Math.max(0,Math.ceil(p-0.001)));return(<g>
{brk(IX,AY,CW*2,CH*2,RED)}{cells(IX,AY,[[2,-5],[-1,3]],CW,CH,22)}{mt(IX+CW,AY+CH*2+24,"*A*⁻¹ (found once)",{size:15,color:RED})}
{brk(BX,AY,CW*3,CH*2)}{mt(BX+CW*1.5,AY+CH*2+24,"right-hand sides *b*",{size:15,color:T2})}
{mt(RX-20,AY+CH+8,"=",{size:24})}{brk(RX,AY,CW*3,CH*2,GREEN)}{mt(RX+CW*1.5,AY+CH*2+24,"answers (*x*, *y*)",{size:15,color:GREEN})}
{ci>0?<g>{band(BX+CW*(ci-1)+4,AY+4,CW-8,CH*2-8,ORANGE,0.18)}{band(RX+CW*(ci-1)+4,AY+4,CW-8,CH*2-8,ORANGE,0.18)}</g>:null}
{BS.map((b,k)=><g key={"b"+k}>{p>k?<g opacity={fade(p,k+1)}>{mt(BX+CW*k+CW/2,AY+CH/2+8,String(b.at(0)).replace("-","−"),{size:22})}{mt(BX+CW*k+CW/2,AY+CH*1.5+8,String(b.at(1)).replace("-","−"),{size:22})}</g>:null}</g>)}
{XS.map((b,k)=><g key={"x"+k}>{p>k+0.3?<g opacity={fade(p-0.3,k+1)}>{mt(RX+CW*k+CW/2,AY+CH/2+8,String(b.at(0)).replace("-","−"),{size:22,bold:true,color:GREEN})}{mt(RX+CW*k+CW/2,AY+CH*1.5+8,String(b.at(1)).replace("-","−"),{size:22,bold:true,color:GREEN})}</g>:null}</g>)}
{W.map((l,j)=><g key={"w"+j}>{p>j?<g opacity={fade(p,j+1)}>{mt(40,Y0+212+26*j,"column "+(j+1)+":  "+l,{size:15,anchor:"start",color:ci===j+1?TX:T2})}</g>:null}</g>)}
</g>)}`,
};
