module.exports = {
  id: 'u1l3_hline', body: 300,
  caps: [
    'Left: $y~=~x^2^~−~2$. Right: $y~=~¼x^3^$. The horizontal line test slides a line $y~=~c$ from bottom to top and counts crossings.',
    'On the parabola: below $−2$ no crossing, at $−2$ one, and above $−2$ two. At $y~=~2$ the crossings are $x~=~−2$ and $x~=~2$.',
    'On $y~=~¼x^3^$ every horizontal line crosses exactly once, at every height.',
    'Two crossings means two inputs share an output: $(−2)^2^~−~2~=~2$ and $2^2^~−~2~=~2$. So $x^2^~−~2$ is not invertible, and $¼x^3^$ is.',
  ],
  consts: `const S=30,LX=180,LY=Y0+170,RX=540,RY=Y0+150;function L(a,b){return [LX+S*a,LY-S*b]}function R(a,b){return [RX+S*a,RY-S*b]}
function par(){let s="";for(let i=0;i<=50;i++){const x=-2.55+5.1*i/50;s=s+(i?"L":"M")+L(x,x*x-2).at(0).toFixed(1)+" "+L(x,x*x-2).at(1).toFixed(1)}return s}
function cub(){let s="";for(let i=0;i<=50;i++){const x=-2.4+4.8*i/50;s=s+(i?"L":"M")+R(x,x*x*x/4).at(0).toFixed(1)+" "+R(x,x*x*x/4).at(1).toFixed(1)}return s}`,
  scene: `function scene(p){const u1=seg(p,1),u2=seg(p,2);const c1=p>2?2:-3+5*u1;const c2=-3.3+6.3*u2;const xs=c1>=-2?Math.sqrt(c1+2):-1;const xc=Math.cbrt(4*c2);return(<g>
{ln(L(-3.2,0),L(3.2,0),AX,1.2)}{ln(L(0,-2.6),L(0,4.6),AX,1.2)}{ln(R(-3.2,0),R(3.2,0),AX,1.2)}{ln(R(0,-3.6),R(0,3.9),AX,1.2)}
<path d={par()}fill="none"stroke={BLUE}strokeWidth="3"/><path d={cub()}fill="none"stroke={PURPLE}strokeWidth="3"/>
{mt(L(-3.4,-1.7).at(0),L(-3.4,-1.7).at(1),"*y* = *x*^2^ − 2",{size:15,color:BLUE,anchor:"start"})}{mt(R(-3.4,3.3).at(0),R(-3.4,3.3).at(1),"*y* = ¼*x*^3^",{size:15,color:PURPLE,anchor:"start"})}
{p>0?<g opacity={fade(p,1)}>{ln(L(-3.1,c1),L(3.1,c1),ORANGE,2,1,"6 4")}{xs>=0?dot(L(-xs,c1),RED,6):null}{xs>0.001?dot(L(xs,c1),RED,6):null}
{mt(LX,Y0+290,"crossings: "+(c1>-2.001?(c1>-1.99?"2":"1"):"0"),{size:17,bold:true,color:c1>-1.99?RED:T2})}</g>:null}
{p>1?<g opacity={fade(p,2)}>{ln(R(-3.1,c2),R(3.1,c2),ORANGE,2,1,"6 4")}{dot(R(xc,c2),GREEN,6)}{mt(RX,Y0+290,"crossings: 1",{size:17,bold:true,color:GREEN})}</g>:null}
{p>2?<g opacity={fade(p,3)}>{mt(LX,Y0+20,"not invertible",{size:17,bold:true,color:RED})}{mt(RX,Y0+20,"invertible",{size:17,bold:true,color:GREEN})}</g>:null}
</g>)}`,
};
