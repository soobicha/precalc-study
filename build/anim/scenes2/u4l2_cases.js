module.exports = {
  id: 'u4l2_cases', iv: true, body: 290,
  caps: [
    'Case 1, top degree smaller: $f(x) = 4x / (x² + 1)$. The leading-term ratio is $4x / x² = 4/x$, which goes to $0$. Both far ends flatten onto *y*~$= 0$.',
    'Case 2, equal degrees: $f(x) = 3x² / (x² + 1)$. The ratio is $3x² / x² = 3$. Both ends level off at *y*~$= 3$ (green).',
    'Case 3, top degree larger: $f(x) = x³ / (x² + 1)$. The ratio is $x³ / x² = x$, an odd power: the right end climbs to $∞$ and the left end falls to $−∞$.',
    'Still case 3, but $f(x) = −x⁴ / (4x² + 4)$. The ratio is $−x⁴ / (4x²) = −x²/4$, an even power with a minus sign: both ends fall to $−∞$.',
  ],
  scene: `function scene(p){const m=Math.min(3,Math.max(0,Math.ceil(p-0.001)));const f=m===0?1:fade(p,m);
const GX=200,GY=Y0+140,sx=28,sy=24;const gg=(x,y)=>[GX+sx*x,GY-sy*y];
function fv(k,x){const q=x*x;if(k===0){return 4*x/(q+1)}if(k===1){return 3*q/(q+1)}if(k===2){return q*x/(q+1)}return -q*q/(4*q+4)}
const path=F=>{let d="";let pen=false;for(let i=0;i<=240;i++){const x=-6+12*i/240;const y=fv(F,x);if(5.3>Math.abs(y)){d+=(pen?" L ":"M ")+gg(x,y).join(" ");pen=true}else{pen=false}}return d};
const AS=[0,3,null,null];
const info=[["top degree 1, bottom degree 2","4*x*/*x*² = 4/*x*  →  0","asymptote *y* = 0"],["equal degrees, 2 and 2","3*x*²/*x*² = 3","asymptote *y* = 3"],["top degree 3, bottom degree 2","*x*³/*x*² = *x*: odd power","right end ∞, left end −∞"],["top degree 4, bottom degree 2","−*x*⁴/(4*x*²) = −*x*²/4: even power","both ends −∞"]];
const curve=(k,op)=><g key={"c"+k}opacity={op}><path d={path(k)}fill="none"stroke={BLUE}strokeWidth="2.6"/>{AS.at(k)===3?<g>{ln(gg(-6.2,3),gg(6.2,3),GREEN,2,1,"6 4")}{mt(gg(6.2,3).at(0)+6,gg(6.2,3).at(1)-6,"*y* = 3",{size:15,bold:true,color:GREEN,anchor:"start"})}</g>:null}{AS.at(k)===0?mt(gg(-6,0).at(0),gg(-6,0).at(1)-10,"*y* = 0",{size:15,bold:true,color:GREEN,anchor:"start"}):null}</g>;
const rows=(k,op)=><g key={"r"+k}opacity={op}>{mt(440,Y0+60,info.at(k).at(0),{size:17,anchor:"start"})}{mt(440,Y0+100,info.at(k).at(1),{size:18,color:PURPLE,anchor:"start"})}{mt(440,Y0+140,info.at(k).at(2),{size:18,bold:true,color:GREEN,anchor:"start"})}</g>;
return(<g>
{ln(gg(-6.4,0),gg(6.4,0),AX,1.4)}{ln(gg(0,-5.4),gg(0,5.4),AX,1.4)}
{mt(gg(6.4,0).at(0)+4,gg(6.4,0).at(1)+16,"*x*",{size:15,color:T2,anchor:"start"})}{mt(gg(0,5.4).at(0)+6,gg(0,5.4).at(1)+4,"*y*",{size:15,color:T2,anchor:"start"})}
{[-5,5].map(k=><g key={"x"+k}>{ln(gg(k,0.15),gg(k,-0.15),AX,1.2)}</g>)}
{m>0?curve(m-1,1-f):null}{curve(m,f)}
{m>0?rows(m-1,1-f):null}{rows(m,f)}
</g>)}`,
};
