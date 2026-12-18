const MAT=require('../mat.js');
module.exports = {
  id: 'u7l1_addr', iv: true, body: 300,
  consts: MAT+`const X0=110,YT=Y0+50,CW=86,CH=56;const GV=[[4,14,-7],[18,5,13],[-20,4,22]];
function rowAt(p){if(p<=1){return lerp(1,2,ease(p))}if(p<=2){return 2}if(p<=3){return lerp(2,1,ease(p-2))}return lerp(1,4,ease(p-3))}
function colAt(p){if(p<=2){return 1}if(p<=3){return lerp(1,2,ease(p-2))}return lerp(2,1,ease(p-3))}`,
  caps: [
    'Find $g₂,₁$ in the $3 × 3$ matrix $G$. The small numbers are an address, not powers.',
    'The first number is the row. Start at row~1 and go down to row~2.',
    'The second number is the column. Row~2 meets column~1 at $18$, so $g₂,₁ = 18$.',
    'Swap the numbers and you land somewhere else: $g₁,₂$ is row~1, column~2, which is $14$, not $18$.',
    'There is no $g₄,₁$: $G$ has only $3$ rows. The first number can never be more than the number of rows.',
  ],
  scene: `function scene(p){const W=CW*3,Hh=CH*3;const r=rowAt(p),c=colAt(p);
const bx=1.85>p?0:2.15>p?1:2.85>p?0:3.15>p?2:3.85>p?0:3;
return(<g>
{p>0?<g opacity={fade(p,1)}>{band(X0+4,YT+CH*(r-1)+4,W-8,CH-8,BLUE,0.22)}</g>:null}
{p>1?<g opacity={fade(p,2)}>{band(X0+CW*(c-1)+4,YT+4,CW-8,(p>3?CH*4:Hh)-8,RED,0.2)}</g>:null}
{[1,2,3].map(k=><g key={"rl"+k}>{mt(X0-24,YT+CH*(k-1)+CH/2+6,String(k),{size:17,bold:true,color:BLUE})}</g>)}
{[1,2,3].map(k=><g key={"cl"+k}>{mt(X0+CW*(k-1)+CW/2,YT-14,String(k),{size:17,bold:true,color:RED})}</g>)}
{brk(X0,YT,W,Hh)}{cells(X0,YT,GV,CW,CH,22)}
{mt(X0-60,YT+Hh/2+7,"*G* =",{size:22,anchor:"end"})}
{p>3?<g opacity={fade(p,4)}><rect x={X0+4} y={YT+Hh+4} width={W-8} height={CH-8} rx="6" fill="none" stroke={RED} strokeWidth="2" strokeDasharray="6 5"/>{mt(X0-24,YT+Hh+CH/2+6,"4",{size:17,bold:true,color:RED})}{mt(X0+W/2,YT+Hh+CH/2+6,"no row 4",{size:16,bold:true,color:RED})}</g>:null}
{bx===1?<rect x={X0+6} y={YT+CH+6} width={CW-12} height={CH-12} rx="5" fill="none" stroke={TX} strokeWidth="3"/>:null}
{bx===2?<rect x={X0+CW+6} y={YT+6} width={CW-12} height={CH-12} rx="5" fill="none" stroke={TX} strokeWidth="3"/>:null}
{mt(470,Y0+50,"find  *g*₂,₁",{size:24,anchor:"start"})}
{p>0?<g opacity={fade(p,1)}>{mt(470,Y0+86,"first number 2: row 2",{size:18,color:BLUE,anchor:"start"})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{mt(470,Y0+114,"second number 1: column 1",{size:18,color:RED,anchor:"start"})}{mt(470,Y0+148,"*g*₂,₁ = 18",{size:22,bold:true,anchor:"start"})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{mt(470,Y0+190,"*g*₁,₂ = 14 (row 1, column 2)",{size:18,color:ORANGE,anchor:"start"})}</g>:null}
{p>3?<g opacity={fade(p,4)}>{mt(470,Y0+232,"*g*₄,₁: *G* has only 3 rows",{size:18,color:RED,anchor:"start"})}</g>:null}
</g>)}`,
};
