module.exports = {
  id: 'u9l4_gapavg', body: 300,
  consts: `const GX0=80,GXZ=200,GX1=680,GLY=Y0+70;`,
  scene: `function scene(p){const a1=fade(p,1),a2=fade(p,2),a3=fade(p,3),a4=fade(p,4);const u=seg(p,1);return(<g>
{ln([GX0-20,GLY],[GX1+20,GLY],AX,2)}
{dot([GX0,GLY],BLUE,6)}{dot([GXZ,GLY],AX,4)}{dot([GX1,GLY],BLUE,6)}
{mt(GX0,GLY+28,"−50",{size:17,bold:true,color:BLUE})}{mt(GXZ,GLY+28,"0",{size:17})}{mt(GX1,GLY+28,"2044",{size:17,bold:true,color:BLUE})}{mt(GX1+20,GLY-50,"(not to scale)",{size:13,color:T2,anchor:"end"})}
{p>0?<g opacity={a1}>{ln([GX0,GLY-20],[lerp(GX0,GXZ,Math.min(1,u*3)),GLY-20],ORANGE,5)}{ln([GXZ,GLY-20],[lerp(GXZ,GX1,Math.max(0,(u-0.33)*1.5)),GLY-20],ORANGE,5)}{mt((GX0+GXZ)/2,GLY-30,"50",{size:15,color:ORANGE,bold:true})}{mt((GXZ+GX1)/2,GLY-30,"2044",{size:15,color:ORANGE,bold:true})}
{mt(40,Y0+140,"gap (subtract):  2044 − (−50) = 2044 + 50 = 2094",{size:18,anchor:"start",color:ORANGE})}</g>:null}
{p>1?<g opacity={a2}>{mt(40,Y0+170,"2094 ÷ 6 = 349 steps, so 349 + 1 = 350 terms",{size:18,anchor:"start"})}</g>:null}
{p>2?<g opacity={a3}>{ln([434,GLY-10],[434,GLY+10],GREEN,3)}{mt(434,GLY+28,"997",{size:16,bold:true,color:GREEN})}{mt(40,Y0+210,"average (add):  −50 + 2044 = 1994;  1994 ÷ 2 = 997",{size:18,anchor:"start",color:GREEN})}</g>:null}
{p>3?<g opacity={a4}>{mt(40,Y0+250,"sum = 350 × 997 = 348,950",{size:20,anchor:"start",bold:true,color:GREEN})}{mt(40,Y0+282,"the gap subtracts, the average adds: 2094 vs 1994",{size:17,anchor:"start",color:RED})}</g>:null}
</g>)}`,
  caps: [
    'Find $−50~+~(−44)~+~(−38)~+~…~+~2044$. The terms go up by $6$.',
    'The gap is a distance, so subtract: $2044~−~(−50)~=~2094$. Climb $50$ to reach $0$, then $2044$ more.',
    'In steps of $6$: $2094~÷~6~=~349$ steps, so $350$ terms.',
    'The average is the midpoint, so add the ends: $−50~+~2044~=~1994$, and $1994~÷~2~=~997$.',
    'Sum: $350~×~997~=~348,950$. Don’t mix up $2094$ (gap) and $1994$ (sum of the ends).',
  ],
};
