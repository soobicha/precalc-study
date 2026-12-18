module.exports = {
  id: 'u3l3_grid', body: 290,
  caps: [
    'Multiply $(7 − 5$*i*$)(7 + 5$*i*$)$ with a grid: every part of one number times every part of the other. Real parts in blue, *i*-parts in red.',
    'Fill the four boxes: $7·7 = 49$, $7·5$*i*~$= 35$*i*, $(−5$*i*$)·7 = −35$*i*, and $(−5$*i*$)(5$*i*$)~=~−25$*i*².',
    'The two middle boxes cancel: $35$*i*~$− 35$*i*~$= 0$. That is the difference of squares at work.',
    'Now the last box: *i*²~$= −1$, so $−25$*i*²~$= −25 · (−1) = +25$. Two sign flips make it positive.',
    'Total: $49 + 25 = 74$. No *i* is left: a number times its conjugate is the real number *a*²~$+$~*b*².',
  ],
  consts: `const GX=150,GY=Y0+60,CW=150,CH=70;const cell=(c,r)=>[GX+c*CW+CW/2,GY+r*CH+CH/2+7];`,
  scene: `function scene(p){const X=500;const u1=seg(p,1);const f2=fade(p,2),f3=fade(p,3),f4=fade(p,4);const st=k=>Math.min(1,Math.max(0,u1*4-k));const mid=1-0.75*f2;return(<g>
{[0,1,2].map(k=><g key={"g"+k}>{ln([GX+k*CW,GY],[GX+k*CW,GY+2*CH],AX,1.4)}{ln([GX,GY+k*CH],[GX+2*CW,GY+k*CH],AX,1.4)}</g>)}
{mt(GX+CW/2,GY-14,"7",{size:20,color:BLUE})}{mt(GX+1.5*CW,GY-14,"+5*i*",{size:20,color:RED})}{mt(GX-16,GY+CH/2+7,"7",{size:20,color:BLUE,anchor:"end"})}{mt(GX-16,GY+1.5*CH+7,"−5*i*",{size:20,color:RED,anchor:"end"})}
{mt(cell(0,0).at(0),cell(0,0).at(1),"49",{size:22,color:BLUE,op:st(0)})}
{mt(cell(1,0).at(0),cell(1,0).at(1),"+35*i*",{size:22,color:RED,op:st(1)*mid})}
{mt(cell(0,1).at(0),cell(0,1).at(1),"−35*i*",{size:22,color:RED,op:st(2)*mid})}
{p<=3.001?mt(cell(1,1).at(0),cell(1,1).at(1),"−25*i*²",{size:22,color:RED,op:st(3)*(1-f3)}):null}
{p>2?mt(cell(1,1).at(0),cell(1,1).at(1),"+25",{size:22,bold:true,color:BLUE,op:f3}):null}
{p>1?<g opacity={f2}>{ln([cell(1,0).at(0)-40,cell(1,0).at(1)-7],[cell(1,0).at(0)+40,cell(1,0).at(1)-7],TX,2)}{ln([cell(0,1).at(0)-40,cell(0,1).at(1)-7],[cell(0,1).at(0)+40,cell(0,1).at(1)-7],TX,2)}{mt(GX+CW,GY+2*CH+34,"middle boxes: 35*i* − 35*i* = 0",{size:17,anchor:"middle"})}</g>:null}
{p>2?mt(X,Y0+110,"−25*i*² = −25·(−1) = +25",{size:17,anchor:"start",op:f3}):null}
{p>3?<g opacity={f4}>{mt(X,Y0+160,"49 + 25 = 74",{size:20,bold:true,color:BLUE,anchor:"start"})}{mt(X,Y0+188,"no *i* left",{size:17,anchor:"start"})}</g>:null}</g>)}`,
};
