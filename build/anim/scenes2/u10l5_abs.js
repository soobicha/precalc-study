const XY=require('../xy.js');
module.exports = {
  id: 'u10l5_abs', body: 300,
  caps: [
    'Find the limit of $|x + 2|/(x + 2)$ as $x$ approaches $−2$. Substituting gives $0/0$, which decides nothing, so split into cases.',
    'Right of $−2$, $x + 2$ is positive, so $|x + 2|~=~x + 2$ and the fraction is $1$. At~$x~=~0$:~$|2|/2~=~1$.',
    'Left of $−2$, $x + 2$ is negative, so $|x + 2|~=~−(x + 2)~=~−x − 2$. The minus reaches both terms, and the fraction is $−1$. At~$x~=~−3$:~$|−1|/(−1)~=~−1$.',
    'The right side heads for $1$ and the left side for $−1$. They disagree, so the limit does not exist.',
  ],
  consts: XY(260,"Y0+150",40,-5,1,-2,2,{skipY:[1,-1]})+`
function hole(P){return(<circle cx={P.at(0)}cy={P.at(1)}r="5.5"fill="var(--cds-background-primary, white)"stroke={AX}strokeWidth="2"/>)}
function ring(P,c){return(<circle cx={P.at(0)}cy={P.at(1)}r="8"fill="none"stroke={c}strokeWidth="3"/>)}`,
  scene: `function scene(p){const u1=seg(p,1),u2=seg(p,2);const xr=-2+1.6*Math.pow(10,-2*u1),xl=-2-1.6*Math.pow(10,-2*u2);const X=360;return(<g>{grid()}
{p>0?<g opacity={fade(p,1)}>{ln(g(-2,1),g(1,1),RED,3)}{hole(g(-2,1))}{ring(g(xr,1),RED)}{mt(g(0.3,1).at(0),g(0.3,1).at(1)-12,"1",{size:15,color:RED,bold:true})}
{mt(X,Y0+30,"right:  *x* + 2 > 0,  so  |*x* + 2| = *x* + 2",{size:16,anchor:"start",color:RED})}{mt(X,Y0+54,"(*x* + 2)/(*x* + 2) = 1",{size:16,anchor:"start",color:RED,bold:true})}{mt(X,Y0+78,"*x* = "+xr.toFixed(3).replace("-","−")+":  |"+(xr+2).toFixed(3)+"| / "+(xr+2).toFixed(3)+" = 1",{size:15,anchor:"start",color:RED})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{ln(g(-5,-1),g(-2,-1),BLUE,3)}{hole(g(-2,-1))}{dot(g(xl,-1),BLUE,6)}{mt(g(-4,-1).at(0),g(-4,-1).at(1)+22,"−1",{size:15,color:BLUE,bold:true})}
{mt(X,Y0+122,"left:  *x* + 2 < 0,  so  |*x* + 2| = −(*x* + 2) = −*x* − 2",{size:16,anchor:"start",color:BLUE})}{mt(X,Y0+146,"−(*x* + 2)/(*x* + 2) = −1",{size:16,anchor:"start",color:BLUE,bold:true})}{mt(X,Y0+170,"*x* = "+xl.toFixed(3).replace("-","−")+":  |"+(xl+2).toFixed(3).replace("-","−")+"| / ("+(xl+2).toFixed(3).replace("-","−")+") = −1",{size:15,anchor:"start",color:BLUE})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{mt(X,Y0+226,"right heads for 1,  left for −1",{size:17,anchor:"start",color:ORANGE})}{mt(X,Y0+252,"they disagree:  no limit at −2",{size:18,anchor:"start",bold:true,color:ORANGE})}</g>:null}
</g>)}`,
};
