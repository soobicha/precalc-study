const MAT=require('../mat.js');
module.exports = {
  id: 'u7l1_dims', iv: true, body: 300,
  consts: MAT+`const X0=80,YT=Y0+50,CW=84,CH=62;const BV=[[-8,-4],[23,12],[18,10]];`,
  caps: [
    'Matrix $B$ from this step. To give its size, count two things, always in the same order.',
    'First count the rows, going down: $1, 2, 3$. $B$ has $3$ rows.',
    'Then count the columns, going across: $1, 2$. $B$ has $2$ columns.',
    'Write rows first: $B$ is a $3 × 2$ matrix, read “three by two”. It has $3~·~2~=~6$ entries.',
    'Lay the same six numbers out in $2$ rows and $3$ columns and you get a $2 × 3$ matrix: short and wide, a different shape.',
  ],
  scene: `function scene(p){const W=CW*2,Hh=CH*3;const q1=Math.min(1,Math.max(0,p));const q2=Math.min(1,Math.max(0,p-1));const fr=1-ease(p-1),fc=1-ease(p-2);
return(<g>
{[0,1,2].map(k=><g key={"rb"+k}>{band(X0+4,YT+CH*k+4,W-8,CH-8,BLUE,0.2*fr*Math.min(1,Math.max(0,(q1*3-k)*2)))}{p>0?<g opacity={Math.min(1,Math.max(0,(q1*3-k)*2))}>{mt(X0-22,YT+CH*k+CH/2+6,String(k+1),{size:18,bold:true,color:BLUE})}</g>:null}</g>)}
{[0,1].map(k=><g key={"cb"+k}>{band(X0+CW*k+4,YT+4,CW-8,Hh-8,RED,0.2*fc*Math.min(1,Math.max(0,(q2*2-k)*2)))}{p>1?<g opacity={Math.min(1,Math.max(0,(q2*2-k)*2))}>{mt(X0+CW*k+CW/2,YT-14,String(k+1),{size:18,bold:true,color:RED})}</g>:null}</g>)}
{brk(X0,YT,W,Hh)}{cells(X0,YT,BV,CW,CH,22)}
{mt(X0+W/2,YT+Hh+40,"*B*",{size:22})}
{p>0?<g opacity={fade(p,1)}>{mt(330,Y0+44,"3 rows (count down)",{size:19,color:BLUE,anchor:"start"})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{mt(330,Y0+74,"2 columns (count across)",{size:19,color:RED,anchor:"start"})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{mt(330,Y0+118,"3 × 2",{size:30,bold:true,anchor:"start"})}{mt(420,Y0+118,"rows first",{size:16,color:T2,anchor:"start"})}</g>:null}
{p>3?<g opacity={fade(p,4)}>{brk(420,Y0+146,CW*3,52*2)}{cells(420,Y0+146,[[-8,23,18],[-4,12,10]],CW,52,22)}{mt(420+CW*1.5,Y0+146+104+28,"2 × 3: not the same as 3 × 2",{size:16,bold:true,color:ORANGE})}</g>:null}
</g>)}`,
};
