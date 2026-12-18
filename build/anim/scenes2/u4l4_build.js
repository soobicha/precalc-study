module.exports = {
  id: 'u4l4_build', iv: true, body: 300,
  caps: [
    'Sketch $f(x) = (3x² − 18x − 81)/(6x² − 54)$. It reduces to $(x~−~9)/(2(x~−~3))$ with *x*~$≠~−3$. Start with empty axes.',
    'Horizontal asymptote: equal degrees, so the height is the ratio of leading coefficients, $3/6 = 1/2$. Dashed line *y*~$= 1/2$.',
    'Vertical asymptote: the leftover $(x − 3)$ on the bottom gives the dashed line *x*~$= 3$.',
    'Points: the zero $(9, 0)$, the *y*-intercept $f(0) = −81/(−54) = 3/2$, and the hole at $(−3, 1)$ (open circle).',
    'Signs: test one *x* in each interval. $f(0) = 3/2$ is positive, $f(5) = −1$ is negative, $f(11) = 1/8$ is positive.',
    'Join the dots with smooth curves: up beside *x*~$= 3$ on the left, down on the right, leveling off at $1/2$ at both ends, with a gap at the hole.',
  ],
  scene: `function scene(p){const f1=fade(p,1),f2=fade(p,2),f3=fade(p,3),f4=fade(p,4);const u=p>4?seg(p,5):0;
const GX=220,GY=Y0+125,sx=30,sy=28;const gg=(a,b)=>[GX+sx*a,GY-sy*b];const F=v=>(v-9)/(2*(v-3));
function br(a,b){let d="";let pen=false;for(let i=0;i<=260;i++){const v=a+(b-a)*i/260;const y=F(v);if(4.2>=Math.abs(y)&&Math.abs(v+3)>0.14){d+=(pen?" L ":"M ")+gg(v,y).join(" ");pen=true}else{pen=false}}return d}
const uL=Math.min(1,u*2),uR=Math.max(0,u*2-1);
const strip=Y0+272;const sxs=[[-6,3,"+",BLUE,0],[3,9,"−",RED,5],[9,14,"+",BLUE,11]];
return(<g>
{ln(gg(-6.3,0),gg(14.3,0),AX,1.4)}{ln(gg(0,-4.2),gg(0,4.2),AX,1.4)}
{mt(gg(14.3,0).at(0)+4,gg(14.3,0).at(1)+5,"*x*",{size:15,color:T2,anchor:"start"})}{mt(gg(0,4.2).at(0)+6,gg(0,4.2).at(1)+6,"*y*",{size:15,color:T2,anchor:"start"})}
{p>0?<g opacity={f1}>{ln(gg(-6.2,0.5),gg(14.2,0.5),GREEN,2,1,"6 4")}{mt(gg(12.6,0.5).at(0),gg(12.6,0.5).at(1)-8,"*y* = 1/2",{size:15,bold:true,color:GREEN})}</g>:null}
{p>1?<g opacity={f2}>{ln(gg(3,4.3),gg(3,-4.3),RED,2.2,1,"6 4")}{mt(gg(3,4.2).at(0)+8,gg(3,4.2).at(1)+10,"*x* = 3",{size:15,bold:true,color:RED,anchor:"start"})}</g>:null}
{p>2?<g opacity={f3}>{dot(gg(9,0),BLUE,6)}{mt(gg(9,0).at(0)+8,gg(9,0).at(1)+20,"(9, 0)",{size:14,bold:true,color:BLUE,anchor:"start"})}
{dot(gg(0,1.5),BLUE,6)}{mt(gg(0,1.5).at(0)+9,gg(0,1.5).at(1)+17,"(0, 3/2)",{size:14,bold:true,color:BLUE,anchor:"start"})}
<circle cx={gg(-3,1).at(0)}cy={gg(-3,1).at(1)}r="6"fill="none"stroke={ORANGE}strokeWidth="2.5"/>{mt(gg(-3,1).at(0),gg(-3,1).at(1)-14,"hole (−3, 1)",{size:14,bold:true,color:ORANGE})}</g>:null}
{p>3?<g opacity={f4}>{dot(gg(5,-1),RED,6)}{mt(gg(5,-1).at(0)+8,gg(5,-1).at(1)+20,"(5, −1)",{size:14,bold:true,color:RED,anchor:"start"})}{dot(gg(11,0.125),BLUE,6)}
{sxs.map(q=><g key={"s"+q.at(0)}><rect x={gg(q.at(0),0).at(0)+2}y={strip-14}width={sx*(q.at(1)-q.at(0))-4}height="22"rx="4"fill={q.at(3)}opacity="0.15"/>{mt((gg(q.at(0),0).at(0)+gg(q.at(1),0).at(0))/2,strip+3,"*x* = "+q.at(4)+":  "+q.at(2),{size:15,bold:true,color:q.at(3)})}</g>)}</g>:null}
{p>4?<g><path d={br(-6,lerp(-6,2.97,uL))}fill="none"stroke={BLUE}strokeWidth="2.6"/>{uR>0?<path d={br(3.03,lerp(3.03,14,uR))}fill="none"stroke={BLUE}strokeWidth="2.6"/>:null}</g>:null}
</g>)}`,
};
