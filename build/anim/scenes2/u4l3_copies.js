module.exports = {
  id: 'u4l3_copies', iv: true, body: 300,
  caps: [
    'Two functions with $(x − 4)$ on top and bottom. On the right, *h* is the factored form of $(x²~+~4x~−~32)/(x²~−~8x~+~16)$.',
    'Count the copies of $(x − 4)$. Left: one on top, one on the bottom. Right: one on top, but two on the bottom (the bottom is a perfect square).',
    'Cancel one pair in each. Left: no copy is left on the bottom, so *g* becomes $x~+~8$ with *x*~$≠ 4$. Right: one copy of $(x~−~4)$ survives on the bottom.',
    'Left: *x*~$= 4$ is a hole, at height $4 + 8 = 12$. Right: the surviving $(x − 4)$ makes *x*~$= 4$ a vertical asymptote, not a hole.',
    'Both have a zero at *x*~$= −8$, since $(x + 8)$ is left on top in each. Count the copies before you say "hole".',
  ],
  scene: `function scene(p){const f1=fade(p,1),f2=fade(p,2),f3=fade(p,3),f4=fade(p,4);
const rich=(x,y,parts,size,op)=><text x={x}y={y}fontSize={size}fontFamily={SF}textAnchor="middle"opacity={op}>{parts.map((q,k)=>q.at(0).split("*").map((t,j)=><tspan key={k+"_"+j}fill={q.at(1)}fontStyle={j%2?"italic":"normal"}fillOpacity={q.at(2)===undefined?1:q.at(2)}>{t}</tspan>))}</text>;
const frac=(cx,tp,bot,w)=><g>{rich(cx,Y0+46,tp,22)}<line x1={cx-w/2}x2={cx+w/2}y1={Y0+58}y2={Y0+58}stroke={TX}strokeWidth="2"/>{rich(cx,Y0+88,bot,22)}</g>;
const L=190,R=570;const ca=p>1?1-0.75*f2:1;const sv=p>1?RED:ORANGE;
const gL=(a,b)=>[L+12+12*a,Y0+250-5*b];const gR=(a,b)=>[R+12+12*a,Y0+210-5*b];const H2=v=>(v+8)/(v-4);
function br(a,b){let d="";let pen=false;for(let i=0;i<=240;i++){const v=a+(b-a)*i/240;const y=H2(v);if(14>=Math.abs(y)){d+=(pen?" L ":"M ")+gR(v,y).join(" ");pen=true}else{pen=false}}return d}
return(<g>
{mt(L,Y0+14,"*g*(*x*)",{size:18,color:T2})}{mt(R,Y0+14,"*h*(*x*)",{size:18,color:T2})}
{frac(L,[["(*x* + 8)",BLUE],["(*x* − 4)",ORANGE,ca]],[["(*x* − 4)",ORANGE,ca]],200)}
{frac(R,[["(*x* + 8)",BLUE],["(*x* − 4)",ORANGE,ca]],[["(*x* − 4)",ORANGE,ca],["(*x* − 4)",sv]],230)}
{p>0?<g opacity={f1*(1-f2)}>{mt(L,Y0+118,"(*x* − 4): 1 on top, 1 on the bottom",{size:16,color:ORANGE})}{mt(R,Y0+118,"(*x* − 4): 1 on top, 2 on the bottom",{size:16,color:ORANGE})}</g>:null}
{p>1?<g opacity={f2}>{mt(L,Y0+118,"= *x* + 8,  *x* ≠ 4",{size:19,bold:true,color:ORANGE})}{mt(R,Y0+118,"= (*x* + 8)/(*x* − 4)",{size:19,bold:true,color:RED})}</g>:null}
{p>2?<g opacity={f3}>
{ln(gL(-10.5,0),gL(8.5,0),AX,1.4)}{ln(gL(0,-4.5),gL(0,21),AX,1.4)}{mt(gL(8.5,0).at(0)+4,gL(8.5,0).at(1)+5,"*x*",{size:14,color:T2,anchor:"start"})}
{ln(gL(-10,-2),gL(3.85,11.85),BLUE,2.4)}{ln(gL(4.15,12.15),gL(7.5,15.5),BLUE,2.4)}
<circle cx={gL(4,12).at(0)}cy={gL(4,12).at(1)}r="6"fill="none"stroke={ORANGE}strokeWidth="2.5"/>
{mt(gL(4,12).at(0)+10,gL(4,12).at(1)+22,"hole (4, 12)",{size:15,bold:true,color:ORANGE,anchor:"start"})}
{ln(gR(-10.5,0),gR(8.5,0),AX,1.4)}{ln(gR(0,-14.5),gR(0,14.5),AX,1.4)}{mt(gR(8.5,0).at(0)+4,gR(8.5,0).at(1)+5,"*x*",{size:14,color:T2,anchor:"start"})}
{ln(gR(4,15),gR(4,-15),RED,2.2,1,"6 4")}{mt(gR(4,-15).at(0)+6,gR(4,-15).at(1)-2,"*x* = 4",{size:15,bold:true,color:RED,anchor:"start"})}
<path d={br(-10,3.999)}fill="none"stroke={BLUE}strokeWidth="2.4"/><path d={br(4.001,8)}fill="none"stroke={BLUE}strokeWidth="2.4"/>
</g>:null}
{p>3?<g opacity={f4}>{dot(gL(-8,0),BLUE,6)}{mt(gL(-8,0).at(0)-6,gL(-8,0).at(1)-12,"zero at *x* = −8",{size:14,bold:true,color:BLUE,anchor:"end"})}
{dot(gR(-8,0),BLUE,6)}{mt(gR(-8,0).at(0)-6,gR(-8,0).at(1)+20,"zero at *x* = −8",{size:14,bold:true,color:BLUE,anchor:"end"})}</g>:null}
</g>)}`,
};
