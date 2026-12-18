module.exports = {
  id: 'u8l8_doover', body: 300,
  consts: `const CELLS=Array.from({length:36},(x,k)=>k);function sm(k){return Math.floor(k/6)+(k%6)+2}function who(k){const s=sm(k);if(s===7){return 1}if(s===10||s===11){return 2}return 0}
function slot(k){if(who(k)===1){return CELLS.filter(j=>who(j)===1&&k>j).length}return 6+CELLS.filter(j=>who(j)===2&&k>j).length}
const TX0=56,TW=18,TY=Y0+60,BX0=160,BW=40,BY=Y0+190;`,
  scene: `function scene(p){const a1=fade(p,1),a2=fade(p,2),a3=fade(p,3);const u=seg(p,2);function col(k){return who(k)===1?GREEN:who(k)===2?PURPLE:"var(--cds-chart-reference-tint)"}return(<g>
{mt(TX0,TY-24,"one roll: all 36 cells",{size:15,anchor:"start",color:T2})}
{CELLS.map(k=><g key={"c"+k} opacity={who(k)===0?1-0.85*u:1}><rect x={who(k)>0?lerp(TX0+TW*k,BX0+BW*slot(k),u):TX0+TW*k}y={who(k)>0?lerp(TY,BY,u):TY}width={who(k)>0?lerp(TW,BW,u):TW}height={who(k)>0?lerp(30,40,u):30}fill={col(k)}fillOpacity={who(k)>0?0.45:1}stroke={who(k)>0?col(k):AX}strokeWidth="1.2"/></g>)}
{mt(TX0,TY+52,"6 green: first roommate",{size:15,anchor:"start",color:GREEN})}{mt(TX0+230,TY+52,"5 purple: second roommate",{size:15,anchor:"start",color:PURPLE})}{mt(TX0+470,TY+52,"25 white: roll again",{size:15,anchor:"start",color:T2})}
{p>0&&2>p?<g opacity={a1*(1-fade(p,2))}>{mt(TX0,TY+100,"roll again = the same 36 cells, the same 6 against 5",{size:16,anchor:"start",color:T2})}</g>:null}
{p>1?<g opacity={a2}>{mt(BX0,BY-16,"only the 11 deciding cells",{size:15,anchor:"start",color:T2})}{mt(BX0+3*BW,BY+64,"6/11",{size:20,bold:true,color:GREEN})}{mt(BX0+8.5*BW,BY+64,"5/11",{size:20,bold:true,color:PURPLE})}</g>:null}
{p>2?<g opacity={a3}>{mt(BX0+3*BW,BY+88,"≈ 0.55",{size:16,color:GREEN})}{mt(BX0+8.5*BW,BY+88,"≈ 0.45",{size:16,color:PURPLE})}</g>:null}
</g>)}`,
  caps: [
    'On one roll of two dice, $6$ cells send the chore to the first roommate, $5$ to the second, and $25$ mean roll again.',
    'A do-over is a fresh roll with the same $36$ cells. Every roll leans the same way, $6$ against $5$.',
    'Whichever roll finally decides, it lands on one of the $11$ deciding cells. Drop the $25$ roll-again cells.',
    'Overall the first roommate dusts with chance $6/11~≈~0.55$, the second with $5/11~≈~0.45$. The do-overs make the game longer, not fairer.',
  ],
};
