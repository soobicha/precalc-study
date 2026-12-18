module.exports = {
  id: 'u8l7_orders', body: 300,
  consts: `const CT=[40,90,160,120,50,30,10],DEC=["0.08","0.18","0.32","0.24","0.10","0.06","0.02"],BX=v=>70+62*v,BASE=Y0+250,K=1.15,WX=520;`,
  scene: `function scene(p){const a1=fade(p,1),a2=fade(p,2),a3=fade(p,3),a4=fade(p,4);const hi=v=>p>2&&v>3;return(<g>
{ln([36,BASE],[470,BASE],AX,2,1)}
{CT.map((c,v)=><g key={"b"+v}><rect x={BX(v)-22}y={BASE-K*c}width="44"height={K*c}fill={hi(v)?ORANGE:BLUE}fillOpacity={hi(v)?0.45:0.22}stroke={hi(v)?ORANGE:BLUE}strokeWidth="2"/>{mt(BX(v),BASE-K*c-8,String(c),{size:15,bold:true,color:hi(v)?ORANGE:BLUE,op:1-a1})}{p>0?mt(BX(v),BASE-K*c-8,DEC.at(v),{size:15,bold:true,color:hi(v)?ORANGE:BLUE,op:a1}):null}{mt(BX(v),BASE+22,String(v),{size:15})}</g>)}
{mt(250,BASE+46,"appetizers in the order",{size:14,color:T2})}
{mt(40,Y0+20,p>0?"share of 500 orders":"number of orders",{size:15,anchor:"start",color:T2})}
{p>0?<g opacity={a1}>{mt(WX,Y0+40,"share = count ÷ 500",{size:17,anchor:"start"})}{mt(WX,Y0+66,"160/500 = 8/25 = 0.32",{size:16,anchor:"start",color:T2})}</g>:null}
{p>1?<g opacity={a2}>{mt(WX,Y0+104,"40 + 90 + 160 + 120",{size:15,anchor:"start",color:GREEN})}{mt(WX,Y0+124,"+ 50 + 30 + 10 = 500",{size:15,anchor:"start",color:GREEN})}{mt(WX,Y0+148,"shares add to 1",{size:16,anchor:"start",bold:true,color:GREEN})}</g>:null}
{p>2?<g opacity={a3}>{mt(WX,Y0+190,"P(X ≥ 4) ≈ (50 + 30 + 10)/500",{size:16,anchor:"start",color:ORANGE})}{mt(WX+64,Y0+216,"= 90/500 = 0.18",{size:18,anchor:"start",bold:true,color:ORANGE})}</g>:null}
{p>3?<g opacity={a4}>{mt(WX,Y0+256,"≈ : an estimate from 500 orders",{size:15,anchor:"start",color:T2})}</g>:null}
</g>)}`,
  caps: [
    'A restaurant counts the appetizers in its last $500$ orders: $40$, $90$, $160$, $120$, $50$, $30$ and $10$ orders have $0$ to $6$.',
    'Divide each count by $500$ to get its share. The bars keep their shape; only the labels change. For example $160/500~=~8/25~=~0.32$.',
    'Check: the counts add to $500$, so the shares add to $500/500~=~1$. An empirical distribution always passes this check.',
    'At least $4$ appetizers: add the counts first, $50~+~30~+~10~=~90$, then divide once: $90/500~=~0.18$.',
    'The answer is approximate: another $500$ orders would give slightly different shares. That is why we write $≈$.',
  ],
};
