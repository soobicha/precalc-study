module.exports = {
  id: 'u8l2_grid', body: 300,
  consts: `const GX=200,GY=Y0+56,CW=70,CH=70,WX=450;const COLS=["wrong","wrong","wrong","right"],ROWS=["wrong","wrong","right"];`,
  scene: `function scene(p){const a1=fade(p,1),a2=fade(p,2),a3=fade(p,3),a4=fade(p,4);return(<g>
{mt(GX+CW*2,GY-30,"problem 1 (4 choices)",{size:14,color:RED})}
{mt(GX-130,GY+CH*1.5,"problem 2",{size:14,color:BLUE})}{mt(GX-130,GY+CH*1.5+18,"(3 choices)",{size:14,color:BLUE})}
{COLS.map((c,j)=><g key={"c"+j}>{mt(GX+CW*j+CW/2,GY-10,c,{size:13,color:j===3?RED:T2,bold:j===3})}</g>)}
{ROWS.map((r,i)=><g key={"r"+i}>{mt(GX-8,GY+CH*i+CH/2+5,r,{size:13,color:i===2?BLUE:T2,bold:i===2,anchor:"end"})}</g>)}
{p>0?<rect x={GX+CW*3}y={GY}width={CW}height={CH*3}fill={RED}fillOpacity={0.2*a1}/>:null}
{p>1?<rect x={GX}y={GY+CH*2}width={CW*4}height={CH}fill={BLUE}fillOpacity={0.2*a2}/>:null}
{p>2?<rect x={GX+CW*3}y={GY+CH*2}width={CW}height={CH}fill={GRAY}fillOpacity={0.5*a3}stroke={TX}strokeWidth="3"/>:null}
{[0,1,2,3,4].map(j=><g key={"v"+j}>{ln([GX+CW*j,GY],[GX+CW*j,GY+CH*3],AX,1.2)}</g>)}
{[0,1,2,3].map(i=><g key={"h"+i}>{ln([GX,GY+CH*i],[GX+CW*4,GY+CH*i],AX,1.2)}</g>)}
{p>0?<g opacity={a1}>{ln([GX+CW*3,GY+CH*3+12],[GX+CW*4,GY+CH*3+12],RED,2.5)}{mt(GX+CW*3.5,GY+CH*3+32,"1/4 of the width",{size:14,color:RED})}</g>:null}
{p>1?<g opacity={a2}>{ln([GX+CW*4+12,GY+CH*2],[GX+CW*4+12,GY+CH*3],BLUE,2.5)}{mt(GX+CW*4+20,GY+CH*2.5+5,"1/3",{size:14,color:BLUE,anchor:"start"})}</g>:null}
{p>2?<g opacity={a3}>{mt(GX+CW*3.5,GY+CH*2.5+6,"both",{size:15,bold:true})}</g>:null}
{p>3?<g opacity={a4}>{[0,1,2].map(i=><g key={"n"+i}>{[0,1,2,3].map(j=><g key={"m"+j}>{i===2&&j===3?null:mt(GX+CW*j+CW/2,GY+CH*i+CH/2+6,String(i*4+j+1),{size:15,color:T2})}</g>)}</g>)}</g>:null}
{p>0?<g opacity={a1}>{mt(WX+80,GY+10,"P(1 right) = 1/4",{size:18,anchor:"start",color:RED})}</g>:null}
{p>1?<g opacity={a2}>{mt(WX+80,GY+44,"P(2 right) = 1/3",{size:18,anchor:"start",color:BLUE})}</g>:null}
{p>2?<g opacity={a3}>{mt(WX+80,GY+92,"both: a rectangle",{size:16,anchor:"start"})}{mt(WX+80,GY+118,"1/4 × 1/3 = 1/12",{size:19,anchor:"start",bold:true,color:GREEN})}</g>:null}
{p>3?<g opacity={a4}>{mt(WX+80,GY+166,"count: 4 × 3 = 12 cells,",{size:16,anchor:"start"})}{mt(WX+80,GY+190,"1 of them is both right",{size:16,anchor:"start"})}</g>:null}
</g>)}`,
  caps: [
    'Guess on two problems: problem 1 has $4$ choices, problem 2 has $3$. Each cell of the grid is one pair of guesses.',
    'Problem 1 is right in $1$ column out of $4$: that strip is $1/4$ of the grid’s width.',
    'Problem 2 is right in $1$ row out of $3$: that strip is $1/3$ of the grid’s height.',
    'Both right is where the strips cross: a rectangle $1/4$ wide and $1/3$ tall, so its area is $1/4~×~1/3~=~1/12$.',
    'Counting agrees: $4~×~3~=~12$ equally likely cells, and only one is both right. Multiplying probabilities is multiplying the sides of a rectangle.',
  ],
};
