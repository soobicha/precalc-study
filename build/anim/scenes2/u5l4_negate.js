module.exports = {
  id: 'u5l4_negate', iv: true, body: 300,
  caps: [
    'Goal: get *y* alone in $x²/9 − y²/4 = 1$. It takes three moves, and the middle one is where signs slip.',
    'Move 1: subtract $x²/9$ from both sides, so the *y* term is alone on the left.',
    'Move 2: multiply both sides by $−4$ to clear the minus sign and the $4$. On the right, the $−4$ has to reach both terms.',
    'First term: $−4 · 1 = −4$. Second term: $−4 · (−x²/9) = +4x²/9$. A negative times a negative is positive.',
    'So $y² = 4x²/9 − 4$. The usual slip is to change only one sign and write $y²~=~−4~−~4x²/9$, which is wrong.',
    'Move 3: take the square root of both sides. A square has two square roots, so write $±$: $y = ±√(4x²/9~−~4)$.',
  ],
  scene: `function scene(p){const f1=fade(p,1),f2=fade(p,2),f3=fade(p,3),f4=fade(p,4),f5=fade(p,5),f6=fade(p,6);const L=40;
const arc2=(x1,y1,x2,y2)=><g><path d={"M "+x1+" "+y1+" Q "+(x1+x2)/2+" "+(y1-6)+" "+x2+" "+(y2+4)}fill="none"stroke={RED}strokeWidth="2.2"/>{dot([x2,y2+4],RED,3.5)}</g>;const arcX=(x1,x2,y,op)=><g opacity={op}><path d={"M "+x1+" "+(y-24)+" Q "+(x1+x2)/2+" "+(y-62)+" "+x2+" "+(y-26)}fill="none"stroke={RED}strokeWidth="2.2"/>{poly([[x2-6,y-34],[x2+5,y-32],[x2,y-22]],RED,1)}</g>;
return(<g>
{mt(L,Y0+40,"*x*²/9 − *y*²/4 = 1",{size:23,anchor:"start"})}
{p>0?<g opacity={f1}>{mt(L,Y0+100,"−*y*²/4 = 1 − *x*²/9",{size:23,anchor:"start"})}{mt(330,Y0+100,"subtract *x*²/9 from both sides",{size:16,color:T2,anchor:"start"})}</g>:null}
{p>1?<g opacity={f2}>{mt(L,Y0+160,"−4 ·",{size:23,bold:true,color:RED,anchor:"start"})}{mt(330,Y0+160,"multiply both sides by −4",{size:16,color:T2,anchor:"start"})}</g>:null}
{p>1&&4>=p?<g opacity={f2*(1-fade(p,4.6))}>{arc2(88,Y0+150,140,Y0+112)}{arc2(88,Y0+150,200,Y0+112)}</g>:null}
{p>2?<g opacity={f3}>{mt(L,Y0+206,"*y*² = −4 + 4*x*²/9",{size:23,anchor:"start"})}{mt(330,Y0+206,"−4 · 1 = −4,   −4 · (−*x*²/9) = +4*x*²/9",{size:17,color:RED,anchor:"start"})}</g>:null}
{p>3?<g opacity={f4}>{mt(L,Y0+252,"*y*² = 4*x*²/9 − 4",{size:24,bold:true,color:BLUE,anchor:"start"})}<rect x="322"y={Y0+226}width="410"height="38"rx="6"fill={RED}opacity="0.08"/>{mt(334,Y0+251,"not  *y*² = −4 − 4*x*²/9",{size:18,bold:true,color:RED,anchor:"start"})}{mt(592,Y0+251,"(one sign only)",{size:15,color:T2,anchor:"start"})}</g>:null}
{p>4?<g opacity={f5}>{mt(L,Y0+296,"*y* = ± √(4*x*²/9 − 4)",{size:24,bold:true,color:PURPLE,anchor:"start"})}{mt(330,Y0+296,"two square roots, so ±",{size:16,color:T2,anchor:"start"})}</g>:null}
</g>)}`,
};
