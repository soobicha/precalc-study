module.exports = {
  id: 'u8l5_kinds', body: 300,
  consts: `const SU=["♠","♥","♦","♣"],SC=k=>k===1||k===2?RED:TX,CX=k=>120+44*k,RA=Y0+40,RK=Y0+130,WX=520;
const PRS=["♠♥","♠♦","♠♣","♥♦","♥♣","♦♣"];
function card(x,y,r,k,hi){return<g><rect x={x-18}y={y-26}width="36"height="50"rx="5"fill={hi?"var(--cds-chart-reference-tint)":"var(--cds-chart-reference-tint)"}stroke={hi?GREEN:AX}strokeWidth={hi?3:1.5}/><text x={x}y={y+6}fontSize="17"fontFamily={SF}textAnchor="middle"fill={SC(k)}fontWeight="700">{r+SU.at(k)}</text></g>}`,
  scene: `function scene(p){const a1=fade(p,1),a2=fade(p,2),a3=fade(p,3),a4=fade(p,4),a5=fade(p,5);const ua=seg(p,2),uk=seg(p,3);return(<g>
{mt(30,RA+6,"4 aces",{size:15,anchor:"start",color:T2})}{mt(30,RK+6,"4 kings",{size:15,anchor:"start",color:T2})}
{SU.map((s,k)=><g key={"a"+k}>{card(CX(k),RA-(2>k?12*ua:0),"A",k,p>1&&2>k)}{card(CX(k),RK-(2>k?12*uk:0),"K",k,p>2&&2>k)}</g>)}
<rect x="30"y={Y0+178}width="270"height="44"rx="6"fill="var(--cds-chart-reference-tint)"stroke={p>3?GREEN:AX}strokeWidth={p>3?2.5:1.5}/>{mt(165,Y0+206,"44 other cards",{size:16})}
{p>0?<g opacity={a1}>{mt(WX,Y0+30,"all hands of 4 from 52:",{size:15,anchor:"start",color:T2})}{mt(WX,Y0+54,"52 choose 4 = 270,725",{size:18,anchor:"start",bold:true})}</g>:null}
{p>1?<g opacity={a2}>{mt(320,RA-4,"choose 2 of 4: 6 ways",{size:16,anchor:"start",color:GREEN})}{PRS.map((q,j)=><g key={"pr"+j}>{mt(340+52*(j%3),RA+26+22*Math.floor(j/3),q,{size:17,color:T2})}</g>)}</g>:null}
{p>2?<g opacity={a3}>{mt(320,RK+6,"choose 2 of 4: 6 ways",{size:16,anchor:"start",color:GREEN})}</g>:null}
{p>3?<g opacity={a4}>{mt(320,Y0+206,"choose 0 of 44: 1 way",{size:16,anchor:"start",color:GREEN})}</g>:null}
{p>4?<g opacity={a5}>{mt(WX,Y0+100,"good hands:",{size:15,anchor:"start",color:T2})}{mt(WX,Y0+124,"6 · 6 · 1 = 36",{size:19,anchor:"start",bold:true,color:GREEN})}{mt(30,Y0+262,"P = 36/270,725, about 1 hand in 7,500",{size:18,anchor:"start",bold:true})}{mt(30,Y0+290,"check: 2 + 2 + 0 = 4 cards, 4 + 4 + 44 = 52 in the deck",{size:15,anchor:"start",color:T2})}</g>:null}
</g>)}`,
  caps: [
    'Draw $4$ cards from a deck of $52$. What is the chance of exactly $2$ aces and $2$ kings? Split the deck into kinds.',
    'All hands: a hand is a group, so order does not matter. $52$~choose~$4$~$=~270,725$.',
    'Choose from each kind separately. Which $2$ of the $4$ aces? There are $6$ pairs.',
    'Which $2$ of the $4$ kings? Again $6$ pairs.',
    'None of the $44$ other cards: there is exactly $1$ way to choose nothing.',
    'Every ace pair goes with every king pair, so multiply: $6~·~6~·~1~=~36$ good hands out of $270,725$.',
  ],
};
