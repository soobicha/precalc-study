const XY=require('../xy.js');
module.exports = {
  id: 'u10l1_jump', body: 300,
  consts: XY(90,"Y0+275",31,0,5,0,8,{step:2})+``,
  scene: `function scene(p){const u1=seg(p,1),u2=seg(p,2);const a3=fade(p,3),a4=fade(p,4);const xl=3-1.5*Math.pow(0.00067,u1),xr=3+1.5*Math.pow(0.00067,u2);return(<g>
{grid()}{ln(g(0,1),g(3,4),AX,2.5)}{ln(g(3,6),g(5,8),AX,2.5)}
<circle cx={g(3,4).at(0)}cy={g(3,4).at(1)}r="6"fill="none"stroke={AX}strokeWidth="2"/>{dot(g(3,6),AX,6)}{mt(g(3,0).at(0),g(3,0).at(1)+16,"3",{size:12,color:T2})}
{p>0?<g opacity={fade(p,1)}>{dot(g(xl,xl+1),BLUE,6)}{mt(300,Y0+40,"from the left (*x* + 1):  *x* = "+xl.toFixed(3)+",  *h*(*x*) = "+(xl+1).toFixed(3),{size:16,anchor:"start",color:BLUE})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{dot(g(xr,xr+3),RED,6)}{mt(300,Y0+70,"from the right (*x* + 3): *x* = "+xr.toFixed(3)+",  *h*(*x*) = "+(xr+3).toFixed(3),{size:16,anchor:"start",color:RED})}</g>:null}
{p>2?<g opacity={a3}>{ln(g(0,4),g(5.2,4),BLUE,1.5,1,"6 5")}{ln(g(0,6),g(5.2,6),RED,1.5,1,"6 5")}{mt(300,Y0+120,"left heads for 4, right heads for 6",{size:18,anchor:"start",bold:true})}{mt(300,Y0+150,"they disagree: the limit does not exist",{size:18,anchor:"start",bold:true,color:RED})}</g>:null}
{p>3?<g opacity={a4}>{mt(300,Y0+200,"*h*(3) = 6 is defined (filled dot)",{size:17,anchor:"start"})}{mt(300,Y0+228,"but the value plays no part in the limit",{size:17,anchor:"start",color:GREEN})}</g>:null}
</g>)}`,
  caps: [
    'Here $h(x)~=~x~+~1$ for $x$ below $3$, and $h(x)~=~x~+~3$ for $x$ from $3$ up. The graph jumps at $3$.',
    'From the left, $h$ uses $x~+~1$, and the heights close in on $3~+~1~=~4$.',
    'From the right, $h$ uses $x~+~3$, and the heights close in on $3~+~3~=~6$.',
    'The two sides disagree, so no single height is approached: the limit as $x$ approaches $3$ does not exist.',
    'This is true even though $h(3)~=~6$ is defined. The value at the point never decides the limit.',
  ],
};
