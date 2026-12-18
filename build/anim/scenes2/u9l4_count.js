module.exports = {
  id: 'u9l4_count', body: 300,
  consts: `const CPX=[70,130,190,250,310,470,530,590],CPV=["3","5","7","9","11","397","399","401"],CLY=Y0+110;`,
  scene: `function scene(p){const a1=fade(p,1),a2=fade(p,2),a3=fade(p,3),a4=fade(p,4);return(<g>
{ln([50,CLY],[340,CLY],AX,2.5)}{ln([450,CLY],[610,CLY],AX,2.5)}{mt(395,CLY+6,"…",{size:24})}
{p>0?<g opacity={a1}>{[0,1,2,3,5,6].map(i=><g key={"g"+i}><rect x={CPX.at(i)+6}y={CLY-10}width="48"height="20"fill={ORANGE}fillOpacity="0.3"/>{mt(CPX.at(i)+30,CLY-16,"+2",{size:13,color:ORANGE})}</g>)}</g>:null}
{CPX.map((x,i)=><g key={"p"+i}><rect x={x-3}y={CLY-22}width="6"height="44"fill={p>1?GREEN:AX}/>{mt(x,CLY+44,CPV.at(i),{size:16})}</g>)}
{mt(40,Y0+30,"3 + 5 + 7 + … + 401,  each step +2",{size:18,anchor:"start"})}
{p>0?<g opacity={a1}>{mt(40,Y0+196,"gap: 401 − 3 = 398;   398 ÷ 2 = 199 steps",{size:18,anchor:"start",color:ORANGE})}</g>:null}
{p>1?<g opacity={a2}>{mt(40,Y0+226,"terms = steps + 1 = 200",{size:18,anchor:"start",bold:true,color:GREEN})}{mt(250,Y0+226,"(not 199)",{size:16,anchor:"start",color:RED})}</g>:null}
{p>2?<g opacity={a3}>{mt(40,Y0+256,"average of the ends: (3 + 401) ÷ 2 = 202",{size:18,anchor:"start"})}</g>:null}
{p>3?<g opacity={a4}>{mt(40,Y0+286,"sum = 200 × 202 = 40,400",{size:19,anchor:"start",bold:true,color:GREEN})}</g>:null}
</g>)}`,
  caps: [
    'Find $3~+~5~+~7~+~…~+~401$. The terms go up by $2$ each time.',
    'The gap from first to last is $401~−~3~=~398$, covered in steps of $2$: $398~÷~2~=~199$ steps.',
    'The terms are the posts, one more than the steps: $199~+~1~=~200$ terms. Using $199$ is the most common slip.',
    'The average of the first and last terms is $(3~+~401)/2~=~202$.',
    'Average times count: $200~×~202~=~40,400$.',
  ],
};
