const V=require('../venn.js');
module.exports = {
  id: 'u8l1_twice', body: 300,
  consts: V+`const WX=530;`,
  scene: `function scene(p){const a1=fade(p,1),a2=fade(p,2),a3=fade(p,3),a4=fade(p,4);const dbl=p>1&&3>p;return(<g>
{vbox("all 52 cards")}
{vcirc(VX1,VR1,BLUE,0.04+0.22*a1)}{vcirc(VX2,VR2,RED,0.04+0.22*a2)}
{p>1&&3>p?<g opacity={a2*(p>2?1-fade(p-0.6,3):1)}>{vlens(GRAY,0.55)}</g>:null}
{p>2?<g opacity={a3}>{vlens(GRAY,0.3)}</g>:null}
{mt(VX1-60,VY-VR1-6,"Jacks (4)",{size:17,bold:true,color:BLUE})}{mt(VX2+70,VY-VR2+2,"hearts (13)",{size:17,bold:true,color:RED,anchor:"start"})}
{mt(VX1-40,VY+10,"3",{size:28,bold:true,color:BLUE})}{mt(LP1.at(0),VY+10,"1",{size:28,bold:true})}{mt(VX2+50,VY+10,"12",{size:28,bold:true,color:RED})}
{mt(452,Y0+282,"36",{size:24,color:T2})}
{dbl?<g opacity={a2}>{mt(LP1.at(0),VY-30,"twice",{size:17,bold:true,color:ORANGE})}</g>:null}
{p>2?<g opacity={a3}>{mt(LP1.at(0),VY-30,"once",{size:17,bold:true,color:GREEN})}</g>:null}
{p>0?<g opacity={a1}>{mt(WX,Y0+44,"Jacks: 4",{size:18,anchor:"start",color:BLUE})}</g>:null}
{p>1?<g opacity={a2}>{mt(WX,Y0+80,"+ hearts: 13",{size:18,anchor:"start",color:RED})}{mt(WX,Y0+116,"4 + 13 = 17",{size:18,anchor:"start",color:p>2?T2:ORANGE,bold:p>2?false:true})}{mt(WX,Y0+138,"J♥ counted twice",{size:14,anchor:"start",color:ORANGE})}</g>:null}
{p>2?<g opacity={a3}>{ln([WX,Y0+110],[WX+86,Y0+110],ORANGE,2)}{mt(WX,Y0+176,"4 + 13 − 1 = 16",{size:18,anchor:"start",bold:true,color:GREEN})}{mt(WX,Y0+198,"= 3 + 1 + 12 inside",{size:14,anchor:"start",color:T2})}</g>:null}
{p>3?<g opacity={a4}>{mt(WX,Y0+240,"P(Jack or heart)",{size:17,anchor:"start"})}{mt(WX,Y0+268,"= 16/52 = 4/13",{size:19,anchor:"start",bold:true,color:GREEN})}</g>:null}
</g>)}`,
  caps: [
    'Jack or heart means inside at least one circle. A tempting shortcut is to add the two circle totals.',
    'Shade the Jacks circle: $4$ cards, and the Jack of hearts is one of them.',
    'Now shade the hearts circle: $13$ more. The overlap is shaded twice, so $4~+~13~=~17$ counts the Jack of hearts twice.',
    'Subtract the overlap once: $4~+~13~−~1~=~16$. That matches counting the regions inside: $3~+~1~+~12~=~16$.',
    'Divide by all $52$ cards: $16/52~=~4/13$. This is the addition rule: $P(A)~+~P(B)~−~P(A~and~B)$.',
  ],
};
