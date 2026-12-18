module.exports = {
  id: 'u9l4_stairs', body: 300,
  consts: `const SX0=70,SW=40,SU=28,SBY=Y0+250,K5=[1,2,3,4,5];`,
  scene: `function scene(p){const a1=fade(p,1),a3=fade(p,3),a4=fade(p,4);const dx=lerp(220,0,seg(p,2));return(<g>
{K5.map(k=><g key={"b"+k}><rect x={SX0+SW*(k-1)}y={SBY-SU*k}width={SW}height={SU*k}fill={BLUE}fillOpacity="0.35"stroke={BLUE}strokeWidth="1.5"/>{mt(SX0+SW*(k-1)+SW/2,SBY+20,String(k),{size:16,color:BLUE,bold:true})}</g>)}
{p>0?<g opacity={a1}>{K5.map(k=><g key={"o"+k}><rect x={SX0+SW*(k-1)+dx}y={SBY-6*SU}width={SW}height={SU*(6-k)}fill={ORANGE}fillOpacity="0.35"stroke={ORANGE}strokeWidth="1.5"/>{mt(SX0+SW*(k-1)+SW/2+dx,SBY-6*SU-8,String(6-k),{size:16,color:ORANGE,bold:true})}</g>)}</g>:null}
{p>2?<g opacity={a3}><rect x={SX0}y={SBY-6*SU}width={5*SW}height={6*SU}fill="none"stroke={GREEN}strokeWidth="3"/>{mt(SX0+5*SW/2,SBY+44,"5 wide",{size:16,color:GREEN})}{mt(SX0-10,SBY-3*SU+6,"6 tall",{size:16,color:GREEN,anchor:"end"})}</g>:null}
{mt(625,Y0+40,"*S* = 1 + 2 + 3 + 4 + 5",{size:19,color:BLUE})}
{p>0?<g opacity={a1}>{mt(625,Y0+70,"*S* = 5 + 4 + 3 + 2 + 1",{size:19,color:ORANGE})}</g>:null}
{p>2?<g opacity={a3}>{mt(625,Y0+118,"2*S* = 5 × 6 = 30",{size:20,bold:true,color:GREEN})}{mt(625,Y0+148,"*S* = 15",{size:20,bold:true,color:GREEN})}</g>:null}
{p>3?<g opacity={a4}>{mt(625,Y0+200,"1 + 2 + … + *n* = *n*(*n* + 1) ÷ 2",{size:18,bold:true})}{mt(625,Y0+232,"1 + … + 100 = 100 · 101 ÷ 2 = 5050",{size:17})}</g>:null}
</g>)}`,
  caps: [
    'The sum $1~+~2~+~3~+~4~+~5$ is a staircase of squares. Call it $S$.',
    'Make a second copy of the staircase and turn it upside down.',
    'Slide the copy on top: the two staircases fit together exactly.',
    'They fill a rectangle $5$ wide and $6$ tall, so $2S~=~5~×~6~=~30$ and $S~=~15$.',
    'Same idea for any $n$: $1~+~2~+~…~+~n~=~n(n~+~1)/2$. So $1$ to $100$ adds to $100~·~101/2~=~5050$.',
  ],
};
