const XY=require('../xy.js');
module.exports = {
  id: 'u10l7_piece', body: 300,
  caps: [
    '$h(x)~=~x + 1$ for $x < 1$, and $h(x)~=~3x$ for $x ≥ 1$. Substituting gives $h(1)~=~3(1)~=~3$. Is $3$ the limit?',
    'Inputs just left of $1$ use the other rule, $x + 1$. Their outputs close in on $1 + 1~=~2$, the open circle.',
    'Inputs just right of $1$ use $3x$. Their outputs close in on $3(1)~=~3$, the filled dot.',
    'The sides disagree, $2$ against $3$, so the limit does not exist, even though $h(1)~=~3$ is a perfectly good number. At a break point, check each side with its own rule.',
  ],
  consts: XY(94,"Y0+258",34,-1,2,-1,7,{step:1})+`
function hole(P){return(<circle cx={P.at(0)}cy={P.at(1)}r="5.5"fill="var(--cds-background-primary, white)"stroke={AX}strokeWidth="2"/>)}`,
  scene: `function scene(p){const u1=seg(p,1),u2=seg(p,2);const dl=0.9*Math.pow(10,-2*u1),dr=0.9*Math.pow(10,-2*u2);const X=300;return(<g>{grid()}
{ln(g(-1,0),g(1,2),AX,2.5)}{ln(g(1,3),g(2.25,6.75),AX,2.5)}{hole(g(1,2))}{dot(g(1,3),AX,5.5)}
{mt(g(0.2,0.55).at(0),g(0.2,0.55).at(1),"*x* + 1",{size:14,color:T2,anchor:"start"})}{mt(g(1.75,4.6).at(0)+8,g(1.75,4.6).at(1),"3*x*",{size:14,color:T2,anchor:"start"})}
{mt(X,Y0+30,"substitute:  *h*(1) = 3(1) = 3",{size:17,anchor:"start"})}
{p>0?<g opacity={fade(p,1)}>{dot(g(1-dl,2-dl),BLUE,6)}{mt(X,Y0+76,"left, rule *x* + 1:",{size:16,anchor:"start",color:BLUE})}{mt(X,Y0+100,"*x* = "+(1-dl).toFixed(3)+"  gives  "+(2-dl).toFixed(3),{size:16,anchor:"start",color:BLUE})}{mt(X,Y0+124,"heads for 1 + 1 = 2",{size:16,anchor:"start",color:BLUE,bold:true})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{dot(g(1+dr,3+3*dr),RED,6)}{mt(X,Y0+164,"right, rule 3*x*:",{size:16,anchor:"start",color:RED})}{mt(X,Y0+188,"*x* = "+(1+dr).toFixed(3)+"  gives  "+(3+3*dr).toFixed(3),{size:16,anchor:"start",color:RED})}{mt(X,Y0+212,"heads for 3(1) = 3",{size:16,anchor:"start",color:RED,bold:true})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{mt(X,Y0+254,"2 and 3 disagree:  no limit",{size:18,anchor:"start",bold:true,color:ORANGE})}{mt(X,Y0+280,"*h*(1) = 3 is only the value",{size:16,anchor:"start",color:T2})}</g>:null}
</g>)}`,
};
