module.exports = {
  id: 'u8l5_flips', body: 300,
  consts: `const SX=k=>48+56*k,SY=Y0+56,WX=520,HP=[1,4,6];
const ORD=["2, 5, 7","2, 7, 5","5, 2, 7","5, 7, 2","7, 2, 5","7, 5, 2"];
function letter(k,p){if(1>p){return ""}return HP.includes(k)?"H":"T"}`,
  scene: `function scene(p){const a1=fade(p,1),a2=fade(p,2),a3=fade(p,3),a4=fade(p,4);const g=seg(p,1);return(<g>
{Array.from({length:8},(x,k)=>k).map(k=><g key={"s"+k}><rect x={SX(k)-22}y={SY-26}width="44"height="44"rx="6"fill={p>0&&HP.includes(k)?RED:"var(--cds-chart-reference-tint)"}fillOpacity={p>0&&HP.includes(k)?0.15*g:1}stroke={p>0&&HP.includes(k)?RED:AX}strokeWidth="2"/>{mt(SX(k),SY+5,letter(k,p),{size:20,bold:true,color:HP.includes(k)?RED:T2,op:p>0?g:0})}{mt(SX(k),SY+40,String(k+1),{size:13,color:T2})}</g>)}
{p>0?<g opacity={a1}>{HP.map((k,j)=><g key={"o"+j}>{mt(SX(k),SY-34,["1st","2nd","3rd"].at(j),{size:13,color:RED})}</g>)}{mt(WX,Y0+40,"pick the head flips:",{size:16,anchor:"start",color:T2})}{mt(WX,Y0+66,"8 · 7 · 6 = 336",{size:19,anchor:"start"})}{mt(WX,Y0+88,"ordered picks",{size:14,anchor:"start",color:T2})}</g>:null}
{p>1?<g opacity={a2}>{ORD.map((t,j)=><g key={"r"+j}>{mt(70+130*(j%3),Y0+130+26*Math.floor(j/3),"("+t+")",{size:16})}</g>)}{mt(40,Y0+196,"all six orders give the same flips: THTTHTHT",{size:16,anchor:"start",color:RED})}{mt(WX,Y0+124,"each set of 3 slots",{size:16,anchor:"start"})}{mt(WX,Y0+148,"is picked 3! = 6 times",{size:16,anchor:"start",bold:true})}</g>:null}
{p>2?<g opacity={a3}>{mt(WX,Y0+190,"336 ÷ 6 = 56",{size:20,anchor:"start",bold:true,color:GREEN})}{mt(WX,Y0+212,"= 8 choose 3",{size:15,anchor:"start",color:T2})}</g>:null}
{p>3?<g opacity={a4}>{mt(40,Y0+236,"all sequences: 2 · 2 · 2 · 2 · 2 · 2 · 2 · 2 = 2⁸ = 256",{size:17,anchor:"start"})}{mt(40,Y0+272,"P(exactly 3 heads) = 56/256 = (8 · 7)/(8 · 32) = 7/32 ≈ 0.219",{size:18,anchor:"start",bold:true,color:GREEN})}</g>:null}
</g>)}`,
  caps: [
    'A fair coin is flipped $8$ times. What is the chance of exactly $3$ heads? Start with $8$ empty flip slots.',
    'Pick which flips are heads: $8$ choices for the first, $7$ for the next, $6$ for the last. That makes $8~·~7~·~6~=~336$ ordered picks.',
    'But picking slots 2, 5, 7 or 7, 2, 5 makes the very same sequence. Each set of $3$ slots is picked in $3!~=~6$ orders.',
    'So $336~÷~6~=~56$ sequences have exactly $3$ heads. That is $8$~choose~$3$.',
    'All sequences: each flip has $2$ results, so $2⁸~=~256$. Cancel the shared factor $8$ (a factor, not a term): $56/256~=~7/32$.',
  ],
};
