const MAT=require('../mat.js');
module.exports = {
  id: 'u7l10_fill', iv: true, body: 300,
  consts: MAT+`const AXp=40,BXp=230,RXp=470,MY=Y0+30,CW=58,CH=48;
const AV=[[3,-1],[2,4]],BV=[[1,5],[-2,0]],RV=[[5,15],[-6,10]];
const WK=["row 1 with column 1:  (3, −1) · (1, −2) = 3 · 1 + (−1)(−2) = 3 + 2 = 5","row 1 with column 2:  (3, −1) · (5, 0) = 3 · 5 + (−1) · 0 = 15","row 2 with column 1:  (2, 4) · (1, −2) = 2 · 1 + 4 · (−2) = 2 − 8 = −6","row 2 with column 2:  (2, 4) · (5, 0) = 2 · 5 + 4 · 0 = 10"];
function sg(v){return String(v).replace("-","−")}`,
  caps: [
    'Each entry of $AB$ has an address: row $i$, column $j$. The row number picks a row of $A$; the column number picks a column of $B$.',
    'Row 1, column 1: row 1 of $A$ with column 1 of $B$. Watch the sign: $(−1)(−2)~=~+2$, so the entry is $3 + 2 = 5$, not $3 − 2$.',
    'Row 1, column 2: the same row of $A$, the next column of $B$. $3~·~5~+~(−1)~·~0~=~15$.',
    'Row 2, column 1: $2 · 1 + 4 · (−2) = 2 − 8 = −6$.',
    'Row 2, column 2: $2 · 5 + 4 · 0 = 10$. All four entries done: $AB$ has rows $5,~15$ and $−6,~10$.',
  ],
  scene: `function scene(p){const k=Math.ceil(p-0.001);const act=p>0;const ri=k>2?1:0,cj=(k===2||k===4)?1:0;return(<g>
{act?<g>{band(AXp+4,MY+CH*ri+4,CW*2-8,CH-8,BLUE,0.16)}{band(BXp+CW*cj+6,MY+4,CW-12,CH*2-8,RED,0.16)}{band(RXp+CW*cj+6,MY+CH*ri+4,CW-12,CH-8,PURPLE,0.16)}</g>:null}
{brk(AXp,MY,CW*2,CH*2)}{cells(AXp,MY,AV,CW,CH,22)}{mt(AXp+CW,MY+CH*2+28,"*A*",{size:18})}
{brk(BXp,MY,CW*2,CH*2)}{cells(BXp,MY,BV,CW,CH,22)}{mt(BXp+CW,MY+CH*2+28,"*B*",{size:18})}
{mt((RXp+BXp+CW*2)/2,MY+CH+8,"=",{size:24})}
{brk(RXp,MY,CW*2,CH*2)}{mt(RXp+CW,MY+CH*2+28,"*AB*",{size:18})}
{RV.map((row,i)=><g key={"r"+i}>{row.map((v,j)=><g key={"c"+j}>{p>i*2+j?<g opacity={fade(p,i*2+j+1)}>{mt(RXp+CW*j+CW/2,MY+CH*i+CH/2+8,sg(v),{size:22,bold:true,color:PURPLE})}</g>:null}</g>)}</g>)}
{act?<g>{mt(40,Y0+210,WK.at(Math.max(0,k-1)),{size:17,anchor:"start"})}</g>:null}
{p>0&&1.5>p?<g opacity={fade(p,1)}>{mt(40,Y0+246,"(−1)(−2) = +2: a negative times a negative is positive",{size:16,anchor:"start",color:GREEN,bold:true})}</g>:null}
{act?<g>{mt(40,Y0+280,"blue: row "+(ri+1)+" of A",{size:14,anchor:"start",color:BLUE})}{mt(220,Y0+280,"red: column "+(cj+1)+" of B",{size:14,anchor:"start",color:RED})}{mt(400,Y0+280,"purple: row "+(ri+1)+", column "+(cj+1)+" of AB",{size:14,anchor:"start",color:PURPLE})}</g>:null}
</g>)}`,
};
