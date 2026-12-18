module.exports = {
  id: 'u3l3_div', body: 250,
  caps: [
    'Divide $(6 + 3$*i*$)/(7 − 5$*i*$)$. The bottom is complex, so we can’t split the fraction into real and imaginary parts yet.',
    'Multiply top and bottom by the conjugate of the bottom, $7 + 5$*i*. That is multiplying by $1$ (orange), so the value doesn’t change.',
    'Bottom: a number times its conjugate is real, $7² + 5² = 49 + 25 = 74$.',
    'Top: four products, $42 + 30$*i*~$+ 21$*i*~$+ 15$*i*², and $15$*i*²~$= −15$. So the top is $27~+~51$*i*.',
    'Now the bottom is a plain number, so split: $27/74 + (51/74)$*i*. Done: the answer is in the form *a*~$+$~*b**i*.',
  ],
  consts: `const fr=(x,y,t,b,w,o)=>{const q=o||{};return(<g opacity={q.op===undefined?1:q.op}>{mt(x,y-12,t,{size:21,color:q.tc||TX})}{ln([x-w/2,y],[x+w/2,y],TX,1.6)}{mt(x,y+26,b,{size:21,color:q.bc||TX})}</g>)};`,
  scene: `function scene(p){const Y=Y0+70;const f1=fade(p,1),f2=fade(p,2),f3=fade(p,3),f4=fade(p,4);return(<g>
{fr(110,Y,"6 + 3*i*","7 − 5*i*",120)}
{p>0?<g opacity={f1}>{mt(190,Y+8,"·",{size:26})}{fr(260,Y,"7 + 5*i*","7 + 5*i*",110,{tc:ORANGE,bc:ORANGE})}{mt(335,Y+8,"=",{size:22})}</g>:null}
{p>0?<g>{fr(470,Y,p>2?"27 + 51*i*":"(6 + 3*i*)(7 + 5*i*)",p>1?"74":"(7 − 5*i*)(7 + 5*i*)",210,{bc:p>1?BLUE:TX,op:f1})}</g>:null}
{p>1?mt(110,Y0+150,"bottom: (7 − 5*i*)(7 + 5*i*) = 49 + 25 = 74",{size:17,color:BLUE,anchor:"start",op:f2}):null}
{p>2?mt(110,Y0+180,"top: 42 + 30*i* + 21*i* + 15*i*² = 42 + 51*i* − 15 = 27 + 51*i*",{size:17,anchor:"start",op:f3}):null}
{p>3?<g opacity={f4}>{mt(110,Y0+215,"split: (27 + 51*i*)/74 = 27/74 + (51/74)*i*",{size:19,bold:true,anchor:"start"})}</g>:null}</g>)}`,
};
