module.exports = {
  id: 'u1l5_exp', body: 300,
  caps: [
    'Three look-alikes: $x^2^~·~x^2^$, $(x^2^)^2^$ and $x^2^~+~x^2^$. Write each one out as plain $x$’s to see which rule it follows.',
    '$x^2^~·~x^2^$ is $(x~·~x)~·~(x~·~x)$: four $x$’s multiplied. Multiplying powers of the same base adds the exponents, $2~+~2~=~4$, so it is $x^4^$.',
    '$(x^2^)^2^$ means $x^2^$ times itself, the same four $x$’s. A power of a power multiplies the exponents, $2~·~2~=~4$: also $x^4^$.',
    '$x^2^~+~x^2^$ is two copies of $x^2^$ added, like $1$ apple plus $1$ apple. Add the coefficients, $1~+~1~=~2$, and keep the exponent: $2x^2^$.',
    'Check with $x~=~2$: $4~·~4~=~16$, $4^2^~=~16$, $4~+~4~=~8$. The slip $2x^4^$ would give $32$, which matches none of them.',
  ],
  consts: `const RY=[Y0+55,Y0+130,Y0+205];
function tile(x,y,c){return <g><rect x={x}y={y-19}width="34"height="38"rx="6"fill={c}fillOpacity="0.15"stroke={c}strokeWidth="2"/>{mt(x+17,y+7,"*x*",{size:19,color:c,bold:true})}</g>}
function sq(x,y,c){return <g><rect x={x}y={y-19}width="56"height="38"rx="6"fill={c}fillOpacity="0.15"stroke={c}strokeWidth="2"/>{mt(x+28,y+7,"*x*^2^",{size:19,color:c,bold:true})}</g>}
function four(y,op){return <g opacity={op}>{tile(170,y,BLUE)}{mt(213,y+6,"·",{size:20})}{tile(222,y,BLUE)}{mt(275,y+6,"·",{size:20})}{tile(284,y,RED)}{mt(327,y+6,"·",{size:20})}{tile(336,y,RED)}</g>}`,
  scene: `function scene(p){return(<g>
{mt(30,RY.at(0)+7,"*x*^2^ · *x*^2^",{size:20,anchor:"start",bold:true})}{mt(30,RY.at(1)+7,"(*x*^2^)^2^",{size:20,anchor:"start",bold:true})}{mt(30,RY.at(2)+7,"*x*^2^ + *x*^2^",{size:20,anchor:"start",bold:true})}
{p>0?<g opacity={fade(p,1)}>{four(RY.at(0),1)}{mt(400,RY.at(0)+7,"add exponents:  *x*^4^",{size:18,anchor:"start",color:GREEN,bold:true})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{four(RY.at(1),1)}{mt(400,RY.at(1)+7,"multiply exponents:  *x*^4^",{size:18,anchor:"start",color:GREEN,bold:true})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{sq(170,RY.at(2),BLUE)}{mt(248,RY.at(2)+7,"+",{size:22})}{sq(266,RY.at(2),BLUE)}{mt(400,RY.at(2)+7,"two copies:  2*x*^2^",{size:18,anchor:"start",color:GREEN,bold:true})}</g>:null}
{p>3?<g opacity={fade(p,4)}>{mt(660,RY.at(0)+7,"= 16",{size:18,anchor:"start",color:ORANGE,bold:true})}{mt(660,RY.at(1)+7,"= 16",{size:18,anchor:"start",color:ORANGE,bold:true})}{mt(660,RY.at(2)+7,"= 8",{size:18,anchor:"start",color:ORANGE,bold:true})}
{mt(380,Y0+272,"at *x* = 2,  the slip  2*x*^4^  gives  32:  wrong for all three",{size:17,color:RED,bold:true})}</g>:null}
</g>)}`,
};
