const MAT=require('../mat.js');
module.exports = {
  id: 'u7l12_std', iv: true, body: 300,
  consts: MAT+`const MX=470,MY=Y0+44,CW=50,CH=50,BX=650,RY=[Y0+34,Y0+118,Y0+202];
const RV=[[-3,1,0],[2,1,-2],[-1,0,1]],BB=[-4,6,1];
const OR=["*y* = 3*x* − 4","2(*x* − *z*) = 6 − *y*","*z* − 1 = *x*"];
const W1=["subtract 3*x*:  −3*x* + *y* = −4","the 2 reaches both:  2*x* − 2*z* = 6 − *y*","subtract *x*, add 1:  −*x* + *z* = 1"];
const W2=["no *z*, so its coefficient is 0","add *y*:  2*x* + *y* − 2*z* = 6","no *y*, so its coefficient is 0"];
function sg(v){return String(v).replace("-","−")}`,
  caps: [
    'The worked example. First put each equation in standard form: $x$, $y$, $z$ on the left in order, the constant on the right.',
    'Equation 1: subtract $3x$ from both sides to get $−3x + y = −4$. There is no $z$, so that coefficient is 0.',
    'Equation 2: the 2 multiplies both $x$ and $−z$, giving $2x − 2z$. Then add $y$ to both sides: $2x + y − 2z = 6$.',
    'Equation 3: $−x + z = 1$. There is no $y$, so that coefficient is 0. Every row of $A$ is filled.',
    'Check row 2: $2x + 1y + (−2)z = 2x + y − 2z$, the left side of equation 2.',
  ],
  scene: `function scene(p){return(<g>
{OR.map((s,i)=><g key={"o"+i}>{mt(30,RY.at(i),s,{size:19,anchor:"start",color:p>i+0.5?T2:TX})}{p>i?<g opacity={fade(p,i+1)}>{mt(50,RY.at(i)+28,W1.at(i),{size:16,anchor:"start",color:BLUE})}{mt(50,RY.at(i)+52,W2.at(i),{size:15,anchor:"start",color:i===1?BLUE:RED})}</g>:null}</g>)}
{mt(MX+CW/2,MY-10,"*x*",{size:15,color:T2})}{mt(MX+CW*1.5,MY-10,"*y*",{size:15,color:T2})}{mt(MX+CW*2.5,MY-10,"*z*",{size:15,color:T2})}
{brk(MX,MY,CW*3,CH*3)}{brk(BX,MY,CW,CH*3)}{mt(BX-14,MY+CH*1.5+8,"=",{size:22})}
{p>3?<g opacity={fade(p,4)}>{band(MX+4,MY+CH+4,CW*3-8,CH-8,BLUE,0.15)}</g>:null}
{RV.map((row,i)=><g key={"r"+i}>{p>i?<g opacity={fade(p,i+1)}>{row.map((v,j)=><g key={"c"+j}>{mt(MX+CW*j+CW/2,MY+CH*i+CH/2+8,sg(v),{size:21,bold:true,color:v===0?RED:TX})}</g>)}{mt(BX+CW/2,MY+CH*i+CH/2+8,sg(BB.at(i)),{size:21,bold:true})}</g>:null}</g>)}
{p>3?<g opacity={fade(p,4)}>{mt(MX,MY+CH*3+34,"2*x* + 1*y* + (−2)*z* = 2*x* + *y* − 2*z*",{size:16,anchor:"start",color:GREEN,bold:true})}</g>:null}
</g>)}`,
};
