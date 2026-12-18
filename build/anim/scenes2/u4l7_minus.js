module.exports = {
  id: 'u4l7_minus', iv: true, body: 300,
  caps: [
    'Subtract $(b + 1)/b² − (4 − b)/b²$. The bottoms match, so combine the tops over $b²$.',
    'Wrap each top in parentheses: $(b + 1) − (4 − b)$. The minus sign in the middle belongs to the whole second top.',
    'The minus reaches the $4$, which becomes $−4$.',
    'It also reaches the $−b$: $−(−b) = +b$. Two negatives make a positive.',
    'Collect like terms: $b + b = 2b$ and $1 − 4 = −3$. The answer is $(2b − 3)/b²$.',
    'Without parentheses you get $b + 1 − 4 − b = −3$: the *b* terms wrongly cancel. Check at *b*~$=~1$: the original is $2 − 3 = −1$, which matches $2b − 3$, not $−3$.',
  ],
  scene: `function scene(p){const f1=fade(p,1),f2=fade(p,2),f3=fade(p,3),f4=fade(p,4),f5=fade(p,5);
const Y1=Y0+50,Y2=Y0+140;
const arc=(x1,x2,op,col)=><g opacity={op}><path d={"M "+x1+" "+(Y1-22)+" Q "+((x1+x2)/2)+" "+(Y1-58)+" "+x2+" "+(Y1-24)}fill="none"stroke={col}strokeWidth="2.2"/>{poly([[x2-6,Y1-32],[x2+5,Y1-30],[x2,Y1-20]],col,1)}</g>;
return(<g>
{mt(120,Y1,"*b* + 1",{size:24,op:1-f1})}{mt(120,Y1,"(*b* + 1)",{size:24,op:f1})}
{mt(210,Y1,"−",{size:26,bold:true,color:p>1?RED:TX})}
{mt(300,Y1,"4 − *b*",{size:24,op:1-f1})}{mt(300,Y1,"(4 − *b*)",{size:24,op:f1})}
<line x1="60"x2="360"y1={Y1+14}y2={Y1+14}stroke={TX}strokeWidth="2"/>{mt(210,Y1+46,"*b*²",{size:24})}
{p>1?arc(214,282,f2*(1-f4),RED):null}{p>2?arc(218,322,f3*(1-f4),RED):null}
{p>1?<g opacity={f2}>{mt(40,Y2+8,"=",{size:24})}{mt(110,Y2,"*b* + 1",{size:24})}{mt(200,Y2,"− 4",{size:24,bold:true,color:RED})}
{p>2?<g opacity={f3}>{mt(280,Y2,"+ *b*",{size:24,bold:true,color:RED})}</g>:null}
<line x1="60"x2="330"y1={Y2+14}y2={Y2+14}stroke={TX}strokeWidth="2"/>{mt(195,Y2+46,"*b*²",{size:24})}</g>:null}
{p>3?<g opacity={f4}>{mt(380,Y2+8,"=",{size:24})}{mt(470,Y2,"2*b* − 3",{size:26,bold:true,color:BLUE})}<line x1="410"x2="530"y1={Y2+14}y2={Y2+14}stroke={BLUE}strokeWidth="2"/>{mt(470,Y2+46,"*b*²",{size:26,bold:true,color:BLUE})}</g>:null}
{p>4?<g opacity={f5}><rect x="30"y={Y0+220}width="700"height="72"rx="6"fill={GRAY}opacity="0.12"/>
{mt(46,Y0+246,"without parentheses:  *b* + 1 − 4 − *b* = −3",{size:18,color:T2,anchor:"start"})}{mt(470,Y0+246,"wrong",{size:18,bold:true,color:RED,anchor:"start"})}
{mt(46,Y0+276,"at *b* = 1:  original = 2 − 3 = −1,   2*b* − 3 = −1,   but −3 ≠ −1",{size:17,color:T2,anchor:"start"})}</g>:null}
</g>)}`,
};
