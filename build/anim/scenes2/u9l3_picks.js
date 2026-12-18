module.exports = {
  id: 'u9l3_picks', body: 300,
  consts: `const BXS=[230,380,530],CXS=[120,290,460,630],COLS=[["xxx"],["xxy","xyx","yxx"],["xyy","yxy","yyx"],["yyy"]],HD=["no *y*","one *y*","two *y*’s","three *y*’s"],TM=["*x*^3^","3*x*^2^*y*","3*xy*^2^","*y*^3^"];
function pk(cx,y,s,op){return <g opacity={op}>{s.split("").map((c,i)=><g key={"c"+i}>{mt(cx-18+18*i,y,"*"+c+"*",{size:20,bold:true,color:c==="y"?ORANGE:BLUE})}</g>)}</g>}`,
  scene: `function scene(p){const a1=fade(p,1),a2=fade(p,2),a3=fade(p,3),a4=fade(p,4);const one=p>0&&2>p;return(<g>
{BXS.map((cx,i)=><g key={"b"+i}>{mt(cx-54,Y0+40,"(",{size:24})}{mt(cx-26,Y0+40,"*x*",{size:22,color:BLUE})}{mt(cx,Y0+40,"+",{size:20})}{mt(cx+26,Y0+40,"*y*",{size:22,color:ORANGE})}{mt(cx+54,Y0+40,")",{size:24})}
{one?<circle cx={i===2?cx+26:cx-26}cy={Y0+33}r="15"fill="none"stroke={GREEN}strokeWidth="2.5"opacity={a1}/>:null}</g>)}
{one?<g opacity={a1}>{mt(380,Y0+100,"one pick:  *x* · *x* · *y* = *x*^2^*y*",{size:20,anchor:"middle",bold:true,color:GREEN})}</g>:null}
{p>1?<g opacity={a2}>{CXS.map((cx,j)=><g key={"col"+j}>{mt(cx,Y0+90,HD.at(j),{size:16,color:T2})}{COLS.at(j).map((s,r)=><g key={"r"+r}>{pk(cx,Y0+122+28*r,s,1)}</g>)}</g>)}{mt(205,Y0+222,"2 × 2 × 2 = 8 picks in all",{size:15,color:T2})}</g>:null}
{p>2?<g opacity={a3}>{CXS.map((cx,j)=><g key={"t"+j}>{mt(cx,Y0+252,TM.at(j),{size:20,bold:true})}</g>)}{mt(205,Y0+252,"+",{size:20})}{mt(375,Y0+252,"+",{size:20})}{mt(545,Y0+252,"+",{size:20})}</g>:null}
{p>3?<g opacity={a4}><rect x={CXS.at(2)-50}y={Y0+70}width="100"height="196"rx="8"fill="none"stroke={GREEN}strokeWidth="2.5"/>{mt(380,Y0+290,"choose which 2 of the 3 brackets give *y*: 3 choose 2 = 3",{size:17,bold:true,color:GREEN})}</g>:null}
</g>)}`,
  caps: [
    'Multiplying out $(x~+~y)(x~+~y)(x~+~y)$ means picking $x$ or $y$ from each bracket and multiplying the picks.',
    'For example, pick $x$, $x$, then $y$: the product is $x~·~x~·~y~=~x^2^y$.',
    'There are $2~×~2~×~2~=~8$ ways to pick. Sort them by how many $y$’s were picked.',
    'Count each pile: $1$, $3$, $3$, $1$. So $(x~+~y)^3^~=~x^3^~+~3x^2^y~+~3xy^2^~+~y^3^$.',
    'Why $3$ in front of $xy^2^$? It counts the ways to choose which $2$ of the $3$ brackets supply $y$: $3$ choose $2$ $=~3$.',
  ],
};
