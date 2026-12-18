const V=require('../venn.js');
module.exports = {
  id: 'u8l1_fill', body: 300,
  consts: V+`const WX=530;`,
  scene: `function scene(p){const a1=fade(p,1),a2=fade(p,2),a3=fade(p,3),a4=fade(p,4);return(<g>
{vbox("all 52 cards")}
{vcirc(VX1,VR1,BLUE,0.06)}{vcirc(VX2,VR2,RED,0.06)}
{mt(VX1-60,VY-VR1-6,"Jacks (4)",{size:17,bold:true,color:BLUE})}{mt(VX2+70,VY-VR2+2,"hearts (13)",{size:17,bold:true,color:RED,anchor:"start"})}
{p>0?<g opacity={a1}>{vlens(GRAY,0.45)}{mt(LP1.at(0),VY+2,"1",{size:30,bold:true})}{mt(LP1.at(0),VY+26,"J♥",{size:15,color:RED})}</g>:null}
{p>1?<g opacity={a2}>{mt(VX1-40,VY+10,"3",{size:30,bold:true,color:BLUE})}{mt(VX2+50,VY+10,"12",{size:30,bold:true,color:RED})}</g>:null}
{p>2?<g opacity={a3}>{mt(468,Y0+282,"36",{size:30,bold:true,color:GREEN})}{mt(468,Y0+252,"neither",{size:14,color:GREEN})}</g>:null}
{p>0?<g opacity={a1}>{mt(WX,Y0+40,"1. overlap: J♥ only",{size:17,anchor:"start"})}{mt(WX+20,Y0+66,"= 1",{size:17,anchor:"start",bold:true})}</g>:null}
{p>1?<g opacity={a2}>{mt(WX,Y0+104,"2. Jacks only: 4 − 1 = 3",{size:17,anchor:"start",color:BLUE})}{mt(WX,Y0+130,"   hearts only: 13 − 1 = 12",{size:17,anchor:"start",color:RED})}</g>:null}
{p>2?<g opacity={a3}>{mt(WX,Y0+168,"3. outside:",{size:17,anchor:"start",color:GREEN})}{mt(WX+20,Y0+194,"52 − 3 − 1 − 12 = 36",{size:17,anchor:"start",color:GREEN})}</g>:null}
{p>3?<g opacity={a4}>{mt(WX,Y0+234,"check: 3 + 1 + 12 + 36 = 52",{size:17,anchor:"start",bold:true})}{mt(WX,Y0+262,"Jacks circle: 3 + 1 = 4,",{size:15,anchor:"start",color:BLUE})}{mt(WX,Y0+284,"not just the 3",{size:15,anchor:"start",color:BLUE})}</g>:null}
</g>)}`,
  caps: [
    'One card from a deck of 52. Two events: Jack (4 cards) and heart (13 cards). Fill the picture from the overlap outward.',
    'Overlap first. Only one card is both a Jack and a heart: the Jack of hearts. Write $1$ in the overlap.',
    'Then the rest of each circle: $4~−~1~=~3$ Jacks that are not hearts, and $13~−~1~=~12$ hearts that are not Jacks.',
    'Then the outside: $52~−~3~−~1~−~12~=~36$ cards are neither a Jack nor a heart.',
    'Check: the four regions add to $52$. A circle’s total includes the overlap: the Jacks circle holds $3~+~1~=~4$, not just the $3$ in its outer part.',
  ],
};
